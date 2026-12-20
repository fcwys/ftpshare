var Dx = Object.create, Rp = Object.defineProperty, qx = Object.getOwnPropertyDescriptor, Px = Object.getOwnPropertyNames, zx = Object.getPrototypeOf, Nx = Object.prototype.hasOwnProperty, Ll = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), Rx = (e, t, r, i) => {
  if (t && typeof t == "object" || typeof t == "function")
    for (let o of Px(t))
      !Nx.call(e, o) && o !== r && (i = qx(t, o), Rp(e, o, {
        get: i && i.get && !i.configurable ? i.get : () => t[o],
        enumerable: !i || i.enumerable
      }));
  return e;
}, Wx = (e, t, r) => (r = e != null ? Dx(zx(e)) : {}, Rx(Rp(r, "default", {
  value: e,
  enumerable: !0
}), e)), pL = /* @__PURE__ */ ((e) => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(e, { get: (t, r) => (typeof require < "u" ? require : t)[r] }) : e)(function(e) {
  if (typeof require < "u") return require.apply(this, arguments);
  throw Error('Calling `require` for "' + e + "\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.");
}), Wp = Object.defineProperty, p = (e, t) => Wp(e, "name", {
  value: t,
  configurable: !0
}), jx = (e, t) => {
  for (var r in t) Wp(e, r, {
    get: t[r],
    enumerable: !0
  });
}, Hx = /* @__PURE__ */ Ll(((e, t, r) => {
  (function(i, o) {
    typeof e == "object" && typeof t < "u" ? t.exports = o() : (i = typeof globalThis < "u" ? globalThis : i || self).dayjs = o();
  })(r, (function() {
    var i = 1e3, o = 6e4, a = 36e5, s = "millisecond", n = "second", h = "minute", c = "hour", l = "day", d = "week", u = "month", g = "quarter", y = "year", m = "date", x = "Invalid Date", C = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/, w = /\[([^\]]+)]|YYYY|YY|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g, T = {
      name: "en",
      weekdays: "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),
      months: "January_February_March_April_May_June_July_August_September_October_November_December".split("_"),
      ordinal: function(I) {
        var v = [
          "th",
          "st",
          "nd",
          "rd"
        ], O = I % 100;
        return "[" + I + (v[(O - 20) % 10] || v[O] || v[0]) + "]";
      }
    }, B = function(I, v, O) {
      var rt = String(I);
      return !rt || rt.length >= v ? I : "" + Array(v + 1 - rt.length).join(O) + I;
    }, $ = {
      s: B,
      z: function(I) {
        var v = -I.utcOffset(), O = Math.abs(v), rt = Math.floor(O / 60), _ = O % 60;
        return (v <= 0 ? "+" : "-") + B(rt, 2, "0") + ":" + B(_, 2, "0");
      },
      m: function I(v, O) {
        if (v.date() < O.date()) return -I(O, v);
        var rt = 12 * (O.year() - v.year()) + (O.month() - v.month()), _ = v.clone().add(rt, u), J = O - _ < 0, K = v.clone().add(rt + (J ? -1 : 1), u);
        return +(-(rt + (O - _) / (J ? _ - K : K - _)) || 0);
      },
      a: function(I) {
        return I < 0 ? Math.ceil(I) || 0 : Math.floor(I);
      },
      p: function(I) {
        return {
          M: u,
          y,
          w: d,
          d: l,
          D: m,
          h: c,
          m: h,
          s: n,
          ms: s,
          Q: g
        }[I] || String(I || "").toLowerCase().replace(/s$/, "");
      },
      u: function(I) {
        return I === void 0;
      }
    }, F = "en", M = {};
    M[F] = T;
    var L = "$isDayjsObject", W = function(I) {
      return I instanceof N || !(!I || !I[L]);
    }, D = function I(v, O, rt) {
      var _;
      if (!v) return F;
      if (typeof v == "string") {
        var J = v.toLowerCase();
        M[J] && (_ = J), O && (M[J] = O, _ = J);
        var K = v.split("-");
        if (!_ && K.length > 1) return I(K[0]);
      } else {
        var st = v.name;
        M[st] = v, _ = st;
      }
      return !rt && _ && (F = _), _ || !rt && F;
    }, Y = function(I, v) {
      if (W(I)) return I.clone();
      var O = typeof v == "object" ? v : {};
      return O.date = I, O.args = arguments, new N(O);
    }, j = $;
    j.l = D, j.i = W, j.w = function(I, v) {
      return Y(I, {
        locale: v.$L,
        utc: v.$u,
        x: v.$x,
        $offset: v.$offset
      });
    };
    var N = (function() {
      function I(O) {
        this.$L = D(O.locale, null, !0), this.parse(O), this.$x = this.$x || O.x || {}, this[L] = !0;
      }
      var v = I.prototype;
      return v.parse = function(O) {
        this.$d = (function(rt) {
          var _ = rt.date, J = rt.utc;
          if (_ === null) return /* @__PURE__ */ new Date(NaN);
          if (j.u(_)) return /* @__PURE__ */ new Date();
          if (_ instanceof Date) return new Date(_);
          if (typeof _ == "string" && !/Z$/i.test(_)) {
            var K = _.match(C);
            if (K) {
              var st = K[2] - 1 || 0, gt = (K[7] || "0").substring(0, 3);
              return J ? new Date(Date.UTC(K[1], st, K[3] || 1, K[4] || 0, K[5] || 0, K[6] || 0, gt)) : new Date(K[1], st, K[3] || 1, K[4] || 0, K[5] || 0, K[6] || 0, gt);
            }
          }
          return new Date(_);
        })(O), this.init();
      }, v.init = function() {
        var O = this.$d;
        this.$y = O.getFullYear(), this.$M = O.getMonth(), this.$D = O.getDate(), this.$W = O.getDay(), this.$H = O.getHours(), this.$m = O.getMinutes(), this.$s = O.getSeconds(), this.$ms = O.getMilliseconds();
      }, v.$utils = function() {
        return j;
      }, v.isValid = function() {
        return this.$d.toString() !== x;
      }, v.isSame = function(O, rt) {
        var _ = Y(O);
        return this.startOf(rt) <= _ && _ <= this.endOf(rt);
      }, v.isAfter = function(O, rt) {
        return Y(O) < this.startOf(rt);
      }, v.isBefore = function(O, rt) {
        return this.endOf(rt) < Y(O);
      }, v.$g = function(O, rt, _) {
        return j.u(O) ? this[rt] : this.set(_, O);
      }, v.unix = function() {
        return Math.floor(this.valueOf() / 1e3);
      }, v.valueOf = function() {
        return this.$d.getTime();
      }, v.startOf = function(O, rt) {
        var _ = this, J = !!j.u(rt) || rt, K = j.p(O), st = function(Et, Dt) {
          var jt = j.w(_.$u ? Date.UTC(_.$y, Dt, Et) : new Date(_.$y, Dt, Et), _);
          return J ? jt : jt.endOf(l);
        }, gt = function(Et, Dt) {
          return j.w(_.toDate()[Et].apply(_.toDate("s"), (J ? [
            0,
            0,
            0,
            0
          ] : [
            23,
            59,
            59,
            999
          ]).slice(Dt)), _);
        }, yt = this.$W, Ct = this.$M, nt = this.$D, ft = "set" + (this.$u ? "UTC" : "");
        switch (K) {
          case y:
            return J ? st(1, 0) : st(31, 11);
          case u:
            return J ? st(1, Ct) : st(0, Ct + 1);
          case d:
            var St = this.$locale().weekStart || 0, wt = (yt < St ? yt + 7 : yt) - St;
            return st(J ? nt - wt : nt + (6 - wt), Ct);
          case l:
          case m:
            return gt(ft + "Hours", 0);
          case c:
            return gt(ft + "Minutes", 1);
          case h:
            return gt(ft + "Seconds", 2);
          case n:
            return gt(ft + "Milliseconds", 3);
          default:
            return this.clone();
        }
      }, v.endOf = function(O) {
        return this.startOf(O, !1);
      }, v.$set = function(O, rt) {
        var _, J = j.p(O), K = "set" + (this.$u ? "UTC" : ""), st = (_ = {}, _[l] = K + "Date", _[m] = K + "Date", _[u] = K + "Month", _[y] = K + "FullYear", _[c] = K + "Hours", _[h] = K + "Minutes", _[n] = K + "Seconds", _[s] = K + "Milliseconds", _)[J], gt = J === l ? this.$D + (rt - this.$W) : rt;
        if (J === u || J === y) {
          var yt = this.clone().set(m, 1);
          yt.$d[st](gt), yt.init(), this.$d = yt.set(m, Math.min(this.$D, yt.daysInMonth())).$d;
        } else st && this.$d[st](gt);
        return this.init(), this;
      }, v.set = function(O, rt) {
        return this.clone().$set(O, rt);
      }, v.get = function(O) {
        return this[j.p(O)]();
      }, v.add = function(O, rt) {
        var _, J = this;
        O = Number(O);
        var K = j.p(rt), st = function(Ct) {
          var nt = Y(J);
          return j.w(nt.date(nt.date() + Math.round(Ct * O)), J);
        };
        if (K === u) return this.set(u, this.$M + O);
        if (K === y) return this.set(y, this.$y + O);
        if (K === l) return st(1);
        if (K === d) return st(7);
        var gt = (_ = {}, _[h] = o, _[c] = a, _[n] = i, _)[K] || 1, yt = this.$d.getTime() + O * gt;
        return j.w(yt, this);
      }, v.subtract = function(O, rt) {
        return this.add(-1 * O, rt);
      }, v.format = function(O) {
        var rt = this, _ = this.$locale();
        if (!this.isValid()) return _.invalidDate || x;
        var J = O || "YYYY-MM-DDTHH:mm:ssZ", K = j.z(this), st = this.$H, gt = this.$m, yt = this.$M, Ct = _.weekdays, nt = _.months, ft = _.meridiem, St = function(Dt, jt, he, ve) {
          return Dt && (Dt[jt] || Dt(rt, J)) || he[jt].slice(0, ve);
        }, wt = function(Dt) {
          return j.s(st % 12 || 12, Dt, "0");
        }, Et = ft || function(Dt, jt, he) {
          var ve = Dt < 12 ? "AM" : "PM";
          return he ? ve.toLowerCase() : ve;
        };
        return J.replace(w, (function(Dt, jt) {
          return jt || (function(he) {
            switch (he) {
              case "YY":
                return String(rt.$y).slice(-2);
              case "YYYY":
                return j.s(rt.$y, 4, "0");
              case "M":
                return yt + 1;
              case "MM":
                return j.s(yt + 1, 2, "0");
              case "MMM":
                return St(_.monthsShort, yt, nt, 3);
              case "MMMM":
                return St(nt, yt);
              case "D":
                return rt.$D;
              case "DD":
                return j.s(rt.$D, 2, "0");
              case "d":
                return String(rt.$W);
              case "dd":
                return St(_.weekdaysMin, rt.$W, Ct, 2);
              case "ddd":
                return St(_.weekdaysShort, rt.$W, Ct, 3);
              case "dddd":
                return Ct[rt.$W];
              case "H":
                return String(st);
              case "HH":
                return j.s(st, 2, "0");
              case "h":
                return wt(1);
              case "hh":
                return wt(2);
              case "a":
                return Et(st, gt, !0);
              case "A":
                return Et(st, gt, !1);
              case "m":
                return String(gt);
              case "mm":
                return j.s(gt, 2, "0");
              case "s":
                return String(rt.$s);
              case "ss":
                return j.s(rt.$s, 2, "0");
              case "SSS":
                return j.s(rt.$ms, 3, "0");
              case "Z":
                return K;
            }
            return null;
          })(Dt) || K.replace(":", "");
        }));
      }, v.utcOffset = function() {
        return 15 * -Math.round(this.$d.getTimezoneOffset() / 15);
      }, v.diff = function(O, rt, _) {
        var J, K = this, st = j.p(rt), gt = Y(O), yt = (gt.utcOffset() - this.utcOffset()) * o, Ct = this - gt, nt = function() {
          return j.m(K, gt);
        };
        switch (st) {
          case y:
            J = nt() / 12;
            break;
          case u:
            J = nt();
            break;
          case g:
            J = nt() / 3;
            break;
          case d:
            J = (Ct - yt) / 6048e5;
            break;
          case l:
            J = (Ct - yt) / 864e5;
            break;
          case c:
            J = Ct / a;
            break;
          case h:
            J = Ct / o;
            break;
          case n:
            J = Ct / i;
            break;
          default:
            J = Ct;
        }
        return _ ? J : j.a(J);
      }, v.daysInMonth = function() {
        return this.endOf(u).$D;
      }, v.$locale = function() {
        return M[this.$L];
      }, v.locale = function(O, rt) {
        if (!O) return this.$L;
        var _ = this.clone(), J = D(O, rt, !0);
        return J && (_.$L = J), _;
      }, v.clone = function() {
        return j.w(this.$d, this);
      }, v.toDate = function() {
        return new Date(this.valueOf());
      }, v.toJSON = function() {
        return this.isValid() ? this.toISOString() : null;
      }, v.toISOString = function() {
        return this.$d.toISOString();
      }, v.toString = function() {
        return this.$d.toUTCString();
      }, I;
    })(), G = N.prototype;
    return Y.prototype = G, [
      ["$ms", s],
      ["$s", n],
      ["$m", h],
      ["$H", c],
      ["$W", l],
      ["$M", u],
      ["$y", y],
      ["$D", m]
    ].forEach((function(I) {
      G[I[1]] = function(v) {
        return this.$g(v, I[0], I[1]);
      };
    })), Y.extend = function(I, v) {
      return I.$i || (I(v, N, Y), I.$i = !0), Y;
    }, Y.locale = D, Y.isDayjs = W, Y.unix = function(I) {
      return Y(1e3 * I);
    }, Y.en = M[F], Y.Ls = M, Y.p = {}, Y;
  }));
})), Yx = /* @__PURE__ */ Wx(Hx()), gr = {
  trace: 0,
  debug: 1,
  info: 2,
  warn: 3,
  error: 4,
  fatal: 5
}, et = {
  trace: /* @__PURE__ */ p((...e) => {
  }, "trace"),
  debug: /* @__PURE__ */ p((...e) => {
  }, "debug"),
  info: /* @__PURE__ */ p((...e) => {
  }, "info"),
  warn: /* @__PURE__ */ p((...e) => {
  }, "warn"),
  error: /* @__PURE__ */ p((...e) => {
  }, "error"),
  fatal: /* @__PURE__ */ p((...e) => {
  }, "fatal")
}, Fl = /* @__PURE__ */ p(function(e = "fatal") {
  let t = gr.fatal;
  typeof e == "string" ? e.toLowerCase() in gr && (t = gr[e]) : typeof e == "number" && (t = e), et.trace = () => {
  }, et.debug = () => {
  }, et.info = () => {
  }, et.warn = () => {
  }, et.error = () => {
  }, et.fatal = () => {
  }, t <= gr.fatal && (et.fatal = console.error ? console.error.bind(console, De("FATAL"), "color: orange") : console.log.bind(console, "\x1B[35m", De("FATAL"))), t <= gr.error && (et.error = console.error ? console.error.bind(console, De("ERROR"), "color: orange") : console.log.bind(console, "\x1B[31m", De("ERROR"))), t <= gr.warn && (et.warn = console.warn ? console.warn.bind(console, De("WARN"), "color: orange") : console.log.bind(console, "\x1B[33m", De("WARN"))), t <= gr.info && (et.info = console.info ? console.info.bind(console, De("INFO"), "color: lightblue") : console.log.bind(console, "\x1B[34m", De("INFO"))), t <= gr.debug && (et.debug = console.debug ? console.debug.bind(console, De("DEBUG"), "color: lightgreen") : console.log.bind(console, "\x1B[32m", De("DEBUG"))), t <= gr.trace && (et.trace = console.debug ? console.debug.bind(console, De("TRACE"), "color: lightgreen") : console.log.bind(console, "\x1B[32m", De("TRACE")));
}, "setLogLevel"), De = /* @__PURE__ */ p((e) => `%c${(0, Yx.default)().format("ss.SSS")} : ${e} : `, "format"), Ux = { value: () => {
} };
function jp() {
  for (var e = 0, t = arguments.length, r = {}, i; e < t; ++e) {
    if (!(i = arguments[e] + "") || i in r || /[\s.]/.test(i)) throw new Error("illegal type: " + i);
    r[i] = [];
  }
  return new ma(r);
}
function ma(e) {
  this._ = e;
}
function Gx(e, t) {
  return e.trim().split(/^|\s+/).map(function(r) {
    var i = "", o = r.indexOf(".");
    if (o >= 0 && (i = r.slice(o + 1), r = r.slice(0, o)), r && !t.hasOwnProperty(r)) throw new Error("unknown type: " + r);
    return {
      type: r,
      name: i
    };
  });
}
ma.prototype = jp.prototype = {
  constructor: ma,
  on: function(e, t) {
    var r = this._, i = Gx(e + "", r), o, a = -1, s = i.length;
    if (arguments.length < 2) {
      for (; ++a < s; ) if ((o = (e = i[a]).type) && (o = Vx(r[o], e.name))) return o;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++a < s; ) if (o = (e = i[a]).type) r[o] = mc(r[o], e.name, t);
    else if (t == null) for (o in r) r[o] = mc(r[o], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var r in t) e[r] = t[r].slice();
    return new ma(e);
  },
  call: function(e, t) {
    if ((o = arguments.length - 2) > 0) for (var r = new Array(o), i = 0, o, a; i < o; ++i) r[i] = arguments[i + 2];
    if (!this._.hasOwnProperty(e)) throw new Error("unknown type: " + e);
    for (a = this._[e], i = 0, o = a.length; i < o; ++i) a[i].value.apply(t, r);
  },
  apply: function(e, t, r) {
    if (!this._.hasOwnProperty(e)) throw new Error("unknown type: " + e);
    for (var i = this._[e], o = 0, a = i.length; o < a; ++o) i[o].value.apply(t, r);
  }
};
function Vx(e, t) {
  for (var r = 0, i = e.length, o; r < i; ++r) if ((o = e[r]).name === t) return o.value;
}
function mc(e, t, r) {
  for (var i = 0, o = e.length; i < o; ++i) if (e[i].name === t) {
    e[i] = Ux, e = e.slice(0, i).concat(e.slice(i + 1));
    break;
  }
  return r != null && e.push({
    name: t,
    value: r
  }), e;
}
var Xx = "http://www.w3.org/1999/xhtml", xc = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: Xx,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function os(e) {
  var t = e += "", r = t.indexOf(":");
  return r >= 0 && (t = e.slice(0, r)) !== "xmlns" && (e = e.slice(r + 1)), xc.hasOwnProperty(t) ? {
    space: xc[t],
    local: e
  } : e;
}
function Zx(e) {
  return function() {
    var t = this.ownerDocument, r = this.namespaceURI;
    return r === "http://www.w3.org/1999/xhtml" && t.documentElement.namespaceURI === "http://www.w3.org/1999/xhtml" ? t.createElement(e) : t.createElementNS(r, e);
  };
}
function Qx(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function Hp(e) {
  var t = os(e);
  return (t.local ? Qx : Zx)(t);
}
function Kx() {
}
function Ml(e) {
  return e == null ? Kx : function() {
    return this.querySelector(e);
  };
}
function Jx(e) {
  typeof e != "function" && (e = Ml(e));
  for (var t = this._groups, r = t.length, i = new Array(r), o = 0; o < r; ++o) for (var a = t[o], s = a.length, n = i[o] = new Array(s), h, c, l = 0; l < s; ++l) (h = a[l]) && (c = e.call(h, h.__data__, l, a)) && ("__data__" in h && (c.__data__ = h.__data__), n[l] = c);
  return new Ae(i, this._parents);
}
function tC(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function eC() {
  return [];
}
function Yp(e) {
  return e == null ? eC : function() {
    return this.querySelectorAll(e);
  };
}
function rC(e) {
  return function() {
    return tC(e.apply(this, arguments));
  };
}
function iC(e) {
  typeof e == "function" ? e = rC(e) : e = Yp(e);
  for (var t = this._groups, r = t.length, i = [], o = [], a = 0; a < r; ++a) for (var s = t[a], n = s.length, h, c = 0; c < n; ++c) (h = s[c]) && (i.push(e.call(h, h.__data__, c, s)), o.push(h));
  return new Ae(i, o);
}
function Up(e) {
  return function() {
    return this.matches(e);
  };
}
function Gp(e) {
  return function(t) {
    return t.matches(e);
  };
}
var oC = Array.prototype.find;
function aC(e) {
  return function() {
    return oC.call(this.children, e);
  };
}
function sC() {
  return this.firstElementChild;
}
function nC(e) {
  return this.select(e == null ? sC : aC(typeof e == "function" ? e : Gp(e)));
}
var lC = Array.prototype.filter;
function hC() {
  return Array.from(this.children);
}
function cC(e) {
  return function() {
    return lC.call(this.children, e);
  };
}
function dC(e) {
  return this.selectAll(e == null ? hC : cC(typeof e == "function" ? e : Gp(e)));
}
function uC(e) {
  typeof e != "function" && (e = Up(e));
  for (var t = this._groups, r = t.length, i = new Array(r), o = 0; o < r; ++o) for (var a = t[o], s = a.length, n = i[o] = [], h, c = 0; c < s; ++c) (h = a[c]) && e.call(h, h.__data__, c, a) && n.push(h);
  return new Ae(i, this._parents);
}
function Vp(e) {
  return new Array(e.length);
}
function pC() {
  return new Ae(this._enter || this._groups.map(Vp), this._parents);
}
function $a(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
$a.prototype = {
  constructor: $a,
  appendChild: function(e) {
    return this._parent.insertBefore(e, this._next);
  },
  insertBefore: function(e, t) {
    return this._parent.insertBefore(e, t);
  },
  querySelector: function(e) {
    return this._parent.querySelector(e);
  },
  querySelectorAll: function(e) {
    return this._parent.querySelectorAll(e);
  }
};
function gC(e) {
  return function() {
    return e;
  };
}
function fC(e, t, r, i, o, a) {
  for (var s = 0, n, h = t.length, c = a.length; s < c; ++s) (n = t[s]) ? (n.__data__ = a[s], i[s] = n) : r[s] = new $a(e, a[s]);
  for (; s < h; ++s) (n = t[s]) && (o[s] = n);
}
function yC(e, t, r, i, o, a, s) {
  var n, h, c = /* @__PURE__ */ new Map(), l = t.length, d = a.length, u = new Array(l), g;
  for (n = 0; n < l; ++n) (h = t[n]) && (u[n] = g = s.call(h, h.__data__, n, t) + "", c.has(g) ? o[n] = h : c.set(g, h));
  for (n = 0; n < d; ++n)
    g = s.call(e, a[n], n, a) + "", (h = c.get(g)) ? (i[n] = h, h.__data__ = a[n], c.delete(g)) : r[n] = new $a(e, a[n]);
  for (n = 0; n < l; ++n) (h = t[n]) && c.get(u[n]) === h && (o[n] = h);
}
function mC(e) {
  return e.__data__;
}
function xC(e, t) {
  if (!arguments.length) return Array.from(this, mC);
  var r = t ? yC : fC, i = this._parents, o = this._groups;
  typeof e != "function" && (e = gC(e));
  for (var a = o.length, s = new Array(a), n = new Array(a), h = new Array(a), c = 0; c < a; ++c) {
    var l = i[c], d = o[c], u = d.length, g = CC(e.call(l, l && l.__data__, c, i)), y = g.length, m = n[c] = new Array(y), x = s[c] = new Array(y);
    r(l, d, m, x, h[c] = new Array(u), g, t);
    for (var C = 0, w = 0, T, B; C < y; ++C) if (T = m[C]) {
      for (C >= w && (w = C + 1); !(B = x[w]) && ++w < y; ) ;
      T._next = B || null;
    }
  }
  return s = new Ae(s, i), s._enter = n, s._exit = h, s;
}
function CC(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function bC() {
  return new Ae(this._exit || this._groups.map(Vp), this._parents);
}
function kC(e, t, r) {
  var i = this.enter(), o = this, a = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (o = t(o), o && (o = o.selection())), r == null ? a.remove() : r(a), i && o ? i.merge(o).order() : o;
}
function wC(e) {
  for (var t = e.selection ? e.selection() : e, r = this._groups, i = t._groups, o = r.length, a = i.length, s = Math.min(o, a), n = new Array(o), h = 0; h < s; ++h) for (var c = r[h], l = i[h], d = c.length, u = n[h] = new Array(d), g, y = 0; y < d; ++y) (g = c[y] || l[y]) && (u[y] = g);
  for (; h < o; ++h) n[h] = r[h];
  return new Ae(n, this._parents);
}
function SC() {
  for (var e = this._groups, t = -1, r = e.length; ++t < r; ) for (var i = e[t], o = i.length - 1, a = i[o], s; --o >= 0; ) (s = i[o]) && (a && s.compareDocumentPosition(a) ^ 4 && a.parentNode.insertBefore(s, a), a = s);
  return this;
}
function TC(e) {
  e || (e = BC);
  function t(d, u) {
    return d && u ? e(d.__data__, u.__data__) : !d - !u;
  }
  for (var r = this._groups, i = r.length, o = new Array(i), a = 0; a < i; ++a) {
    for (var s = r[a], n = s.length, h = o[a] = new Array(n), c, l = 0; l < n; ++l) (c = s[l]) && (h[l] = c);
    h.sort(t);
  }
  return new Ae(o, this._parents).order();
}
function BC(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function $C() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function vC() {
  return Array.from(this);
}
function _C() {
  for (var e = this._groups, t = 0, r = e.length; t < r; ++t) for (var i = e[t], o = 0, a = i.length; o < a; ++o) {
    var s = i[o];
    if (s) return s;
  }
  return null;
}
function LC() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function FC() {
  return !this.node();
}
function MC(e) {
  for (var t = this._groups, r = 0, i = t.length; r < i; ++r) for (var o = t[r], a = 0, s = o.length, n; a < s; ++a) (n = o[a]) && e.call(n, n.__data__, a, o);
  return this;
}
function AC(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function EC(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function OC(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function IC(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function DC(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.removeAttribute(e) : this.setAttribute(e, r);
  };
}
function qC(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, r);
  };
}
function PC(e, t) {
  var r = os(e);
  if (arguments.length < 2) {
    var i = this.node();
    return r.local ? i.getAttributeNS(r.space, r.local) : i.getAttribute(r);
  }
  return this.each((t == null ? r.local ? EC : AC : typeof t == "function" ? r.local ? qC : DC : r.local ? IC : OC)(r, t));
}
function Xp(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function zC(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function NC(e, t, r) {
  return function() {
    this.style.setProperty(e, t, r);
  };
}
function RC(e, t, r) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, r);
  };
}
function WC(e, t, r) {
  return arguments.length > 1 ? this.each((t == null ? zC : typeof t == "function" ? RC : NC)(e, t, r ?? "")) : Ei(this.node(), e);
}
function Ei(e, t) {
  return e.style.getPropertyValue(t) || Xp(e).getComputedStyle(e, null).getPropertyValue(t);
}
function jC(e) {
  return function() {
    delete this[e];
  };
}
function HC(e, t) {
  return function() {
    this[e] = t;
  };
}
function YC(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? delete this[e] : this[e] = r;
  };
}
function UC(e, t) {
  return arguments.length > 1 ? this.each((t == null ? jC : typeof t == "function" ? YC : HC)(e, t)) : this.node()[e];
}
function Zp(e) {
  return e.trim().split(/^|\s+/);
}
function Al(e) {
  return e.classList || new Qp(e);
}
function Qp(e) {
  this._node = e, this._names = Zp(e.getAttribute("class") || "");
}
Qp.prototype = {
  add: function(e) {
    this._names.indexOf(e) < 0 && (this._names.push(e), this._node.setAttribute("class", this._names.join(" ")));
  },
  remove: function(e) {
    var t = this._names.indexOf(e);
    t >= 0 && (this._names.splice(t, 1), this._node.setAttribute("class", this._names.join(" ")));
  },
  contains: function(e) {
    return this._names.indexOf(e) >= 0;
  }
};
function Kp(e, t) {
  for (var r = Al(e), i = -1, o = t.length; ++i < o; ) r.add(t[i]);
}
function Jp(e, t) {
  for (var r = Al(e), i = -1, o = t.length; ++i < o; ) r.remove(t[i]);
}
function GC(e) {
  return function() {
    Kp(this, e);
  };
}
function VC(e) {
  return function() {
    Jp(this, e);
  };
}
function XC(e, t) {
  return function() {
    (t.apply(this, arguments) ? Kp : Jp)(this, e);
  };
}
function ZC(e, t) {
  var r = Zp(e + "");
  if (arguments.length < 2) {
    for (var i = Al(this.node()), o = -1, a = r.length; ++o < a; ) if (!i.contains(r[o])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? XC : t ? GC : VC)(r, t));
}
function QC() {
  this.textContent = "";
}
function KC(e) {
  return function() {
    this.textContent = e;
  };
}
function JC(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function tb(e) {
  return arguments.length ? this.each(e == null ? QC : (typeof e == "function" ? JC : KC)(e)) : this.node().textContent;
}
function eb() {
  this.innerHTML = "";
}
function rb(e) {
  return function() {
    this.innerHTML = e;
  };
}
function ib(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function ob(e) {
  return arguments.length ? this.each(e == null ? eb : (typeof e == "function" ? ib : rb)(e)) : this.node().innerHTML;
}
function ab() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function sb() {
  return this.each(ab);
}
function nb() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function lb() {
  return this.each(nb);
}
function hb(e) {
  var t = typeof e == "function" ? e : Hp(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function cb() {
  return null;
}
function db(e, t) {
  var r = typeof e == "function" ? e : Hp(e), i = t == null ? cb : typeof t == "function" ? t : Ml(t);
  return this.select(function() {
    return this.insertBefore(r.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function ub() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function pb() {
  return this.each(ub);
}
function gb() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function fb() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function yb(e) {
  return this.select(e ? fb : gb);
}
function mb(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function xb(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function Cb(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var r = "", i = t.indexOf(".");
    return i >= 0 && (r = t.slice(i + 1), t = t.slice(0, i)), {
      type: t,
      name: r
    };
  });
}
function bb(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var r = 0, i = -1, o = t.length, a; r < o; ++r) a = t[r], (!e.type || a.type === e.type) && a.name === e.name ? this.removeEventListener(a.type, a.listener, a.options) : t[++i] = a;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function kb(e, t, r) {
  return function() {
    var i = this.__on, o, a = xb(t);
    if (i) {
      for (var s = 0, n = i.length; s < n; ++s) if ((o = i[s]).type === e.type && o.name === e.name) {
        this.removeEventListener(o.type, o.listener, o.options), this.addEventListener(o.type, o.listener = a, o.options = r), o.value = t;
        return;
      }
    }
    this.addEventListener(e.type, a, r), o = {
      type: e.type,
      name: e.name,
      value: t,
      listener: a,
      options: r
    }, i ? i.push(o) : this.__on = [o];
  };
}
function wb(e, t, r) {
  var i = Cb(e + ""), o, a = i.length, s;
  if (arguments.length < 2) {
    var n = this.node().__on;
    if (n) {
      for (var h = 0, c = n.length, l; h < c; ++h) for (o = 0, l = n[h]; o < a; ++o) if ((s = i[o]).type === l.type && s.name === l.name) return l.value;
    }
    return;
  }
  for (n = t ? kb : bb, o = 0; o < a; ++o) this.each(n(i[o], t, r));
  return this;
}
function tg(e, t, r) {
  var i = Xp(e), o = i.CustomEvent;
  typeof o == "function" ? o = new o(t, r) : (o = i.document.createEvent("Event"), r ? (o.initEvent(t, r.bubbles, r.cancelable), o.detail = r.detail) : o.initEvent(t, !1, !1)), e.dispatchEvent(o);
}
function Sb(e, t) {
  return function() {
    return tg(this, e, t);
  };
}
function Tb(e, t) {
  return function() {
    return tg(this, e, t.apply(this, arguments));
  };
}
function Bb(e, t) {
  return this.each((typeof t == "function" ? Tb : Sb)(e, t));
}
function* $b() {
  for (var e = this._groups, t = 0, r = e.length; t < r; ++t) for (var i = e[t], o = 0, a = i.length, s; o < a; ++o) (s = i[o]) && (yield s);
}
var eg = [null];
function Ae(e, t) {
  this._groups = e, this._parents = t;
}
function Io() {
  return new Ae([[document.documentElement]], eg);
}
function vb() {
  return this;
}
Ae.prototype = Io.prototype = {
  constructor: Ae,
  select: Jx,
  selectAll: iC,
  selectChild: nC,
  selectChildren: dC,
  filter: uC,
  data: xC,
  enter: pC,
  exit: bC,
  join: kC,
  merge: wC,
  selection: vb,
  order: SC,
  sort: TC,
  call: $C,
  nodes: vC,
  node: _C,
  size: LC,
  empty: FC,
  each: MC,
  attr: PC,
  style: WC,
  property: UC,
  classed: ZC,
  text: tb,
  html: ob,
  raise: sb,
  lower: lb,
  append: hb,
  insert: db,
  remove: pb,
  clone: yb,
  datum: mb,
  on: wb,
  dispatch: Bb,
  [Symbol.iterator]: $b
};
function Ot(e) {
  return typeof e == "string" ? new Ae([[document.querySelector(e)]], [document.documentElement]) : new Ae([[e]], eg);
}
function El(e, t, r) {
  e.prototype = t.prototype = r, r.constructor = e;
}
function rg(e, t) {
  var r = Object.create(e.prototype);
  for (var i in t) r[i] = t[i];
  return r;
}
function Do() {
}
var $o = 0.7, va = 1 / $o, Li = "\\s*([+-]?\\d+)\\s*", vo = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", ar = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", _b = /^#([0-9a-f]{3,8})$/, Lb = new RegExp(`^rgb\\(${Li},${Li},${Li}\\)$`), Fb = new RegExp(`^rgb\\(${ar},${ar},${ar}\\)$`), Mb = new RegExp(`^rgba\\(${Li},${Li},${Li},${vo}\\)$`), Ab = new RegExp(`^rgba\\(${ar},${ar},${ar},${vo}\\)$`), Eb = new RegExp(`^hsl\\(${vo},${ar},${ar}\\)$`), Ob = new RegExp(`^hsla\\(${vo},${ar},${ar},${vo}\\)$`), Cc = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
};
El(Do, _o, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: bc,
  formatHex: bc,
  formatHex8: Ib,
  formatHsl: Db,
  formatRgb: kc,
  toString: kc
});
function bc() {
  return this.rgb().formatHex();
}
function Ib() {
  return this.rgb().formatHex8();
}
function Db() {
  return ig(this).formatHsl();
}
function kc() {
  return this.rgb().formatRgb();
}
function _o(e) {
  var t, r;
  return e = (e + "").trim().toLowerCase(), (t = _b.exec(e)) ? (r = t[1].length, t = parseInt(t[1], 16), r === 6 ? wc(t) : r === 3 ? new Be(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : r === 8 ? ea(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : r === 4 ? ea(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = Lb.exec(e)) ? new Be(t[1], t[2], t[3], 1) : (t = Fb.exec(e)) ? new Be(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = Mb.exec(e)) ? ea(t[1], t[2], t[3], t[4]) : (t = Ab.exec(e)) ? ea(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = Eb.exec(e)) ? Bc(t[1], t[2] / 100, t[3] / 100, 1) : (t = Ob.exec(e)) ? Bc(t[1], t[2] / 100, t[3] / 100, t[4]) : Cc.hasOwnProperty(e) ? wc(Cc[e]) : e === "transparent" ? new Be(NaN, NaN, NaN, 0) : null;
}
function wc(e) {
  return new Be(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function ea(e, t, r, i) {
  return i <= 0 && (e = t = r = NaN), new Be(e, t, r, i);
}
function qb(e) {
  return e instanceof Do || (e = _o(e)), e ? (e = e.rgb(), new Be(e.r, e.g, e.b, e.opacity)) : new Be();
}
function Hn(e, t, r, i) {
  return arguments.length === 1 ? qb(e) : new Be(e, t, r, i ?? 1);
}
function Be(e, t, r, i) {
  this.r = +e, this.g = +t, this.b = +r, this.opacity = +i;
}
El(Be, Hn, rg(Do, {
  brighter(e) {
    return e = e == null ? va : Math.pow(va, e), new Be(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? $o : Math.pow($o, e), new Be(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new Be(oi(this.r), oi(this.g), oi(this.b), _a(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: Sc,
  formatHex: Sc,
  formatHex8: Pb,
  formatRgb: Tc,
  toString: Tc
}));
function Sc() {
  return `#${ri(this.r)}${ri(this.g)}${ri(this.b)}`;
}
function Pb() {
  return `#${ri(this.r)}${ri(this.g)}${ri(this.b)}${ri((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Tc() {
  const e = _a(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${oi(this.r)}, ${oi(this.g)}, ${oi(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function _a(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function oi(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function ri(e) {
  return e = oi(e), (e < 16 ? "0" : "") + e.toString(16);
}
function Bc(e, t, r, i) {
  return i <= 0 ? e = t = r = NaN : r <= 0 || r >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new He(e, t, r, i);
}
function ig(e) {
  if (e instanceof He) return new He(e.h, e.s, e.l, e.opacity);
  if (e instanceof Do || (e = _o(e)), !e) return new He();
  if (e instanceof He) return e;
  e = e.rgb();
  var t = e.r / 255, r = e.g / 255, i = e.b / 255, o = Math.min(t, r, i), a = Math.max(t, r, i), s = NaN, n = a - o, h = (a + o) / 2;
  return n ? (t === a ? s = (r - i) / n + (r < i) * 6 : r === a ? s = (i - t) / n + 2 : s = (t - r) / n + 4, n /= h < 0.5 ? a + o : 2 - a - o, s *= 60) : n = h > 0 && h < 1 ? 0 : s, new He(s, n, h, e.opacity);
}
function zb(e, t, r, i) {
  return arguments.length === 1 ? ig(e) : new He(e, t, r, i ?? 1);
}
function He(e, t, r, i) {
  this.h = +e, this.s = +t, this.l = +r, this.opacity = +i;
}
El(He, zb, rg(Do, {
  brighter(e) {
    return e = e == null ? va : Math.pow(va, e), new He(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? $o : Math.pow($o, e), new He(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, r = this.l, i = r + (r < 0.5 ? r : 1 - r) * t, o = 2 * r - i;
    return new Be(Is(e >= 240 ? e - 240 : e + 120, o, i), Is(e, o, i), Is(e < 120 ? e + 240 : e - 120, o, i), this.opacity);
  },
  clamp() {
    return new He($c(this.h), ra(this.s), ra(this.l), _a(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = _a(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${$c(this.h)}, ${ra(this.s) * 100}%, ${ra(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function $c(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function ra(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Is(e, t, r) {
  return (e < 60 ? t + (r - t) * e / 60 : e < 180 ? r : e < 240 ? t + (r - t) * (240 - e) / 60 : t) * 255;
}
var Ol = (e) => () => e;
function og(e, t) {
  return function(r) {
    return e + r * t;
  };
}
function Nb(e, t, r) {
  return e = Math.pow(e, r), t = Math.pow(t, r) - e, r = 1 / r, function(i) {
    return Math.pow(e + i * t, r);
  };
}
function gL(e, t) {
  var r = t - e;
  return r ? og(e, r > 180 || r < -180 ? r - 360 * Math.round(r / 360) : r) : Ol(isNaN(e) ? t : e);
}
function Rb(e) {
  return (e = +e) == 1 ? ag : function(t, r) {
    return r - t ? Nb(t, r, e) : Ol(isNaN(t) ? r : t);
  };
}
function ag(e, t) {
  var r = t - e;
  return r ? og(e, r) : Ol(isNaN(e) ? t : e);
}
var vc = (function e(t) {
  var r = Rb(t);
  function i(o, a) {
    var s = r((o = Hn(o)).r, (a = Hn(a)).r), n = r(o.g, a.g), h = r(o.b, a.b), c = ag(o.opacity, a.opacity);
    return function(l) {
      return o.r = s(l), o.g = n(l), o.b = h(l), o.opacity = c(l), o + "";
    };
  }
  return i.gamma = e, i;
})(1);
function qr(e, t) {
  return e = +e, t = +t, function(r) {
    return e * (1 - r) + t * r;
  };
}
var Yn = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Ds = new RegExp(Yn.source, "g");
function Wb(e) {
  return function() {
    return e;
  };
}
function jb(e) {
  return function(t) {
    return e(t) + "";
  };
}
function Hb(e, t) {
  var r = Yn.lastIndex = Ds.lastIndex = 0, i, o, a, s = -1, n = [], h = [];
  for (e = e + "", t = t + ""; (i = Yn.exec(e)) && (o = Ds.exec(t)); )
    (a = o.index) > r && (a = t.slice(r, a), n[s] ? n[s] += a : n[++s] = a), (i = i[0]) === (o = o[0]) ? n[s] ? n[s] += o : n[++s] = o : (n[++s] = null, h.push({
      i: s,
      x: qr(i, o)
    })), r = Ds.lastIndex;
  return r < t.length && (a = t.slice(r), n[s] ? n[s] += a : n[++s] = a), n.length < 2 ? h[0] ? jb(h[0].x) : Wb(t) : (t = h.length, function(c) {
    for (var l = 0, d; l < t; ++l) n[(d = h[l]).i] = d.x(c);
    return n.join("");
  });
}
var _c = 180 / Math.PI, sg = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function ng(e, t, r, i, o, a) {
  var s, n, h;
  return (s = Math.sqrt(e * e + t * t)) && (e /= s, t /= s), (h = e * r + t * i) && (r -= e * h, i -= t * h), (n = Math.sqrt(r * r + i * i)) && (r /= n, i /= n, h /= n), e * i < t * r && (e = -e, t = -t, h = -h, s = -s), {
    translateX: o,
    translateY: a,
    rotate: Math.atan2(t, e) * _c,
    skewX: Math.atan(h) * _c,
    scaleX: s,
    scaleY: n
  };
}
var ia;
function Yb(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? sg : ng(t.a, t.b, t.c, t.d, t.e, t.f);
}
function Ub(e) {
  return e == null || (ia || (ia = document.createElementNS("http://www.w3.org/2000/svg", "g")), ia.setAttribute("transform", e), !(e = ia.transform.baseVal.consolidate())) ? sg : (e = e.matrix, ng(e.a, e.b, e.c, e.d, e.e, e.f));
}
function lg(e, t, r, i) {
  function o(c) {
    return c.length ? c.pop() + " " : "";
  }
  function a(c, l, d, u, g, y) {
    if (c !== d || l !== u) {
      var m = g.push("translate(", null, t, null, r);
      y.push({
        i: m - 4,
        x: qr(c, d)
      }, {
        i: m - 2,
        x: qr(l, u)
      });
    } else (d || u) && g.push("translate(" + d + t + u + r);
  }
  function s(c, l, d, u) {
    c !== l ? (c - l > 180 ? l += 360 : l - c > 180 && (c += 360), u.push({
      i: d.push(o(d) + "rotate(", null, i) - 2,
      x: qr(c, l)
    })) : l && d.push(o(d) + "rotate(" + l + i);
  }
  function n(c, l, d, u) {
    c !== l ? u.push({
      i: d.push(o(d) + "skewX(", null, i) - 2,
      x: qr(c, l)
    }) : l && d.push(o(d) + "skewX(" + l + i);
  }
  function h(c, l, d, u, g, y) {
    if (c !== d || l !== u) {
      var m = g.push(o(g) + "scale(", null, ",", null, ")");
      y.push({
        i: m - 4,
        x: qr(c, d)
      }, {
        i: m - 2,
        x: qr(l, u)
      });
    } else (d !== 1 || u !== 1) && g.push(o(g) + "scale(" + d + "," + u + ")");
  }
  return function(c, l) {
    var d = [], u = [];
    return c = e(c), l = e(l), a(c.translateX, c.translateY, l.translateX, l.translateY, d, u), s(c.rotate, l.rotate, d, u), n(c.skewX, l.skewX, d, u), h(c.scaleX, c.scaleY, l.scaleX, l.scaleY, d, u), c = l = null, function(g) {
      for (var y = -1, m = u.length, x; ++y < m; ) d[(x = u[y]).i] = x.x(g);
      return d.join("");
    };
  };
}
var Gb = lg(Yb, "px, ", "px)", "deg)"), Vb = lg(Ub, ", ", ")", ")"), Oi = 0, lo = 0, Xi = 0, hg = 1e3, La, ho, Fa = 0, si = 0, as = 0, Lo = typeof performance == "object" && performance.now ? performance : Date, cg = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function Il() {
  return si || (cg(Xb), si = Lo.now() + as);
}
function Xb() {
  si = 0;
}
function Ma() {
  this._call = this._time = this._next = null;
}
Ma.prototype = dg.prototype = {
  constructor: Ma,
  restart: function(e, t, r) {
    if (typeof e != "function") throw new TypeError("callback is not a function");
    r = (r == null ? Il() : +r) + (t == null ? 0 : +t), !this._next && ho !== this && (ho ? ho._next = this : La = this, ho = this), this._call = e, this._time = r, Un();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, Un());
  }
};
function dg(e, t, r) {
  var i = new Ma();
  return i.restart(e, t, r), i;
}
function Zb() {
  Il(), ++Oi;
  for (var e = La, t; e; )
    (t = si - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --Oi;
}
function Lc() {
  si = (Fa = Lo.now()) + as, Oi = lo = 0;
  try {
    Zb();
  } finally {
    Oi = 0, Kb(), si = 0;
  }
}
function Qb() {
  var e = Lo.now(), t = e - Fa;
  t > hg && (as -= t, Fa = e);
}
function Kb() {
  for (var e, t = La, r, i = 1 / 0; t; ) t._call ? (i > t._time && (i = t._time), e = t, t = t._next) : (r = t._next, t._next = null, t = e ? e._next = r : La = r);
  ho = e, Un(i);
}
function Un(e) {
  Oi || (lo && (lo = clearTimeout(lo)), e - si > 24 ? (e < 1 / 0 && (lo = setTimeout(Lc, e - Lo.now() - as)), Xi && (Xi = clearInterval(Xi))) : (Xi || (Fa = Lo.now(), Xi = setInterval(Qb, hg)), Oi = 1, cg(Lc)));
}
function Fc(e, t, r) {
  var i = new Ma();
  return t = t == null ? 0 : +t, i.restart((o) => {
    i.stop(), e(o + t);
  }, t, r), i;
}
var Jb = jp("start", "end", "cancel", "interrupt"), t1 = [];
function ss(e, t, r, i, o, a) {
  var s = e.__transition;
  if (!s) e.__transition = {};
  else if (r in s) return;
  e1(e, r, {
    name: t,
    index: i,
    group: o,
    on: Jb,
    tween: t1,
    time: a.time,
    delay: a.delay,
    duration: a.duration,
    ease: a.ease,
    timer: null,
    state: 0
  });
}
function Dl(e, t) {
  var r = Ge(e, t);
  if (r.state > 0) throw new Error("too late; already scheduled");
  return r;
}
function sr(e, t) {
  var r = Ge(e, t);
  if (r.state > 3) throw new Error("too late; already running");
  return r;
}
function Ge(e, t) {
  var r = e.__transition;
  if (!r || !(r = r[t])) throw new Error("transition not found");
  return r;
}
function e1(e, t, r) {
  var i = e.__transition, o;
  i[t] = r, r.timer = dg(a, 0, r.time);
  function a(c) {
    r.state = 1, r.timer.restart(s, r.delay, r.time), r.delay <= c && s(c - r.delay);
  }
  function s(c) {
    var l, d, u, g;
    if (r.state !== 1) return h();
    for (l in i)
      if (g = i[l], g.name === r.name) {
        if (g.state === 3) return Fc(s);
        g.state === 4 ? (g.state = 6, g.timer.stop(), g.on.call("interrupt", e, e.__data__, g.index, g.group), delete i[l]) : +l < t && (g.state = 6, g.timer.stop(), g.on.call("cancel", e, e.__data__, g.index, g.group), delete i[l]);
      }
    if (Fc(function() {
      r.state === 3 && (r.state = 4, r.timer.restart(n, r.delay, r.time), n(c));
    }), r.state = 2, r.on.call("start", e, e.__data__, r.index, r.group), r.state === 2) {
      for (r.state = 3, o = new Array(u = r.tween.length), l = 0, d = -1; l < u; ++l) (g = r.tween[l].value.call(e, e.__data__, r.index, r.group)) && (o[++d] = g);
      o.length = d + 1;
    }
  }
  function n(c) {
    for (var l = c < r.duration ? r.ease.call(null, c / r.duration) : (r.timer.restart(h), r.state = 5, 1), d = -1, u = o.length; ++d < u; ) o[d].call(e, l);
    r.state === 5 && (r.on.call("end", e, e.__data__, r.index, r.group), h());
  }
  function h() {
    r.state = 6, r.timer.stop(), delete i[t];
    for (var c in i) return;
    delete e.__transition;
  }
}
function r1(e, t) {
  var r = e.__transition, i, o, a = !0, s;
  if (r) {
    t = t == null ? null : t + "";
    for (s in r) {
      if ((i = r[s]).name !== t) {
        a = !1;
        continue;
      }
      o = i.state > 2 && i.state < 5, i.state = 6, i.timer.stop(), i.on.call(o ? "interrupt" : "cancel", e, e.__data__, i.index, i.group), delete r[s];
    }
    a && delete e.__transition;
  }
}
function i1(e) {
  return this.each(function() {
    r1(this, e);
  });
}
function o1(e, t) {
  var r, i;
  return function() {
    var o = sr(this, e), a = o.tween;
    if (a !== r) {
      i = r = a;
      for (var s = 0, n = i.length; s < n; ++s) if (i[s].name === t) {
        i = i.slice(), i.splice(s, 1);
        break;
      }
    }
    o.tween = i;
  };
}
function a1(e, t, r) {
  var i, o;
  if (typeof r != "function") throw new Error();
  return function() {
    var a = sr(this, e), s = a.tween;
    if (s !== i) {
      o = (i = s).slice();
      for (var n = {
        name: t,
        value: r
      }, h = 0, c = o.length; h < c; ++h) if (o[h].name === t) {
        o[h] = n;
        break;
      }
      h === c && o.push(n);
    }
    a.tween = o;
  };
}
function s1(e, t) {
  var r = this._id;
  if (e += "", arguments.length < 2) {
    for (var i = Ge(this.node(), r).tween, o = 0, a = i.length, s; o < a; ++o) if ((s = i[o]).name === e) return s.value;
    return null;
  }
  return this.each((t == null ? o1 : a1)(r, e, t));
}
function ql(e, t, r) {
  var i = e._id;
  return e.each(function() {
    var o = sr(this, i);
    (o.value || (o.value = {}))[t] = r.apply(this, arguments);
  }), function(o) {
    return Ge(o, i).value[t];
  };
}
function ug(e, t) {
  var r;
  return (typeof t == "number" ? qr : t instanceof _o ? vc : (r = _o(t)) ? (t = r, vc) : Hb)(e, t);
}
function n1(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function l1(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function h1(e, t, r) {
  var i, o = r + "", a;
  return function() {
    var s = this.getAttribute(e);
    return s === o ? null : s === i ? a : a = t(i = s, r);
  };
}
function c1(e, t, r) {
  var i, o = r + "", a;
  return function() {
    var s = this.getAttributeNS(e.space, e.local);
    return s === o ? null : s === i ? a : a = t(i = s, r);
  };
}
function d1(e, t, r) {
  var i, o, a;
  return function() {
    var s, n = r(this), h;
    return n == null ? void this.removeAttribute(e) : (s = this.getAttribute(e), h = n + "", s === h ? null : s === i && h === o ? a : (o = h, a = t(i = s, n)));
  };
}
function u1(e, t, r) {
  var i, o, a;
  return function() {
    var s, n = r(this), h;
    return n == null ? void this.removeAttributeNS(e.space, e.local) : (s = this.getAttributeNS(e.space, e.local), h = n + "", s === h ? null : s === i && h === o ? a : (o = h, a = t(i = s, n)));
  };
}
function p1(e, t) {
  var r = os(e), i = r === "transform" ? Vb : ug;
  return this.attrTween(e, typeof t == "function" ? (r.local ? u1 : d1)(r, i, ql(this, "attr." + e, t)) : t == null ? (r.local ? l1 : n1)(r) : (r.local ? c1 : h1)(r, i, t));
}
function g1(e, t) {
  return function(r) {
    this.setAttribute(e, t.call(this, r));
  };
}
function f1(e, t) {
  return function(r) {
    this.setAttributeNS(e.space, e.local, t.call(this, r));
  };
}
function y1(e, t) {
  var r, i;
  function o() {
    var a = t.apply(this, arguments);
    return a !== i && (r = (i = a) && f1(e, a)), r;
  }
  return o._value = t, o;
}
function m1(e, t) {
  var r, i;
  function o() {
    var a = t.apply(this, arguments);
    return a !== i && (r = (i = a) && g1(e, a)), r;
  }
  return o._value = t, o;
}
function x1(e, t) {
  var r = "attr." + e;
  if (arguments.length < 2) return (r = this.tween(r)) && r._value;
  if (t == null) return this.tween(r, null);
  if (typeof t != "function") throw new Error();
  var i = os(e);
  return this.tween(r, (i.local ? y1 : m1)(i, t));
}
function C1(e, t) {
  return function() {
    Dl(this, e).delay = +t.apply(this, arguments);
  };
}
function b1(e, t) {
  return t = +t, function() {
    Dl(this, e).delay = t;
  };
}
function k1(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? C1 : b1)(t, e)) : Ge(this.node(), t).delay;
}
function w1(e, t) {
  return function() {
    sr(this, e).duration = +t.apply(this, arguments);
  };
}
function S1(e, t) {
  return t = +t, function() {
    sr(this, e).duration = t;
  };
}
function T1(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? w1 : S1)(t, e)) : Ge(this.node(), t).duration;
}
function B1(e, t) {
  if (typeof t != "function") throw new Error();
  return function() {
    sr(this, e).ease = t;
  };
}
function $1(e) {
  var t = this._id;
  return arguments.length ? this.each(B1(t, e)) : Ge(this.node(), t).ease;
}
function v1(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    if (typeof r != "function") throw new Error();
    sr(this, e).ease = r;
  };
}
function _1(e) {
  if (typeof e != "function") throw new Error();
  return this.each(v1(this._id, e));
}
function L1(e) {
  typeof e != "function" && (e = Up(e));
  for (var t = this._groups, r = t.length, i = new Array(r), o = 0; o < r; ++o) for (var a = t[o], s = a.length, n = i[o] = [], h, c = 0; c < s; ++c) (h = a[c]) && e.call(h, h.__data__, c, a) && n.push(h);
  return new $r(i, this._parents, this._name, this._id);
}
function F1(e) {
  if (e._id !== this._id) throw new Error();
  for (var t = this._groups, r = e._groups, i = t.length, o = r.length, a = Math.min(i, o), s = new Array(i), n = 0; n < a; ++n) for (var h = t[n], c = r[n], l = h.length, d = s[n] = new Array(l), u, g = 0; g < l; ++g) (u = h[g] || c[g]) && (d[g] = u);
  for (; n < i; ++n) s[n] = t[n];
  return new $r(s, this._parents, this._name, this._id);
}
function M1(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var r = t.indexOf(".");
    return r >= 0 && (t = t.slice(0, r)), !t || t === "start";
  });
}
function A1(e, t, r) {
  var i, o, a = M1(t) ? Dl : sr;
  return function() {
    var s = a(this, e), n = s.on;
    n !== i && (o = (i = n).copy()).on(t, r), s.on = o;
  };
}
function E1(e, t) {
  var r = this._id;
  return arguments.length < 2 ? Ge(this.node(), r).on.on(e) : this.each(A1(r, e, t));
}
function O1(e) {
  return function() {
    var t = this.parentNode;
    for (var r in this.__transition) if (+r !== e) return;
    t && t.removeChild(this);
  };
}
function I1() {
  return this.on("end.remove", O1(this._id));
}
function D1(e) {
  var t = this._name, r = this._id;
  typeof e != "function" && (e = Ml(e));
  for (var i = this._groups, o = i.length, a = new Array(o), s = 0; s < o; ++s) for (var n = i[s], h = n.length, c = a[s] = new Array(h), l, d, u = 0; u < h; ++u) (l = n[u]) && (d = e.call(l, l.__data__, u, n)) && ("__data__" in l && (d.__data__ = l.__data__), c[u] = d, ss(c[u], t, r, u, c, Ge(l, r)));
  return new $r(a, this._parents, t, r);
}
function q1(e) {
  var t = this._name, r = this._id;
  typeof e != "function" && (e = Yp(e));
  for (var i = this._groups, o = i.length, a = [], s = [], n = 0; n < o; ++n) for (var h = i[n], c = h.length, l, d = 0; d < c; ++d) if (l = h[d]) {
    for (var u = e.call(l, l.__data__, d, h), g, y = Ge(l, r), m = 0, x = u.length; m < x; ++m) (g = u[m]) && ss(g, t, r, m, u, y);
    a.push(u), s.push(l);
  }
  return new $r(a, s, t, r);
}
var P1 = Io.prototype.constructor;
function z1() {
  return new P1(this._groups, this._parents);
}
function N1(e, t) {
  var r, i, o;
  return function() {
    var a = Ei(this, e), s = (this.style.removeProperty(e), Ei(this, e));
    return a === s ? null : a === r && s === i ? o : o = t(r = a, i = s);
  };
}
function pg(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function R1(e, t, r) {
  var i, o = r + "", a;
  return function() {
    var s = Ei(this, e);
    return s === o ? null : s === i ? a : a = t(i = s, r);
  };
}
function W1(e, t, r) {
  var i, o, a;
  return function() {
    var s = Ei(this, e), n = r(this), h = n + "";
    return n == null && (h = n = (this.style.removeProperty(e), Ei(this, e))), s === h ? null : s === i && h === o ? a : (o = h, a = t(i = s, n));
  };
}
function j1(e, t) {
  var r, i, o, a = "style." + t, s = "end." + a, n;
  return function() {
    var h = sr(this, e), c = h.on, l = h.value[a] == null ? n || (n = pg(t)) : void 0;
    (c !== r || o !== l) && (i = (r = c).copy()).on(s, o = l), h.on = i;
  };
}
function H1(e, t, r) {
  var i = (e += "") == "transform" ? Gb : ug;
  return t == null ? this.styleTween(e, N1(e, i)).on("end.style." + e, pg(e)) : typeof t == "function" ? this.styleTween(e, W1(e, i, ql(this, "style." + e, t))).each(j1(this._id, e)) : this.styleTween(e, R1(e, i, t), r).on("end.style." + e, null);
}
function Y1(e, t, r) {
  return function(i) {
    this.style.setProperty(e, t.call(this, i), r);
  };
}
function U1(e, t, r) {
  var i, o;
  function a() {
    var s = t.apply(this, arguments);
    return s !== o && (i = (o = s) && Y1(e, s, r)), i;
  }
  return a._value = t, a;
}
function G1(e, t, r) {
  var i = "style." + (e += "");
  if (arguments.length < 2) return (i = this.tween(i)) && i._value;
  if (t == null) return this.tween(i, null);
  if (typeof t != "function") throw new Error();
  return this.tween(i, U1(e, t, r ?? ""));
}
function V1(e) {
  return function() {
    this.textContent = e;
  };
}
function X1(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function Z1(e) {
  return this.tween("text", typeof e == "function" ? X1(ql(this, "text", e)) : V1(e == null ? "" : e + ""));
}
function Q1(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function K1(e) {
  var t, r;
  function i() {
    var o = e.apply(this, arguments);
    return o !== r && (t = (r = o) && Q1(o)), t;
  }
  return i._value = e, i;
}
function J1(e) {
  var t = "text";
  if (arguments.length < 1) return (t = this.tween(t)) && t._value;
  if (e == null) return this.tween(t, null);
  if (typeof e != "function") throw new Error();
  return this.tween(t, K1(e));
}
function tk() {
  for (var e = this._name, t = this._id, r = gg(), i = this._groups, o = i.length, a = 0; a < o; ++a) for (var s = i[a], n = s.length, h, c = 0; c < n; ++c) if (h = s[c]) {
    var l = Ge(h, t);
    ss(h, e, r, c, s, {
      time: l.time + l.delay + l.duration,
      delay: 0,
      duration: l.duration,
      ease: l.ease
    });
  }
  return new $r(i, this._parents, e, r);
}
function ek() {
  var e, t, r = this, i = r._id, o = r.size();
  return new Promise(function(a, s) {
    var n = { value: s }, h = { value: function() {
      --o === 0 && a();
    } };
    r.each(function() {
      var c = sr(this, i), l = c.on;
      l !== e && (t = (e = l).copy(), t._.cancel.push(n), t._.interrupt.push(n), t._.end.push(h)), c.on = t;
    }), o === 0 && a();
  });
}
var rk = 0;
function $r(e, t, r, i) {
  this._groups = e, this._parents = t, this._name = r, this._id = i;
}
function gg() {
  return ++rk;
}
var fr = Io.prototype;
$r.prototype = {
  constructor: $r,
  select: D1,
  selectAll: q1,
  selectChild: fr.selectChild,
  selectChildren: fr.selectChildren,
  filter: L1,
  merge: F1,
  selection: z1,
  transition: tk,
  call: fr.call,
  nodes: fr.nodes,
  node: fr.node,
  size: fr.size,
  empty: fr.empty,
  each: fr.each,
  on: E1,
  attr: p1,
  attrTween: x1,
  style: H1,
  styleTween: G1,
  text: Z1,
  textTween: J1,
  remove: I1,
  tween: s1,
  delay: k1,
  duration: T1,
  ease: $1,
  easeVarying: _1,
  end: ek,
  [Symbol.iterator]: fr[Symbol.iterator]
};
function ik(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var ok = {
  time: null,
  delay: 0,
  duration: 250,
  ease: ik
};
function ak(e, t) {
  for (var r; !(r = e.__transition) || !(r = r[t]); ) if (!(e = e.parentNode)) throw new Error(`transition ${t} not found`);
  return r;
}
function sk(e) {
  var t, r;
  e instanceof $r ? (t = e._id, e = e._name) : (t = gg(), (r = ok).time = Il(), e = e == null ? null : e + "");
  for (var i = this._groups, o = i.length, a = 0; a < o; ++a) for (var s = i[a], n = s.length, h, c = 0; c < n; ++c) (h = s[c]) && ss(h, e, t, c, s, r || ak(h, t));
  return new $r(i, this._parents, e, t);
}
Io.prototype.interrupt = i1;
Io.prototype.transition = sk;
function co(e, t, r) {
  this.k = e, this.x = t, this.y = r;
}
co.prototype = {
  constructor: co,
  scale: function(e) {
    return e === 1 ? this : new co(this.k * e, this.x, this.y);
  },
  translate: function(e, t) {
    return e === 0 & t === 0 ? this : new co(this.k, this.x + this.k * e, this.y + this.k * t);
  },
  apply: function(e) {
    return [e[0] * this.k + this.x, e[1] * this.k + this.y];
  },
  applyX: function(e) {
    return e * this.k + this.x;
  },
  applyY: function(e) {
    return e * this.k + this.y;
  },
  invert: function(e) {
    return [(e[0] - this.x) / this.k, (e[1] - this.y) / this.k];
  },
  invertX: function(e) {
    return (e - this.x) / this.k;
  },
  invertY: function(e) {
    return (e - this.y) / this.k;
  },
  rescaleX: function(e) {
    return e.copy().domain(e.range().map(this.invertX, this).map(e.invert, e));
  },
  rescaleY: function(e) {
    return e.copy().domain(e.range().map(this.invertY, this).map(e.invert, e));
  },
  toString: function() {
    return "translate(" + this.x + "," + this.y + ") scale(" + this.k + ")";
  }
};
co.prototype;
var xa = {
  min: {
    r: 0,
    g: 0,
    b: 0,
    s: 0,
    l: 0,
    a: 0
  },
  max: {
    r: 255,
    g: 255,
    b: 255,
    h: 360,
    s: 100,
    l: 100,
    a: 1
  },
  clamp: {
    r: (e) => e >= 255 ? 255 : e < 0 ? 0 : e,
    g: (e) => e >= 255 ? 255 : e < 0 ? 0 : e,
    b: (e) => e >= 255 ? 255 : e < 0 ? 0 : e,
    h: (e) => e % 360,
    s: (e) => e >= 100 ? 100 : e < 0 ? 0 : e,
    l: (e) => e >= 100 ? 100 : e < 0 ? 0 : e,
    a: (e) => e >= 1 ? 1 : e < 0 ? 0 : e
  },
  toLinear: (e) => {
    const t = e / 255;
    return e > 0.03928 ? Math.pow((t + 0.055) / 1.055, 2.4) : t / 12.92;
  },
  hue2rgb: (e, t, r) => (r < 0 && (r += 1), r > 1 && (r -= 1), r < 1 / 6 ? e + (t - e) * 6 * r : r < 0.5 ? t : r < 2 / 3 ? e + (t - e) * (2 / 3 - r) * 6 : e),
  hsl2rgb: ({ h: e, s: t, l: r }, i) => {
    if (!t) return r * 2.55;
    e /= 360, t /= 100, r /= 100;
    const o = r < 0.5 ? r * (1 + t) : r + t - r * t, a = 2 * r - o;
    switch (i) {
      case "r":
        return xa.hue2rgb(a, o, e + 1 / 3) * 255;
      case "g":
        return xa.hue2rgb(a, o, e) * 255;
      case "b":
        return xa.hue2rgb(a, o, e - 1 / 3) * 255;
    }
  },
  rgb2hsl: ({ r: e, g: t, b: r }, i) => {
    e /= 255, t /= 255, r /= 255;
    const o = Math.max(e, t, r), a = Math.min(e, t, r), s = (o + a) / 2;
    if (i === "l") return s * 100;
    if (o === a) return 0;
    const n = o - a, h = s > 0.5 ? n / (2 - o - a) : n / (o + a);
    if (i === "s") return h * 100;
    switch (o) {
      case e:
        return ((t - r) / n + (t < r ? 6 : 0)) * 60;
      case t:
        return ((r - e) / n + 2) * 60;
      case r:
        return ((e - t) / n + 4) * 60;
      default:
        return -1;
    }
  }
}, nk = {
  clamp: (e, t, r) => t > r ? Math.min(t, Math.max(r, e)) : Math.min(r, Math.max(t, e)),
  round: (e) => Math.round(e * 1e10) / 1e10
}, lk = { dec2hex: (e) => {
  const t = Math.round(e).toString(16);
  return t.length > 1 ? t : `0${t}`;
} }, At = {
  channel: xa,
  lang: nk,
  unit: lk
}, Dr = {};
for (let e = 0; e <= 255; e++) Dr[e] = At.unit.dec2hex(e);
var me = {
  ALL: 0,
  RGB: 1,
  HSL: 2
}, hk = class {
  constructor() {
    this.type = me.ALL;
  }
  get() {
    return this.type;
  }
  set(t) {
    if (this.type && this.type !== t) throw new Error("Cannot change both RGB and HSL channels at the same time");
    this.type = t;
  }
  reset() {
    this.type = me.ALL;
  }
  is(t) {
    return this.type === t;
  }
}, ck = class {
  constructor(t, r) {
    this.color = r, this.changed = !1, this.data = t, this.type = new hk();
  }
  set(t, r) {
    return this.color = r, this.changed = !1, this.data = t, this.type.type = me.ALL, this;
  }
  _ensureHSL() {
    const t = this.data, { h: r, s: i, l: o } = t;
    r === void 0 && (t.h = At.channel.rgb2hsl(t, "h")), i === void 0 && (t.s = At.channel.rgb2hsl(t, "s")), o === void 0 && (t.l = At.channel.rgb2hsl(t, "l"));
  }
  _ensureRGB() {
    const t = this.data, { r, g: i, b: o } = t;
    r === void 0 && (t.r = At.channel.hsl2rgb(t, "r")), i === void 0 && (t.g = At.channel.hsl2rgb(t, "g")), o === void 0 && (t.b = At.channel.hsl2rgb(t, "b"));
  }
  get r() {
    const t = this.data, r = t.r;
    return !this.type.is(me.HSL) && r !== void 0 ? r : (this._ensureHSL(), At.channel.hsl2rgb(t, "r"));
  }
  get g() {
    const t = this.data, r = t.g;
    return !this.type.is(me.HSL) && r !== void 0 ? r : (this._ensureHSL(), At.channel.hsl2rgb(t, "g"));
  }
  get b() {
    const t = this.data, r = t.b;
    return !this.type.is(me.HSL) && r !== void 0 ? r : (this._ensureHSL(), At.channel.hsl2rgb(t, "b"));
  }
  get h() {
    const t = this.data, r = t.h;
    return !this.type.is(me.RGB) && r !== void 0 ? r : (this._ensureRGB(), At.channel.rgb2hsl(t, "h"));
  }
  get s() {
    const t = this.data, r = t.s;
    return !this.type.is(me.RGB) && r !== void 0 ? r : (this._ensureRGB(), At.channel.rgb2hsl(t, "s"));
  }
  get l() {
    const t = this.data, r = t.l;
    return !this.type.is(me.RGB) && r !== void 0 ? r : (this._ensureRGB(), At.channel.rgb2hsl(t, "l"));
  }
  get a() {
    return this.data.a;
  }
  set r(t) {
    this.type.set(me.RGB), this.changed = !0, this.data.r = t;
  }
  set g(t) {
    this.type.set(me.RGB), this.changed = !0, this.data.g = t;
  }
  set b(t) {
    this.type.set(me.RGB), this.changed = !0, this.data.b = t;
  }
  set h(t) {
    this.type.set(me.HSL), this.changed = !0, this.data.h = t;
  }
  set s(t) {
    this.type.set(me.HSL), this.changed = !0, this.data.s = t;
  }
  set l(t) {
    this.type.set(me.HSL), this.changed = !0, this.data.l = t;
  }
  set a(t) {
    this.changed = !0, this.data.a = t;
  }
}, ns = new ck({
  r: 0,
  g: 0,
  b: 0,
  a: 0
}, "transparent"), Fi = {
  re: /^#((?:[a-f0-9]{2}){2,4}|[a-f0-9]{3})$/i,
  parse: (e) => {
    if (e.charCodeAt(0) !== 35) return;
    const t = e.match(Fi.re);
    if (!t) return;
    const r = t[1], i = parseInt(r, 16), o = r.length, a = o % 4 === 0, s = o > 4, n = s ? 1 : 17, h = s ? 8 : 4, c = a ? 0 : -1, l = s ? 255 : 15;
    return ns.set({
      r: (i >> h * (c + 3) & l) * n,
      g: (i >> h * (c + 2) & l) * n,
      b: (i >> h * (c + 1) & l) * n,
      a: a ? (i & l) * n / 255 : 1
    }, e);
  },
  stringify: (e) => {
    const { r: t, g: r, b: i, a: o } = e;
    return o < 1 ? `#${Dr[Math.round(t)]}${Dr[Math.round(r)]}${Dr[Math.round(i)]}${Dr[Math.round(o * 255)]}` : `#${Dr[Math.round(t)]}${Dr[Math.round(r)]}${Dr[Math.round(i)]}`;
  }
}, ii = {
  re: /^hsla?\(\s*?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e-?\d+)?(?:deg|grad|rad|turn)?)\s*?(?:,|\s)\s*?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e-?\d+)?%)\s*?(?:,|\s)\s*?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e-?\d+)?%)(?:\s*?(?:,|\/)\s*?\+?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e-?\d+)?(%)?))?\s*?\)$/i,
  hueRe: /^(.+?)(deg|grad|rad|turn)$/i,
  _hue2deg: (e) => {
    const t = e.match(ii.hueRe);
    if (t) {
      const [, r, i] = t;
      switch (i) {
        case "grad":
          return At.channel.clamp.h(parseFloat(r) * 0.9);
        case "rad":
          return At.channel.clamp.h(parseFloat(r) * 180 / Math.PI);
        case "turn":
          return At.channel.clamp.h(parseFloat(r) * 360);
      }
    }
    return At.channel.clamp.h(parseFloat(e));
  },
  parse: (e) => {
    const t = e.charCodeAt(0);
    if (t !== 104 && t !== 72) return;
    const r = e.match(ii.re);
    if (!r) return;
    const [, i, o, a, s, n] = r;
    return ns.set({
      h: ii._hue2deg(i),
      s: At.channel.clamp.s(parseFloat(o)),
      l: At.channel.clamp.l(parseFloat(a)),
      a: s ? At.channel.clamp.a(n ? parseFloat(s) / 100 : parseFloat(s)) : 1
    }, e);
  },
  stringify: (e) => {
    const { h: t, s: r, l: i, a: o } = e;
    return o < 1 ? `hsla(${At.lang.round(t)}, ${At.lang.round(r)}%, ${At.lang.round(i)}%, ${o})` : `hsl(${At.lang.round(t)}, ${At.lang.round(r)}%, ${At.lang.round(i)}%)`;
  }
}, Co = {
  colors: {
    aliceblue: "#f0f8ff",
    antiquewhite: "#faebd7",
    aqua: "#00ffff",
    aquamarine: "#7fffd4",
    azure: "#f0ffff",
    beige: "#f5f5dc",
    bisque: "#ffe4c4",
    black: "#000000",
    blanchedalmond: "#ffebcd",
    blue: "#0000ff",
    blueviolet: "#8a2be2",
    brown: "#a52a2a",
    burlywood: "#deb887",
    cadetblue: "#5f9ea0",
    chartreuse: "#7fff00",
    chocolate: "#d2691e",
    coral: "#ff7f50",
    cornflowerblue: "#6495ed",
    cornsilk: "#fff8dc",
    crimson: "#dc143c",
    cyanaqua: "#00ffff",
    darkblue: "#00008b",
    darkcyan: "#008b8b",
    darkgoldenrod: "#b8860b",
    darkgray: "#a9a9a9",
    darkgreen: "#006400",
    darkgrey: "#a9a9a9",
    darkkhaki: "#bdb76b",
    darkmagenta: "#8b008b",
    darkolivegreen: "#556b2f",
    darkorange: "#ff8c00",
    darkorchid: "#9932cc",
    darkred: "#8b0000",
    darksalmon: "#e9967a",
    darkseagreen: "#8fbc8f",
    darkslateblue: "#483d8b",
    darkslategray: "#2f4f4f",
    darkslategrey: "#2f4f4f",
    darkturquoise: "#00ced1",
    darkviolet: "#9400d3",
    deeppink: "#ff1493",
    deepskyblue: "#00bfff",
    dimgray: "#696969",
    dimgrey: "#696969",
    dodgerblue: "#1e90ff",
    firebrick: "#b22222",
    floralwhite: "#fffaf0",
    forestgreen: "#228b22",
    fuchsia: "#ff00ff",
    gainsboro: "#dcdcdc",
    ghostwhite: "#f8f8ff",
    gold: "#ffd700",
    goldenrod: "#daa520",
    gray: "#808080",
    green: "#008000",
    greenyellow: "#adff2f",
    grey: "#808080",
    honeydew: "#f0fff0",
    hotpink: "#ff69b4",
    indianred: "#cd5c5c",
    indigo: "#4b0082",
    ivory: "#fffff0",
    khaki: "#f0e68c",
    lavender: "#e6e6fa",
    lavenderblush: "#fff0f5",
    lawngreen: "#7cfc00",
    lemonchiffon: "#fffacd",
    lightblue: "#add8e6",
    lightcoral: "#f08080",
    lightcyan: "#e0ffff",
    lightgoldenrodyellow: "#fafad2",
    lightgray: "#d3d3d3",
    lightgreen: "#90ee90",
    lightgrey: "#d3d3d3",
    lightpink: "#ffb6c1",
    lightsalmon: "#ffa07a",
    lightseagreen: "#20b2aa",
    lightskyblue: "#87cefa",
    lightslategray: "#778899",
    lightslategrey: "#778899",
    lightsteelblue: "#b0c4de",
    lightyellow: "#ffffe0",
    lime: "#00ff00",
    limegreen: "#32cd32",
    linen: "#faf0e6",
    magenta: "#ff00ff",
    maroon: "#800000",
    mediumaquamarine: "#66cdaa",
    mediumblue: "#0000cd",
    mediumorchid: "#ba55d3",
    mediumpurple: "#9370db",
    mediumseagreen: "#3cb371",
    mediumslateblue: "#7b68ee",
    mediumspringgreen: "#00fa9a",
    mediumturquoise: "#48d1cc",
    mediumvioletred: "#c71585",
    midnightblue: "#191970",
    mintcream: "#f5fffa",
    mistyrose: "#ffe4e1",
    moccasin: "#ffe4b5",
    navajowhite: "#ffdead",
    navy: "#000080",
    oldlace: "#fdf5e6",
    olive: "#808000",
    olivedrab: "#6b8e23",
    orange: "#ffa500",
    orangered: "#ff4500",
    orchid: "#da70d6",
    palegoldenrod: "#eee8aa",
    palegreen: "#98fb98",
    paleturquoise: "#afeeee",
    palevioletred: "#db7093",
    papayawhip: "#ffefd5",
    peachpuff: "#ffdab9",
    peru: "#cd853f",
    pink: "#ffc0cb",
    plum: "#dda0dd",
    powderblue: "#b0e0e6",
    purple: "#800080",
    rebeccapurple: "#663399",
    red: "#ff0000",
    rosybrown: "#bc8f8f",
    royalblue: "#4169e1",
    saddlebrown: "#8b4513",
    salmon: "#fa8072",
    sandybrown: "#f4a460",
    seagreen: "#2e8b57",
    seashell: "#fff5ee",
    sienna: "#a0522d",
    silver: "#c0c0c0",
    skyblue: "#87ceeb",
    slateblue: "#6a5acd",
    slategray: "#708090",
    slategrey: "#708090",
    snow: "#fffafa",
    springgreen: "#00ff7f",
    tan: "#d2b48c",
    teal: "#008080",
    thistle: "#d8bfd8",
    transparent: "#00000000",
    turquoise: "#40e0d0",
    violet: "#ee82ee",
    wheat: "#f5deb3",
    white: "#ffffff",
    whitesmoke: "#f5f5f5",
    yellow: "#ffff00",
    yellowgreen: "#9acd32"
  },
  parse: (e) => {
    e = e.toLowerCase();
    const t = Co.colors[e];
    if (t)
      return Fi.parse(t);
  },
  stringify: (e) => {
    const t = Fi.stringify(e);
    for (const r in Co.colors) if (Co.colors[r] === t) return r;
  }
}, uo = {
  re: /^rgba?\(\s*?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e\d+)?(%?))\s*?(?:,|\s)\s*?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e\d+)?(%?))\s*?(?:,|\s)\s*?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e\d+)?(%?))(?:\s*?(?:,|\/)\s*?\+?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e\d+)?(%?)))?\s*?\)$/i,
  parse: (e) => {
    const t = e.charCodeAt(0);
    if (t !== 114 && t !== 82) return;
    const r = e.match(uo.re);
    if (!r) return;
    const [, i, o, a, s, n, h, c, l] = r;
    return ns.set({
      r: At.channel.clamp.r(o ? parseFloat(i) * 2.55 : parseFloat(i)),
      g: At.channel.clamp.g(s ? parseFloat(a) * 2.55 : parseFloat(a)),
      b: At.channel.clamp.b(h ? parseFloat(n) * 2.55 : parseFloat(n)),
      a: c ? At.channel.clamp.a(l ? parseFloat(c) / 100 : parseFloat(c)) : 1
    }, e);
  },
  stringify: (e) => {
    const { r: t, g: r, b: i, a: o } = e;
    return o < 1 ? `rgba(${At.lang.round(t)}, ${At.lang.round(r)}, ${At.lang.round(i)}, ${At.lang.round(o)})` : `rgb(${At.lang.round(t)}, ${At.lang.round(r)}, ${At.lang.round(i)})`;
  }
}, Ue = {
  format: {
    keyword: Co,
    hex: Fi,
    rgb: uo,
    rgba: uo,
    hsl: ii,
    hsla: ii
  },
  parse: (e) => {
    if (typeof e != "string") return e;
    const t = Fi.parse(e) || uo.parse(e) || ii.parse(e) || Co.parse(e);
    if (t) return t;
    throw new Error(`Unsupported color format: "${e}"`);
  },
  stringify: (e) => !e.changed && e.color ? e.color : e.type.is(me.HSL) || e.data.r === void 0 ? ii.stringify(e) : e.a < 1 || !Number.isInteger(e.r) || !Number.isInteger(e.g) || !Number.isInteger(e.b) ? uo.stringify(e) : Fi.stringify(e)
}, fg = (e, t) => {
  const r = Ue.parse(e);
  for (const i in t) r[i] = At.channel.clamp[i](t[i]);
  return Ue.stringify(r);
}, Nr = (e, t, r = 0, i = 1) => {
  if (typeof e != "number") return fg(e, { a: t });
  const o = ns.set({
    r: At.channel.clamp.r(e),
    g: At.channel.clamp.g(t),
    b: At.channel.clamp.b(r),
    a: At.channel.clamp.a(i)
  });
  return Ue.stringify(o);
}, dk = (e) => {
  const { r: t, g: r, b: i } = Ue.parse(e), o = 0.2126 * At.channel.toLinear(t) + 0.7152 * At.channel.toLinear(r) + 0.0722 * At.channel.toLinear(i);
  return At.lang.round(o);
}, uk = (e) => dk(e) >= 0.5, $e = (e) => !uk(e), yg = (e, t, r) => {
  const i = Ue.parse(e), o = i[t], a = At.channel.clamp[t](o + r);
  return o !== a && (i[t] = a), Ue.stringify(i);
}, R = (e, t) => yg(e, "l", t), H = (e, t) => yg(e, "l", -t), S = (e, t) => {
  const r = Ue.parse(e), i = {};
  for (const o in t)
    t[o] && (i[o] = r[o] + t[o]);
  return fg(e, i);
}, pk = (e, t, r = 50) => {
  const { r: i, g: o, b: a, a: s } = Ue.parse(e), { r: n, g: h, b: c, a: l } = Ue.parse(t), d = r / 100, u = d * 2 - 1, g = s - l, y = ((u * g === -1 ? u : (u + g) / (1 + u * g)) + 1) / 2, m = 1 - y, x = i * y + n * m, C = o * y + h * m, w = a * y + c * m, T = s * d + l * (1 - d);
  return Nr(x, C, w, T);
}, E = (e, t = 100) => {
  const r = Ue.parse(e);
  return r.r = 255 - r.r, r.g = 255 - r.g, r.b = 255 - r.b, pk(r, e, t);
};
function Mc(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, i = Array(t); r < t; r++) i[r] = e[r];
  return i;
}
function gk(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (Array.isArray(e) && (r == null || r === (typeof Symbol < "u" && [][Symbol.iterator]) || r === []["@@iterator"])) return e;
  if (r != null) {
    var i, o, a, s, n = [], h = !0, c = !1;
    try {
      if (a = (r = r.call(e)).next, t !== 0) for (; !(h = (i = a.call(r)).done) && (n.push(i.value), n.length !== t); h = !0) ;
    } catch (l) {
      c = !0, o = l;
    } finally {
      try {
        if (!h && r.return != null && (s = r.return(), Object(s) !== s)) return;
      } finally {
        if (c) throw o;
      }
    }
    return n;
  }
}
function fk() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function yk(e, t) {
  return gk(e, t) || mk(e, t) || fk();
}
function mk(e, t) {
  if (e) {
    if (typeof e == "string") return Mc(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Mc(e, t) : void 0;
  }
}
var mg = Object.entries, xk = Object.keys, Ac = Object.setPrototypeOf, Ck = Object.isFrozen, xg = Object.getPrototypeOf, Cg = Object.getOwnPropertyDescriptor, oe = Object.freeze, Zt = Object.seal, Pr = Object.create, bg = typeof Reflect < "u" && Reflect, Aa = bg.apply, Gn = bg.construct;
oe || (oe = function(e) {
  return e;
});
Zt || (Zt = function(e) {
  return e;
});
Aa || (Aa = function(e, t) {
  for (var r = arguments.length, i = new Array(r > 2 ? r - 2 : 0), o = 2; o < r; o++) i[o - 2] = arguments[o];
  return e.apply(t, i);
});
Gn || (Gn = function(e) {
  for (var t = arguments.length, r = new Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++) r[i - 1] = arguments[i];
  return new e(...r);
});
var be = Gt(Array.prototype.forEach), bk = Gt(Array.prototype.lastIndexOf), Ec = Gt(Array.prototype.pop), Zi = Gt(Array.prototype.push), Oc = Gt(Array.prototype.slice), kk = Gt(Array.prototype.splice), Mi = Array.isArray, qs = Pl(Set), Ps = Gt(Set.prototype.add), Qi = Gt(Set.prototype.has), wk = Gt(Set.prototype.delete), Sk = Pl(Map), Ic = Gt(Map.prototype.get), Dc = Gt(Map.prototype.set), yr = Gt(String.prototype.toLowerCase), zs = Gt(String.prototype.toString), Tk = Gt(String.prototype.match), Ki = Gt(String.prototype.replace), Ns = Gt(String.prototype.indexOf), Bk = Gt(String.prototype.trim), $k = Gt(Number.prototype.toString), vk = Gt(Boolean.prototype.toString), qc = typeof BigInt > "u" ? null : Gt(BigInt.prototype.toString), Pc = typeof Symbol > "u" ? null : Gt(Symbol.prototype.toString), xe = Gt(Object.prototype.hasOwnProperty), Ji = Gt(Object.prototype.toString), _k = RegExp.prototype.test, te = function(e, t) {
  return e instanceof RegExp && (e.lastIndex = 0), Aa(_k, e, [t]);
}, Je = Pl(TypeError);
function Gt(e) {
  return function(t) {
    for (var r = arguments.length, i = new Array(r > 1 ? r - 1 : 0), o = 1; o < r; o++) i[o - 1] = arguments[o];
    return Aa(e, t, i);
  };
}
function Pl(e) {
  return function() {
    for (var t = arguments.length, r = new Array(t), i = 0; i < t; i++) r[i] = arguments[i];
    return Gn(e, r);
  };
}
function Pt(e, t) {
  let r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : yr;
  if (Ac && Ac(e, null), !Mi(t)) return e;
  let i = t.length;
  for (; i--; ) {
    let o = t[i];
    if (typeof o == "string") {
      const a = r(o);
      a !== o && (Ck(t) || (t[i] = a), o = a);
    }
    e[o] = !0;
  }
  return e;
}
function Lk(e) {
  for (let t = 0; t < e.length; t++) xe(e, t) || (e[t] = null);
  return e;
}
function Ea(e) {
  const t = Pr(null);
  for (const i of mg(e)) {
    var r = yk(i, 2);
    const o = r[0], a = r[1];
    xe(e, o) && (Mi(a) ? t[o] = Lk(a) : a && typeof a == "object" && a.constructor === Object ? t[o] = Ea(a) : t[o] = a);
  }
  return t;
}
function po(e) {
  const t = Pr(null), r = xk(e);
  let i = r.length;
  for (; i--; ) t[r[i]] = e[r[i]];
  return t;
}
function Fk(e) {
  switch (typeof e) {
    case "string":
      return e;
    case "number":
      return $k(e);
    case "boolean":
      return vk(e);
    case "bigint":
      return qc ? qc(e) : "0";
    case "symbol":
      return Pc ? Pc(e) : "Symbol()";
    case "undefined":
      return Ji(e);
    case "function":
    case "object": {
      if (e === null) return Ji(e);
      const t = e, r = qe(t, "toString");
      if (typeof r == "function") {
        const i = r(t);
        return typeof i == "string" ? i : Ji(i);
      }
      return Ji(e);
    }
    default:
      return Ji(e);
  }
}
function qe(e, t) {
  for (; e !== null; ) {
    const i = Cg(e, t);
    if (i) {
      if (i.get) return Gt(i.get);
      if (typeof i.value == "function") return Gt(i.value);
    }
    e = xg(e);
  }
  function r() {
    return null;
  }
  return r;
}
function Mk(e, t) {
  for (; e !== null; ) {
    const r = Cg(e, t);
    if (r) return r.get ? Gt(r.get) : null;
    e = xg(e);
  }
  return null;
}
function Ak(e) {
  if (!e) return !1;
  try {
    return te(e, ""), !0;
  } catch {
    return !1;
  }
}
var zc = oe([
  "a",
  "abbr",
  "acronym",
  "address",
  "area",
  "article",
  "aside",
  "audio",
  "b",
  "bdi",
  "bdo",
  "big",
  "blink",
  "blockquote",
  "body",
  "br",
  "button",
  "canvas",
  "caption",
  "center",
  "cite",
  "code",
  "col",
  "colgroup",
  "content",
  "data",
  "datalist",
  "dd",
  "decorator",
  "del",
  "details",
  "dfn",
  "dialog",
  "dir",
  "div",
  "dl",
  "dt",
  "element",
  "em",
  "fieldset",
  "figcaption",
  "figure",
  "font",
  "footer",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hgroup",
  "hr",
  "html",
  "i",
  "img",
  "input",
  "ins",
  "kbd",
  "label",
  "legend",
  "li",
  "main",
  "map",
  "mark",
  "marquee",
  "menu",
  "menuitem",
  "meter",
  "nav",
  "nobr",
  "ol",
  "optgroup",
  "option",
  "output",
  "p",
  "picture",
  "pre",
  "progress",
  "q",
  "rp",
  "rt",
  "ruby",
  "s",
  "samp",
  "search",
  "section",
  "select",
  "shadow",
  "slot",
  "small",
  "source",
  "spacer",
  "span",
  "strike",
  "strong",
  "style",
  "sub",
  "summary",
  "sup",
  "table",
  "tbody",
  "td",
  "template",
  "textarea",
  "tfoot",
  "th",
  "thead",
  "time",
  "tr",
  "track",
  "tt",
  "u",
  "ul",
  "var",
  "video",
  "wbr"
]), Rs = oe([
  "svg",
  "a",
  "altglyph",
  "altglyphdef",
  "altglyphitem",
  "animatecolor",
  "animatemotion",
  "animatetransform",
  "circle",
  "clippath",
  "defs",
  "desc",
  "ellipse",
  "filter",
  "font",
  "g",
  "glyph",
  "glyphref",
  "hkern",
  "image",
  "line",
  "lineargradient",
  "marker",
  "mask",
  "metadata",
  "mpath",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "radialgradient",
  "rect",
  "stop",
  "style",
  "switch",
  "symbol",
  "text",
  "textpath",
  "title",
  "tref",
  "tspan",
  "view",
  "vkern"
]), Ws = oe([
  "feBlend",
  "feColorMatrix",
  "feComponentTransfer",
  "feComposite",
  "feConvolveMatrix",
  "feDiffuseLighting",
  "feDisplacementMap",
  "feDistantLight",
  "feDropShadow",
  "feFlood",
  "feFuncA",
  "feFuncB",
  "feFuncG",
  "feFuncR",
  "feGaussianBlur",
  "feImage",
  "feMerge",
  "feMergeNode",
  "feMorphology",
  "feOffset",
  "fePointLight",
  "feSpecularLighting",
  "feSpotLight",
  "feTile",
  "feTurbulence"
]), Ek = oe([
  "animate",
  "color-profile",
  "cursor",
  "discard",
  "font-face",
  "font-face-format",
  "font-face-name",
  "font-face-src",
  "font-face-uri",
  "foreignobject",
  "hatch",
  "hatchpath",
  "mesh",
  "meshgradient",
  "meshpatch",
  "meshrow",
  "missing-glyph",
  "script",
  "set",
  "solidcolor",
  "unknown",
  "use"
]), js = oe([
  "math",
  "menclose",
  "merror",
  "mfenced",
  "mfrac",
  "mglyph",
  "mi",
  "mlabeledtr",
  "mmultiscripts",
  "mn",
  "mo",
  "mover",
  "mpadded",
  "mphantom",
  "mroot",
  "mrow",
  "ms",
  "mspace",
  "msqrt",
  "mstyle",
  "msub",
  "msup",
  "msubsup",
  "mtable",
  "mtd",
  "mtext",
  "mtr",
  "munder",
  "munderover",
  "mprescripts"
]), Ok = oe([
  "maction",
  "maligngroup",
  "malignmark",
  "mlongdiv",
  "mscarries",
  "mscarry",
  "msgroup",
  "mstack",
  "msline",
  "msrow",
  "semantics",
  "annotation",
  "annotation-xml",
  "mprescripts",
  "none"
]), Nc = oe(["#text"]), Rc = oe([
  "accept",
  "action",
  "align",
  "alt",
  "autocapitalize",
  "autocomplete",
  "autopictureinpicture",
  "autoplay",
  "background",
  "bgcolor",
  "border",
  "capture",
  "cellpadding",
  "cellspacing",
  "checked",
  "cite",
  "class",
  "clear",
  "color",
  "cols",
  "colspan",
  "command",
  "commandfor",
  "controls",
  "controlslist",
  "coords",
  "crossorigin",
  "datetime",
  "decoding",
  "default",
  "dir",
  "disabled",
  "disablepictureinpicture",
  "disableremoteplayback",
  "download",
  "draggable",
  "enctype",
  "enterkeyhint",
  "exportparts",
  "face",
  "for",
  "headers",
  "height",
  "hidden",
  "high",
  "href",
  "hreflang",
  "id",
  "inert",
  "inputmode",
  "integrity",
  "ismap",
  "kind",
  "label",
  "lang",
  "list",
  "loading",
  "loop",
  "low",
  "max",
  "maxlength",
  "media",
  "method",
  "min",
  "minlength",
  "multiple",
  "muted",
  "name",
  "nonce",
  "noshade",
  "novalidate",
  "nowrap",
  "open",
  "optimum",
  "part",
  "pattern",
  "placeholder",
  "playsinline",
  "popover",
  "popovertarget",
  "popovertargetaction",
  "poster",
  "preload",
  "pubdate",
  "radiogroup",
  "readonly",
  "rel",
  "required",
  "rev",
  "reversed",
  "role",
  "rows",
  "rowspan",
  "spellcheck",
  "scope",
  "selected",
  "shape",
  "size",
  "sizes",
  "slot",
  "span",
  "srclang",
  "start",
  "src",
  "srcset",
  "step",
  "style",
  "summary",
  "tabindex",
  "title",
  "translate",
  "type",
  "usemap",
  "valign",
  "value",
  "width",
  "wrap",
  "xmlns"
]), Hs = oe([
  "accent-height",
  "accumulate",
  "additive",
  "alignment-baseline",
  "amplitude",
  "ascent",
  "attributename",
  "attributetype",
  "azimuth",
  "basefrequency",
  "baseline-shift",
  "begin",
  "bias",
  "by",
  "class",
  "clip",
  "clippathunits",
  "clip-path",
  "clip-rule",
  "color",
  "color-interpolation",
  "color-interpolation-filters",
  "color-profile",
  "color-rendering",
  "cx",
  "cy",
  "d",
  "dx",
  "dy",
  "diffuseconstant",
  "direction",
  "display",
  "divisor",
  "dominant-baseline",
  "dur",
  "edgemode",
  "elevation",
  "end",
  "exponent",
  "fill",
  "fill-opacity",
  "fill-rule",
  "filter",
  "filterunits",
  "flood-color",
  "flood-opacity",
  "font-family",
  "font-size",
  "font-size-adjust",
  "font-stretch",
  "font-style",
  "font-variant",
  "font-weight",
  "fx",
  "fy",
  "g1",
  "g2",
  "glyph-name",
  "glyphref",
  "gradientunits",
  "gradienttransform",
  "height",
  "href",
  "id",
  "image-rendering",
  "in",
  "in2",
  "intercept",
  "k",
  "k1",
  "k2",
  "k3",
  "k4",
  "kerning",
  "keypoints",
  "keysplines",
  "keytimes",
  "lang",
  "lengthadjust",
  "letter-spacing",
  "kernelmatrix",
  "kernelunitlength",
  "lighting-color",
  "local",
  "marker-end",
  "marker-mid",
  "marker-start",
  "markerheight",
  "markerunits",
  "markerwidth",
  "maskcontentunits",
  "maskunits",
  "max",
  "mask",
  "mask-type",
  "media",
  "method",
  "mode",
  "min",
  "name",
  "numoctaves",
  "offset",
  "operator",
  "opacity",
  "order",
  "orient",
  "orientation",
  "origin",
  "overflow",
  "paint-order",
  "path",
  "pathlength",
  "patterncontentunits",
  "patterntransform",
  "patternunits",
  "pointer-events",
  "points",
  "preservealpha",
  "preserveaspectratio",
  "primitiveunits",
  "r",
  "rx",
  "ry",
  "radius",
  "refx",
  "refy",
  "repeatcount",
  "repeatdur",
  "restart",
  "result",
  "rotate",
  "scale",
  "seed",
  "shape-rendering",
  "slope",
  "specularconstant",
  "specularexponent",
  "spreadmethod",
  "startoffset",
  "stddeviation",
  "stitchtiles",
  "stop-color",
  "stop-opacity",
  "stroke-dasharray",
  "stroke-dashoffset",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
  "stroke-opacity",
  "stroke",
  "stroke-width",
  "style",
  "surfacescale",
  "systemlanguage",
  "tabindex",
  "tablevalues",
  "targetx",
  "targety",
  "transform",
  "transform-origin",
  "text-anchor",
  "text-decoration",
  "text-orientation",
  "text-rendering",
  "textlength",
  "type",
  "u1",
  "u2",
  "unicode",
  "values",
  "vector-effect",
  "viewbox",
  "visibility",
  "version",
  "vert-adv-y",
  "vert-origin-x",
  "vert-origin-y",
  "width",
  "word-spacing",
  "wrap",
  "writing-mode",
  "xchannelselector",
  "ychannelselector",
  "x",
  "x1",
  "x2",
  "xmlns",
  "y",
  "y1",
  "y2",
  "z",
  "zoomandpan"
]), Wc = oe([
  "accent",
  "accentunder",
  "align",
  "bevelled",
  "close",
  "columnalign",
  "columnlines",
  "columnspacing",
  "columnspan",
  "denomalign",
  "depth",
  "dir",
  "display",
  "displaystyle",
  "encoding",
  "fence",
  "frame",
  "height",
  "href",
  "id",
  "largeop",
  "length",
  "linethickness",
  "lquote",
  "lspace",
  "mathbackground",
  "mathcolor",
  "mathsize",
  "mathvariant",
  "maxsize",
  "minsize",
  "movablelimits",
  "notation",
  "numalign",
  "open",
  "rowalign",
  "rowlines",
  "rowspacing",
  "rowspan",
  "rspace",
  "rquote",
  "scriptlevel",
  "scriptminsize",
  "scriptsizemultiplier",
  "selection",
  "separator",
  "separators",
  "stretchy",
  "subscriptshift",
  "supscriptshift",
  "symmetric",
  "voffset",
  "width",
  "xmlns"
]), oa = oe([
  "xlink:href",
  "xml:id",
  "xlink:title",
  "xml:space",
  "xmlns:xlink"
]), Ik = Zt(/{{[\w\W]*|^[\w\W]*}}/g), Dk = Zt(/<%[\w\W]*|^[\w\W]*%>/g), qk = Zt(/\${[\w\W]*/g), jc = Zt(/{{|}}|\${|<%|%>/), Pk = Zt(/[^\t\n\f\r ]/), Hc = Zt(/\u0000/g), zk = Zt(/^data-[\-\w.\u00B7-\uFFFF]+$/), Nk = Zt(/^aria-[\-\w]+$/), Yc = Zt(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), Rk = Zt(/^(?:\w+script|data):/i), Wk = Zt(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), jk = Zt(/^html$/i), Hk = Zt(/^[a-z][.\w]*(-[.\w]+)+$/i), Ys = Zt(/<[/\w!]/g), Yk = Zt(/<[/\w]/g), Uk = Zt(/<[/\w]|^-?>|--!?>|<!-$/g), Gk = Zt(/<\/no(script|embed|frames)/i), Uc = Zt(/\/>/i), Vk = Zt(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), Xk = Zt(/^[\r\n\t ]+/), Ut = {
  element: 1,
  text: 3,
  processingInstruction: 7,
  comment: 8,
  document: 9,
  documentFragment: 11
}, Zk = oe(Pt({}, [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
])), Qk = oe(Pt({}, ["textarea", "title"])), Kk = oe(Pt({}, [
  "area",
  "base",
  "basefont",
  "bgsound",
  "br",
  "col",
  "embed",
  "frame",
  "hr",
  "img",
  "input",
  "keygen",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr"
])), Jk = function() {
  return typeof window > "u" ? null : window;
}, t2 = function(e, t) {
  if (typeof e != "object" || typeof e.createPolicy != "function") return null;
  let r = null;
  const i = "data-tt-policy-suffix";
  t && t.hasAttribute(i) && (r = t.getAttribute(i));
  const o = "dompurify" + (r ? "#" + r : "");
  try {
    return e.createPolicy(o, {
      createHTML(a) {
        return a;
      },
      createScriptURL(a) {
        return a;
      }
    });
  } catch {
    return console.warn("TrustedTypes policy " + o + " could not be created."), null;
  }
}, Gc = function() {
  return {
    afterSanitizeAttributes: [],
    afterSanitizeElements: [],
    afterSanitizeShadowDOM: [],
    beforeSanitizeAttributes: [],
    beforeSanitizeElements: [],
    beforeSanitizeShadowDOM: [],
    uponSanitizeAttribute: [],
    uponSanitizeElement: [],
    uponSanitizeShadowNode: []
  };
}, Or = function(e, t, r, i) {
  return xe(e, t) && Mi(e[t]) ? Pt(i.base ? po(i.base) : {}, e[t], i.transform) : r;
}, Us = function(e, t, r) {
  const i = xe(e, t) ? e[t] : void 0;
  return i && typeof i == "object" ? Ea(i) : r;
};
function kg() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : Jk();
  const t = (k) => kg(k);
  if (t.version = "3.5.1", t.removed = [], !e || !e.document || e.document.nodeType !== Ut.document || !e.Element)
    return t.isSupported = !1, t;
  let r = e.document;
  const i = r, o = i.currentScript, a = e.HTMLTemplateElement, s = e.Node, n = e.Element, h = e.NodeFilter, c = e.DOMParser, l = e.MutationObserver, d = e.trustedTypes, u = n.prototype, g = qe(u, "remove"), y = qe(u, "removeChild"), m = qe(u, "removeAttributeNode"), x = qe(u, "nextSibling"), C = qe(u, "childNodes"), w = qe(u, "parentNode"), T = qe(u, "shadowRoot"), B = qe(u, "attributes"), $ = s && s.prototype ? qe(s.prototype, "nodeType") : null, F = s && s.prototype ? qe(s.prototype, "nodeName") : null, M = s && s.prototype ? qe(s.prototype, "ownerDocument") : null, L = function(k) {
    return $ ? $(k) : k.nodeType;
  }, W = function(k) {
    return F ? F(k) : k.nodeName;
  }, D = Mk(u, "namespaceURI"), Y = function(k) {
    return D ? D(k) : k.namespaceURI;
  }, j = function(k) {
    return L(k) === Ut.element ? B(k) : null;
  };
  if (typeof a == "function") {
    const k = r.createElement("template");
    k.content && k.content.ownerDocument && (r = k.content.ownerDocument);
  }
  let N, G = "", I, v = !1, O = 0;
  const rt = function() {
    if (O > 0) throw Je('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  }, _ = function(k) {
    rt(), O++;
    try {
      return N.createHTML(k);
    } finally {
      O--;
    }
  }, J = function(k) {
    return N && Q ? _(k) : k;
  }, K = function(k) {
    rt(), O++;
    try {
      return N.createScriptURL(k);
    } finally {
      O--;
    }
  }, st = function() {
    return v || (I = t2(d, o), v = !0), I;
  }, gt = r, yt = gt.implementation, Ct = gt.createNodeIterator, nt = gt.createDocumentFragment, ft = gt.getElementsByTagName, St = i.importNode;
  let wt = Gc();
  t.isSupported = typeof mg == "function" && typeof w == "function" && yt && yt.createHTMLDocument !== void 0;
  const Et = Ik, Dt = Dk, jt = qk, he = zk, ve = Nk, Vr = Rk, Xr = Wk, Re = Hk;
  let dr = Yc, zt = null;
  const Xe = Pt({}, [
    ...zc,
    ...Rs,
    ...Ws,
    ...js,
    ...Nc
  ]);
  let Nt = null;
  const ur = Pt({}, [
    ...Rc,
    ...Hs,
    ...Wc,
    ...oa
  ]);
  let ce = null, pe = null, Mr = null;
  const ge = Object.seal(Pr(null, {
    tagCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    },
    attributeCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    }
  }));
  let Ar = !0, pr = !0, f = !1, q = !0, X = !1, Z = !0, V = !1, b = !1, z = null, U = null, it = !1, ot = !1, at = !1, Q = !1, lt = !0, kt = !1;
  const Tt = "user-content-";
  let Bt = !0, Mt = !1, _t = null, Se = null, Ie = !1, _e = null;
  const Qh = Pt({}, [
    "annotation-xml",
    "audio",
    "colgroup",
    "desc",
    "foreignobject",
    "head",
    "iframe",
    "math",
    "mi",
    "mn",
    "mo",
    "ms",
    "mtext",
    "noembed",
    "noframes",
    "noscript",
    "plaintext",
    "script",
    "selectedcontent",
    "style",
    "svg",
    "template",
    "thead",
    "title",
    "video",
    "xmp"
  ]);
  let Kh = null;
  const Jh = Pt({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let tc = null;
  const ec = Pt({}, [
    "alt",
    "class",
    "for",
    "id",
    "label",
    "name",
    "pattern",
    "placeholder",
    "role",
    "summary",
    "title",
    "value",
    "style",
    "xmlns"
  ]), Go = "http://www.w3.org/1998/Math/MathML", Vo = "http://www.w3.org/2000/svg", We = "http://www.w3.org/1999/xhtml";
  let pi = We, Ss = !1, rc = null;
  const ox = Pt({}, [
    Go,
    Vo,
    We
  ], zs), ax = oe(Pt({}, [
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]));
  let Ts = null;
  const sx = oe(Pt({}, ["annotation-xml"]));
  let Bs = null;
  const nx = oe(Pr(null)), lx = Pt({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let gi = null;
  const hx = ["application/xhtml+xml", "text/html"], cx = "text/html";
  let Qt = null, Hi = null, Xo = null;
  const dx = r.createElement("form"), ic = function(k) {
    return k instanceof RegExp || k instanceof Function;
  }, Zo = function() {
    let k = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    (!k || typeof k != "object") && (k = {}), k = Ea(k), gi = hx.indexOf(k.PARSER_MEDIA_TYPE) === -1 ? cx : k.PARSER_MEDIA_TYPE, Qt = gi === "application/xhtml+xml" ? zs : yr, zt = Or(k, "ALLOWED_TAGS", Xe, { transform: Qt }), Nt = Or(k, "ALLOWED_ATTR", ur, { transform: Qt }), rc = Or(k, "ALLOWED_NAMESPACES", ox, { transform: zs }), tc = Or(k, "ADD_URI_SAFE_ATTR", ec, {
      transform: Qt,
      base: ec
    }), Kh = Or(k, "ADD_DATA_URI_TAGS", Jh, {
      transform: Qt,
      base: Jh
    }), _e = Or(k, "FORBID_CONTENTS", Qh, { transform: Qt }), pe = Or(k, "FORBID_TAGS", Pr(null), { transform: Qt }), Mr = Or(k, "FORBID_ATTR", Pr(null), { transform: Qt }), Ie = xe(k, "USE_PROFILES") ? k.USE_PROFILES && typeof k.USE_PROFILES == "object" ? Ea(k.USE_PROFILES) : k.USE_PROFILES : !1, Ar = k.ALLOW_ARIA_ATTR !== !1, pr = k.ALLOW_DATA_ATTR !== !1, f = k.ALLOW_UNKNOWN_PROTOCOLS || !1, q = k.ALLOW_SELF_CLOSE_IN_ATTR !== !1, X = k.SAFE_FOR_TEMPLATES || !1, Z = k.SAFE_FOR_XML !== !1, V = k.WHOLE_DOCUMENT || !1, ot = k.RETURN_DOM || !1, at = k.RETURN_DOM_FRAGMENT || !1, Q = k.RETURN_TRUSTED_TYPE || !1, it = k.FORCE_BODY || !1, lt = k.SANITIZE_DOM !== !1, kt = k.SANITIZE_NAMED_PROPS || !1, Bt = k.KEEP_CONTENT !== !1, Mt = k.IN_PLACE || !1, dr = Ak(k.ALLOWED_URI_REGEXP) ? k.ALLOWED_URI_REGEXP : Yc, pi = typeof k.NAMESPACE == "string" ? k.NAMESPACE : We, Ts = Us(k, "MATHML_TEXT_INTEGRATION_POINTS", ax), Bs = Us(k, "HTML_INTEGRATION_POINTS", sx);
    const A = Us(k, "CUSTOM_ELEMENT_HANDLING", nx);
    if (ce = Pr(null), xe(A, "tagNameCheck") && ic(A.tagNameCheck) && (ce.tagNameCheck = A.tagNameCheck), xe(A, "attributeNameCheck") && ic(A.attributeNameCheck) && (ce.attributeNameCheck = A.attributeNameCheck), xe(A, "allowCustomizedBuiltInElements") && typeof A.allowCustomizedBuiltInElements == "boolean" && (ce.allowCustomizedBuiltInElements = A.allowCustomizedBuiltInElements), Zt(ce), X && (pr = !1), at && (ot = !0), Ie && ((xe(k, "ALLOWED_TAGS") || xe(k, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), zt = Pt({}, Nc), Nt = Pr(null), Ie.html === !0 && (Pt(zt, zc), Pt(Nt, Rc)), Ie.svg === !0 && (Pt(zt, Rs), Pt(Nt, Hs), Pt(Nt, oa)), Ie.svgFilters === !0 && (Pt(zt, Ws), Pt(Nt, Hs), Pt(Nt, oa)), Ie.mathMl === !0 && (Pt(zt, js), Pt(Nt, Wc), Pt(Nt, oa))), ge.tagCheck = null, ge.attributeCheck = null, xe(k, "ADD_TAGS") && (typeof k.ADD_TAGS == "function" ? ge.tagCheck = k.ADD_TAGS : Mi(k.ADD_TAGS) && (zt === Xe && (zt = po(zt)), Pt(zt, k.ADD_TAGS, Qt))), xe(k, "ADD_ATTR") && (typeof k.ADD_ATTR == "function" ? ge.attributeCheck = k.ADD_ATTR : Mi(k.ADD_ATTR) && (Nt === ur && (Nt = po(Nt)), Pt(Nt, k.ADD_ATTR, Qt))), xe(k, "ADD_FORBID_CONTENTS") && Mi(k.ADD_FORBID_CONTENTS) && (_e === Qh && (_e = po(_e)), Pt(_e, k.ADD_FORBID_CONTENTS, Qt)), Bt && (zt["#text"] = !0), V && Pt(zt, [
      "html",
      "head",
      "body"
    ]), zt.table && (zt.tbody = !0, delete pe.tbody), k.TRUSTED_TYPES_POLICY) {
      if (typeof k.TRUSTED_TYPES_POLICY.createHTML != "function") throw Je('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof k.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw Je('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const P = N;
      N = k.TRUSTED_TYPES_POLICY;
      try {
        G = _("");
      } catch (tt) {
        throw N = P, tt;
      }
    } else k.TRUSTED_TYPES_POLICY === null ? (N = void 0, G = "") : (N === void 0 && (N = st()), N && typeof G == "string" && (G = _("")));
    Hi = oe(k);
  }, oc = Pt({}, [
    ...Rs,
    ...Ws,
    ...Ek
  ]), ac = Pt({}, [...js, ...Ok]), ux = function(k, A, P) {
    return A === We ? k === "svg" : A === Go ? k === "svg" && (P === "annotation-xml" || Ts[P]) : !!oc[k];
  }, px = function(k, A, P) {
    return A === We ? k === "math" : A === Vo ? k === "math" && Bs[P] : !!ac[k];
  }, gx = function(k, A, P) {
    return A === Vo && !Bs[P] || A === Go && !Ts[P] ? !1 : !ac[k] && (lx[k] || !oc[k]);
  }, fx = function(k) {
    const A = Y(k), P = yr(W(k)), tt = w(k);
    let mt = pi, $t = "template";
    return tt && L(tt) === Ut.element && (mt = Y(tt), $t = yr(W(tt))), rc[A] ? A === Vo ? ux(P, mt, $t) : A === Go ? px(P, mt, $t) : A === We ? gx(P, mt, $t) : gi === "application/xhtml+xml" : !1;
  }, Zr = function(k) {
    Zi(t.removed, { element: k }), hc(k);
    try {
      w(k).removeChild(k);
    } catch {
      if (g(k), !w(k)) throw Je("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    }
  }, sc = function(k, A, P) {
    try {
      m(k, A);
    } catch {
      try {
        k.removeAttribute(P);
      } catch {
      }
    }
  }, yx = function(k) {
    Yi(k);
    const A = C(k);
    A && be(Oc(A), (P) => {
      try {
        y(k, P);
      } catch {
      }
    }), L(k) === Ut.element && $s(k, !1);
  }, fi = function(k, A, P) {
    if (!P) try {
      P = A.getAttributeNode(k);
    } catch {
      P = null;
    }
    if (Zi(t.removed, {
      attribute: P || null,
      from: A
    }), P) sc(A, P, k);
    else try {
      A.removeAttribute(k);
    } catch {
    }
    if (k === "is")
      if (ot || at) try {
        Zr(A);
      } catch {
      }
      else try {
        A.setAttribute(k, "");
      } catch {
      }
  }, $s = function(k, A) {
    const P = B(k);
    if (P)
      for (let tt = P.length - 1; tt >= 0; --tt) {
        const mt = P[tt], $t = mt && mt.name;
        typeof $t == "string" && !(A && Nt[Qt($t)]) && sc(k, mt, $t);
      }
  }, vs = function(k, A) {
    let P = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
    const tt = [k];
    for (; tt.length > 0; ) {
      const mt = tt.pop();
      if (A(mt) === !1) continue;
      if (P && L(mt) === Ut.element) {
        const vt = T(mt);
        yi(vt) && tt.push(vt);
      }
      const $t = C(mt);
      if ($t) for (let vt = $t.length - 1; vt >= 0; --vt) tt.push($t[vt]);
    }
  }, Yi = function(k) {
    vs(k, (A) => {
      L(A) === Ut.element && $s(A, !0);
    });
  }, _s = function(k) {
    const A = [];
    return vs(k, (P) => {
      A.push(P);
    }, !0), A;
  }, mx = function(k) {
    let A = null;
    return l && be(k, (P) => {
      L(P) === Ut.element && Qt(W(P)) === "selectedcontent" && (A = A || new l(() => {
      }), A.observe(P, { childList: !0 }));
    }), A;
  }, xx = function(k) {
    be(k.takeRecords(), (A) => {
      be(A.addedNodes, Yi), be(A.removedNodes, Yi);
    }), k.disconnect();
  }, Cx = function(k, A) {
    const P = qs();
    be(_s(k), (tt) => {
      L(tt) === Ut.element && Ps(P, tt);
    }), be(A, (tt) => {
      L(tt) === Ut.element && !Qi(P, tt) && $s(tt, !0);
    });
  }, nc = function(k, A) {
    let P = !1;
    return be(t.removed, (tt) => {
      tt.element && (P = P || tt.element === k, Yi(tt.element));
    }), Cx(k, A), P;
  }, Ls = function(k, A) {
    yx(k), nc(k, A);
  }, lc = 8, bx = function(k, A) {
    const P = _t;
    let tt = null;
    const mt = () => (tt || (tt = qs(), be(A, ($t) => {
      Ps(tt, $t);
    })), tt);
    for (let $t = 0; ; $t++) {
      const vt = _s(k), Yt = [k];
      let Er = !1;
      if (be(vt, (Qe) => {
        L(Qe) === Ut.documentFragment ? Zi(Yt, Qe) : !Er && !Qi(P, Qe) && (Er = Qi(mt(), Qe));
      }), !Er) return;
      if ($t >= lc) throw Je("the tree kept changing during in-place sanitization; refusing to return it");
      be(Yt, (Qe, Ke) => {
        kx(Qe, Ke > 0, k, mt());
      });
    }
  }, kx = function(k, A, P, tt) {
    const mt = Qo(k);
    let $t;
    for (; $t = mt.nextNode(); )
      !Qi(tt, $t) || Qi(_t, $t) || (A && Ze(wt.uponSanitizeShadowNode, $t, null), As($t, P));
  }, wx = function(k) {
    if (!_t) return;
    Ps(_t, k);
    const A = Ic(Se, k);
    if (A !== void 0) {
      if (A >= lc) throw Je("the tree kept changing during in-place sanitization; refusing to return it");
      Dc(Se, k, A + 1);
    }
  }, hc = function(k) {
    _t && (wk(_t, k), Ic(Se, k) === void 0 && Dc(Se, k, 0));
  }, cc = function(k, A) {
    return Z ? k === "patchsrc" ? !0 : k === "for" && A !== "label" && A !== "output" : !1;
  }, Sx = function(k) {
    Z && vs(k, (A) => {
      const P = L(A);
      if (P === Ut.processingInstruction || P === Ut.comment && te(Yk, A.data)) {
        try {
          g(A);
        } catch {
        }
        return !1;
      }
      if (P === Ut.element) {
        const tt = A, mt = Qt(W(A));
        try {
          tt.hasAttribute && tt.hasAttribute("patchsrc") && tt.removeAttribute("patchsrc"), tt.hasAttribute && tt.hasAttribute("for") && cc("for", mt) && tt.removeAttribute("for");
        } catch {
        }
      }
      return !0;
    });
  }, dc = function(k) {
    let A = null, P = null;
    if (it) k = "<remove></remove>" + k;
    else {
      const $t = Tk(k, Xk);
      P = $t && $t[0];
    }
    gi === "application/xhtml+xml" && pi === We && (k = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + k + "</body></html>");
    const tt = N ? _(k) : k;
    if (pi === We) try {
      A = new c().parseFromString(tt, gi);
    } catch {
    }
    if (!A || !A.documentElement) {
      A = yt.createDocument(pi, "template", null);
      try {
        A.documentElement.innerHTML = Ss ? G : tt;
      } catch {
      }
    }
    const mt = A.body || A.documentElement;
    return k && P && mt.insertBefore(r.createTextNode(P), mt.childNodes[0] || null), pi === We ? ft.call(A, V ? "html" : "body")[0] : V ? A.documentElement : mt;
  }, Qo = function(k) {
    let A = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
    const P = M ? M(k) : k.ownerDocument;
    return Ct.call(P || k, k, (A ? 0 : h.SHOW_ELEMENT) | h.SHOW_COMMENT | h.SHOW_TEXT | h.SHOW_PROCESSING_INSTRUCTION | h.SHOW_CDATA_SECTION, null);
  }, Ko = function(k) {
    return k = Ki(k, Et, " "), k = Ki(k, Dt, " "), k = Ki(k, jt, " "), k;
  }, Fs = function(k) {
    var A;
    Ms(k);
    const P = (A = k.querySelectorAll) === null || A === void 0 ? void 0 : A.call(k, "template");
    P && be(P, (tt) => {
      yi(tt.content) && Fs(tt.content);
    });
  }, Tx = "table,tbody,thead,tfoot,tr,colgroup", Bx = Pt({}, [
    "caption",
    "colgroup",
    "col",
    "thead",
    "tbody",
    "tfoot",
    "tr",
    "td",
    "th",
    "style",
    "script",
    "template"
  ]), $x = function(k) {
    var A;
    if (gi === "application/xhtml+xml") return;
    const P = (A = k.querySelectorAll) === null || A === void 0 ? void 0 : A.call(k, Tx);
    !P || P.length === 0 || be(P, (tt) => {
      be(Oc(C(tt)), (mt) => {
        const $t = L(mt);
        if (!($t === Ut.text ? te(Pk, mt.data) : $t === Ut.element && !Bx[yr(W(mt))])) return;
        let vt = tt;
        for (; vt && yr(W(vt)) !== "table"; ) vt = vt === k ? null : w(vt);
        const Yt = vt && vt !== k ? w(vt) : null;
        if (Yt) try {
          Yt.insertBefore(mt, vt);
        } catch {
        }
      });
    });
  }, Ms = function(k) {
    $x(k), k.normalize();
    const A = Qo(k, !0);
    let P = null, tt = A.nextNode();
    for (; tt; ) {
      let mt = tt.data;
      if (te(Hc, mt) && (mt = Ki(mt, Hc, ""), tt.data = mt), te(jc, mt) && (mt = Ko(mt), tt.data = mt), mt && L(tt) === Ut.text) {
        if (P) {
          const $t = P.data, vt = $t[$t.length - 1] + mt[0];
          te(jc, vt) && (P.data = Ko($t + mt[0]));
        }
        P = tt;
      }
      tt = A.nextNode();
    }
  }, Jo = function(k) {
    const A = F ? F(k) : null;
    return typeof A != "string" || Qt(A) !== "form" ? !1 : typeof k.nodeName != "string" || typeof k.textContent != "string" || typeof k.removeChild != "function" || k.attributes !== B(k) || typeof k.removeAttribute != "function" || typeof k.removeAttributeNode != "function" || typeof k.getAttributeNode != "function" || typeof k.setAttribute != "function" || typeof k.namespaceURI != "string" || typeof k.insertBefore != "function" || typeof k.hasChildNodes != "function" || k.nodeType !== $(k) || k.childNodes !== C(k);
  }, uc = function(k) {
    if (!$ || typeof k != "object" || k === null) return null;
    try {
      const A = $(k);
      return typeof A == "number" ? A : null;
    } catch {
      return null;
    }
  }, yi = function(k) {
    return uc(k) === Ut.documentFragment;
  }, Ui = function(k) {
    return uc(k) !== null;
  };
  function Ze(k, A, P) {
    k.length !== 0 && be(k, (tt) => {
      tt.call(t, A, P, Hi);
    });
  }
  const vx = function(k, A) {
    const P = !!Kk[A], tt = !!Zk[A];
    return !P && !tt && !Qk[A] || Y(k) !== We ? !1 : P ? k.hasChildNodes() : Ui(k.firstElementChild) ? !0 : tt && typeof k.textContent == "string" && te(Ys, k.textContent);
  }, _x = function(k, A, P, tt) {
    return !!(Z && P === Ut.element && !(A === "body" && w(k) === tt) && k.hasChildNodes() && !Ui(k.firstElementChild) && te(Ys, k.textContent) && te(Ys, k.innerHTML) || Z && P === Ut.element && vx(k, A) || P === Ut.processingInstruction || Z && P === Ut.comment && te(Uk, k.data));
  }, ta = function(k, A) {
    if (k instanceof RegExp) return te(k, A);
    if (k instanceof Function) {
      for (var P = arguments.length, tt = new Array(P > 2 ? P - 2 : 0), mt = 2; mt < P; mt++) tt[mt - 2] = arguments[mt];
      return !!k(A, ...tt);
    }
    return !1;
  }, Lx = function(k, A, P) {
    if (!pe[A] && fc(A) && ta(ce.tagNameCheck, A)) return !1;
    if (Bt && !_e[A] && !_e[yr(A)]) {
      const tt = w(k), mt = C(k);
      if (mt && tt && k !== P) {
        const $t = mt.length;
        for (let vt = $t - 1; vt >= 0; --vt) tt.insertBefore(mt[vt], x(k));
      }
    }
    return Zr(k), !0;
  }, pc = function(k, A, P, tt) {
    return k.length === 0 ? A : A === P || A === tt ? po(A) : A;
  }, Gi = function(k, A) {
    return k === A || w(k) !== null ? !1 : (Mt && Yi(k), hc(k), !0);
  }, Fx = function(k, A) {
    if (wx(k), Ze(wt.beforeSanitizeElements, k, null), Gi(k, A)) return !0;
    if (Jo(k))
      return Zr(k), !0;
    const P = Qt(W(k)), tt = L(k);
    if (zt = pc(wt.uponSanitizeElement, zt, Xe, z), Ze(wt.uponSanitizeElement, k, {
      tagName: P,
      allowedTags: zt
    }), Gi(k, A)) return !0;
    if (_x(k, P, tt, A))
      return Zr(k), !0;
    if ((pe[P] || !(ge.tagCheck instanceof Function && ge.tagCheck(P)) && !zt[P]) && Lx(k, P, A)) return !0;
    if (tt === Ut.element && !fx(k) || (P === "noscript" || P === "noembed" || P === "noframes") && te(Gk, k.innerHTML))
      return Zr(k), !0;
    if (X && tt === Ut.text) {
      const mt = k.textContent, $t = Ko(mt);
      mt !== $t && (Zi(t.removed, { element: k.cloneNode() }), k.textContent = $t);
    }
    return Ze(wt.afterSanitizeElements, k, null), Gi(k, A);
  }, gc = function(k, A, P) {
    if (Mr[A] || cc(A, k) || lt && (A === "id" || A === "name") && (P in r || P in dx)) return !1;
    const tt = Nt[A] || ge.attributeCheck instanceof Function && ge.attributeCheck(A, k);
    if (pr && te(he, A) || Ar && te(ve, A)) return !0;
    if (!tt) return fc(k) && ta(ce.tagNameCheck, k) && ta(ce.attributeNameCheck, A, k) || A === "is" && ce.allowCustomizedBuiltInElements && ta(ce.tagNameCheck, P);
    if (tc[A]) return !0;
    const mt = Ki(P, Xr, "");
    return te(dr, mt) || (A === "src" || A === "xlink:href" || A === "href") && k !== "script" && Ns(P, "data:") === 0 && Kh[k] || f && !te(Vr, mt) ? !0 : !P;
  }, Mx = Pt({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]), fc = function(k) {
    return !Mx[yr(k)] && te(Re, k);
  }, Ax = function(k, A, P, tt) {
    if (N && typeof d == "object" && typeof d.getAttributeType == "function" && !P) switch (d.getAttributeType(k, A)) {
      case "TrustedHTML":
        return _(tt);
      case "TrustedScriptURL":
        return K(tt);
    }
    return tt;
  }, Ex = function(k, A, P, tt) {
    try {
      return P ? k.setAttributeNS(P, A, tt) : k.setAttribute(A, tt), Jo(k) ? (Zr(k), !1) : !0;
    } catch {
      return fi(A, k), !1;
    }
  }, yc = function(k, A) {
    return Z && te(Vk, A) ? !0 : yr(k) === "attributename" && Ns(A, "href") !== -1;
  }, Ox = function(k, A) {
    if (Ze(wt.beforeSanitizeAttributes, k, null), Gi(k, A)) return;
    const P = j(k);
    if (!P || Jo(k)) return;
    Nt = pc(wt.uponSanitizeAttribute, Nt, ur, U);
    const tt = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: Nt,
      forceKeepAttr: void 0
    };
    let mt = P.length;
    const $t = Qt(W(k));
    for (; mt--; ) {
      const vt = P[mt];
      if (!vt) continue;
      const Yt = vt.name, Er = vt.namespaceURI, Qe = vt.value, Ke = Qt(Yt), Qr = Qe;
      let ne = Yt === "value" ? Qr : Bk(Qr), fe = !1;
      if (tt.attrName = Ke, tt.attrValue = ne, tt.keepAttr = !0, tt.forceKeepAttr = void 0, Ze(wt.uponSanitizeAttribute, k, tt), ne = tt.attrValue, kt && (Ke === "id" || Ke === "name") && Ns(ne, Tt) !== 0 && (fi(Yt, k, vt), ne = Tt + ne, fe = !0), yc(Yt, ne)) {
        fi(Yt, k, vt);
        continue;
      }
      if (!tt.forceKeepAttr) {
        if (!tt.keepAttr) {
          fi(Yt, k, vt);
          continue;
        }
        if (!q && te(Uc, ne)) {
          fi(Yt, k, vt);
          continue;
        }
        if (X && (ne = Ko(ne)), !gc($t, Ke, ne)) {
          fi(Yt, k, vt);
          continue;
        }
        ne = Ax($t, Ke, Er, ne), ne !== Qr && Ex(k, Yt, Er, ne) && fe && Ec(t.removed);
      }
    }
    Ze(wt.afterSanitizeAttributes, k, null), Gi(k, A);
  }, As = function(k, A) {
    Fx(k, A), Ox(k, A), yi(k.content) && Es(k.content);
  }, Es = function(k) {
    let A = null;
    const P = Qo(k);
    for (Ze(wt.beforeSanitizeShadowDOM, k, null); A = P.nextNode(); )
      if (Ze(wt.uponSanitizeShadowNode, A, null), As(A, k), L(A) === Ut.element) {
        const tt = T(A);
        yi(tt) && (Os(tt), Es(tt));
      }
    X && Ms(k), Ze(wt.afterSanitizeShadowDOM, k, null);
  }, Os = function(k) {
    const A = [{
      node: k,
      shadow: null
    }];
    for (; A.length > 0; ) {
      const P = A.pop();
      if (P.shadow) {
        Es(P.shadow);
        continue;
      }
      const tt = P.node, mt = L(tt) === Ut.element, $t = C(tt);
      if ($t) for (let vt = $t.length - 1; vt >= 0; --vt) A.push({
        node: $t[vt],
        shadow: null
      });
      if (mt) {
        const vt = F ? F(tt) : null;
        if (typeof vt == "string" && Qt(vt) === "template") {
          const Yt = tt.content;
          yi(Yt) && A.push({
            node: Yt,
            shadow: null
          });
        }
      }
      if (mt) {
        const vt = T(tt);
        yi(vt) && A.push({
          node: null,
          shadow: vt
        }, {
          node: vt,
          shadow: null
        });
      }
    }
  }, Ix = function(k) {
    let A = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, P = null, tt = null, mt = null, $t = null;
    if (Ss = !k, Ss && (k = "<!-->"), typeof k != "string" && !Ui(k) && (k = Fk(k), typeof k != "string"))
      throw Je("dirty is not a string, aborting");
    if (!t.isSupported) return k;
    b ? (zt = z, Nt = U) : Zo(A), Xo = Hi, t.removed = [];
    const vt = Mt && typeof k != "string" && Ui(k);
    let Yt = [];
    const Er = _t, Qe = Se;
    if (vt) {
      Sx(k), Yt = _s(k);
      const fe = W(k);
      if (typeof fe == "string") {
        const Vi = Qt(fe);
        if (!zt[Vi] || pe[Vi])
          throw Ls(k, Yt), Je("root node is forbidden and cannot be sanitized in-place");
      }
      if (Jo(k))
        throw Ls(k, Yt), Je("root node is clobbered and cannot be sanitized in-place");
      _t = qs(), Se = Sk();
    } else if (Ui(k)) {
      P = dc("<!---->");
      const fe = P.ownerDocument;
      tt = fe.importNode(k, !0);
      const Vi = tt.nodeType === Ut.element && Y(tt) === We;
      Vi && fe.body && tt.nodeName === "BODY" ? (fe.documentElement.replaceChild(tt, fe.body), P = tt) : Vi && tt.nodeName === "HTML" ? (fe.replaceChild(tt, fe.documentElement), P = tt) : P.appendChild(tt), Os(P);
    } else {
      if (!ot && !X && !V && k.indexOf("<") === -1) return J(k);
      if (P = dc(k), !P) return ot ? null : Q ? G : "";
    }
    P && it && Zr(P.firstChild);
    const Ke = vt ? k : P;
    let Qr = null;
    try {
      vt && (Qr = mx(Yt), Os(k));
      const fe = Qo(Ke);
      for (; mt = fe.nextNode(); ) As(mt, Ke);
      vt && bx(k, Yt);
    } catch (fe) {
      throw vt && Ls(k, Yt), fe;
    } finally {
      Qr && xx(Qr), _t = Er, Se = Qe;
    }
    if (vt) {
      if (nc(k, Yt)) throw Je("a node selected for removal could not be safely returned; refusing to sanitize in place");
      return X && Fs(k), k;
    }
    if (ot) {
      if (X && Fs(P), at)
        for ($t = nt.call(P.ownerDocument); P.firstChild; ) $t.appendChild(P.firstChild);
      else $t = P;
      return (Nt.shadowroot || Nt.shadowrootmode) && ($t = St.call(i, $t, !0)), $t;
    }
    X && Ms(P);
    let ne = V ? P.outerHTML : P.innerHTML;
    return V && zt["!doctype"] && P.ownerDocument && P.ownerDocument.doctype && P.ownerDocument.doctype.name && te(jk, P.ownerDocument.doctype.name) && (ne = "<!DOCTYPE " + P.ownerDocument.doctype.name + `>
` + ne), J(ne);
  };
  return t.sanitize = function(k) {
    let A = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const P = Xo, tt = zt, mt = Nt, $t = t.removed;
    Xo = null;
    try {
      return Ix(k, A);
    } finally {
      Xo = P, P && (b || Zo(P), zt = tt, Nt = mt, t.removed = $t);
    }
  }, t.setConfig = function() {
    let k = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    Zo(k), b = !0, z = zt, U = Nt;
  }, t.clearConfig = function() {
    Hi = null, b = !1, z = null, U = null, N = I, G = "";
  }, t.isValidAttribute = function(k, A, P) {
    Hi || Zo({});
    const tt = Qt(k), mt = Qt(A);
    return typeof P == "string" && (yc(A, P) || !q && te(Uc, P)) ? !1 : gc(tt, mt, P);
  }, t.addHook = function(k, A) {
    typeof A == "function" && xe(wt, k) && Zi(wt[k], A);
  }, t.removeHook = function(k, A) {
    if (xe(wt, k)) {
      if (A !== void 0) {
        const P = bk(wt[k], A);
        return P === -1 ? void 0 : kk(wt[k], P, 1)[0];
      }
      return Ec(wt[k]);
    }
  }, t.removeHooks = function(k) {
    xe(wt, k) && (wt[k] = []);
  }, t.removeAllHooks = function() {
    wt = Gc();
  }, t;
}
var Ii = kg(), Gs, Vs, Xs, Zs, Qs, Ks, Js, tn, en, rn, on, an, sn, bo = /%{2}{\s*(?:(\w+)\s*:|(\w+))\s*(?:(\w+)|((?:(?!}%{2}).|\r?\n)*))?\s*(?:}%{2})?/gi, Oa = /\s/, e2 = /* @__PURE__ */ p((e) => {
  let t = "", r = 0, i = 0;
  for (; i < e.length; ) {
    const o = e.indexOf("%%", i);
    if (o === -1) break;
    const a = e.indexOf(`
`, o);
    if (a === -1) break;
    let s = o;
    for (; s > r && Oa.test(e[s - 1]); ) s--;
    t += e.slice(r, s) + `
`, r = a + 1, i = r;
  }
  return t + e.slice(r);
}, "stripAnyComments"), Ca = /* @__PURE__ */ p((e) => e === `
` || e === "\r", "isLineBreak"), r2 = /* @__PURE__ */ p((e, t) => {
  let r = -1;
  for (let i = t; i < e.length && Oa.test(e[i]); i++) Ca(e[i]) && (r = i);
  return r;
}, "lastLineBreakInWhitespaceRun"), wg = /* @__PURE__ */ p((e) => {
  let t = 0;
  for (; t < e.length && Oa.test(e[t]) && !Ca(e[t]); ) t++;
  const r = e.slice(0, t);
  if (!e.startsWith("---", t)) return;
  const i = [];
  for (let l = t + 3; l < e.length && Oa.test(e[l]); l++) Ca(e[l]) && i.push(l);
  if (i.length === 0) return;
  const o = `${r}---`, a = /* @__PURE__ */ p((l) => Ca(e[l]) && e.startsWith(o, l + 1) ? r2(e, l + 1 + o.length) : -1, "closingEnd"), s = i[0] + 1;
  let n = -1;
  for (let l = s; l < e.length; l++) a(l) !== -1 && (n = l);
  if (n === -1) return;
  let h = i[0];
  for (const l of i) l < n && (h = l);
  const c = h + 1;
  for (let l = c; l <= n; l++) {
    const d = a(l);
    if (d !== -1) return {
      indent: r,
      body: e.slice(c, l),
      length: d + 1
    };
  }
}, "matchFrontMatter"), Sg = (Gs = class extends Error {
  constructor(e) {
    super(e), this.name = "UnknownDiagramError";
  }
}, p(Gs, "UnknownDiagramError"), Gs), ni = {}, ls = /* @__PURE__ */ p(function(e, t) {
  const r = wg(e);
  e = e2((r ? e.slice(r.length) : e).replace(bo, ""));
  for (const [i, { detector: o }] of Object.entries(ni)) if (o(e, t)) return i;
  throw new Sg(`No diagram type detected matching given configuration for text: ${e}`);
}, "detectType"), Vn = /* @__PURE__ */ p((...e) => {
  for (const { id: t, detector: r, loader: i } of e) Tg(t, r, i);
}, "registerLazyLoadedDiagrams"), Tg = /* @__PURE__ */ p((e, t, r) => {
  ni[e] && et.warn(`Detector with key ${e} already exists. Overwriting.`), ni[e] = {
    detector: t,
    loader: r
  }, et.debug(`Detector with key ${e} added${r ? " with loader" : ""}`);
}, "addDetector"), i2 = /* @__PURE__ */ p((e) => ni[e].loader, "getDiagramLoader"), Xn = /* @__PURE__ */ p((e, t, { depth: r = 2 } = {}) => {
  const i = { depth: r };
  if (Array.isArray(t) && !Array.isArray(e))
    return t.forEach((o) => Xn(e, o, i)), e;
  if (Array.isArray(t) && Array.isArray(e))
    return t.forEach((o) => {
      e.includes(o) || e.push(o);
    }), e;
  if (e == null || r <= 0)
    return e != null && typeof e == "object" && typeof t == "object" ? Object.assign(e, t) : t;
  if (t != null && typeof e == "object" && typeof t == "object") {
    const o = e;
    Object.entries(t).forEach(([a, s]) => {
      if (typeof s == "object") {
        if (s === null) return;
        Object.hasOwn(e, a) || Object.defineProperty(e, a, {
          value: void 0,
          writable: !0,
          enumerable: !0,
          configurable: !0
        }), o[a] === void 0 && (o[a] = Array.isArray(s) ? [] : {}), typeof o[a] == "object" && (o[a] = Xn(o[a], s, { depth: r - 1 }));
      } else typeof o[a] != "object" && (Object.hasOwn(e, a) ? o[a] = s : Object.defineProperty(e, a, {
        value: s,
        writable: !0,
        enumerable: !0,
        configurable: !0
      }));
    });
  }
  return e;
}, "assignWithDepth"), ie = Xn, nr = "#ffffff", lr = "#f2f2f2", Ft = /* @__PURE__ */ p((e, t) => t ? S(e, {
  s: -40,
  l: 10
}) : S(e, {
  s: -40,
  l: -10
}), "mkBorder"), Vc = /* @__PURE__ */ p((e) => typeof e == "object" && e !== null && !Array.isArray(e), "isPlainObject"), Ve = /* @__PURE__ */ p((e, t) => Vc(e) && Vc(t) ? {
  ...e,
  ...t
} : t, "applyOverride"), o2 = (Vs = class {
  constructor() {
    this.background = "#f4f4f4", this.primaryColor = "#fff4dd", this.noteBkgColor = "#fff5ad", this.noteTextColor = "#333", this.THEME_COLOR_LIMIT = 12, this.radius = 5, this.strokeWidth = 1, this.fontFamily = '"trebuchet ms", verdana, arial, sans-serif', this.fontSize = "16px", this.useGradient = !0, this.dropShadow = "drop-shadow( 1px 2px 2px rgba(185,185,185,1))";
  }
  updateColors() {
    if (this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#333"), this.secondaryColor = this.secondaryColor || S(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || S(this.primaryColor, {
      h: 180,
      l: 5
    }), this.primaryBorderColor = this.primaryBorderColor || Ft(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || Ft(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || Ft(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || Ft(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#fff5ad", this.noteTextColor = this.noteTextColor || "#333", this.secondaryTextColor = this.secondaryTextColor || E(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || E(this.tertiaryColor), this.lineColor = this.lineColor || E(this.background), this.arrowheadColor = this.arrowheadColor || E(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.nodeBorder = this.nodeBorder || this.primaryBorderColor, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? H(this.secondaryColor, 30) : this.secondaryColor), this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || H(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || E(this.lineColor), this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.sectionBkgColor = this.sectionBkgColor || this.tertiaryColor, this.altSectionBkgColor = this.altSectionBkgColor || "white", this.sectionBkgColor = this.sectionBkgColor || this.secondaryColor, this.sectionBkgColor2 = this.sectionBkgColor2 || this.primaryColor, this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || this.primaryColor, this.activeTaskBorderColor = this.activeTaskBorderColor || this.primaryColor, this.activeTaskBkgColor = this.activeTaskBkgColor || R(this.primaryColor, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || "lightgrey", this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.vertLineColor = this.vertLineColor || "navy", this.taskTextColor = this.taskTextColor || this.textColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.noteFontWeight = this.noteFontWeight || "normal", this.fontWeight = this.fontWeight || "normal", this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.darkMode ? (this.rowOdd = this.rowOdd || H(this.mainBkg, 5) || "#ffffff", this.rowEven = this.rowEven || H(this.mainBkg, 10)) : (this.rowOdd = this.rowOdd || R(this.mainBkg, 75) || "#ffffff", this.rowEven = this.rowEven || R(this.mainBkg, 5)), this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || this.tertiaryColor, this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor, this.cScale0 = this.cScale0 || this.primaryColor, this.cScale1 = this.cScale1 || this.secondaryColor, this.cScale2 = this.cScale2 || this.tertiaryColor, this.cScale3 = this.cScale3 || S(this.primaryColor, { h: 30 }), this.cScale4 = this.cScale4 || S(this.primaryColor, { h: 60 }), this.cScale5 = this.cScale5 || S(this.primaryColor, { h: 90 }), this.cScale6 = this.cScale6 || S(this.primaryColor, { h: 120 }), this.cScale7 = this.cScale7 || S(this.primaryColor, { h: 150 }), this.cScale8 = this.cScale8 || S(this.primaryColor, {
      h: 210,
      l: 150
    }), this.cScale9 = this.cScale9 || S(this.primaryColor, { h: 270 }), this.cScale10 = this.cScale10 || S(this.primaryColor, { h: 300 }), this.cScale11 = this.cScale11 || S(this.primaryColor, { h: 330 }), this.darkMode) for (let t = 0; t < this.THEME_COLOR_LIMIT; t++) this["cScale" + t] = H(this["cScale" + t], 75);
    else for (let t = 0; t < this.THEME_COLOR_LIMIT; t++) this["cScale" + t] = H(this["cScale" + t], 25);
    for (let t = 0; t < this.THEME_COLOR_LIMIT; t++) this["cScaleInv" + t] = this["cScaleInv" + t] || E(this["cScale" + t]);
    for (let t = 0; t < this.THEME_COLOR_LIMIT; t++) this.darkMode ? this["cScalePeer" + t] = this["cScalePeer" + t] || R(this["cScale" + t], 10) : this["cScalePeer" + t] = this["cScalePeer" + t] || H(this["cScale" + t], 10);
    this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
    for (let t = 0; t < this.THEME_COLOR_LIMIT; t++) this["cScaleLabel" + t] = this["cScaleLabel" + t] || this.scaleLabelColor;
    const e = this.darkMode ? -4 : -1;
    for (let t = 0; t < 5; t++)
      this["surface" + t] = this["surface" + t] || S(this.mainBkg, {
        h: 180,
        s: -15,
        l: e * (5 + t * 3)
      }), this["surfacePeer" + t] = this["surfacePeer" + t] || S(this.mainBkg, {
        h: 180,
        s: -15,
        l: e * (8 + t * 3)
      });
    this.classText = this.classText || this.textColor, this.fillType0 = this.fillType0 || this.primaryColor, this.fillType1 = this.fillType1 || this.secondaryColor, this.fillType2 = this.fillType2 || S(this.primaryColor, { h: 64 }), this.fillType3 = this.fillType3 || S(this.secondaryColor, { h: 64 }), this.fillType4 = this.fillType4 || S(this.primaryColor, { h: -64 }), this.fillType5 = this.fillType5 || S(this.secondaryColor, { h: -64 }), this.fillType6 = this.fillType6 || S(this.primaryColor, { h: 128 }), this.fillType7 = this.fillType7 || S(this.secondaryColor, { h: 128 }), this.pie1 = this.pie1 || this.primaryColor, this.pie2 = this.pie2 || this.secondaryColor, this.pie3 = this.pie3 || this.tertiaryColor, this.pie4 = this.pie4 || S(this.primaryColor, { l: -10 }), this.pie5 = this.pie5 || S(this.secondaryColor, { l: -10 }), this.pie6 = this.pie6 || S(this.tertiaryColor, { l: -10 }), this.pie7 = this.pie7 || S(this.primaryColor, {
      h: 60,
      l: -10
    }), this.pie8 = this.pie8 || S(this.primaryColor, {
      h: -60,
      l: -10
    }), this.pie9 = this.pie9 || S(this.primaryColor, {
      h: 120,
      l: 0
    }), this.pie10 = this.pie10 || S(this.primaryColor, {
      h: 60,
      l: -20
    }), this.pie11 = this.pie11 || S(this.primaryColor, {
      h: -60,
      l: -20
    }), this.pie12 = this.pie12 || S(this.primaryColor, {
      h: 120,
      l: -10
    }), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.venn1 = this.venn1 ?? S(this.primaryColor, { l: -30 }), this.venn2 = this.venn2 ?? S(this.secondaryColor, { l: -30 }), this.venn3 = this.venn3 ?? S(this.tertiaryColor, { l: -30 }), this.venn4 = this.venn4 ?? S(this.primaryColor, {
      h: 60,
      l: -30
    }), this.venn5 = this.venn5 ?? S(this.primaryColor, {
      h: -60,
      l: -30
    }), this.venn6 = this.venn6 ?? S(this.secondaryColor, {
      h: 60,
      l: -30
    }), this.venn7 = this.venn7 ?? S(this.primaryColor, {
      h: 120,
      l: -30
    }), this.venn8 = this.venn8 ?? S(this.secondaryColor, {
      h: 120,
      l: -30
    }), this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.cynefin = {
      domainFontSize: this.cynefin?.domainFontSize || 16,
      itemFontSize: this.cynefin?.itemFontSize || 12,
      boundaryColor: this.cynefin?.boundaryColor || this.lineColor,
      boundaryWidth: this.cynefin?.boundaryWidth || 2,
      cliffColor: this.cynefin?.cliffColor || "#8B0000",
      cliffWidth: this.cynefin?.cliffWidth || 4,
      arrowColor: this.cynefin?.arrowColor || this.lineColor,
      arrowWidth: this.cynefin?.arrowWidth || 2,
      complexBg: this.cynefin?.complexBg || "#E8F5E9",
      complicatedBg: this.cynefin?.complicatedBg || "#E3F2FD",
      chaoticBg: this.cynefin?.chaoticBg || "#FBE9E7",
      clearBg: this.cynefin?.clearBg || "#FFF8E1",
      confusionBg: this.cynefin?.confusionBg || "#F3E5F5",
      textColor: this.cynefin?.textColor || this.textColor,
      labelColor: this.cynefin?.labelColor || this.primaryTextColor
    }, this.radar = {
      axisColor: this.radar?.axisColor || this.lineColor,
      axisStrokeWidth: this.radar?.axisStrokeWidth || 2,
      axisLabelFontSize: this.radar?.axisLabelFontSize || 12,
      curveOpacity: this.radar?.curveOpacity || 0.5,
      curveStrokeWidth: this.radar?.curveStrokeWidth || 2,
      graticuleColor: this.radar?.graticuleColor || "#DEDEDE",
      graticuleStrokeWidth: this.radar?.graticuleStrokeWidth || 1,
      graticuleOpacity: this.radar?.graticuleOpacity || 0.3,
      legendBoxSize: this.radar?.legendBoxSize || 12,
      legendFontSize: this.radar?.legendFontSize || 12
    }, this.wardleyEvolutionColor = this.wardleyEvolutionColor || "#dc3545", this.wardley = {
      backgroundColor: this.wardley?.backgroundColor || this.background,
      axisColor: this.wardley?.axisColor || this.lineColor,
      axisTextColor: this.wardley?.axisTextColor || this.primaryTextColor,
      gridColor: this.wardley?.gridColor || this.gridColor,
      componentFill: this.wardley?.componentFill || this.background,
      componentStroke: this.wardley?.componentStroke || this.lineColor,
      componentLabelColor: this.wardley?.componentLabelColor || this.primaryTextColor,
      linkStroke: this.wardley?.linkStroke || this.lineColor,
      evolutionStroke: this.wardley?.evolutionStroke || this.wardleyEvolutionColor,
      annotationStroke: this.wardley?.annotationStroke || this.lineColor,
      annotationTextColor: this.wardley?.annotationTextColor || this.primaryTextColor,
      annotationFill: this.wardley?.annotationFill || this.background
    }, this.archEdgeColor = this.archEdgeColor || "#777", this.archEdgeArrowColor = this.archEdgeArrowColor || "#777", this.archEdgeWidth = this.archEdgeWidth || "3", this.archGroupBorderColor = this.archGroupBorderColor || "#000", this.archGroupBorderWidth = this.archGroupBorderWidth || "2px", this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || S(this.primaryColor, {
      r: 5,
      g: 5,
      b: 5
    }), this.quadrant3Fill = this.quadrant3Fill || S(this.primaryColor, {
      r: 10,
      g: 10,
      b: 10
    }), this.quadrant4Fill = this.quadrant4Fill || S(this.primaryColor, {
      r: 15,
      g: 15,
      b: 15
    }), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || S(this.primaryTextColor, {
      r: -5,
      g: -5,
      b: -5
    }), this.quadrant3TextFill = this.quadrant3TextFill || S(this.primaryTextColor, {
      r: -10,
      g: -10,
      b: -10
    }), this.quadrant4TextFill = this.quadrant4TextFill || S(this.primaryTextColor, {
      r: -15,
      g: -15,
      b: -15
    }), this.quadrantPointFill = this.quadrantPointFill || $e(this.quadrant1Fill) ? R(this.quadrant1Fill) : H(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
      backgroundColor: this.xyChart?.backgroundColor || this.background,
      titleColor: this.xyChart?.titleColor || this.primaryTextColor,
      dataLabelColor: this.xyChart?.dataLabelColor || this.primaryTextColor,
      legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
      xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
      xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
      xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
      xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
      yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
      yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
      yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
      yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
      plotColorPalette: this.xyChart?.plotColorPalette || "#FFF4DD,#FFD8B1,#FFA07A,#ECEFF1,#D6DBDF,#C3E0A8,#FFB6A4,#FFD74D,#738FA7,#FFFFF0"
    }, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? H(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = this.git0 || this.primaryColor, this.git1 = this.git1 || this.secondaryColor, this.git2 = this.git2 || this.tertiaryColor, this.git3 = this.git3 || S(this.primaryColor, { h: -30 }), this.git4 = this.git4 || S(this.primaryColor, { h: -60 }), this.git5 = this.git5 || S(this.primaryColor, { h: -90 }), this.git6 = this.git6 || S(this.primaryColor, { h: 60 }), this.git7 = this.git7 || S(this.primaryColor, { h: 120 }), this.darkMode ? (this.git0 = R(this.git0, 25), this.git1 = R(this.git1, 25), this.git2 = R(this.git2, 25), this.git3 = R(this.git3, 25), this.git4 = R(this.git4, 25), this.git5 = R(this.git5, 25), this.git6 = R(this.git6, 25), this.git7 = R(this.git7, 25)) : (this.git0 = H(this.git0, 25), this.git1 = H(this.git1, 25), this.git2 = H(this.git2, 25), this.git3 = H(this.git3, 25), this.git4 = H(this.git4, 25), this.git5 = H(this.git5, 25), this.git6 = H(this.git6, 25), this.git7 = H(this.git7, 25)), this.gitInv0 = this.gitInv0 || E(this.git0), this.gitInv1 = this.gitInv1 || E(this.git1), this.gitInv2 = this.gitInv2 || E(this.git2), this.gitInv3 = this.gitInv3 || E(this.git3), this.gitInv4 = this.gitInv4 || E(this.git4), this.gitInv5 = this.gitInv5 || E(this.git5), this.gitInv6 = this.gitInv6 || E(this.git6), this.gitInv7 = this.gitInv7 || E(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.emUiFill = this.emUiFill || "white", this.emUiStroke = this.emUiStroke || "#dbdada", this.emProcessorFill = this.emProcessorFill || "#edb3f6", this.emProcessorStroke = this.emProcessorStroke || "#b88cbf", this.emReadModelFill = this.emReadModelFill || "#d3f1a2", this.emReadModelStroke = this.emReadModelStroke || "#a3b732", this.emCommandFill = this.emCommandFill || "#bcd6fe", this.emCommandStroke = this.emCommandStroke || "#679ac3", this.emEventFill = this.emEventFill || "#ffb778", this.emEventStroke = this.emEventStroke || "#c19a0f", this.emSwimlaneBackgroundOdd = this.emSwimlaneBackgroundOdd || "rgb(250,250,250)", this.emSwimlaneBackgroundStroke = this.emSwimlaneBackgroundStroke || "rgb(240,240,240)", this.emArrowhead = this.emArrowhead || this.lineColor, this.emRelationStroke = this.emRelationStroke || this.lineColor, this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || nr, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || lr, this.gradientStart = this.primaryBorderColor, this.gradientStop = this.secondaryBorderColor;
  }
  calculate(e) {
    if (typeof e != "object") {
      this.updateColors();
      return;
    }
    const t = Object.keys(e);
    t.forEach((r) => {
      this[r] = e[r];
    }), this.updateColors(), t.forEach((r) => {
      this[r] = Ve(this[r], e[r]);
    }), Object.hasOwn(e, "nodeBorder") && !Object.hasOwn(e, "useGradient") && (this.useGradient = !1);
  }
}, p(Vs, "Theme"), Vs), a2 = /* @__PURE__ */ p((e) => {
  const t = new o2();
  return t.calculate(e), t;
}, "getThemeVariables"), s2 = (Xs = class {
  constructor() {
    this.background = "#333", this.primaryColor = "#1f2020", this.secondaryColor = R(this.primaryColor, 16), this.tertiaryColor = S(this.primaryColor, { h: -160 }), this.primaryBorderColor = E(this.background), this.secondaryBorderColor = Ft(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = Ft(this.tertiaryColor, this.darkMode), this.primaryTextColor = E(this.primaryColor), this.secondaryTextColor = E(this.secondaryColor), this.tertiaryTextColor = E(this.tertiaryColor), this.lineColor = E(this.background), this.textColor = E(this.background), this.mainBkg = "#1f2020", this.secondBkg = "calculated", this.mainContrastColor = "lightgrey", this.darkTextColor = R(E("#323D47"), 10), this.lineColor = "calculated", this.border1 = "#ccc", this.border2 = Nr(255, 255, 255, 0.25), this.arrowheadColor = "calculated", this.fontFamily = '"trebuchet ms", verdana, arial, sans-serif', this.fontSize = "16px", this.labelBackground = "#181818", this.textColor = "#ccc", this.THEME_COLOR_LIMIT = 12, this.radius = 5, this.strokeWidth = 1, this.nodeBkg = "calculated", this.nodeBorder = "calculated", this.clusterBkg = "calculated", this.clusterBorder = "calculated", this.defaultLinkColor = "calculated", this.titleColor = "#F9FFFE", this.edgeLabelBackground = "calculated", this.actorBorder = "calculated", this.actorBkg = "calculated", this.actorTextColor = "calculated", this.actorLineColor = "calculated", this.signalColor = "calculated", this.signalTextColor = "calculated", this.labelBoxBkgColor = "calculated", this.labelBoxBorderColor = "calculated", this.labelTextColor = "calculated", this.loopTextColor = "calculated", this.noteBorderColor = "calculated", this.noteBkgColor = "#fff5ad", this.noteTextColor = "calculated", this.activationBorderColor = "calculated", this.activationBkgColor = "calculated", this.sequenceNumberColor = "black", this.clusterBkg = "#302F3D", this.sectionBkgColor = H("#EAE8D9", 30), this.altSectionBkgColor = "calculated", this.sectionBkgColor2 = "#EAE8D9", this.excludeBkgColor = H(this.sectionBkgColor, 10), this.taskBorderColor = Nr(255, 255, 255, 70), this.taskBkgColor = "calculated", this.taskTextColor = "calculated", this.taskTextLightColor = "calculated", this.taskTextOutsideColor = "calculated", this.taskTextClickableColor = "#003163", this.activeTaskBorderColor = Nr(255, 255, 255, 50), this.activeTaskBkgColor = "#81B1DB", this.gridColor = "calculated", this.doneTaskBkgColor = "calculated", this.doneTaskBorderColor = "grey", this.critBorderColor = "#E83737", this.critBkgColor = "#E83737", this.taskTextDarkColor = "calculated", this.todayLineColor = "#DB5757", this.vertLineColor = "#00BFFF", this.personBorder = this.primaryBorderColor, this.personBkg = this.mainBkg, this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.rowOdd = this.rowOdd || R(this.mainBkg, 5) || "#ffffff", this.rowEven = this.rowEven || H(this.mainBkg, 10), this.labelColor = "calculated", this.errorBkgColor = "#a44141", this.errorTextColor = "#ddd", this.useGradient = !0, this.gradientStart = this.primaryBorderColor, this.gradientStop = this.secondaryBorderColor, this.dropShadow = "drop-shadow( 1px 2px 2px rgba(185,185,185,1))", this.noteFontWeight = this.noteFontWeight || "normal", this.fontWeight = this.fontWeight || "normal";
  }
  updateColors() {
    this.secondBkg = R(this.mainBkg, 16), this.lineColor = this.mainContrastColor, this.arrowheadColor = this.mainContrastColor, this.nodeBkg = this.mainBkg, this.nodeBorder = this.border1, this.clusterBkg = this.secondBkg, this.clusterBorder = this.border2, this.defaultLinkColor = this.lineColor, this.edgeLabelBackground = R(this.labelBackground, 25), this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.actorBorder = this.border1, this.actorBkg = this.mainBkg, this.actorTextColor = this.mainContrastColor, this.actorLineColor = this.actorBorder, this.signalColor = this.mainContrastColor, this.signalTextColor = this.mainContrastColor, this.labelBoxBkgColor = this.actorBkg, this.labelBoxBorderColor = this.actorBorder, this.labelTextColor = this.mainContrastColor, this.loopTextColor = this.mainContrastColor, this.noteBorderColor = this.secondaryBorderColor, this.noteBkgColor = this.secondBkg, this.noteTextColor = this.secondaryTextColor, this.activationBorderColor = this.border1, this.activationBkgColor = this.secondBkg, this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.altSectionBkgColor = this.background, this.taskBkgColor = R(this.mainBkg, 23), this.taskTextColor = this.darkTextColor, this.taskTextLightColor = this.mainContrastColor, this.taskTextOutsideColor = this.taskTextLightColor, this.gridColor = this.mainContrastColor, this.doneTaskBkgColor = this.mainContrastColor, this.taskTextDarkColor = E(this.doneTaskBkgColor), this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#555", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.primaryBorderColor, this.specialStateColor = "#f4f4f4", this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.fillType0 = this.primaryColor, this.fillType1 = this.secondaryColor, this.fillType2 = S(this.primaryColor, { h: 64 }), this.fillType3 = S(this.secondaryColor, { h: 64 }), this.fillType4 = S(this.primaryColor, { h: -64 }), this.fillType5 = S(this.secondaryColor, { h: -64 }), this.fillType6 = S(this.primaryColor, { h: 128 }), this.fillType7 = S(this.secondaryColor, { h: 128 }), this.cScale1 = this.cScale1 || "#0b0000", this.cScale2 = this.cScale2 || "#4d1037", this.cScale3 = this.cScale3 || "#3f5258", this.cScale4 = this.cScale4 || "#4f2f1b", this.cScale5 = this.cScale5 || "#6e0a0a", this.cScale6 = this.cScale6 || "#3b0048", this.cScale7 = this.cScale7 || "#995a01", this.cScale8 = this.cScale8 || "#154706", this.cScale9 = this.cScale9 || "#161722", this.cScale10 = this.cScale10 || "#00296f", this.cScale11 = this.cScale11 || "#01629c", this.cScale12 = this.cScale12 || "#010029", this.cScale0 = this.cScale0 || this.primaryColor, this.cScale1 = this.cScale1 || this.secondaryColor, this.cScale2 = this.cScale2 || this.tertiaryColor, this.cScale3 = this.cScale3 || S(this.primaryColor, { h: 30 }), this.cScale4 = this.cScale4 || S(this.primaryColor, { h: 60 }), this.cScale5 = this.cScale5 || S(this.primaryColor, { h: 90 }), this.cScale6 = this.cScale6 || S(this.primaryColor, { h: 120 }), this.cScale7 = this.cScale7 || S(this.primaryColor, { h: 150 }), this.cScale8 = this.cScale8 || S(this.primaryColor, { h: 210 }), this.cScale9 = this.cScale9 || S(this.primaryColor, { h: 270 }), this.cScale10 = this.cScale10 || S(this.primaryColor, { h: 300 }), this.cScale11 = this.cScale11 || S(this.primaryColor, { h: 330 });
    for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || E(this["cScale" + e]);
    for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScalePeer" + e] = this["cScalePeer" + e] || R(this["cScale" + e], 10);
    for (let e = 0; e < 5; e++)
      this["surface" + e] = this["surface" + e] || S(this.mainBkg, {
        h: 30,
        s: -30,
        l: -(-10 + e * 4)
      }), this["surfacePeer" + e] = this["surfacePeer" + e] || S(this.mainBkg, {
        h: 30,
        s: -30,
        l: -(-7 + e * 4)
      });
    this.scaleLabelColor = this.scaleLabelColor || (this.darkMode ? "black" : this.labelTextColor);
    for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.scaleLabelColor;
    for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["pie" + e] = this["cScale" + e];
    this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.mainContrastColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.mainContrastColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7";
    for (let e = 0; e < 8; e++) this["venn" + (e + 1)] = this["venn" + (e + 1)] ?? R(this["cScale" + e], 30);
    this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.cynefin = {
      domainFontSize: this.cynefin?.domainFontSize || 16,
      itemFontSize: this.cynefin?.itemFontSize || 12,
      boundaryColor: this.cynefin?.boundaryColor || this.lineColor,
      boundaryWidth: this.cynefin?.boundaryWidth || 2,
      cliffColor: this.cynefin?.cliffColor || "#FF6B6B",
      cliffWidth: this.cynefin?.cliffWidth || 4,
      arrowColor: this.cynefin?.arrowColor || this.lineColor,
      arrowWidth: this.cynefin?.arrowWidth || 2,
      complexBg: this.cynefin?.complexBg || "#1B5E20",
      complicatedBg: this.cynefin?.complicatedBg || "#0D47A1",
      chaoticBg: this.cynefin?.chaoticBg || "#BF360C",
      clearBg: this.cynefin?.clearBg || "#F57F17",
      confusionBg: this.cynefin?.confusionBg || "#4A148C",
      textColor: this.cynefin?.textColor || this.textColor,
      labelColor: this.cynefin?.labelColor || this.primaryTextColor
    }, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || S(this.primaryColor, {
      r: 5,
      g: 5,
      b: 5
    }), this.quadrant3Fill = this.quadrant3Fill || S(this.primaryColor, {
      r: 10,
      g: 10,
      b: 10
    }), this.quadrant4Fill = this.quadrant4Fill || S(this.primaryColor, {
      r: 15,
      g: 15,
      b: 15
    }), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || S(this.primaryTextColor, {
      r: -5,
      g: -5,
      b: -5
    }), this.quadrant3TextFill = this.quadrant3TextFill || S(this.primaryTextColor, {
      r: -10,
      g: -10,
      b: -10
    }), this.quadrant4TextFill = this.quadrant4TextFill || S(this.primaryTextColor, {
      r: -15,
      g: -15,
      b: -15
    }), this.quadrantPointFill = this.quadrantPointFill || $e(this.quadrant1Fill) ? R(this.quadrant1Fill) : H(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
      backgroundColor: this.xyChart?.backgroundColor || this.background,
      titleColor: this.xyChart?.titleColor || this.primaryTextColor,
      dataLabelColor: this.xyChart?.dataLabelColor || this.primaryTextColor,
      legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
      xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
      xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
      xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
      xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
      yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
      yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
      yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
      yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
      plotColorPalette: this.xyChart?.plotColorPalette || "#3498db,#2ecc71,#e74c3c,#f1c40f,#bdc3c7,#ffffff,#34495e,#9b59b6,#1abc9c,#e67e22"
    }, this.packet = {
      startByteColor: this.primaryTextColor,
      endByteColor: this.primaryTextColor,
      labelColor: this.primaryTextColor,
      titleColor: this.primaryTextColor,
      blockStrokeColor: this.primaryTextColor,
      blockFillColor: this.background
    }, this.radar = {
      axisColor: this.radar?.axisColor || this.lineColor,
      axisStrokeWidth: this.radar?.axisStrokeWidth || 2,
      axisLabelFontSize: this.radar?.axisLabelFontSize || 12,
      curveOpacity: this.radar?.curveOpacity || 0.5,
      curveStrokeWidth: this.radar?.curveStrokeWidth || 2,
      graticuleColor: this.radar?.graticuleColor || "#DEDEDE",
      graticuleStrokeWidth: this.radar?.graticuleStrokeWidth || 1,
      graticuleOpacity: this.radar?.graticuleOpacity || 0.3,
      legendBoxSize: this.radar?.legendBoxSize || 12,
      legendFontSize: this.radar?.legendFontSize || 12
    }, this.wardleyEvolutionColor = this.wardleyEvolutionColor || "#ff6b6b", this.wardley = {
      backgroundColor: this.wardley?.backgroundColor || this.background,
      axisColor: this.wardley?.axisColor || this.lineColor,
      axisTextColor: this.wardley?.axisTextColor || this.primaryTextColor,
      gridColor: this.wardley?.gridColor || this.gridColor,
      componentFill: this.wardley?.componentFill || this.mainBkg,
      componentStroke: this.wardley?.componentStroke || this.lineColor,
      componentLabelColor: this.wardley?.componentLabelColor || this.primaryTextColor,
      linkStroke: this.wardley?.linkStroke || this.lineColor,
      evolutionStroke: this.wardley?.evolutionStroke || this.wardleyEvolutionColor,
      annotationStroke: this.wardley?.annotationStroke || this.lineColor,
      annotationTextColor: this.wardley?.annotationTextColor || this.primaryTextColor,
      annotationFill: this.wardley?.annotationFill || this.mainBkg
    }, this.classText = this.primaryTextColor, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? H(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = R(this.secondaryColor, 20), this.git1 = R(this.pie2 || this.secondaryColor, 20), this.git2 = R(this.pie3 || this.tertiaryColor, 20), this.git3 = R(this.pie4 || S(this.primaryColor, { h: -30 }), 20), this.git4 = R(this.pie5 || S(this.primaryColor, { h: -60 }), 20), this.git5 = R(this.pie6 || S(this.primaryColor, { h: -90 }), 10), this.git6 = R(this.pie7 || S(this.primaryColor, { h: 60 }), 10), this.git7 = R(this.pie8 || S(this.primaryColor, { h: 120 }), 20), this.gitInv0 = this.gitInv0 || E(this.git0), this.gitInv1 = this.gitInv1 || E(this.git1), this.gitInv2 = this.gitInv2 || E(this.git2), this.gitInv3 = this.gitInv3 || E(this.git3), this.gitInv4 = this.gitInv4 || E(this.git4), this.gitInv5 = this.gitInv5 || E(this.git5), this.gitInv6 = this.gitInv6 || E(this.git6), this.gitInv7 = this.gitInv7 || E(this.git7), this.gitBranchLabel0 = this.gitBranchLabel0 || E(this.labelTextColor), this.gitBranchLabel1 = this.gitBranchLabel1 || this.labelTextColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.labelTextColor, this.gitBranchLabel3 = this.gitBranchLabel3 || E(this.labelTextColor), this.gitBranchLabel4 = this.gitBranchLabel4 || this.labelTextColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.labelTextColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.labelTextColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.labelTextColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.emUiFill = this.emUiFill || "#2d2d2d", this.emUiStroke = this.emUiStroke || "#555", this.emProcessorFill = this.emProcessorFill || R("#5a3d5c", 10), this.emProcessorStroke = this.emProcessorStroke || "#8a6d8c", this.emReadModelFill = this.emReadModelFill || R("#3d5a2d", 10), this.emReadModelStroke = this.emReadModelStroke || "#6d8c5c", this.emCommandFill = this.emCommandFill || R("#2d3d5a", 10), this.emCommandStroke = this.emCommandStroke || "#5c6d8c", this.emEventFill = this.emEventFill || R("#5a452d", 10), this.emEventStroke = this.emEventStroke || "#8c755c", this.emSwimlaneBackgroundOdd = this.emSwimlaneBackgroundOdd || R(this.background, 5), this.emSwimlaneBackgroundStroke = this.emSwimlaneBackgroundStroke || R(this.background, 12), this.emArrowhead = this.emArrowhead || this.lineColor, this.emRelationStroke = this.emRelationStroke || this.lineColor, this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || R(this.background, 12), this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || R(this.background, 2), this.nodeBorder = this.nodeBorder || "#999";
  }
  calculate(e) {
    if (typeof e != "object") {
      this.updateColors();
      return;
    }
    const t = Object.keys(e);
    t.forEach((r) => {
      this[r] = e[r];
    }), this.updateColors(), t.forEach((r) => {
      this[r] = Ve(this[r], e[r]);
    });
  }
}, p(Xs, "Theme"), Xs), n2 = /* @__PURE__ */ p((e) => {
  const t = new s2();
  return t.calculate(e), t;
}, "getThemeVariables"), l2 = (Zs = class {
  constructor() {
    this.background = "#f4f4f4", this.primaryColor = "#ECECFF", this.secondaryColor = S(this.primaryColor, { h: 120 }), this.secondaryColor = "#ffffde", this.tertiaryColor = S(this.primaryColor, { h: -160 }), this.primaryBorderColor = Ft(this.primaryColor, this.darkMode), this.secondaryBorderColor = Ft(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = Ft(this.tertiaryColor, this.darkMode), this.primaryTextColor = E(this.primaryColor), this.secondaryTextColor = E(this.secondaryColor), this.tertiaryTextColor = E(this.tertiaryColor), this.lineColor = E(this.background), this.textColor = E(this.background), this.background = "white", this.mainBkg = "#ECECFF", this.secondBkg = "#ffffde", this.lineColor = "#333333", this.border1 = "#9370DB", this.primaryBorderColor = Ft(this.primaryColor, this.darkMode), this.border2 = "#aaaa33", this.arrowheadColor = "#333333", this.fontFamily = '"trebuchet ms", verdana, arial, sans-serif', this.fontSize = "16px", this.labelBackground = "rgba(232,232,232, 0.8)", this.textColor = "#333", this.THEME_COLOR_LIMIT = 12, this.radius = 5, this.strokeWidth = 1, this.nodeBkg = "calculated", this.nodeBorder = "calculated", this.clusterBkg = "calculated", this.clusterBorder = "calculated", this.defaultLinkColor = "calculated", this.titleColor = "calculated", this.edgeLabelBackground = "calculated", this.actorBorder = "calculated", this.actorBkg = "calculated", this.actorTextColor = "black", this.actorLineColor = "calculated", this.signalColor = "calculated", this.signalTextColor = "calculated", this.labelBoxBkgColor = "calculated", this.labelBoxBorderColor = "calculated", this.labelTextColor = "calculated", this.loopTextColor = "calculated", this.noteBorderColor = "calculated", this.noteBkgColor = "#fff5ad", this.noteTextColor = "calculated", this.activationBorderColor = "#666", this.activationBkgColor = "#f4f4f4", this.sequenceNumberColor = "white", this.clusterBkg = "#FBFBFF", this.sectionBkgColor = "calculated", this.altSectionBkgColor = "calculated", this.sectionBkgColor2 = "calculated", this.excludeBkgColor = "#eeeeee", this.taskBorderColor = "calculated", this.taskBkgColor = "calculated", this.taskTextLightColor = "calculated", this.taskTextColor = this.taskTextLightColor, this.taskTextDarkColor = "calculated", this.taskTextOutsideColor = this.taskTextDarkColor, this.taskTextClickableColor = "calculated", this.activeTaskBorderColor = "calculated", this.activeTaskBkgColor = "calculated", this.gridColor = "calculated", this.doneTaskBkgColor = "calculated", this.doneTaskBorderColor = "calculated", this.critBorderColor = "calculated", this.critBkgColor = "calculated", this.todayLineColor = "calculated", this.vertLineColor = "calculated", this.sectionBkgColor = Nr(102, 102, 255, 0.49), this.altSectionBkgColor = "white", this.sectionBkgColor2 = "#fff400", this.taskBorderColor = "#534fbc", this.taskBkgColor = "#8a90dd", this.taskTextLightColor = "white", this.taskTextColor = "calculated", this.taskTextDarkColor = "black", this.taskTextOutsideColor = "calculated", this.taskTextClickableColor = "#003163", this.activeTaskBorderColor = "#534fbc", this.activeTaskBkgColor = "#bfc7ff", this.gridColor = "lightgrey", this.doneTaskBkgColor = "lightgrey", this.doneTaskBorderColor = "grey", this.critBorderColor = "#ff8888", this.critBkgColor = "red", this.todayLineColor = "red", this.vertLineColor = "navy", this.noteFontWeight = this.noteFontWeight || "normal", this.fontWeight = this.fontWeight || "normal", this.personBorder = this.primaryBorderColor, this.personBkg = this.mainBkg, this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.rowOdd = "calculated", this.rowEven = "calculated", this.labelColor = "black", this.errorBkgColor = "#552222", this.errorTextColor = "#552222", this.useGradient = !1, this.gradientStart = this.primaryBorderColor, this.gradientStop = this.secondaryBorderColor, this.dropShadow = "drop-shadow(1px 2px 2px rgba(185, 185, 185, 1))", this.updateColors();
  }
  updateColors() {
    this.cScale0 = this.cScale0 || this.primaryColor, this.cScale1 = this.cScale1 || this.secondaryColor, this.cScale2 = this.cScale2 || this.tertiaryColor, this.cScale3 = this.cScale3 || S(this.primaryColor, { h: 30 }), this.cScale4 = this.cScale4 || S(this.primaryColor, { h: 60 }), this.cScale5 = this.cScale5 || S(this.primaryColor, { h: 90 }), this.cScale6 = this.cScale6 || S(this.primaryColor, { h: 120 }), this.cScale7 = this.cScale7 || S(this.primaryColor, { h: 150 }), this.cScale8 = this.cScale8 || S(this.primaryColor, { h: 210 }), this.cScale9 = this.cScale9 || S(this.primaryColor, { h: 270 }), this.cScale10 = this.cScale10 || S(this.primaryColor, { h: 300 }), this.cScale11 = this.cScale11 || S(this.primaryColor, { h: 330 }), this.cScalePeer1 = this.cScalePeer1 || H(this.secondaryColor, 45), this.cScalePeer2 = this.cScalePeer2 || H(this.tertiaryColor, 40);
    for (let e = 0; e < this.THEME_COLOR_LIMIT; e++)
      this["cScale" + e] = H(this["cScale" + e], 10), this["cScalePeer" + e] = this["cScalePeer" + e] || H(this["cScale" + e], 25);
    for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || S(this["cScale" + e], { h: 180 });
    for (let e = 0; e < 5; e++)
      this["surface" + e] = this["surface" + e] || S(this.mainBkg, {
        h: 30,
        l: -(5 + e * 5)
      }), this["surfacePeer" + e] = this["surfacePeer" + e] || S(this.mainBkg, {
        h: 30,
        l: -(7 + e * 5)
      });
    if (this.scaleLabelColor = this.scaleLabelColor !== "calculated" && this.scaleLabelColor ? this.scaleLabelColor : this.labelTextColor, this.labelTextColor !== "calculated") {
      this.cScaleLabel0 = this.cScaleLabel0 || E(this.labelTextColor), this.cScaleLabel3 = this.cScaleLabel3 || E(this.labelTextColor);
      for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.labelTextColor;
    }
    this.nodeBkg = this.mainBkg, this.nodeBorder = this.border1, this.clusterBkg = this.secondBkg, this.clusterBorder = this.border2, this.defaultLinkColor = this.lineColor, this.titleColor = this.textColor, this.edgeLabelBackground = this.labelBackground, this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.actorBorder = this.border1, this.actorBkg = this.mainBkg, this.labelBoxBkgColor = this.actorBkg, this.signalColor = this.textColor, this.signalTextColor = this.textColor, this.labelBoxBorderColor = this.actorBorder, this.labelTextColor = this.actorTextColor, this.loopTextColor = this.actorTextColor, this.noteBorderColor = this.border2, this.noteTextColor = this.actorTextColor, this.actorLineColor = this.actorBorder, this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.taskTextColor = this.taskTextLightColor, this.taskTextOutsideColor = this.taskTextDarkColor, this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.rowOdd = this.rowOdd || R(this.primaryColor, 75) || "#ffffff", this.rowEven = this.rowEven || R(this.primaryColor, 1), this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.specialStateColor = this.lineColor, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.classText = this.primaryTextColor, this.fillType0 = this.primaryColor, this.fillType1 = this.secondaryColor, this.fillType2 = S(this.primaryColor, { h: 64 }), this.fillType3 = S(this.secondaryColor, { h: 64 }), this.fillType4 = S(this.primaryColor, { h: -64 }), this.fillType5 = S(this.secondaryColor, { h: -64 }), this.fillType6 = S(this.primaryColor, { h: 128 }), this.fillType7 = S(this.secondaryColor, { h: 128 }), this.pie1 = this.pie1 || this.primaryColor, this.pie2 = this.pie2 || this.secondaryColor, this.pie3 = this.pie3 || S(this.tertiaryColor, { l: -40 }), this.pie4 = this.pie4 || S(this.primaryColor, { l: -10 }), this.pie5 = this.pie5 || S(this.secondaryColor, { l: -30 }), this.pie6 = this.pie6 || S(this.tertiaryColor, { l: -20 }), this.pie7 = this.pie7 || S(this.primaryColor, {
      h: 60,
      l: -20
    }), this.pie8 = this.pie8 || S(this.primaryColor, {
      h: -60,
      l: -40
    }), this.pie9 = this.pie9 || S(this.primaryColor, {
      h: 120,
      l: -40
    }), this.pie10 = this.pie10 || S(this.primaryColor, {
      h: 60,
      l: -40
    }), this.pie11 = this.pie11 || S(this.primaryColor, {
      h: -90,
      l: -40
    }), this.pie12 = this.pie12 || S(this.primaryColor, {
      h: 120,
      l: -30
    }), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.venn1 = this.venn1 ?? S(this.primaryColor, { l: -30 }), this.venn2 = this.venn2 ?? S(this.secondaryColor, { l: -30 }), this.venn3 = this.venn3 ?? S(this.tertiaryColor, { l: -40 }), this.venn4 = this.venn4 ?? S(this.primaryColor, {
      h: 60,
      l: -30
    }), this.venn5 = this.venn5 ?? S(this.primaryColor, {
      h: -60,
      l: -30
    }), this.venn6 = this.venn6 ?? S(this.secondaryColor, {
      h: 60,
      l: -30
    }), this.venn7 = this.venn7 ?? S(this.primaryColor, {
      h: 120,
      l: -30
    }), this.venn8 = this.venn8 ?? S(this.secondaryColor, {
      h: 120,
      l: -30
    }), this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.cynefin = {
      domainFontSize: this.cynefin?.domainFontSize || 16,
      itemFontSize: this.cynefin?.itemFontSize || 12,
      boundaryColor: this.cynefin?.boundaryColor || this.lineColor,
      boundaryWidth: this.cynefin?.boundaryWidth || 2,
      cliffColor: this.cynefin?.cliffColor || "#8B0000",
      cliffWidth: this.cynefin?.cliffWidth || 4,
      arrowColor: this.cynefin?.arrowColor || this.lineColor,
      arrowWidth: this.cynefin?.arrowWidth || 2,
      complexBg: this.cynefin?.complexBg || "#E8F5E9",
      complicatedBg: this.cynefin?.complicatedBg || "#E3F2FD",
      chaoticBg: this.cynefin?.chaoticBg || "#FBE9E7",
      clearBg: this.cynefin?.clearBg || "#FFF8E1",
      confusionBg: this.cynefin?.confusionBg || "#F3E5F5",
      textColor: this.cynefin?.textColor || this.textColor,
      labelColor: this.cynefin?.labelColor || this.primaryTextColor
    }, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || S(this.primaryColor, {
      r: 5,
      g: 5,
      b: 5
    }), this.quadrant3Fill = this.quadrant3Fill || S(this.primaryColor, {
      r: 10,
      g: 10,
      b: 10
    }), this.quadrant4Fill = this.quadrant4Fill || S(this.primaryColor, {
      r: 15,
      g: 15,
      b: 15
    }), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || S(this.primaryTextColor, {
      r: -5,
      g: -5,
      b: -5
    }), this.quadrant3TextFill = this.quadrant3TextFill || S(this.primaryTextColor, {
      r: -10,
      g: -10,
      b: -10
    }), this.quadrant4TextFill = this.quadrant4TextFill || S(this.primaryTextColor, {
      r: -15,
      g: -15,
      b: -15
    }), this.quadrantPointFill = this.quadrantPointFill || $e(this.quadrant1Fill) ? R(this.quadrant1Fill) : H(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.radar = {
      axisColor: this.radar?.axisColor || this.lineColor,
      axisStrokeWidth: this.radar?.axisStrokeWidth || 2,
      axisLabelFontSize: this.radar?.axisLabelFontSize || 12,
      curveOpacity: this.radar?.curveOpacity || 0.5,
      curveStrokeWidth: this.radar?.curveStrokeWidth || 2,
      graticuleColor: this.radar?.graticuleColor || "#DEDEDE",
      graticuleStrokeWidth: this.radar?.graticuleStrokeWidth || 1,
      graticuleOpacity: this.radar?.graticuleOpacity || 0.3,
      legendBoxSize: this.radar?.legendBoxSize || 12,
      legendFontSize: this.radar?.legendFontSize || 12
    }, this.wardleyEvolutionColor = this.wardleyEvolutionColor || "#dc3545", this.wardley = {
      backgroundColor: this.wardley?.backgroundColor || this.background,
      axisColor: this.wardley?.axisColor || this.lineColor,
      axisTextColor: this.wardley?.axisTextColor || this.primaryTextColor,
      gridColor: this.wardley?.gridColor || this.gridColor,
      componentFill: this.wardley?.componentFill || this.background,
      componentStroke: this.wardley?.componentStroke || this.lineColor,
      componentLabelColor: this.wardley?.componentLabelColor || this.primaryTextColor,
      linkStroke: this.wardley?.linkStroke || this.lineColor,
      evolutionStroke: this.wardley?.evolutionStroke || this.wardleyEvolutionColor,
      annotationStroke: this.wardley?.annotationStroke || this.lineColor,
      annotationTextColor: this.wardley?.annotationTextColor || this.primaryTextColor,
      annotationFill: this.wardley?.annotationFill || this.background
    }, this.xyChart = {
      backgroundColor: this.xyChart?.backgroundColor || this.background,
      titleColor: this.xyChart?.titleColor || this.primaryTextColor,
      dataLabelColor: this.xyChart?.dataLabelColor || this.primaryTextColor,
      legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
      xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
      xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
      xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
      xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
      yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
      yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
      yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
      yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
      plotColorPalette: this.xyChart?.plotColorPalette || "#ECECFF,#8493A6,#FFC3A0,#DCDDE1,#B8E994,#D1A36F,#C3CDE6,#FFB6C1,#496078,#F8F3E3"
    }, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || this.labelBackground, this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = this.git0 || this.primaryColor, this.git1 = this.git1 || this.secondaryColor, this.git2 = this.git2 || this.tertiaryColor, this.git3 = this.git3 || S(this.primaryColor, { h: -30 }), this.git4 = this.git4 || S(this.primaryColor, { h: -60 }), this.git5 = this.git5 || S(this.primaryColor, { h: -90 }), this.git6 = this.git6 || S(this.primaryColor, { h: 60 }), this.git7 = this.git7 || S(this.primaryColor, { h: 120 }), this.darkMode ? (this.git0 = R(this.git0, 25), this.git1 = R(this.git1, 25), this.git2 = R(this.git2, 25), this.git3 = R(this.git3, 25), this.git4 = R(this.git4, 25), this.git5 = R(this.git5, 25), this.git6 = R(this.git6, 25), this.git7 = R(this.git7, 25)) : (this.git0 = H(this.git0, 25), this.git1 = H(this.git1, 25), this.git2 = H(this.git2, 25), this.git3 = H(this.git3, 25), this.git4 = H(this.git4, 25), this.git5 = H(this.git5, 25), this.git6 = H(this.git6, 25), this.git7 = H(this.git7, 25)), this.gitInv0 = this.gitInv0 || H(E(this.git0), 25), this.gitInv1 = this.gitInv1 || E(this.git1), this.gitInv2 = this.gitInv2 || E(this.git2), this.gitInv3 = this.gitInv3 || E(this.git3), this.gitInv4 = this.gitInv4 || E(this.git4), this.gitInv5 = this.gitInv5 || E(this.git5), this.gitInv6 = this.gitInv6 || E(this.git6), this.gitInv7 = this.gitInv7 || E(this.git7), this.gitBranchLabel0 = this.gitBranchLabel0 || E(this.labelTextColor), this.gitBranchLabel1 = this.gitBranchLabel1 || this.labelTextColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.labelTextColor, this.gitBranchLabel3 = this.gitBranchLabel3 || E(this.labelTextColor), this.gitBranchLabel4 = this.gitBranchLabel4 || this.labelTextColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.labelTextColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.labelTextColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.labelTextColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.emUiFill = this.emUiFill || "white", this.emUiStroke = this.emUiStroke || "#dbdada", this.emProcessorFill = this.emProcessorFill || "#edb3f6", this.emProcessorStroke = this.emProcessorStroke || "#b88cbf", this.emReadModelFill = this.emReadModelFill || "#d3f1a2", this.emReadModelStroke = this.emReadModelStroke || "#a3b732", this.emCommandFill = this.emCommandFill || "#bcd6fe", this.emCommandStroke = this.emCommandStroke || "#679ac3", this.emEventFill = this.emEventFill || "#ffb778", this.emEventStroke = this.emEventStroke || "#c19a0f", this.emSwimlaneBackgroundOdd = this.emSwimlaneBackgroundOdd || "rgb(250,250,250)", this.emSwimlaneBackgroundStroke = this.emSwimlaneBackgroundStroke || "rgb(240,240,240)", this.emArrowhead = this.emArrowhead || this.lineColor, this.emRelationStroke = this.emRelationStroke || this.lineColor, this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || nr, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || lr;
  }
  calculate(e) {
    if (Object.keys(this).forEach((r) => {
      this[r] === "calculated" && (this[r] = void 0);
    }), typeof e != "object") {
      this.updateColors();
      return;
    }
    const t = Object.keys(e);
    t.forEach((r) => {
      this[r] = e[r];
    }), this.updateColors(), t.forEach((r) => {
      this[r] = Ve(this[r], e[r]);
    });
  }
}, p(Zs, "Theme"), Zs), h2 = /* @__PURE__ */ p((e) => {
  const t = new l2();
  return t.calculate(e), t;
}, "getThemeVariables"), c2 = (Qs = class {
  constructor() {
    this.background = "#f4f4f4", this.primaryColor = "#cde498", this.secondaryColor = "#cdffb2", this.background = "white", this.mainBkg = "#cde498", this.secondBkg = "#cdffb2", this.lineColor = "green", this.border1 = "#13540c", this.border2 = "#6eaa49", this.arrowheadColor = "green", this.fontFamily = '"trebuchet ms", verdana, arial, sans-serif', this.fontSize = "16px", this.tertiaryColor = R("#cde498", 10), this.primaryBorderColor = Ft(this.primaryColor, this.darkMode), this.secondaryBorderColor = Ft(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = Ft(this.tertiaryColor, this.darkMode), this.primaryTextColor = E(this.primaryColor), this.secondaryTextColor = E(this.secondaryColor), this.tertiaryTextColor = E(this.primaryColor), this.lineColor = E(this.background), this.textColor = E(this.background), this.THEME_COLOR_LIMIT = 12, this.radius = 5, this.strokeWidth = 1, this.nodeBkg = "calculated", this.nodeBorder = "calculated", this.clusterBkg = "calculated", this.clusterBorder = "calculated", this.defaultLinkColor = "calculated", this.titleColor = "#333", this.edgeLabelBackground = "#e8e8e8", this.actorBorder = "calculated", this.actorBkg = "calculated", this.actorTextColor = "black", this.actorLineColor = "calculated", this.signalColor = "#333", this.signalTextColor = "#333", this.labelBoxBkgColor = "calculated", this.labelBoxBorderColor = "#326932", this.labelTextColor = "calculated", this.loopTextColor = "calculated", this.noteBorderColor = "calculated", this.noteBkgColor = "#fff5ad", this.noteTextColor = "calculated", this.activationBorderColor = "#666", this.activationBkgColor = "#f4f4f4", this.sequenceNumberColor = "white", this.sectionBkgColor = "#6eaa49", this.altSectionBkgColor = "white", this.sectionBkgColor2 = "#6eaa49", this.excludeBkgColor = "#eeeeee", this.taskBorderColor = "calculated", this.taskBkgColor = "#487e3a", this.taskTextLightColor = "white", this.taskTextColor = "calculated", this.taskTextDarkColor = "black", this.taskTextOutsideColor = "calculated", this.taskTextClickableColor = "#003163", this.activeTaskBorderColor = "calculated", this.activeTaskBkgColor = "calculated", this.gridColor = "lightgrey", this.doneTaskBkgColor = "lightgrey", this.doneTaskBorderColor = "grey", this.critBorderColor = "#ff8888", this.critBkgColor = "red", this.todayLineColor = "red", this.vertLineColor = "#00BFFF", this.personBorder = this.primaryBorderColor, this.personBkg = this.mainBkg, this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.noteFontWeight = "normal", this.fontWeight = "normal", this.labelColor = "black", this.errorBkgColor = "#552222", this.errorTextColor = "#552222", this.useGradient = !0, this.gradientStart = this.primaryBorderColor, this.gradientStop = this.secondaryBorderColor, this.dropShadow = "drop-shadow( 1px 2px 2px rgba(185,185,185,0.5))";
  }
  updateColors() {
    this.actorBorder = H(this.mainBkg, 20), this.actorBkg = this.mainBkg, this.labelBoxBkgColor = this.actorBkg, this.labelTextColor = this.actorTextColor, this.loopTextColor = this.actorTextColor, this.noteBorderColor = this.border2, this.noteTextColor = this.actorTextColor, this.actorLineColor = this.actorBorder, this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.cScale0 = this.cScale0 || this.primaryColor, this.cScale1 = this.cScale1 || this.secondaryColor, this.cScale2 = this.cScale2 || this.tertiaryColor, this.cScale3 = this.cScale3 || S(this.primaryColor, { h: 30 }), this.cScale4 = this.cScale4 || S(this.primaryColor, { h: 60 }), this.cScale5 = this.cScale5 || S(this.primaryColor, { h: 90 }), this.cScale6 = this.cScale6 || S(this.primaryColor, { h: 120 }), this.cScale7 = this.cScale7 || S(this.primaryColor, { h: 150 }), this.cScale8 = this.cScale8 || S(this.primaryColor, { h: 210 }), this.cScale9 = this.cScale9 || S(this.primaryColor, { h: 270 }), this.cScale10 = this.cScale10 || S(this.primaryColor, { h: 300 }), this.cScale11 = this.cScale11 || S(this.primaryColor, { h: 330 }), this.cScalePeer1 = this.cScalePeer1 || H(this.secondaryColor, 45), this.cScalePeer2 = this.cScalePeer2 || H(this.tertiaryColor, 40);
    for (let e = 0; e < this.THEME_COLOR_LIMIT; e++)
      this["cScale" + e] = H(this["cScale" + e], 10), this["cScalePeer" + e] = this["cScalePeer" + e] || H(this["cScale" + e], 25);
    for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || S(this["cScale" + e], { h: 180 });
    this.scaleLabelColor = this.scaleLabelColor !== "calculated" && this.scaleLabelColor ? this.scaleLabelColor : this.labelTextColor;
    for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.scaleLabelColor;
    for (let e = 0; e < 5; e++)
      this["surface" + e] = this["surface" + e] || S(this.mainBkg, {
        h: 30,
        s: -30,
        l: -(5 + e * 5)
      }), this["surfacePeer" + e] = this["surfacePeer" + e] || S(this.mainBkg, {
        h: 30,
        s: -30,
        l: -(8 + e * 5)
      });
    this.nodeBkg = this.mainBkg, this.nodeBorder = this.border1, this.clusterBkg = this.secondBkg, this.clusterBorder = this.border2, this.defaultLinkColor = this.lineColor, this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.taskBorderColor = this.border1, this.taskTextColor = this.taskTextLightColor, this.taskTextOutsideColor = this.taskTextDarkColor, this.activeTaskBorderColor = this.taskBorderColor, this.activeTaskBkgColor = this.mainBkg, this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.rowOdd = this.rowOdd || R(this.mainBkg, 75) || "#ffffff", this.rowEven = this.rowEven || R(this.mainBkg, 20), this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.primaryBorderColor, this.specialStateColor = this.lineColor, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.classText = this.primaryTextColor, this.fillType0 = this.primaryColor, this.fillType1 = this.secondaryColor, this.fillType2 = S(this.primaryColor, { h: 64 }), this.fillType3 = S(this.secondaryColor, { h: 64 }), this.fillType4 = S(this.primaryColor, { h: -64 }), this.fillType5 = S(this.secondaryColor, { h: -64 }), this.fillType6 = S(this.primaryColor, { h: 128 }), this.fillType7 = S(this.secondaryColor, { h: 128 }), this.pie1 = this.pie1 || this.primaryColor, this.pie2 = this.pie2 || this.secondaryColor, this.pie3 = this.pie3 || this.tertiaryColor, this.pie4 = this.pie4 || S(this.primaryColor, { l: -30 }), this.pie5 = this.pie5 || S(this.secondaryColor, { l: -30 }), this.pie6 = this.pie6 || S(this.tertiaryColor, {
      h: 40,
      l: -40
    }), this.pie7 = this.pie7 || S(this.primaryColor, {
      h: 60,
      l: -10
    }), this.pie8 = this.pie8 || S(this.primaryColor, {
      h: -60,
      l: -10
    }), this.pie9 = this.pie9 || S(this.primaryColor, {
      h: 120,
      l: 0
    }), this.pie10 = this.pie10 || S(this.primaryColor, {
      h: 60,
      l: -50
    }), this.pie11 = this.pie11 || S(this.primaryColor, {
      h: -60,
      l: -50
    }), this.pie12 = this.pie12 || S(this.primaryColor, {
      h: 120,
      l: -50
    }), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.venn1 = this.venn1 ?? S(this.primaryColor, { l: -30 }), this.venn2 = this.venn2 ?? S(this.secondaryColor, { l: -30 }), this.venn3 = this.venn3 ?? S(this.tertiaryColor, { l: -30 }), this.venn4 = this.venn4 ?? S(this.primaryColor, {
      h: 60,
      l: -30
    }), this.venn5 = this.venn5 ?? S(this.primaryColor, {
      h: -60,
      l: -30
    }), this.venn6 = this.venn6 ?? S(this.secondaryColor, {
      h: 60,
      l: -30
    }), this.venn7 = this.venn7 ?? S(this.primaryColor, {
      h: 120,
      l: -30
    }), this.venn8 = this.venn8 ?? S(this.secondaryColor, {
      h: 120,
      l: -30
    }), this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.cynefin = {
      domainFontSize: this.cynefin?.domainFontSize || 16,
      itemFontSize: this.cynefin?.itemFontSize || 12,
      boundaryColor: this.cynefin?.boundaryColor || this.lineColor,
      boundaryWidth: this.cynefin?.boundaryWidth || 2,
      cliffColor: this.cynefin?.cliffColor || "#8B4513",
      cliffWidth: this.cynefin?.cliffWidth || 4,
      arrowColor: this.cynefin?.arrowColor || this.lineColor,
      arrowWidth: this.cynefin?.arrowWidth || 2,
      complexBg: this.cynefin?.complexBg || "#C8E6C9",
      complicatedBg: this.cynefin?.complicatedBg || "#DCEDC8",
      chaoticBg: this.cynefin?.chaoticBg || "#FFE0B2",
      clearBg: this.cynefin?.clearBg || "#FFF9C4",
      confusionBg: this.cynefin?.confusionBg || "#D7CCC8",
      textColor: this.cynefin?.textColor || this.textColor,
      labelColor: this.cynefin?.labelColor || this.primaryTextColor
    }, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || S(this.primaryColor, {
      r: 5,
      g: 5,
      b: 5
    }), this.quadrant3Fill = this.quadrant3Fill || S(this.primaryColor, {
      r: 10,
      g: 10,
      b: 10
    }), this.quadrant4Fill = this.quadrant4Fill || S(this.primaryColor, {
      r: 15,
      g: 15,
      b: 15
    }), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || S(this.primaryTextColor, {
      r: -5,
      g: -5,
      b: -5
    }), this.quadrant3TextFill = this.quadrant3TextFill || S(this.primaryTextColor, {
      r: -10,
      g: -10,
      b: -10
    }), this.quadrant4TextFill = this.quadrant4TextFill || S(this.primaryTextColor, {
      r: -15,
      g: -15,
      b: -15
    }), this.quadrantPointFill = this.quadrantPointFill || $e(this.quadrant1Fill) ? R(this.quadrant1Fill) : H(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.packet = {
      startByteColor: this.primaryTextColor,
      endByteColor: this.primaryTextColor,
      labelColor: this.primaryTextColor,
      titleColor: this.primaryTextColor,
      blockStrokeColor: this.primaryTextColor,
      blockFillColor: this.mainBkg
    }, this.radar = {
      axisColor: this.radar?.axisColor || this.lineColor,
      axisStrokeWidth: this.radar?.axisStrokeWidth || 2,
      axisLabelFontSize: this.radar?.axisLabelFontSize || 12,
      curveOpacity: this.radar?.curveOpacity || 0.5,
      curveStrokeWidth: this.radar?.curveStrokeWidth || 2,
      graticuleColor: this.radar?.graticuleColor || "#DEDEDE",
      graticuleStrokeWidth: this.radar?.graticuleStrokeWidth || 1,
      graticuleOpacity: this.radar?.graticuleOpacity || 0.3,
      legendBoxSize: this.radar?.legendBoxSize || 12,
      legendFontSize: this.radar?.legendFontSize || 12
    }, this.wardleyEvolutionColor = this.wardleyEvolutionColor || "#dc3545", this.wardley = {
      backgroundColor: this.wardley?.backgroundColor || this.background,
      axisColor: this.wardley?.axisColor || this.lineColor,
      axisTextColor: this.wardley?.axisTextColor || this.primaryTextColor,
      gridColor: this.wardley?.gridColor || this.gridColor,
      componentFill: this.wardley?.componentFill || this.background,
      componentStroke: this.wardley?.componentStroke || this.lineColor,
      componentLabelColor: this.wardley?.componentLabelColor || this.primaryTextColor,
      linkStroke: this.wardley?.linkStroke || this.lineColor,
      evolutionStroke: this.wardley?.evolutionStroke || this.wardleyEvolutionColor,
      annotationStroke: this.wardley?.annotationStroke || this.lineColor,
      annotationTextColor: this.wardley?.annotationTextColor || this.primaryTextColor,
      annotationFill: this.wardley?.annotationFill || this.background
    }, this.xyChart = {
      backgroundColor: this.xyChart?.backgroundColor || this.background,
      titleColor: this.xyChart?.titleColor || this.primaryTextColor,
      dataLabelColor: this.xyChart?.dataLabelColor || this.primaryTextColor,
      legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
      xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
      xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
      xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
      xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
      yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
      yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
      yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
      yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
      plotColorPalette: this.xyChart?.plotColorPalette || "#CDE498,#FF6B6B,#A0D2DB,#D7BDE2,#F0F0F0,#FFC3A0,#7FD8BE,#FF9A8B,#FAF3E0,#FFF176"
    }, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || this.edgeLabelBackground, this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = this.git0 || this.primaryColor, this.git1 = this.git1 || this.secondaryColor, this.git2 = this.git2 || this.tertiaryColor, this.git3 = this.git3 || S(this.primaryColor, { h: -30 }), this.git4 = this.git4 || S(this.primaryColor, { h: -60 }), this.git5 = this.git5 || S(this.primaryColor, { h: -90 }), this.git6 = this.git6 || S(this.primaryColor, { h: 60 }), this.git7 = this.git7 || S(this.primaryColor, { h: 120 }), this.darkMode ? (this.git0 = R(this.git0, 25), this.git1 = R(this.git1, 25), this.git2 = R(this.git2, 25), this.git3 = R(this.git3, 25), this.git4 = R(this.git4, 25), this.git5 = R(this.git5, 25), this.git6 = R(this.git6, 25), this.git7 = R(this.git7, 25)) : (this.git0 = H(this.git0, 25), this.git1 = H(this.git1, 25), this.git2 = H(this.git2, 25), this.git3 = H(this.git3, 25), this.git4 = H(this.git4, 25), this.git5 = H(this.git5, 25), this.git6 = H(this.git6, 25), this.git7 = H(this.git7, 25)), this.gitInv0 = this.gitInv0 || E(this.git0), this.gitInv1 = this.gitInv1 || E(this.git1), this.gitInv2 = this.gitInv2 || E(this.git2), this.gitInv3 = this.gitInv3 || E(this.git3), this.gitInv4 = this.gitInv4 || E(this.git4), this.gitInv5 = this.gitInv5 || E(this.git5), this.gitInv6 = this.gitInv6 || E(this.git6), this.gitInv7 = this.gitInv7 || E(this.git7), this.gitBranchLabel0 = this.gitBranchLabel0 || E(this.labelTextColor), this.gitBranchLabel1 = this.gitBranchLabel1 || this.labelTextColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.labelTextColor, this.gitBranchLabel3 = this.gitBranchLabel3 || E(this.labelTextColor), this.gitBranchLabel4 = this.gitBranchLabel4 || this.labelTextColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.labelTextColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.labelTextColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.labelTextColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.emUiFill = this.emUiFill || "white", this.emUiStroke = this.emUiStroke || "#dbdada", this.emProcessorFill = this.emProcessorFill || "#edb3f6", this.emProcessorStroke = this.emProcessorStroke || "#b88cbf", this.emReadModelFill = this.emReadModelFill || "#d3f1a2", this.emReadModelStroke = this.emReadModelStroke || "#a3b732", this.emCommandFill = this.emCommandFill || "#bcd6fe", this.emCommandStroke = this.emCommandStroke || "#679ac3", this.emEventFill = this.emEventFill || "#ffb778", this.emEventStroke = this.emEventStroke || "#c19a0f", this.emSwimlaneBackgroundOdd = this.emSwimlaneBackgroundOdd || "rgb(250,250,250)", this.emSwimlaneBackgroundStroke = this.emSwimlaneBackgroundStroke || "rgb(240,240,240)", this.emArrowhead = this.emArrowhead || this.lineColor, this.emRelationStroke = this.emRelationStroke || this.lineColor, this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || nr, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || lr;
  }
  calculate(e) {
    if (typeof e != "object") {
      this.updateColors();
      return;
    }
    const t = Object.keys(e);
    t.forEach((r) => {
      this[r] = e[r];
    }), this.updateColors(), t.forEach((r) => {
      this[r] = Ve(this[r], e[r]);
    });
  }
}, p(Qs, "Theme"), Qs), d2 = /* @__PURE__ */ p((e) => {
  const t = new c2();
  return t.calculate(e), t;
}, "getThemeVariables"), u2 = (Ks = class {
  constructor() {
    this.primaryColor = "#eee", this.contrast = "#707070", this.secondaryColor = R(this.contrast, 55), this.background = "#ffffff", this.tertiaryColor = S(this.primaryColor, { h: -160 }), this.primaryBorderColor = Ft(this.primaryColor, this.darkMode), this.secondaryBorderColor = Ft(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = Ft(this.tertiaryColor, this.darkMode), this.primaryTextColor = E(this.primaryColor), this.secondaryTextColor = E(this.secondaryColor), this.tertiaryTextColor = E(this.tertiaryColor), this.lineColor = E(this.background), this.textColor = E(this.background), this.mainBkg = "#eee", this.secondBkg = "calculated", this.lineColor = "#666", this.border1 = "#999", this.border2 = "calculated", this.note = "#ffa", this.text = "#333", this.critical = "#d42", this.done = "#bbb", this.arrowheadColor = "#333333", this.fontFamily = '"trebuchet ms", verdana, arial, sans-serif', this.fontSize = "16px", this.THEME_COLOR_LIMIT = 12, this.radius = 5, this.strokeWidth = 1, this.nodeBkg = "calculated", this.nodeBorder = "calculated", this.clusterBkg = "calculated", this.clusterBorder = "calculated", this.defaultLinkColor = "calculated", this.titleColor = "calculated", this.edgeLabelBackground = "white", this.actorBorder = "calculated", this.actorBkg = "calculated", this.actorTextColor = "calculated", this.actorLineColor = this.actorBorder, this.signalColor = "calculated", this.signalTextColor = "calculated", this.labelBoxBkgColor = "calculated", this.labelBoxBorderColor = "calculated", this.labelTextColor = "calculated", this.loopTextColor = "calculated", this.noteBorderColor = "calculated", this.noteBkgColor = "calculated", this.noteTextColor = "calculated", this.activationBorderColor = "#666", this.activationBkgColor = "#f4f4f4", this.sequenceNumberColor = "white", this.sectionBkgColor = "calculated", this.altSectionBkgColor = "white", this.sectionBkgColor2 = "calculated", this.excludeBkgColor = "#eeeeee", this.taskBorderColor = "calculated", this.taskBkgColor = "calculated", this.taskTextLightColor = "white", this.taskTextColor = "calculated", this.taskTextDarkColor = "calculated", this.taskTextOutsideColor = "calculated", this.taskTextClickableColor = "#003163", this.activeTaskBorderColor = "calculated", this.activeTaskBkgColor = "calculated", this.gridColor = "calculated", this.doneTaskBkgColor = "calculated", this.doneTaskBorderColor = "calculated", this.critBkgColor = "calculated", this.critBorderColor = "calculated", this.todayLineColor = "calculated", this.vertLineColor = "calculated", this.personBorder = this.primaryBorderColor, this.personBkg = this.mainBkg, this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.noteFontWeight = "normal", this.fontWeight = "normal", this.rowOdd = this.rowOdd || R(this.mainBkg, 75) || "#ffffff", this.rowEven = this.rowEven || "#f4f4f4", this.labelColor = "black", this.errorBkgColor = "#552222", this.errorTextColor = "#552222", this.useGradient = !0, this.gradientStart = this.primaryBorderColor, this.gradientStop = this.secondaryBorderColor, this.dropShadow = "drop-shadow( 1px 2px 2px rgba(185,185,185,1))";
  }
  updateColors() {
    this.secondBkg = R(this.contrast, 55), this.border2 = this.contrast, this.actorBorder = R(this.border1, 23), this.actorBkg = this.mainBkg, this.actorTextColor = this.text, this.actorLineColor = this.actorBorder, this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.signalColor = this.text, this.signalTextColor = this.text, this.labelBoxBkgColor = this.actorBkg, this.labelBoxBorderColor = this.actorBorder, this.labelTextColor = this.text, this.loopTextColor = this.text, this.noteBorderColor = "#999", this.noteBkgColor = "#666", this.noteTextColor = "#fff", this.cScale0 = this.cScale0 || "#555", this.cScale1 = this.cScale1 || "#F4F4F4", this.cScale2 = this.cScale2 || "#555", this.cScale3 = this.cScale3 || "#BBB", this.cScale4 = this.cScale4 || "#777", this.cScale5 = this.cScale5 || "#999", this.cScale6 = this.cScale6 || "#DDD", this.cScale7 = this.cScale7 || "#FFF", this.cScale8 = this.cScale8 || "#DDD", this.cScale9 = this.cScale9 || "#BBB", this.cScale10 = this.cScale10 || "#999", this.cScale11 = this.cScale11 || "#777";
    for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || E(this["cScale" + e]);
    for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this.darkMode ? this["cScalePeer" + e] = this["cScalePeer" + e] || R(this["cScale" + e], 10) : this["cScalePeer" + e] = this["cScalePeer" + e] || H(this["cScale" + e], 10);
    this.scaleLabelColor = this.scaleLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.cScaleLabel0 = this.cScaleLabel0 || this.cScale1, this.cScaleLabel2 = this.cScaleLabel2 || this.cScale1;
    for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.scaleLabelColor;
    for (let e = 0; e < 5; e++)
      this["surface" + e] = this["surface" + e] || S(this.mainBkg, { l: -(5 + e * 5) }), this["surfacePeer" + e] = this["surfacePeer" + e] || S(this.mainBkg, { l: -(8 + e * 5) });
    this.nodeBkg = this.mainBkg, this.nodeBorder = this.border1, this.clusterBkg = this.secondBkg, this.clusterBorder = this.border2, this.defaultLinkColor = this.lineColor, this.titleColor = this.text, this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.sectionBkgColor = R(this.contrast, 30), this.sectionBkgColor2 = R(this.contrast, 30), this.taskBorderColor = H(this.contrast, 10), this.taskBkgColor = this.contrast, this.taskTextColor = this.taskTextLightColor, this.taskTextDarkColor = this.text, this.taskTextOutsideColor = this.taskTextDarkColor, this.activeTaskBorderColor = this.taskBorderColor, this.activeTaskBkgColor = this.mainBkg, this.gridColor = R(this.border1, 30), this.doneTaskBkgColor = this.done, this.doneTaskBorderColor = this.lineColor, this.critBkgColor = this.critical, this.critBorderColor = H(this.critBkgColor, 10), this.todayLineColor = this.critBkgColor, this.vertLineColor = this.critBkgColor, this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.transitionColor = this.transitionColor || "#000", this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f4f4f4", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.stateBorder = this.stateBorder || "#000", this.innerEndBackground = this.primaryBorderColor, this.specialStateColor = "#222", this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.classText = this.primaryTextColor, this.fillType0 = this.primaryColor, this.fillType1 = this.secondaryColor, this.fillType2 = S(this.primaryColor, { h: 64 }), this.fillType3 = S(this.secondaryColor, { h: 64 }), this.fillType4 = S(this.primaryColor, { h: -64 }), this.fillType5 = S(this.secondaryColor, { h: -64 }), this.fillType6 = S(this.primaryColor, { h: 128 }), this.fillType7 = S(this.secondaryColor, { h: 128 });
    for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["pie" + e] = this["cScale" + e];
    this.pie12 = this.pie0, this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7";
    for (let e = 0; e < 8; e++) this["venn" + (e + 1)] = this["venn" + (e + 1)] ?? this["cScale" + e];
    this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.cynefin = {
      domainFontSize: this.cynefin?.domainFontSize || 16,
      itemFontSize: this.cynefin?.itemFontSize || 12,
      boundaryColor: this.cynefin?.boundaryColor || this.lineColor,
      boundaryWidth: this.cynefin?.boundaryWidth || 2,
      cliffColor: this.cynefin?.cliffColor || "#8B0000",
      cliffWidth: this.cynefin?.cliffWidth || 4,
      arrowColor: this.cynefin?.arrowColor || this.lineColor,
      arrowWidth: this.cynefin?.arrowWidth || 2,
      complexBg: this.cynefin?.complexBg || "#E8F5E9",
      complicatedBg: this.cynefin?.complicatedBg || "#E3F2FD",
      chaoticBg: this.cynefin?.chaoticBg || "#FBE9E7",
      clearBg: this.cynefin?.clearBg || "#FFF8E1",
      confusionBg: this.cynefin?.confusionBg || "#F3E5F5",
      textColor: this.cynefin?.textColor || this.textColor,
      labelColor: this.cynefin?.labelColor || this.primaryTextColor
    }, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || S(this.primaryColor, {
      r: 5,
      g: 5,
      b: 5
    }), this.quadrant3Fill = this.quadrant3Fill || S(this.primaryColor, {
      r: 10,
      g: 10,
      b: 10
    }), this.quadrant4Fill = this.quadrant4Fill || S(this.primaryColor, {
      r: 15,
      g: 15,
      b: 15
    }), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || S(this.primaryTextColor, {
      r: -5,
      g: -5,
      b: -5
    }), this.quadrant3TextFill = this.quadrant3TextFill || S(this.primaryTextColor, {
      r: -10,
      g: -10,
      b: -10
    }), this.quadrant4TextFill = this.quadrant4TextFill || S(this.primaryTextColor, {
      r: -15,
      g: -15,
      b: -15
    }), this.quadrantPointFill = this.quadrantPointFill || $e(this.quadrant1Fill) ? R(this.quadrant1Fill) : H(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
      backgroundColor: this.xyChart?.backgroundColor || this.background,
      titleColor: this.xyChart?.titleColor || this.primaryTextColor,
      dataLabelColor: this.xyChart?.dataLabelColor || this.primaryTextColor,
      legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
      xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
      xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
      xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
      xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
      yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
      yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
      yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
      yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
      plotColorPalette: this.xyChart?.plotColorPalette || "#EEE,#6BB8E4,#8ACB88,#C7ACD6,#E8DCC2,#FFB2A8,#FFF380,#7E8D91,#FFD8B1,#FAF3E0"
    }, this.radar = {
      axisColor: this.radar?.axisColor || this.lineColor,
      axisStrokeWidth: this.radar?.axisStrokeWidth || 2,
      axisLabelFontSize: this.radar?.axisLabelFontSize || 12,
      curveOpacity: this.radar?.curveOpacity || 0.5,
      curveStrokeWidth: this.radar?.curveStrokeWidth || 2,
      graticuleColor: this.radar?.graticuleColor || "#DEDEDE",
      graticuleStrokeWidth: this.radar?.graticuleStrokeWidth || 1,
      graticuleOpacity: this.radar?.graticuleOpacity || 0.3,
      legendBoxSize: this.radar?.legendBoxSize || 12,
      legendFontSize: this.radar?.legendFontSize || 12
    }, this.wardleyEvolutionColor = this.wardleyEvolutionColor || "#dc3545", this.wardley = {
      backgroundColor: this.wardley?.backgroundColor || this.background,
      axisColor: this.wardley?.axisColor || this.lineColor,
      axisTextColor: this.wardley?.axisTextColor || this.primaryTextColor,
      gridColor: this.wardley?.gridColor || this.gridColor,
      componentFill: this.wardley?.componentFill || this.background,
      componentStroke: this.wardley?.componentStroke || this.lineColor,
      componentLabelColor: this.wardley?.componentLabelColor || this.primaryTextColor,
      linkStroke: this.wardley?.linkStroke || this.lineColor,
      evolutionStroke: this.wardley?.evolutionStroke || this.wardleyEvolutionColor,
      annotationStroke: this.wardley?.annotationStroke || this.lineColor,
      annotationTextColor: this.wardley?.annotationTextColor || this.primaryTextColor,
      annotationFill: this.wardley?.annotationFill || this.background
    }, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || this.edgeLabelBackground, this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = H(this.pie1, 25) || this.primaryColor, this.git1 = this.pie2 || this.secondaryColor, this.git2 = this.pie3 || this.tertiaryColor, this.git3 = this.pie4 || S(this.primaryColor, { h: -30 }), this.git4 = this.pie5 || S(this.primaryColor, { h: -60 }), this.git5 = this.pie6 || S(this.primaryColor, { h: -90 }), this.git6 = this.pie7 || S(this.primaryColor, { h: 60 }), this.git7 = this.pie8 || S(this.primaryColor, { h: 120 }), this.gitInv0 = this.gitInv0 || E(this.git0), this.gitInv1 = this.gitInv1 || E(this.git1), this.gitInv2 = this.gitInv2 || E(this.git2), this.gitInv3 = this.gitInv3 || E(this.git3), this.gitInv4 = this.gitInv4 || E(this.git4), this.gitInv5 = this.gitInv5 || E(this.git5), this.gitInv6 = this.gitInv6 || E(this.git6), this.gitInv7 = this.gitInv7 || E(this.git7), this.branchLabelColor = this.branchLabelColor || this.labelTextColor, this.gitBranchLabel0 = this.branchLabelColor, this.gitBranchLabel1 = "white", this.gitBranchLabel2 = this.branchLabelColor, this.gitBranchLabel3 = "white", this.gitBranchLabel4 = this.branchLabelColor, this.gitBranchLabel5 = this.branchLabelColor, this.gitBranchLabel6 = this.branchLabelColor, this.gitBranchLabel7 = this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.emUiFill = this.emUiFill || "white", this.emUiStroke = this.emUiStroke || "#dbdada", this.emProcessorFill = this.emProcessorFill || "#edb3f6", this.emProcessorStroke = this.emProcessorStroke || "#b88cbf", this.emReadModelFill = this.emReadModelFill || "#d3f1a2", this.emReadModelStroke = this.emReadModelStroke || "#a3b732", this.emCommandFill = this.emCommandFill || "#bcd6fe", this.emCommandStroke = this.emCommandStroke || "#679ac3", this.emEventFill = this.emEventFill || "#ffb778", this.emEventStroke = this.emEventStroke || "#c19a0f", this.emSwimlaneBackgroundOdd = this.emSwimlaneBackgroundOdd || "rgb(250,250,250)", this.emSwimlaneBackgroundStroke = this.emSwimlaneBackgroundStroke || "rgb(240,240,240)", this.emArrowhead = this.emArrowhead || this.lineColor, this.emRelationStroke = this.emRelationStroke || this.lineColor, this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || nr, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || lr;
  }
  calculate(e) {
    if (typeof e != "object") {
      this.updateColors();
      return;
    }
    const t = Object.keys(e);
    t.forEach((r) => {
      this[r] = e[r];
    }), this.updateColors(), t.forEach((r) => {
      this[r] = Ve(this[r], e[r]);
    });
  }
}, p(Ks, "Theme"), Ks), p2 = /* @__PURE__ */ p((e) => {
  const t = new u2();
  return t.calculate(e), t;
}, "getThemeVariables"), g2 = (Js = class {
  constructor() {
    this.background = "#ffffff", this.primaryColor = "#cccccc", this.mainBkg = "#ffffff", this.noteBkgColor = "#fff5ad", this.noteTextColor = "#333", this.THEME_COLOR_LIMIT = 12, this.radius = 3, this.strokeWidth = 2, this.primaryBorderColor = Ft(this.primaryColor, this.darkMode), this.fontFamily = "arial, sans-serif", this.fontSize = "14px", this.nodeBorder = "#000000", this.stateBorder = "#000000", this.useGradient = !0, this.gradientStart = "#0042eb", this.gradientStop = "#eb0042", this.dropShadow = "drop-shadow( 0px 1px 2px rgba(0, 0, 0, 0.25));", this.tertiaryColor = "#ffffff", this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.noteFontWeight = "normal", this.fontWeight = "normal";
  }
  updateColors() {
    this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#333"), this.secondaryColor = this.secondaryColor || S(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || S(this.primaryColor, {
      h: 180,
      l: 5
    }), this.primaryBorderColor = this.primaryBorderColor || Ft(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || Ft(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || Ft(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || Ft(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#fff5ad", this.noteTextColor = this.noteTextColor || "#333", this.secondaryTextColor = this.secondaryTextColor || E(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || E(this.tertiaryColor), this.lineColor = this.lineColor || E(this.background), this.arrowheadColor = this.arrowheadColor || E(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.nodeBorder = this.nodeBorder || this.primaryBorderColor, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? H(this.secondaryColor, 30) : this.secondaryColor), this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || H(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || E(this.lineColor), this.rectBkgColor = this.rectBkgColor || ($e(this.background) ? R(this.background, 4) : H(this.background, 4));
    const e = "#ECECFE", t = "#E9E9F1", r = S(e, {
      h: 180,
      l: 5
    });
    if (this.sectionBkgColor = this.sectionBkgColor || r, this.altSectionBkgColor = this.altSectionBkgColor || "white", this.sectionBkgColor = this.sectionBkgColor || t, this.sectionBkgColor2 = this.sectionBkgColor2 || e, this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || e, this.activeTaskBorderColor = this.activeTaskBorderColor || e, this.activeTaskBkgColor = this.activeTaskBkgColor || R(e, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || "lightgrey", this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.taskTextColor = this.taskTextColor || this.textColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.vertLineColor = this.vertLineColor || this.primaryBorderColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor, this.cScale0 = this.cScale0 || e, this.cScale1 = this.cScale1 || t, this.cScale2 = this.cScale2 || r, this.cScale3 = this.cScale3 || S(e, { h: 30 }), this.cScale4 = this.cScale4 || S(e, { h: 60 }), this.cScale5 = this.cScale5 || S(e, { h: 90 }), this.cScale6 = this.cScale6 || S(e, { h: 120 }), this.cScale7 = this.cScale7 || S(e, { h: 150 }), this.cScale8 = this.cScale8 || S(e, {
      h: 210,
      l: 150
    }), this.cScale9 = this.cScale9 || S(e, { h: 270 }), this.cScale10 = this.cScale10 || S(e, { h: 300 }), this.cScale11 = this.cScale11 || S(e, { h: 330 }), this.darkMode) for (let o = 0; o < this.THEME_COLOR_LIMIT; o++) this["cScale" + o] = H(this["cScale" + o], 75);
    else for (let o = 0; o < this.THEME_COLOR_LIMIT; o++) this["cScale" + o] = H(this["cScale" + o], 25);
    for (let o = 0; o < this.THEME_COLOR_LIMIT; o++) this["cScaleInv" + o] = this["cScaleInv" + o] || E(this["cScale" + o]);
    for (let o = 0; o < this.THEME_COLOR_LIMIT; o++) this.darkMode ? this["cScalePeer" + o] = this["cScalePeer" + o] || R(this["cScale" + o], 10) : this["cScalePeer" + o] = this["cScalePeer" + o] || H(this["cScale" + o], 10);
    this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
    for (let o = 0; o < this.THEME_COLOR_LIMIT; o++) this["cScaleLabel" + o] = this["cScaleLabel" + o] || this.scaleLabelColor;
    const i = this.darkMode ? -4 : -1;
    for (let o = 0; o < 5; o++)
      this["surface" + o] = this["surface" + o] || S(this.mainBkg, {
        h: 180,
        s: -15,
        l: i * (5 + o * 3)
      }), this["surfacePeer" + o] = this["surfacePeer" + o] || S(this.mainBkg, {
        h: 180,
        s: -15,
        l: i * (8 + o * 3)
      });
    this.classText = this.classText || this.textColor, this.fillType0 = this.fillType0 || e, this.fillType1 = this.fillType1 || t, this.fillType2 = this.fillType2 || S(e, { h: 64 }), this.fillType3 = this.fillType3 || S(t, { h: 64 }), this.fillType4 = this.fillType4 || S(e, { h: -64 }), this.fillType5 = this.fillType5 || S(t, { h: -64 }), this.fillType6 = this.fillType6 || S(e, { h: 128 }), this.fillType7 = this.fillType7 || S(t, { h: 128 }), this.pie1 = this.pie1 || e, this.pie2 = this.pie2 || t, this.pie3 = this.pie3 || r, this.pie4 = this.pie4 || S(e, { l: -10 }), this.pie5 = this.pie5 || S(t, { l: -10 }), this.pie6 = this.pie6 || S(r, { l: -10 }), this.pie7 = this.pie7 || S(e, {
      h: 60,
      l: -10
    }), this.pie8 = this.pie8 || S(e, {
      h: -60,
      l: -10
    }), this.pie9 = this.pie9 || S(e, {
      h: 120,
      l: 0
    }), this.pie10 = this.pie10 || S(e, {
      h: 60,
      l: -20
    }), this.pie11 = this.pie11 || S(e, {
      h: -60,
      l: -20
    }), this.pie12 = this.pie12 || S(e, {
      h: 120,
      l: -10
    }), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.quadrant1Fill = this.quadrant1Fill || e, this.quadrant2Fill = this.quadrant2Fill || S(e, {
      r: 5,
      g: 5,
      b: 5
    }), this.quadrant3Fill = this.quadrant3Fill || S(e, {
      r: 10,
      g: 10,
      b: 10
    }), this.quadrant4Fill = this.quadrant4Fill || S(e, {
      r: 15,
      g: 15,
      b: 15
    }), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || S(this.primaryTextColor, {
      r: -5,
      g: -5,
      b: -5
    }), this.quadrant3TextFill = this.quadrant3TextFill || S(this.primaryTextColor, {
      r: -10,
      g: -10,
      b: -10
    }), this.quadrant4TextFill = this.quadrant4TextFill || S(this.primaryTextColor, {
      r: -15,
      g: -15,
      b: -15
    }), this.quadrantPointFill = this.quadrantPointFill || $e(this.quadrant1Fill) ? R(this.quadrant1Fill) : H(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
      backgroundColor: this.xyChart?.backgroundColor || this.background,
      titleColor: this.xyChart?.titleColor || this.primaryTextColor,
      legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
      xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
      xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
      xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
      xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
      yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
      yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
      yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
      yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
      plotColorPalette: this.xyChart?.plotColorPalette || "#FFF4DD,#FFD8B1,#FFA07A,#ECEFF1,#D6DBDF,#C3E0A8,#FFB6A4,#FFD74D,#738FA7,#FFFFF0"
    }, this.requirementBackground = this.requirementBackground || e, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? H(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = this.git0 || e, this.git1 = this.git1 || t, this.git2 = this.git2 || r, this.git3 = this.git3 || S(e, { h: -30 }), this.git4 = this.git4 || S(e, { h: -60 }), this.git5 = this.git5 || S(e, { h: -90 }), this.git6 = this.git6 || S(e, { h: 60 }), this.git7 = this.git7 || S(e, { h: 120 }), this.darkMode ? (this.git0 = R(this.git0, 25), this.git1 = R(this.git1, 25), this.git2 = R(this.git2, 25), this.git3 = R(this.git3, 25), this.git4 = R(this.git4, 25), this.git5 = R(this.git5, 25), this.git6 = R(this.git6, 25), this.git7 = R(this.git7, 25)) : (this.git0 = H(this.git0, 25), this.git1 = H(this.git1, 25), this.git2 = H(this.git2, 25), this.git3 = H(this.git3, 25), this.git4 = H(this.git4, 25), this.git5 = H(this.git5, 25), this.git6 = H(this.git6, 25), this.git7 = H(this.git7, 25)), this.gitInv0 = this.gitInv0 || E(this.git0), this.gitInv1 = this.gitInv1 || E(this.git1), this.gitInv2 = this.gitInv2 || E(this.git2), this.gitInv3 = this.gitInv3 || E(this.git3), this.gitInv4 = this.gitInv4 || E(this.git4), this.gitInv5 = this.gitInv5 || E(this.git5), this.gitInv6 = this.gitInv6 || E(this.git6), this.gitInv7 = this.gitInv7 || E(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || nr, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || lr;
  }
  calculate(e) {
    if (typeof e != "object") {
      this.updateColors();
      return;
    }
    const t = Object.keys(e);
    t.forEach((r) => {
      this[r] = e[r];
    }), this.updateColors(), t.forEach((r) => {
      this[r] = Ve(this[r], e[r]);
    });
  }
}, p(Js, "Theme"), Js), f2 = /* @__PURE__ */ p((e) => {
  const t = new g2();
  return t.calculate(e), t;
}, "getThemeVariables"), y2 = (tn = class {
  constructor() {
    this.background = "#333", this.primaryColor = "#1f2020", this.secondaryColor = R(this.primaryColor, 16), this.tertiaryColor = S(this.primaryColor, { h: -160 }), this.primaryBorderColor = E(this.background), this.secondaryBorderColor = Ft(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = Ft(this.tertiaryColor, this.darkMode), this.primaryTextColor = E(this.primaryColor), this.secondaryTextColor = E(this.secondaryColor), this.tertiaryTextColor = E(this.tertiaryColor), this.mainBkg = "#2a2020", this.secondBkg = "calculated", this.mainContrastColor = "lightgrey", this.darkTextColor = R(E("#323D47"), 10), this.border1 = "#ccc", this.border2 = Nr(255, 255, 255, 0.25), this.arrowheadColor = E(this.background), this.fontFamily = "arial, sans-serif", this.fontSize = "14px", this.labelBackground = "#181818", this.textColor = "#ccc", this.THEME_COLOR_LIMIT = 12, this.radius = 3, this.strokeWidth = 1, this.noteBkgColor = "#fff5ad", this.noteTextColor = "#333", this.THEME_COLOR_LIMIT = 12, this.fontFamily = "arial, sans-serif", this.fontSize = "14px", this.useGradient = !0, this.gradientStart = "#0042eb", this.gradientStop = "#eb0042", this.dropShadow = "drop-shadow( 1px 2px 2px rgba(185,185,185,0.2))", this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.noteFontWeight = "normal", this.fontWeight = "normal";
  }
  updateColors() {
    if (this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#333"), this.secondaryColor = this.secondaryColor || S(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || S(this.primaryColor, {
      h: 180,
      l: 5
    }), this.primaryBorderColor = this.primaryBorderColor || Ft(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || Ft(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || Ft(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || Ft(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#fff5ad", this.noteTextColor = this.noteTextColor || "#333", this.secondaryTextColor = this.secondaryTextColor || E(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || E(this.tertiaryColor), this.lineColor = this.lineColor || E(this.background), this.arrowheadColor = this.arrowheadColor || E(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.secondBkg = this.secondBkg === "calculated" ? R(this.mainBkg, 16) : this.secondBkg, this.nodeBorder = this.nodeBorder || this.border1, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? H(this.secondaryColor, 30) : this.secondaryColor), this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || H(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || E(this.lineColor), this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.sectionBkgColor = this.sectionBkgColor || this.tertiaryColor, this.altSectionBkgColor = this.altSectionBkgColor || "white", this.sectionBkgColor = this.sectionBkgColor || this.secondaryColor, this.sectionBkgColor2 = this.sectionBkgColor2 || this.primaryColor, this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || this.primaryColor, this.activeTaskBorderColor = this.activeTaskBorderColor || this.primaryColor, this.activeTaskBkgColor = this.activeTaskBkgColor || R(this.primaryColor, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || this.secondBkg, this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.vertLineColor = this.vertLineColor || this.primaryBorderColor, this.taskTextColor = this.taskTextColor || this.textColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor, this.cScale0 = this.cScale0 || this.primaryColor, this.cScale1 = this.cScale1 || this.secondaryColor, this.cScale2 = this.cScale2 || this.tertiaryColor, this.cScale3 = this.cScale3 || S(this.primaryColor, { h: 30 }), this.cScale4 = this.cScale4 || S(this.primaryColor, { h: 60 }), this.cScale5 = this.cScale5 || S(this.primaryColor, { h: 90 }), this.cScale6 = this.cScale6 || S(this.primaryColor, { h: 120 }), this.cScale7 = this.cScale7 || S(this.primaryColor, { h: 150 }), this.cScale8 = this.cScale8 || S(this.primaryColor, {
      h: 210,
      l: 150
    }), this.cScale9 = this.cScale9 || S(this.primaryColor, { h: 270 }), this.cScale10 = this.cScale10 || S(this.primaryColor, { h: 300 }), this.cScale11 = this.cScale11 || S(this.primaryColor, { h: 330 }), this.darkMode) for (let t = 0; t < this.THEME_COLOR_LIMIT; t++) this["cScale" + t] = H(this["cScale" + t], 75);
    else for (let t = 0; t < this.THEME_COLOR_LIMIT; t++) this["cScale" + t] = H(this["cScale" + t], 25);
    for (let t = 0; t < this.THEME_COLOR_LIMIT; t++) this["cScaleInv" + t] = this["cScaleInv" + t] || E(this["cScale" + t]);
    for (let t = 0; t < this.THEME_COLOR_LIMIT; t++) this.darkMode ? this["cScalePeer" + t] = this["cScalePeer" + t] || R(this["cScale" + t], 10) : this["cScalePeer" + t] = this["cScalePeer" + t] || H(this["cScale" + t], 10);
    this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
    for (let t = 0; t < this.THEME_COLOR_LIMIT; t++) this["cScaleLabel" + t] = this["cScaleLabel" + t] || this.scaleLabelColor;
    const e = this.darkMode ? -4 : -1;
    for (let t = 0; t < 5; t++)
      this["surface" + t] = this["surface" + t] || S(this.mainBkg, {
        h: 180,
        s: -15,
        l: e * (5 + t * 3)
      }), this["surfacePeer" + t] = this["surfacePeer" + t] || S(this.mainBkg, {
        h: 180,
        s: -15,
        l: e * (8 + t * 3)
      });
    this.classText = this.classText || this.textColor, this.fillType0 = this.fillType0 || this.primaryColor, this.fillType1 = this.fillType1 || this.secondaryColor, this.fillType2 = this.fillType2 || S(this.primaryColor, { h: 64 }), this.fillType3 = this.fillType3 || S(this.secondaryColor, { h: 64 }), this.fillType4 = this.fillType4 || S(this.primaryColor, { h: -64 }), this.fillType5 = this.fillType5 || S(this.secondaryColor, { h: -64 }), this.fillType6 = this.fillType6 || S(this.primaryColor, { h: 128 }), this.fillType7 = this.fillType7 || S(this.secondaryColor, { h: 128 }), this.pie1 = this.pie1 || this.primaryColor, this.pie2 = this.pie2 || this.secondaryColor, this.pie3 = this.pie3 || this.tertiaryColor, this.pie4 = this.pie4 || S(this.primaryColor, { l: -10 }), this.pie5 = this.pie5 || S(this.secondaryColor, { l: -10 }), this.pie6 = this.pie6 || S(this.tertiaryColor, { l: -10 }), this.pie7 = this.pie7 || S(this.primaryColor, {
      h: 60,
      l: -10
    }), this.pie8 = this.pie8 || S(this.primaryColor, {
      h: -60,
      l: -10
    }), this.pie9 = this.pie9 || S(this.primaryColor, {
      h: 120,
      l: 0
    }), this.pie10 = this.pie10 || S(this.primaryColor, {
      h: 60,
      l: -20
    }), this.pie11 = this.pie11 || S(this.primaryColor, {
      h: -60,
      l: -20
    }), this.pie12 = this.pie12 || S(this.primaryColor, {
      h: 120,
      l: -10
    }), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || S(this.primaryColor, {
      r: 5,
      g: 5,
      b: 5
    }), this.quadrant3Fill = this.quadrant3Fill || S(this.primaryColor, {
      r: 10,
      g: 10,
      b: 10
    }), this.quadrant4Fill = this.quadrant4Fill || S(this.primaryColor, {
      r: 15,
      g: 15,
      b: 15
    }), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || S(this.primaryTextColor, {
      r: -5,
      g: -5,
      b: -5
    }), this.quadrant3TextFill = this.quadrant3TextFill || S(this.primaryTextColor, {
      r: -10,
      g: -10,
      b: -10
    }), this.quadrant4TextFill = this.quadrant4TextFill || S(this.primaryTextColor, {
      r: -15,
      g: -15,
      b: -15
    }), this.quadrantPointFill = this.quadrantPointFill || $e(this.quadrant1Fill) ? R(this.quadrant1Fill) : H(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
      backgroundColor: this.xyChart?.backgroundColor || this.background,
      titleColor: this.xyChart?.titleColor || this.primaryTextColor,
      legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
      xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
      xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
      xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
      xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
      yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
      yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
      yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
      yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
      plotColorPalette: this.xyChart?.plotColorPalette || "#FFF4DD,#FFD8B1,#FFA07A,#ECEFF1,#D6DBDF,#C3E0A8,#FFB6A4,#FFD74D,#738FA7,#FFFFF0"
    }, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? H(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = this.git0 || "#0b0000", this.git1 = this.git1 || "#4d1037", this.git2 = this.git2 || "#3f5258", this.git3 = this.git3 || "#4f2f1b", this.git4 = this.git4 || "#6e0a0a", this.git5 = this.git5 || "#3b0048", this.git6 = this.git6 || "#995a01", this.git7 = this.git7 || "#154706", this.gitDarkMode = !0, this.gitDarkMode ? (this.git0 = R(this.git0, 25), this.git1 = R(this.git1, 25), this.git2 = R(this.git2, 25), this.git3 = R(this.git3, 25), this.git4 = R(this.git4, 25), this.git5 = R(this.git5, 25), this.git6 = R(this.git6, 25), this.git7 = R(this.git7, 25)) : (this.git0 = H(this.git0, 25), this.git1 = H(this.git1, 25), this.git2 = H(this.git2, 25), this.git3 = H(this.git3, 25), this.git4 = H(this.git4, 25), this.git5 = H(this.git5, 25), this.git6 = H(this.git6, 25), this.git7 = H(this.git7, 25)), this.gitInv0 = this.gitInv0 || E(this.git0), this.gitInv1 = this.gitInv1 || E(this.git1), this.gitInv2 = this.gitInv2 || E(this.git2), this.gitInv3 = this.gitInv3 || E(this.git3), this.gitInv4 = this.gitInv4 || E(this.git4), this.gitInv5 = this.gitInv5 || E(this.git5), this.gitInv6 = this.gitInv6 || E(this.git6), this.gitInv7 = this.gitInv7 || E(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || nr, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || lr;
  }
  calculate(e) {
    if (typeof e != "object") {
      this.updateColors();
      return;
    }
    const t = Object.keys(e);
    t.forEach((r) => {
      this[r] = e[r];
    }), this.updateColors(), t.forEach((r) => {
      this[r] = Ve(this[r], e[r]);
    });
  }
}, p(tn, "Theme"), tn), m2 = /* @__PURE__ */ p((e) => {
  const t = new y2();
  return t.calculate(e), t;
}, "getThemeVariables"), x2 = (en = class {
  constructor() {
    this.background = "#ffffff", this.primaryColor = "#cccccc", this.mainBkg = "#ffffff", this.noteBkgColor = "#fff5ad", this.noteTextColor = "#28253D", this.THEME_COLOR_LIMIT = 12, this.radius = 12, this.strokeWidth = 2, this.primaryBorderColor = Ft("#28253D", this.darkMode), this.fontFamily = '"Recursive Variable", arial, sans-serif', this.fontSize = "14px", this.nodeBorder = "#28253D", this.stateBorder = "#28253D", this.useGradient = !1, this.gradientStart = "#0042eb", this.gradientStop = "#eb0042", this.dropShadow = "url(#drop-shadow)", this.nodeShadow = !0, this.tertiaryColor = "#ffffff", this.clusterBkg = "#F9F9FB", this.clusterBorder = "#BDBCCC", this.noteBorderColor = "#FACC15", this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.actorBorder = "#28253D", this.filterColor = "#000000";
  }
  updateColors() {
    this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#28253D"), this.secondaryColor = this.secondaryColor || S(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || S(this.primaryColor, {
      h: 180,
      l: 5
    }), this.primaryBorderColor = this.primaryBorderColor || Ft(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || Ft(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || Ft(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || Ft(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#FEF9C3", this.noteTextColor = this.noteTextColor || "#28253D", this.secondaryTextColor = this.secondaryTextColor || E(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || E(this.tertiaryColor), this.lineColor = this.lineColor || E(this.background), this.arrowheadColor = this.arrowheadColor || E(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.nodeBorder = this.nodeBorder || this.primaryBorderColor, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? H(this.secondaryColor, 30) : this.secondaryColor), this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.noteFontWeight = 600, this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || H(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || E(this.lineColor), this.rectBkgColor = this.rectBkgColor || ($e(this.background) ? R(this.background, 4) : H(this.background, 4));
    const e = "#ECECFE", t = "#E9E9F1", r = S(e, {
      h: 180,
      l: 5
    });
    this.sectionBkgColor = this.sectionBkgColor || r, this.altSectionBkgColor = this.altSectionBkgColor || "white", this.sectionBkgColor = this.sectionBkgColor || t, this.sectionBkgColor2 = this.sectionBkgColor2 || e, this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || e, this.activeTaskBorderColor = this.activeTaskBorderColor || e, this.activeTaskBkgColor = this.activeTaskBkgColor || R(e, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || "lightgrey", this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.taskTextColor = this.taskTextColor || this.textColor, this.vertLineColor = this.vertLineColor || this.primaryBorderColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.compositeTitleBackground = "#F9F9FB", this.altBackground = "#F9F9FB", this.stateEdgeLabelBackground = "#FFFFFF", this.fontWeight = 600, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor;
    for (let o = 0; o < this.THEME_COLOR_LIMIT; o++) this["cScale" + o] = this.mainBkg;
    if (this.darkMode) for (let o = 0; o < this.THEME_COLOR_LIMIT; o++) this["cScale" + o] = H(this["cScale" + o], 75);
    else for (let o = 0; o < this.THEME_COLOR_LIMIT; o++) this["cScale" + o] = H(this["cScale" + o], 25);
    for (let o = 0; o < this.THEME_COLOR_LIMIT; o++) this["cScaleInv" + o] = this["cScaleInv" + o] || E(this["cScale" + o]);
    for (let o = 0; o < this.THEME_COLOR_LIMIT; o++) this.darkMode ? this["cScalePeer" + o] = this["cScalePeer" + o] || R(this["cScale" + o], 10) : this["cScalePeer" + o] = this["cScalePeer" + o] || H(this["cScale" + o], 10);
    this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
    for (let o = 0; o < this.THEME_COLOR_LIMIT; o++) this["cScaleLabel" + o] = this["cScaleLabel" + o] || this.scaleLabelColor;
    const i = this.darkMode ? -4 : -1;
    for (let o = 0; o < 5; o++)
      this["surface" + o] = this["surface" + o] || S(this.mainBkg, {
        h: 180,
        s: -15,
        l: i * (5 + o * 3)
      }), this["surfacePeer" + o] = this["surfacePeer" + o] || S(this.mainBkg, {
        h: 180,
        s: -15,
        l: i * (8 + o * 3)
      });
    this.classText = this.classText || this.textColor, this.fillType0 = this.fillType0 || e, this.fillType1 = this.fillType1 || t, this.fillType2 = this.fillType2 || S(e, { h: 64 }), this.fillType3 = this.fillType3 || S(t, { h: 64 }), this.fillType4 = this.fillType4 || S(e, { h: -64 }), this.fillType5 = this.fillType5 || S(t, { h: -64 }), this.fillType6 = this.fillType6 || S(e, { h: 128 }), this.fillType7 = this.fillType7 || S(t, { h: 128 }), this.pie1 = this.pie1 || e, this.pie2 = this.pie2 || t, this.pie3 = this.pie3 || r, this.pie4 = this.pie4 || S(e, { l: -10 }), this.pie5 = this.pie5 || S(t, { l: -10 }), this.pie6 = this.pie6 || S(r, { l: -10 }), this.pie7 = this.pie7 || S(e, {
      h: 60,
      l: -10
    }), this.pie8 = this.pie8 || S(e, {
      h: -60,
      l: -10
    }), this.pie9 = this.pie9 || S(e, {
      h: 120,
      l: 0
    }), this.pie10 = this.pie10 || S(e, {
      h: 60,
      l: -20
    }), this.pie11 = this.pie11 || S(e, {
      h: -60,
      l: -20
    }), this.pie12 = this.pie12 || S(e, {
      h: 120,
      l: -10
    }), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.quadrant1Fill = this.quadrant1Fill || e, this.quadrant2Fill = this.quadrant2Fill || S(e, {
      r: 5,
      g: 5,
      b: 5
    }), this.quadrant3Fill = this.quadrant3Fill || S(e, {
      r: 10,
      g: 10,
      b: 10
    }), this.quadrant4Fill = this.quadrant4Fill || S(e, {
      r: 15,
      g: 15,
      b: 15
    }), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || S(this.primaryTextColor, {
      r: -5,
      g: -5,
      b: -5
    }), this.quadrant3TextFill = this.quadrant3TextFill || S(this.primaryTextColor, {
      r: -10,
      g: -10,
      b: -10
    }), this.quadrant4TextFill = this.quadrant4TextFill || S(this.primaryTextColor, {
      r: -15,
      g: -15,
      b: -15
    }), this.quadrantPointFill = this.quadrantPointFill || $e(this.quadrant1Fill) ? R(this.quadrant1Fill) : H(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
      backgroundColor: this.xyChart?.backgroundColor || this.background,
      titleColor: this.xyChart?.titleColor || this.primaryTextColor,
      legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
      xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
      xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
      xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
      xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
      yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
      yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
      yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
      yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
      plotColorPalette: this.xyChart?.plotColorPalette || "#FFF4DD,#FFD8B1,#FFA07A,#ECEFF1,#D6DBDF,#C3E0A8,#FFB6A4,#FFD74D,#738FA7,#FFFFF0"
    }, this.requirementBackground = this.requirementBackground || e, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? H(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.requirementEdgeLabelBackground = "#FFFFFF", this.git0 = this.git0 || e, this.git1 = this.git1 || t, this.git2 = this.git2 || r, this.git3 = this.git3 || S(e, { h: -30 }), this.git4 = this.git4 || S(e, { h: -60 }), this.git5 = this.git5 || S(e, { h: -90 }), this.git6 = this.git6 || S(e, { h: 60 }), this.git7 = this.git7 || S(e, { h: 120 }), this.darkMode ? (this.git0 = R(this.git0, 25), this.git1 = R(this.git1, 25), this.git2 = R(this.git2, 25), this.git3 = R(this.git3, 25), this.git4 = R(this.git4, 25), this.git5 = R(this.git5, 25), this.git6 = R(this.git6, 25), this.git7 = R(this.git7, 25)) : (this.git0 = H(this.git0, 25), this.git1 = H(this.git1, 25), this.git2 = H(this.git2, 25), this.git3 = H(this.git3, 25), this.git4 = H(this.git4, 25), this.git5 = H(this.git5, 25), this.git6 = H(this.git6, 25), this.git7 = H(this.git7, 25)), this.gitInv0 = this.gitInv0 || E(this.git0), this.gitInv1 = this.gitInv1 || E(this.git1), this.gitInv2 = this.gitInv2 || E(this.git2), this.gitInv3 = this.gitInv3 || E(this.git3), this.gitInv4 = this.gitInv4 || E(this.git4), this.gitInv5 = this.gitInv5 || E(this.git5), this.gitInv6 = this.gitInv6 || E(this.git6), this.gitInv7 = this.gitInv7 || E(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.commitLineColor = this.commitLineColor ?? "#BDBCCC", this.erEdgeLabelBackground = "#FFFFFF", this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || nr, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || lr;
  }
  calculate(e) {
    if (typeof e != "object") {
      this.updateColors();
      return;
    }
    const t = Object.keys(e);
    t.forEach((r) => {
      this[r] = e[r];
    }), this.updateColors(), t.forEach((r) => {
      this[r] = Ve(this[r], e[r]);
    });
  }
}, p(en, "Theme"), en), C2 = /* @__PURE__ */ p((e) => {
  const t = new x2();
  return t.calculate(e), t;
}, "getThemeVariables"), b2 = (rn = class {
  constructor() {
    this.background = "#333", this.primaryColor = "#1f2020", this.secondaryColor = R(this.primaryColor, 16), this.tertiaryColor = S(this.primaryColor, { h: -160 }), this.primaryBorderColor = E(this.background), this.secondaryBorderColor = Ft(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = Ft(this.tertiaryColor, this.darkMode), this.primaryTextColor = E(this.primaryColor), this.secondaryTextColor = E(this.secondaryColor), this.tertiaryTextColor = E(this.tertiaryColor), this.mainBkg = "#111113", this.secondBkg = "calculated", this.mainContrastColor = "lightgrey", this.darkTextColor = R(E("#323D47"), 10), this.border1 = "#ccc", this.border2 = Nr(255, 255, 255, 0.25), this.arrowheadColor = E(this.background), this.fontFamily = '"Recursive Variable", arial, sans-serif', this.fontSize = "14px", this.labelBackground = "#111113", this.textColor = "#ccc", this.THEME_COLOR_LIMIT = 12, this.radius = 12, this.strokeWidth = 2, this.noteBkgColor = this.noteBkgColor ?? "#FEF9C3", this.noteTextColor = this.noteTextColor ?? "#28253D", this.THEME_COLOR_LIMIT = 12, this.fontFamily = '"Recursive Variable", arial, sans-serif', this.fontSize = "14px", this.nodeBorder = "#FFFFFF", this.stateBorder = "#FFFFFF", this.useGradient = !1, this.gradientStart = "#0042eb", this.gradientStop = "#eb0042", this.dropShadow = "url(#drop-shadow)", this.nodeShadow = !0, this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.clusterBkg = "#1E1A2E", this.clusterBorder = "#BDBCCC", this.noteBorderColor = "#FACC15", this.noteFontWeight = 600, this.filterColor = "#FFFFFF";
  }
  updateColors() {
    if (this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#FFFFFF"), this.secondaryColor = this.secondaryColor || S(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || S(this.primaryColor, {
      h: 180,
      l: 5
    }), this.primaryBorderColor = this.primaryBorderColor || Ft(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || Ft(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || Ft(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || Ft(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#fff5ad", this.noteTextColor = this.noteTextColor || "#FFFFFF", this.secondaryTextColor = this.secondaryTextColor || E(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || E(this.tertiaryColor), this.lineColor = this.lineColor || E(this.background), this.arrowheadColor = this.arrowheadColor || E(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.secondBkg = this.secondBkg === "calculated" ? R(this.mainBkg, 16) : this.secondBkg, this.nodeBorder = this.nodeBorder || this.border1, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? H(this.secondaryColor, 30) : this.secondaryColor), this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.actorBorder = "#FFFFFF", this.signalColor = "#FFFFFF", this.labelBoxBorderColor = "#BDBCCC", this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || H(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || E(this.lineColor), this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.sectionBkgColor = this.sectionBkgColor || this.tertiaryColor, this.altSectionBkgColor = this.altSectionBkgColor || "white", this.sectionBkgColor = this.sectionBkgColor || this.secondaryColor, this.sectionBkgColor2 = this.sectionBkgColor2 || this.primaryColor, this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || this.primaryColor, this.activeTaskBorderColor = this.activeTaskBorderColor || this.primaryColor, this.activeTaskBkgColor = this.activeTaskBkgColor || R(this.primaryColor, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || this.secondBkg, this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.taskTextColor = this.taskTextColor || this.textColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.vertLineColor = this.vertLineColor || this.primaryBorderColor, this.compositeBackground = "#16141F", this.altBackground = "#16141F", this.compositeTitleBackground = "#16141F", this.stateEdgeLabelBackground = "#16141F", this.fontWeight = 600, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor, this.cScale0 = this.cScale0 || this.primaryColor, this.cScale1 = this.cScale1 || this.secondaryColor, this.cScale2 = this.cScale2 || this.tertiaryColor, this.cScale3 = this.cScale3 || S(this.primaryColor, { h: 30 }), this.cScale4 = this.cScale4 || S(this.primaryColor, { h: 60 }), this.cScale5 = this.cScale5 || S(this.primaryColor, { h: 90 }), this.cScale6 = this.cScale6 || S(this.primaryColor, { h: 120 }), this.cScale7 = this.cScale7 || S(this.primaryColor, { h: 150 }), this.cScale8 = this.cScale8 || S(this.primaryColor, {
      h: 210,
      l: 150
    }), this.cScale9 = this.cScale9 || S(this.primaryColor, { h: 270 }), this.cScale10 = this.cScale10 || S(this.primaryColor, { h: 300 }), this.cScale11 = this.cScale11 || S(this.primaryColor, { h: 330 }), this.darkMode) for (let t = 0; t < this.THEME_COLOR_LIMIT; t++) this["cScale" + t] = H(this["cScale" + t], 75);
    else for (let t = 0; t < this.THEME_COLOR_LIMIT; t++) this["cScale" + t] = H(this["cScale" + t], 25);
    for (let t = 0; t < this.THEME_COLOR_LIMIT; t++) this["cScaleInv" + t] = this["cScaleInv" + t] || E(this["cScale" + t]);
    for (let t = 0; t < this.THEME_COLOR_LIMIT; t++) this.darkMode ? this["cScalePeer" + t] = this["cScalePeer" + t] || R(this["cScale" + t], 10) : this["cScalePeer" + t] = this["cScalePeer" + t] || H(this["cScale" + t], 10);
    this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
    for (let t = 0; t < this.THEME_COLOR_LIMIT; t++) this["cScaleLabel" + t] = this["cScaleLabel" + t] || this.scaleLabelColor;
    const e = this.darkMode ? -4 : -1;
    for (let t = 0; t < 5; t++)
      this["surface" + t] = this["surface" + t] || S(this.mainBkg, {
        h: 180,
        s: -15,
        l: e * (5 + t * 3)
      }), this["surfacePeer" + t] = this["surfacePeer" + t] || S(this.mainBkg, {
        h: 180,
        s: -15,
        l: e * (8 + t * 3)
      });
    this.classText = this.classText || this.textColor, this.fillType0 = this.fillType0 || this.primaryColor, this.fillType1 = this.fillType1 || this.secondaryColor, this.fillType2 = this.fillType2 || S(this.primaryColor, { h: 64 }), this.fillType3 = this.fillType3 || S(this.secondaryColor, { h: 64 }), this.fillType4 = this.fillType4 || S(this.primaryColor, { h: -64 }), this.fillType5 = this.fillType5 || S(this.secondaryColor, { h: -64 }), this.fillType6 = this.fillType6 || S(this.primaryColor, { h: 128 }), this.fillType7 = this.fillType7 || S(this.secondaryColor, { h: 128 }), this.pie1 = this.pie1 || this.primaryColor, this.pie2 = this.pie2 || this.secondaryColor, this.pie3 = this.pie3 || this.tertiaryColor, this.pie4 = this.pie4 || S(this.primaryColor, { l: -10 }), this.pie5 = this.pie5 || S(this.secondaryColor, { l: -10 }), this.pie6 = this.pie6 || S(this.tertiaryColor, { l: -10 }), this.pie7 = this.pie7 || S(this.primaryColor, {
      h: 60,
      l: -10
    }), this.pie8 = this.pie8 || S(this.primaryColor, {
      h: -60,
      l: -10
    }), this.pie9 = this.pie9 || S(this.primaryColor, {
      h: 120,
      l: 0
    }), this.pie10 = this.pie10 || S(this.primaryColor, {
      h: 60,
      l: -20
    }), this.pie11 = this.pie11 || S(this.primaryColor, {
      h: -60,
      l: -20
    }), this.pie12 = this.pie12 || S(this.primaryColor, {
      h: 120,
      l: -10
    }), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || S(this.primaryColor, {
      r: 5,
      g: 5,
      b: 5
    }), this.quadrant3Fill = this.quadrant3Fill || S(this.primaryColor, {
      r: 10,
      g: 10,
      b: 10
    }), this.quadrant4Fill = this.quadrant4Fill || S(this.primaryColor, {
      r: 15,
      g: 15,
      b: 15
    }), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || S(this.primaryTextColor, {
      r: -5,
      g: -5,
      b: -5
    }), this.quadrant3TextFill = this.quadrant3TextFill || S(this.primaryTextColor, {
      r: -10,
      g: -10,
      b: -10
    }), this.quadrant4TextFill = this.quadrant4TextFill || S(this.primaryTextColor, {
      r: -15,
      g: -15,
      b: -15
    }), this.quadrantPointFill = this.quadrantPointFill || $e(this.quadrant1Fill) ? R(this.quadrant1Fill) : H(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
      backgroundColor: this.xyChart?.backgroundColor || this.background,
      titleColor: this.xyChart?.titleColor || this.primaryTextColor,
      legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
      xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
      xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
      xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
      xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
      yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
      yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
      yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
      yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
      plotColorPalette: this.xyChart?.plotColorPalette || "#FFF4DD,#FFD8B1,#FFA07A,#ECEFF1,#D6DBDF,#C3E0A8,#FFB6A4,#FFD74D,#738FA7,#FFFFF0"
    }, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? H(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.requirementEdgeLabelBackground = "#16141F", this.git0 = this.git0 || this.primaryColor, this.git1 = this.git1 || this.secondaryColor, this.git2 = this.git2 || this.tertiaryColor, this.git3 = this.git3 || S(this.primaryColor, { h: -30 }), this.git4 = this.git4 || S(this.primaryColor, { h: -60 }), this.git5 = this.git5 || S(this.primaryColor, { h: -90 }), this.git6 = this.git6 || S(this.primaryColor, { h: 60 }), this.git7 = this.git7 || S(this.primaryColor, { h: 120 }), this.darkMode ? (this.git0 = R(this.git0, 25), this.git1 = R(this.git1, 25), this.git2 = R(this.git2, 25), this.git3 = R(this.git3, 25), this.git4 = R(this.git4, 25), this.git5 = R(this.git5, 25), this.git6 = R(this.git6, 25), this.git7 = R(this.git7, 25)) : (this.git0 = H(this.git0, 25), this.git1 = H(this.git1, 25), this.git2 = H(this.git2, 25), this.git3 = H(this.git3, 25), this.git4 = H(this.git4, 25), this.git5 = H(this.git5, 25), this.git6 = H(this.git6, 25), this.git7 = H(this.git7, 25)), this.gitInv0 = this.gitInv0 || E(this.git0), this.gitInv1 = this.gitInv1 || E(this.git1), this.gitInv2 = this.gitInv2 || E(this.git2), this.gitInv3 = this.gitInv3 || E(this.git3), this.gitInv4 = this.gitInv4 || E(this.git4), this.gitInv5 = this.gitInv5 || E(this.git5), this.gitInv6 = this.gitInv6 || E(this.git6), this.gitInv7 = this.gitInv7 || E(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.commitLineColor = this.commitLineColor ?? "#BDBCCC", this.erEdgeLabelBackground = "#16141F", this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || nr, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || lr;
  }
  calculate(e) {
    if (typeof e != "object") {
      this.updateColors();
      return;
    }
    const t = Object.keys(e);
    t.forEach((r) => {
      this[r] = e[r];
    }), this.updateColors(), t.forEach((r) => {
      this[r] = Ve(this[r], e[r]);
    });
  }
}, p(rn, "Theme"), rn), k2 = /* @__PURE__ */ p((e) => {
  const t = new b2();
  return t.calculate(e), t;
}, "getThemeVariables"), w2 = (on = class {
  constructor() {
    this.background = "#ffffff", this.primaryColor = "#cccccc", this.mainBkg = "#ffffff", this.noteBkgColor = "#fff5ad", this.noteTextColor = "#28253D", this.THEME_COLOR_LIMIT = 12, this.radius = 12, this.strokeWidth = 2, this.primaryBorderColor = Ft("#28253D", this.darkMode), this.fontFamily = '"Recursive Variable", arial, sans-serif', this.fontSize = "14px", this.nodeBorder = "#28253D", this.stateBorder = "#28253D", this.useGradient = !1, this.gradientStart = "#0042eb", this.gradientStop = "#eb0042", this.dropShadow = "url(#drop-shadow)", this.nodeShadow = !0, this.tertiaryColor = "#ffffff", this.clusterBkg = "#F9F9FB", this.clusterBorder = "#BDBCCC", this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.actorBorder = "#28253D", this.noteBorderColor = "#FACC15", this.noteFontWeight = 600, this.borderColorArray = [
      "#E879F9",
      "#2DD4BF",
      "#FB923C",
      "#22D3EE",
      "#4ADE80",
      "#A78BFA",
      "#F87171",
      "#FACC15",
      "#818CF8",
      "#A3E635 ",
      "#38BDF8",
      "#FB7185"
    ], this.bkgColorArray = [
      "#FDF4FF",
      "#F0FDFA",
      "#FFF7ED",
      "#ECFEFF",
      "#F0FDF4",
      "#F5F3FF",
      "#FEF2F2",
      "#FEFCE8",
      "#EEF2FF",
      "#F7FEE7",
      "#F0F9FF",
      "#FFF1F2"
    ], this.usecaseActorBorder = "#A78BFA", this.usecaseActorBkg = "#F5F3FF", this.usecaseBorder = "#2DD4BF", this.usecaseBkg = "#F0FDFA", this.usecaseBoundaryBorder = "#BDBCCC", this.usecaseBoundaryBkg = "#FAFAFC", this.usecaseIncludeLine = "#38BDF8", this.usecaseExtendLine = "#FB923C", this.filterColor = "#000000";
  }
  updateColors() {
    this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#28253D"), this.secondaryColor = this.secondaryColor || S(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || S(this.primaryColor, {
      h: 180,
      l: 5
    }), this.primaryBorderColor = this.primaryBorderColor || Ft(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || Ft(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || Ft(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || Ft(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#fff5ad", this.noteTextColor = this.noteTextColor || "#28253D", this.secondaryTextColor = this.secondaryTextColor || E(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || E(this.tertiaryColor), this.lineColor = this.lineColor || E(this.background), this.arrowheadColor = this.arrowheadColor || E(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.nodeBorder = this.nodeBorder || this.primaryBorderColor, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? H(this.secondaryColor, 30) : this.secondaryColor), this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || H(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || E(this.lineColor), this.rectBkgColor = this.rectBkgColor || ($e(this.background) ? R(this.background, 4) : H(this.background, 4));
    const e = "#ECECFE", t = "#E9E9F1", r = S(e, {
      h: 180,
      l: 5
    });
    this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || e, this.activeTaskBorderColor = this.activeTaskBorderColor || e, this.activeTaskBkgColor = this.activeTaskBkgColor || R(e, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || "lightgrey", this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.taskTextColor = this.taskTextColor || this.textColor, this.vertLineColor = this.vertLineColor || this.primaryBorderColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateEdgeLabelBackground = this.stateEdgeLabelBackground || "#FFFFFF", this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#F9F9FB", this.compositeTitleBackground = this.compositeTitleBackground || "#F9F9FB", this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor, this.cScale0 = this.cScale0 || "#f4a8ff", this.cScale1 = this.cScale1 || "#46ecd5", this.cScale2 = this.cScale2 || "#ffb86a", this.cScale3 = this.cScale3 || "#dab2ff", this.cScale4 = this.cScale4 || "#7bf1a8", this.cScale5 = this.cScale5 || "#c4b4ff", this.cScale6 = this.cScale6 || "#ffa2a2", this.cScale7 = this.cScale7 || "#ffdf20", this.cScale8 = this.cScale8 || "#a3b3ff", this.cScale9 = this.cScale9 || "#bbf451", this.cScale10 = this.cScale10 || "#74d4ff", this.cScale11 = this.cScale11 || "#ffa1ad", this.sectionBkgColor = this.sectionBkgColor || this.cScale0, this.sectionBkgColor2 = this.sectionBkgColor2 || this.cScale1, this.altSectionBkgColor = this.altSectionBkgColor || "white";
    for (let o = 0; o < this.THEME_COLOR_LIMIT; o++) this["cScaleInv" + o] = this["cScaleInv" + o] || E(this["cScale" + o]);
    for (let o = 0; o < this.THEME_COLOR_LIMIT; o++) this.darkMode ? this["cScalePeer" + o] = this["cScalePeer" + o] || R(this["cScale" + o], 10) : this["cScalePeer" + o] = this["cScalePeer" + o] || H(this["cScale" + o], 10);
    this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
    for (let o = 0; o < this.THEME_COLOR_LIMIT; o++) this["cScaleLabel" + o] = this["cScaleLabel" + o] || this.scaleLabelColor;
    const i = this.darkMode ? -4 : -1;
    for (let o = 0; o < 5; o++)
      this["surface" + o] = this["surface" + o] || S(this.mainBkg, {
        h: 180,
        s: -15,
        l: i * (5 + o * 3)
      }), this["surfacePeer" + o] = this["surfacePeer" + o] || S(this.mainBkg, {
        h: 180,
        s: -15,
        l: i * (8 + o * 3)
      });
    this.classText = this.classText || this.textColor;
    for (let o = 0; o < 8; o++) this["fillType" + o] = this["fillType" + o] || this.bkgColorArray[o];
    for (let o = 0; o < this.THEME_COLOR_LIMIT; o++) this["pie" + (o + 1)] = this["pie" + (o + 1)] || this["cScale" + o];
    this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7";
    for (let o = 0; o < 8; o++) this["venn" + (o + 1)] = this["venn" + (o + 1)] ?? this.borderColorArray[o % this.borderColorArray.length];
    this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.quadrant1Fill = this.quadrant1Fill || e, this.quadrant2Fill = this.quadrant2Fill || S(e, {
      r: 5,
      g: 5,
      b: 5
    }), this.quadrant3Fill = this.quadrant3Fill || S(e, {
      r: 10,
      g: 10,
      b: 10
    }), this.quadrant4Fill = this.quadrant4Fill || S(e, {
      r: 15,
      g: 15,
      b: 15
    }), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || S(this.primaryTextColor, {
      r: -5,
      g: -5,
      b: -5
    }), this.quadrant3TextFill = this.quadrant3TextFill || S(this.primaryTextColor, {
      r: -10,
      g: -10,
      b: -10
    }), this.quadrant4TextFill = this.quadrant4TextFill || S(this.primaryTextColor, {
      r: -15,
      g: -15,
      b: -15
    }), this.quadrantPointFill = this.quadrantPointFill || $e(this.quadrant1Fill) ? R(this.quadrant1Fill) : H(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
      backgroundColor: this.xyChart?.backgroundColor || this.background,
      titleColor: this.xyChart?.titleColor || this.primaryTextColor,
      legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
      xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
      xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
      xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
      xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
      yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
      yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
      yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
      yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
      plotColorPalette: this.xyChart?.plotColorPalette || "#FFF4DD,#FFD8B1,#FFA07A,#ECEFF1,#D6DBDF,#C3E0A8,#FFB6A4,#FFD74D,#738FA7,#FFFFF0"
    }, this.requirementBackground = this.requirementBackground || e, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? H(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.requirementEdgeLabelBackground = "#FFFFFF", this.git0 = this.git0 || e, this.git1 = this.git1 || t, this.git2 = this.git2 || r, this.git3 = this.git3 || S(e, { h: -30 }), this.git4 = this.git4 || S(e, { h: -60 }), this.git5 = this.git5 || S(e, { h: -90 }), this.git6 = this.git6 || S(e, { h: 60 }), this.git7 = this.git7 || S(e, { h: 120 }), this.darkMode ? (this.git0 = R(this.git0, 25), this.git1 = R(this.git1, 25), this.git2 = R(this.git2, 25), this.git3 = R(this.git3, 25), this.git4 = R(this.git4, 25), this.git5 = R(this.git5, 25), this.git6 = R(this.git6, 25), this.git7 = R(this.git7, 25)) : (this.git0 = H(this.git0, 25), this.git1 = H(this.git1, 25), this.git2 = H(this.git2, 25), this.git3 = H(this.git3, 25), this.git4 = H(this.git4, 25), this.git5 = H(this.git5, 25), this.git6 = H(this.git6, 25), this.git7 = H(this.git7, 25)), this.gitInv0 = this.gitInv0 || E(this.git0), this.gitInv1 = this.gitInv1 || E(this.git1), this.gitInv2 = this.gitInv2 || E(this.git2), this.gitInv3 = this.gitInv3 || E(this.git3), this.gitInv4 = this.gitInv4 || E(this.git4), this.gitInv5 = this.gitInv5 || E(this.git5), this.gitInv6 = this.gitInv6 || E(this.git6), this.gitInv7 = this.gitInv7 || E(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLineColor = this.commitLineColor ?? "#BDBCCC", this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.fontWeight = 600, this.erEdgeLabelBackground = "#FFFFFF", this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || nr, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || lr;
  }
  calculate(e) {
    if (typeof e != "object") {
      this.updateColors();
      return;
    }
    const t = Object.keys(e);
    t.forEach((r) => {
      this[r] = e[r];
    }), this.updateColors(), t.forEach((r) => {
      this[r] = Ve(this[r], e[r]);
    });
  }
}, p(on, "Theme"), on), S2 = /* @__PURE__ */ p((e) => {
  const t = new w2();
  return t.calculate(e), t;
}, "getThemeVariables"), T2 = (an = class {
  constructor() {
    this.background = "#333", this.primaryColor = "#1f2020", this.secondaryColor = R(this.primaryColor, 16), this.tertiaryColor = S(this.primaryColor, { h: -160 }), this.primaryBorderColor = E(this.background), this.secondaryBorderColor = Ft(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = Ft(this.tertiaryColor, this.darkMode), this.primaryTextColor = E(this.primaryColor), this.secondaryTextColor = E(this.secondaryColor), this.tertiaryTextColor = E(this.tertiaryColor), this.mainBkg = "#111113", this.secondBkg = "calculated", this.mainContrastColor = "lightgrey", this.darkTextColor = R(E("#323D47"), 10), this.border1 = "#ccc", this.border2 = Nr(255, 255, 255, 0.25), this.arrowheadColor = E(this.background), this.fontFamily = '"Recursive Variable", arial, sans-serif', this.fontSize = "14px", this.labelBackground = "#111113", this.textColor = "#ccc", this.THEME_COLOR_LIMIT = 12, this.radius = 12, this.strokeWidth = 2, this.noteBkgColor = this.noteBkgColor ?? "#FEF9C3", this.noteTextColor = this.noteTextColor ?? "#28253D", this.THEME_COLOR_LIMIT = 12, this.fontFamily = '"Recursive Variable", arial, sans-serif', this.fontSize = "14px", this.nodeBorder = "#FFFFFF", this.stateBorder = "#FFFFFF", this.useGradient = !1, this.gradientStart = "#0042eb", this.gradientStop = "#eb0042", this.dropShadow = "url(#drop-shadow)", this.nodeShadow = !0, this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.clusterBkg = "#1E1A2E", this.clusterBorder = "#BDBCCC", this.noteBorderColor = "#FACC15", this.noteFontWeight = 600, this.borderColorArray = [
      "#E879F9",
      "#2DD4BF",
      "#FB923C",
      "#22D3EE",
      "#4ADE80",
      "#A78BFA",
      "#F87171",
      "#FACC15",
      "#818CF8",
      "#A3E635 ",
      "#38BDF8",
      "#FB7185"
    ], this.bkgColorArray = [], this.usecaseActorBorder = "#A78BFA", this.usecaseBorder = "#2DD4BF", this.usecaseBoundaryBorder = "#BDBCCC", this.usecaseIncludeLine = "#38BDF8", this.usecaseExtendLine = "#FB923C", this.filterColor = "#FFFFFF";
  }
  updateColors() {
    this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#FFFFFF"), this.secondaryColor = this.secondaryColor || S(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || S(this.primaryColor, {
      h: 180,
      l: 5
    }), this.primaryBorderColor = this.primaryBorderColor || Ft(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || Ft(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || Ft(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || Ft(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#fff5ad", this.noteTextColor = this.noteTextColor || "#FFFFFF", this.secondaryTextColor = this.secondaryTextColor || E(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || E(this.tertiaryColor), this.lineColor = this.lineColor || E(this.background), this.arrowheadColor = this.arrowheadColor || E(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.secondBkg = this.secondBkg === "calculated" ? R(this.mainBkg, 16) : this.secondBkg, this.nodeBorder = this.nodeBorder || this.border1, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? H(this.secondaryColor, 30) : this.secondaryColor), this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.actorBorder = "#FFFFFF", this.signalColor = "#FFFFFF", this.labelBoxBorderColor = "#BDBCCC", this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || H(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || E(this.lineColor), this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.rootLabelColor = "#FFFFFF", this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || this.primaryColor, this.activeTaskBorderColor = this.activeTaskBorderColor || this.primaryColor, this.activeTaskBkgColor = this.activeTaskBkgColor || R(this.primaryColor, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || this.secondBkg, this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.taskTextColor = this.taskTextColor || this.textColor, this.vertLineColor = this.vertLineColor || this.primaryBorderColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateEdgeLabelBackground = this.stateEdgeLabelBackground || "#16141F", this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || "#16141F", this.altBackground = this.altBackground || "#16141F", this.compositeTitleBackground = this.compositeTitleBackground || "#16141F", this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor, this.cScale0 = this.cScale0 || "#f4a8ff", this.cScale1 = this.cScale1 || "#46ecd5", this.cScale2 = this.cScale2 || "#ffb86a", this.cScale3 = this.cScale3 || "#dab2ff", this.cScale4 = this.cScale4 || "#7bf1a8", this.cScale5 = this.cScale5 || "#c4b4ff", this.cScale6 = this.cScale6 || "#ffa2a2", this.cScale7 = this.cScale7 || "#ffdf20", this.cScale8 = this.cScale8 || "#a3b3ff", this.cScale9 = this.cScale9 || "#bbf451", this.cScale10 = this.cScale10 || "#74d4ff", this.cScale11 = this.cScale11 || "#ffa1ad", this.sectionBkgColor = this.sectionBkgColor || this.cScale0, this.sectionBkgColor2 = this.sectionBkgColor2 || this.cScale1, this.altSectionBkgColor = this.altSectionBkgColor || this.background;
    for (let t = 0; t < this.THEME_COLOR_LIMIT; t++) this["cScaleInv" + t] = this["cScaleInv" + t] || E(this["cScale" + t]);
    for (let t = 0; t < this.THEME_COLOR_LIMIT; t++) this.darkMode ? this["cScalePeer" + t] = this["cScalePeer" + t] || R(this["cScale" + t], 10) : this["cScalePeer" + t] = this["cScalePeer" + t] || H(this["cScale" + t], 10);
    this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
    for (let t = 0; t < this.THEME_COLOR_LIMIT; t++) this["cScaleLabel" + t] = H(this["cScale" + t], 75);
    const e = this.darkMode ? -4 : -1;
    for (let t = 0; t < 5; t++)
      this["surface" + t] = this["surface" + t] || S(this.mainBkg, {
        h: 180,
        s: -15,
        l: e * (5 + t * 3)
      }), this["surfacePeer" + t] = this["surfacePeer" + t] || S(this.mainBkg, {
        h: 180,
        s: -15,
        l: e * (8 + t * 3)
      });
    this.classText = this.classText || this.textColor, [
      "#701a75",
      "#134e4a",
      "#7c2d12",
      "#581c87",
      "#14532d",
      "#4c1d95",
      "#7f1d1d",
      "#713f12"
    ].forEach((t, r) => {
      this["fillType" + r] = this["fillType" + r] || t;
    });
    for (let t = 0; t < this.THEME_COLOR_LIMIT; t++) this["pie" + (t + 1)] = this["pie" + (t + 1)] || this["cScale" + t];
    this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || "#28253D", this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7";
    for (let t = 0; t < 8; t++) this["venn" + (t + 1)] = this["venn" + (t + 1)] ?? this.borderColorArray[t % this.borderColorArray.length];
    this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || S(this.primaryColor, {
      r: 5,
      g: 5,
      b: 5
    }), this.quadrant3Fill = this.quadrant3Fill || S(this.primaryColor, {
      r: 10,
      g: 10,
      b: 10
    }), this.quadrant4Fill = this.quadrant4Fill || S(this.primaryColor, {
      r: 15,
      g: 15,
      b: 15
    }), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || S(this.primaryTextColor, {
      r: -5,
      g: -5,
      b: -5
    }), this.quadrant3TextFill = this.quadrant3TextFill || S(this.primaryTextColor, {
      r: -10,
      g: -10,
      b: -10
    }), this.quadrant4TextFill = this.quadrant4TextFill || S(this.primaryTextColor, {
      r: -15,
      g: -15,
      b: -15
    }), this.quadrantPointFill = this.quadrantPointFill || $e(this.quadrant1Fill) ? R(this.quadrant1Fill) : H(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
      backgroundColor: this.xyChart?.backgroundColor || this.background,
      titleColor: this.xyChart?.titleColor || this.primaryTextColor,
      legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
      xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
      xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
      xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
      xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
      yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
      yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
      yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
      yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
      plotColorPalette: this.xyChart?.plotColorPalette || "#FFF4DD,#FFD8B1,#FFA07A,#ECEFF1,#D6DBDF,#C3E0A8,#FFB6A4,#FFD74D,#738FA7,#FFFFF0"
    }, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? H(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.requirementEdgeLabelBackground = "#16141F", this.git0 = this.git0 || this.primaryColor, this.git1 = this.git1 || this.secondaryColor, this.git2 = this.git2 || this.tertiaryColor, this.git3 = this.git3 || S(this.primaryColor, { h: -30 }), this.git4 = this.git4 || S(this.primaryColor, { h: -60 }), this.git5 = this.git5 || S(this.primaryColor, { h: -90 }), this.git6 = this.git6 || S(this.primaryColor, { h: 60 }), this.git7 = this.git7 || S(this.primaryColor, { h: 120 }), this.darkMode ? (this.git0 = R(this.git0, 25), this.git1 = R(this.git1, 25), this.git2 = R(this.git2, 25), this.git3 = R(this.git3, 25), this.git4 = R(this.git4, 25), this.git5 = R(this.git5, 25), this.git6 = R(this.git6, 25), this.git7 = R(this.git7, 25)) : (this.git0 = H(this.git0, 25), this.git1 = H(this.git1, 25), this.git2 = H(this.git2, 25), this.git3 = H(this.git3, 25), this.git4 = H(this.git4, 25), this.git5 = H(this.git5, 25), this.git6 = H(this.git6, 25), this.git7 = H(this.git7, 25)), this.gitInv0 = this.gitInv0 || E(this.git0), this.gitInv1 = this.gitInv1 || E(this.git1), this.gitInv2 = this.gitInv2 || E(this.git2), this.gitInv3 = this.gitInv3 || E(this.git3), this.gitInv4 = this.gitInv4 || E(this.git4), this.gitInv5 = this.gitInv5 || E(this.git5), this.gitInv6 = this.gitInv6 || E(this.git6), this.gitInv7 = this.gitInv7 || E(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.commitLineColor = this.commitLineColor ?? "#BDBCCC", this.fontWeight = 600, this.erEdgeLabelBackground = "#16141F", this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || nr, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || lr;
  }
  calculate(e) {
    if (typeof e != "object") {
      this.updateColors();
      return;
    }
    const t = Object.keys(e);
    t.forEach((r) => {
      this[r] = e[r];
    }), this.updateColors(), t.forEach((r) => {
      this[r] = Ve(this[r], e[r]);
    });
  }
}, p(an, "Theme"), an), Br = {
  base: { getThemeVariables: a2 },
  dark: { getThemeVariables: n2 },
  default: { getThemeVariables: h2 },
  forest: { getThemeVariables: d2 },
  neutral: { getThemeVariables: p2 },
  neo: { getThemeVariables: f2 },
  "neo-dark": { getThemeVariables: m2 },
  redux: { getThemeVariables: C2 },
  "redux-dark": { getThemeVariables: k2 },
  "redux-color": { getThemeVariables: S2 },
  "redux-dark-color": { getThemeVariables: /* @__PURE__ */ p((e) => {
    const t = new T2();
    return t.calculate(e), t;
  }, "getThemeVariables") }
}, Jt = {
  flowchart: {
    useMaxWidth: !0,
    theme: "redux-color",
    look: "neo",
    titleTopMargin: 25,
    subGraphTitleMargin: {
      top: 0,
      bottom: 0
    },
    diagramPadding: 8,
    htmlLabels: null,
    nodeSpacing: 50,
    rankSpacing: 50,
    curve: "basis",
    padding: 15,
    wrappingWidth: 120,
    minNodeWidth: 120,
    stepDuration: 1,
    stepNumbers: !1,
    inheritDir: !1
  },
  swimlane: {
    useMaxWidth: !0,
    theme: "redux-color",
    look: "neo",
    layout: "swimlane",
    lineHops: "arc",
    ignoreCrossLaneEdges: !0,
    optimizeRanksByCrossings: !0,
    automaticLaneOrdering: !1
  },
  agentflow: {
    useMaxWidth: !0,
    theme: "redux-color",
    look: "neo",
    titleTopMargin: 25,
    diagramPadding: 8,
    nodeSpacing: 50,
    rankSpacing: 50,
    wrappingWidth: 120,
    minNodeWidth: 120
  },
  sequence: {
    useMaxWidth: !0,
    theme: "redux-color",
    look: "neo",
    hideUnusedParticipants: !1,
    activationWidth: 10,
    diagramMarginX: 50,
    diagramMarginY: 10,
    actorMargin: 50,
    width: 150,
    height: 65,
    boxMargin: 10,
    boxTextMargin: 5,
    noteMargin: 10,
    messageMargin: 35,
    messageAlign: "center",
    mirrorActors: !0,
    forceMenus: !1,
    bottomMarginAdj: 1,
    rightAngles: !1,
    showSequenceNumbers: !1,
    actorFontSize: 14,
    actorFontFamily: '"Open Sans", sans-serif',
    actorFontWeight: 400,
    noteFontSize: 14,
    noteFontFamily: '"trebuchet ms", verdana, arial, sans-serif',
    noteFontWeight: 400,
    noteAlign: "center",
    messageFontSize: 16,
    messageFontFamily: '"trebuchet ms", verdana, arial, sans-serif',
    messageFontWeight: 400,
    wrap: !1,
    wrapPadding: 10,
    labelBoxWidth: 50,
    labelBoxHeight: 20
  },
  gantt: {
    useMaxWidth: !0,
    titleTopMargin: 25,
    barHeight: 20,
    barGap: 4,
    topPadding: 50,
    rightPadding: 75,
    leftPadding: 75,
    gridLineStartPadding: 35,
    fontSize: 11,
    sectionFontSize: 11,
    numberSectionStyles: 4,
    axisFormat: "%Y-%m-%d",
    topAxis: !1,
    displayMode: "",
    weekday: "sunday"
  },
  journey: {
    useMaxWidth: !0,
    diagramMarginX: 50,
    diagramMarginY: 10,
    leftMargin: 150,
    maxLabelWidth: 360,
    width: 150,
    height: 50,
    boxMargin: 10,
    boxTextMargin: 5,
    noteMargin: 10,
    messageMargin: 35,
    messageAlign: "center",
    bottomMarginAdj: 1,
    rightAngles: !1,
    taskFontSize: 14,
    taskFontFamily: '"Open Sans", sans-serif',
    taskMargin: 50,
    activationWidth: 10,
    textPlacement: "fo",
    actorColours: [
      "#8FBC8F",
      "#7CFC00",
      "#00FFFF",
      "#20B2AA",
      "#B0E0E6",
      "#FFFFE0"
    ],
    sectionFills: [
      "#191970",
      "#8B008B",
      "#4B0082",
      "#2F4F4F",
      "#800000",
      "#8B4513",
      "#00008B"
    ],
    sectionColours: ["#fff"],
    titleColor: "",
    titleFontFamily: '"trebuchet ms", verdana, arial, sans-serif',
    titleFontSize: "4ex"
  },
  class: {
    useMaxWidth: !0,
    theme: "redux-color",
    look: "neo",
    titleTopMargin: 25,
    arrowMarkerAbsolute: !1,
    dividerMargin: 10,
    padding: 5,
    textHeight: 10,
    htmlLabels: !1,
    hideEmptyMembersBox: !1,
    hierarchicalNamespaces: !0
  },
  state: {
    useMaxWidth: !0,
    theme: "redux-color",
    look: "neo",
    layout: "elk",
    wrappingWidth: 120,
    minNodeWidth: 120,
    titleTopMargin: 25,
    dividerMargin: 10,
    sizeUnit: 5,
    padding: 8,
    textHeight: 10,
    titleShift: -15,
    noteMargin: 10,
    forkWidth: 70,
    forkHeight: 7,
    miniPadding: 2,
    fontSizeFactor: 5.02,
    fontSize: 24,
    labelHeight: 16,
    edgeLengthFactor: "20",
    compositTitleSize: 35,
    radius: 5
  },
  er: {
    useMaxWidth: !0,
    theme: "redux-color",
    look: "neo",
    titleTopMargin: 25,
    diagramPadding: 20,
    layoutDirection: "TB",
    minEntityWidth: 100,
    minEntityHeight: 75,
    entityPadding: 15,
    nodeSpacing: 140,
    rankSpacing: 80,
    stroke: "gray",
    fill: "honeydew",
    fontSize: 12
  },
  pie: {
    useMaxWidth: !0,
    textPosition: 0.75,
    donutHole: 0,
    legendPosition: "right",
    highlightSlice: ""
  },
  quadrantChart: {
    useMaxWidth: !0,
    chartWidth: 500,
    chartHeight: 500,
    titleFontSize: 20,
    titlePadding: 10,
    quadrantPadding: 5,
    xAxisLabelPadding: 5,
    yAxisLabelPadding: 5,
    xAxisLabelFontSize: 16,
    yAxisLabelFontSize: 16,
    quadrantLabelFontSize: 16,
    quadrantTextTopPadding: 5,
    pointTextPadding: 5,
    pointLabelFontSize: 12,
    pointRadius: 5,
    xAxisPosition: "top",
    yAxisPosition: "left",
    quadrantInternalBorderStrokeWidth: 1,
    quadrantExternalBorderStrokeWidth: 2
  },
  xyChart: {
    useMaxWidth: !0,
    width: 700,
    height: 500,
    titleFontSize: 20,
    titlePadding: 10,
    showDataLabel: !1,
    showDataLabelOutsideBar: !1,
    showTitle: !0,
    showLegend: !0,
    legendFontSize: 14,
    legendPadding: 10,
    xAxis: {
      $ref: "#/$defs/XYChartAxisConfig",
      showLabel: !0,
      labelFontSize: 14,
      labelPadding: 5,
      showTitle: !0,
      titleFontSize: 16,
      titlePadding: 5,
      showTick: !0,
      tickLength: 5,
      tickWidth: 2,
      showAxisLine: !0,
      axisLineWidth: 2,
      labelRotation: 0
    },
    yAxis: {
      $ref: "#/$defs/XYChartAxisConfig",
      showLabel: !0,
      labelFontSize: 14,
      labelPadding: 5,
      showTitle: !0,
      titleFontSize: 16,
      titlePadding: 5,
      showTick: !0,
      tickLength: 5,
      tickWidth: 2,
      showAxisLine: !0,
      axisLineWidth: 2,
      labelRotation: 0
    },
    chartOrientation: "vertical",
    plotReservedSpacePercent: 50
  },
  requirement: {
    useMaxWidth: !0,
    theme: "redux-color",
    look: "neo",
    rect_fill: "#f9f9f9",
    text_color: "#333",
    rect_border_size: "0.5px",
    rect_border_color: "#bbb",
    rect_min_width: 200,
    rect_min_height: 200,
    fontSize: 14,
    rect_padding: 10,
    line_height: 20
  },
  mindmap: {
    useMaxWidth: !0,
    colorBy: "branch",
    padding: 10,
    maxNodeWidth: 200,
    layoutAlgorithm: "cose-bilkent"
  },
  ishikawa: {
    useMaxWidth: !0,
    diagramPadding: 20
  },
  kanban: {
    useMaxWidth: !0,
    padding: 8,
    sectionWidth: 200,
    ticketBaseUrl: ""
  },
  timeline: {
    useMaxWidth: !0,
    diagramMarginX: 50,
    diagramMarginY: 10,
    leftMargin: 150,
    width: 150,
    height: 50,
    boxMargin: 10,
    boxTextMargin: 5,
    noteMargin: 10,
    messageMargin: 35,
    messageAlign: "center",
    bottomMarginAdj: 1,
    rightAngles: !1,
    taskFontSize: 14,
    taskFontFamily: '"Open Sans", sans-serif',
    taskMargin: 50,
    activationWidth: 10,
    textPlacement: "fo",
    actorColours: [
      "#8FBC8F",
      "#7CFC00",
      "#00FFFF",
      "#20B2AA",
      "#B0E0E6",
      "#FFFFE0"
    ],
    sectionFills: [
      "#191970",
      "#8B008B",
      "#4B0082",
      "#2F4F4F",
      "#800000",
      "#8B4513",
      "#00008B"
    ],
    sectionColours: ["#fff"],
    disableMulticolor: !1
  },
  gitGraph: {
    useMaxWidth: !0,
    titleTopMargin: 25,
    diagramPadding: 8,
    nodeLabel: {
      width: 75,
      height: 100,
      x: -25,
      y: 0
    },
    mainBranchName: "main",
    mainBranchOrder: 0,
    showCommitLabel: !0,
    showBranches: !0,
    rotateCommitLabel: !0,
    parallelCommits: !1,
    arrowMarkerAbsolute: !1
  },
  c4: {
    useMaxWidth: !0,
    diagramMarginX: 50,
    diagramMarginY: 10,
    c4ShapeMargin: 50,
    c4ShapePadding: 20,
    width: 216,
    height: 60,
    boxMargin: 10,
    c4ShapeInRow: 4,
    nextLinePaddingX: 0,
    c4BoundaryInRow: 2,
    personFontSize: 14,
    personFontFamily: '"Open Sans", sans-serif',
    personFontWeight: "normal",
    external_personFontSize: 14,
    external_personFontFamily: '"Open Sans", sans-serif',
    external_personFontWeight: "normal",
    systemFontSize: 14,
    systemFontFamily: '"Open Sans", sans-serif',
    systemFontWeight: "normal",
    external_systemFontSize: 14,
    external_systemFontFamily: '"Open Sans", sans-serif',
    external_systemFontWeight: "normal",
    system_dbFontSize: 14,
    system_dbFontFamily: '"Open Sans", sans-serif',
    system_dbFontWeight: "normal",
    external_system_dbFontSize: 14,
    external_system_dbFontFamily: '"Open Sans", sans-serif',
    external_system_dbFontWeight: "normal",
    system_queueFontSize: 14,
    system_queueFontFamily: '"Open Sans", sans-serif',
    system_queueFontWeight: "normal",
    external_system_queueFontSize: 14,
    external_system_queueFontFamily: '"Open Sans", sans-serif',
    external_system_queueFontWeight: "normal",
    boundaryFontSize: 14,
    boundaryFontFamily: '"Open Sans", sans-serif',
    boundaryFontWeight: "normal",
    messageFontSize: 12,
    messageFontFamily: '"Open Sans", sans-serif',
    messageFontWeight: "normal",
    containerFontSize: 14,
    containerFontFamily: '"Open Sans", sans-serif',
    containerFontWeight: "normal",
    external_containerFontSize: 14,
    external_containerFontFamily: '"Open Sans", sans-serif',
    external_containerFontWeight: "normal",
    container_dbFontSize: 14,
    container_dbFontFamily: '"Open Sans", sans-serif',
    container_dbFontWeight: "normal",
    external_container_dbFontSize: 14,
    external_container_dbFontFamily: '"Open Sans", sans-serif',
    external_container_dbFontWeight: "normal",
    container_queueFontSize: 14,
    container_queueFontFamily: '"Open Sans", sans-serif',
    container_queueFontWeight: "normal",
    external_container_queueFontSize: 14,
    external_container_queueFontFamily: '"Open Sans", sans-serif',
    external_container_queueFontWeight: "normal",
    componentFontSize: 14,
    componentFontFamily: '"Open Sans", sans-serif',
    componentFontWeight: "normal",
    external_componentFontSize: 14,
    external_componentFontFamily: '"Open Sans", sans-serif',
    external_componentFontWeight: "normal",
    component_dbFontSize: 14,
    component_dbFontFamily: '"Open Sans", sans-serif',
    component_dbFontWeight: "normal",
    external_component_dbFontSize: 14,
    external_component_dbFontFamily: '"Open Sans", sans-serif',
    external_component_dbFontWeight: "normal",
    component_queueFontSize: 14,
    component_queueFontFamily: '"Open Sans", sans-serif',
    component_queueFontWeight: "normal",
    external_component_queueFontSize: 14,
    external_component_queueFontFamily: '"Open Sans", sans-serif',
    external_component_queueFontWeight: "normal",
    wrap: !0,
    wrapPadding: 10,
    person_bg_color: "#08427B",
    person_border_color: "#073B6F",
    external_person_bg_color: "#686868",
    external_person_border_color: "#8A8A8A",
    system_bg_color: "#1168BD",
    system_border_color: "#3C7FC0",
    system_db_bg_color: "#1168BD",
    system_db_border_color: "#3C7FC0",
    system_queue_bg_color: "#1168BD",
    system_queue_border_color: "#3C7FC0",
    external_system_bg_color: "#999999",
    external_system_border_color: "#8A8A8A",
    external_system_db_bg_color: "#999999",
    external_system_db_border_color: "#8A8A8A",
    external_system_queue_bg_color: "#999999",
    external_system_queue_border_color: "#8A8A8A",
    container_bg_color: "#438DD5",
    container_border_color: "#3C7FC0",
    container_db_bg_color: "#438DD5",
    container_db_border_color: "#3C7FC0",
    container_queue_bg_color: "#438DD5",
    container_queue_border_color: "#3C7FC0",
    external_container_bg_color: "#B3B3B3",
    external_container_border_color: "#A6A6A6",
    external_container_db_bg_color: "#B3B3B3",
    external_container_db_border_color: "#A6A6A6",
    external_container_queue_bg_color: "#B3B3B3",
    external_container_queue_border_color: "#A6A6A6",
    component_bg_color: "#85BBF0",
    component_border_color: "#78A8D8",
    component_db_bg_color: "#85BBF0",
    component_db_border_color: "#78A8D8",
    component_queue_bg_color: "#85BBF0",
    component_queue_border_color: "#78A8D8",
    external_component_bg_color: "#CCCCCC",
    external_component_border_color: "#BFBFBF",
    external_component_db_bg_color: "#CCCCCC",
    external_component_db_border_color: "#BFBFBF",
    external_component_queue_bg_color: "#CCCCCC",
    external_component_queue_border_color: "#BFBFBF"
  },
  sankey: {
    useMaxWidth: !0,
    width: 600,
    height: 400,
    linkColor: "gradient",
    nodeAlignment: "justify",
    showValues: !0,
    prefix: "",
    suffix: "",
    nodeWidth: 10,
    nodePadding: 12,
    labelStyle: "legacy"
  },
  block: {
    useMaxWidth: !0,
    padding: 8
  },
  packet: {
    useMaxWidth: !0,
    rowHeight: 32,
    bitWidth: 32,
    bitsPerRow: 32,
    showBits: !0,
    bitOrder: "ascending",
    paddingX: 5,
    paddingY: 5
  },
  treeView: {
    useMaxWidth: !0,
    rowIndent: 10,
    paddingX: 5,
    paddingY: 5,
    lineThickness: 1,
    showIcons: !1,
    defaultIconPack: "",
    filenameIcons: {},
    extensionIcons: {}
  },
  architecture: {
    useMaxWidth: !0,
    padding: 40,
    iconSize: 80,
    fontSize: 16,
    randomize: !1,
    nodeSeparation: 75,
    idealEdgeLengthMultiplier: 1.5,
    edgeElasticity: 0.45,
    numIter: 2500,
    seed: 1
  },
  eventmodeling: {
    useMaxWidth: !0,
    padding: 30,
    rowHeight: 32
  },
  radar: {
    useMaxWidth: !0,
    width: 600,
    height: 600,
    marginTop: 50,
    marginRight: 50,
    marginBottom: 50,
    marginLeft: 50,
    axisScaleFactor: 1,
    axisLabelFactor: 1.05,
    curveTension: 0.17
  },
  usecase: {
    useMaxWidth: !0,
    theme: "redux-color",
    look: "neo",
    wrappingWidth: 120,
    minNodeWidth: 120,
    actorFontSize: 14,
    actorFontFamily: '"Open Sans", sans-serif',
    actorFontWeight: "normal",
    usecaseFontSize: 12,
    usecaseFontFamily: '"Open Sans", sans-serif',
    usecaseFontWeight: "normal",
    nodeSpacing: 50,
    rankSpacing: 50,
    diagramPadding: 20,
    colorScheme: "role"
  },
  venn: {
    useMaxWidth: !0,
    theme: "redux-color",
    look: "neo",
    width: 800,
    height: 450,
    padding: 8,
    useDebugLayout: !1
  },
  cynefin: {
    useMaxWidth: !0,
    width: 800,
    height: 600,
    padding: 40,
    showDomainDescriptions: !0,
    boundaryAmplitude: 8,
    seed: 0
  },
  theme: "default",
  look: "classic",
  handDrawnSeed: 0,
  layout: "elk",
  maxTextSize: 5e4,
  maxEdges: 500,
  grid: {
    lineHops: "arc",
    placements: {},
    columns: 0,
    rowGap: 50,
    columnGap: 50,
    cellGap: 20,
    containerPadding: 20,
    titleGap: 8,
    horizontalAlign: "center",
    verticalAlign: "center",
    curve: "rounded",
    edgeCornerRadius: 5
  },
  darkMode: !1,
  fontFamily: '"trebuchet ms", verdana, arial, sans-serif;',
  logLevel: 5,
  securityLevel: "strict",
  startOnLoad: !0,
  arrowMarkerAbsolute: !1,
  secure: [
    "secure",
    "securityLevel",
    "startOnLoad",
    "maxTextSize",
    "suppressErrorRendering",
    "maxEdges"
  ],
  legacyMathML: !1,
  forceLegacyMathML: !1,
  deterministicIds: !1,
  fontSize: 16,
  markdownAutoWrap: !0,
  suppressErrorRendering: !1
}, Bg = {
  ...Jt,
  deterministicIDSeed: void 0,
  elk: {
    mergeEdges: !1,
    straightenEdges: !0,
    lineHops: !0,
    preset: "default",
    nodePlacementStrategy: void 0,
    layeringStrategy: void 0,
    cycleBreakingStrategy: void 0,
    layeringLayerBound: 4,
    nodePlacementAlignment: void 0,
    forceNodeModelOrder: !1,
    considerModelOrder: "NODES_AND_EDGES",
    keepEntryNodeOnTop: !1,
    orientFeedbackEdges: !0
  },
  layered: {
    edgeRouting: "rounded",
    lineHops: !0
  },
  themeCSS: void 0,
  themeVariables: Br.default.getThemeVariables(),
  sequence: {
    ...Jt.sequence,
    messageFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.messageFontFamily,
        fontSize: this.messageFontSize,
        fontWeight: this.messageFontWeight
      };
    }, "messageFont"),
    noteFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.noteFontFamily,
        fontSize: this.noteFontSize,
        fontWeight: this.noteFontWeight
      };
    }, "noteFont"),
    actorFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.actorFontFamily,
        fontSize: this.actorFontSize,
        fontWeight: this.actorFontWeight
      };
    }, "actorFont")
  },
  class: {
    theme: Jt.class?.theme,
    look: Jt.class?.look,
    layout: Jt.class?.layout,
    hideEmptyMembersBox: !1,
    hierarchicalNamespaces: !0
  },
  gantt: {
    ...Jt.gantt,
    tickInterval: void 0,
    useWidth: void 0
  },
  c4: {
    ...Jt.c4,
    useWidth: void 0,
    personFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.personFontFamily,
        fontSize: this.personFontSize,
        fontWeight: this.personFontWeight
      };
    }, "personFont"),
    flowchart: {
      ...Jt.flowchart,
      inheritDir: !1
    },
    external_personFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.external_personFontFamily,
        fontSize: this.external_personFontSize,
        fontWeight: this.external_personFontWeight
      };
    }, "external_personFont"),
    systemFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.systemFontFamily,
        fontSize: this.systemFontSize,
        fontWeight: this.systemFontWeight
      };
    }, "systemFont"),
    external_systemFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.external_systemFontFamily,
        fontSize: this.external_systemFontSize,
        fontWeight: this.external_systemFontWeight
      };
    }, "external_systemFont"),
    system_dbFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.system_dbFontFamily,
        fontSize: this.system_dbFontSize,
        fontWeight: this.system_dbFontWeight
      };
    }, "system_dbFont"),
    external_system_dbFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.external_system_dbFontFamily,
        fontSize: this.external_system_dbFontSize,
        fontWeight: this.external_system_dbFontWeight
      };
    }, "external_system_dbFont"),
    system_queueFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.system_queueFontFamily,
        fontSize: this.system_queueFontSize,
        fontWeight: this.system_queueFontWeight
      };
    }, "system_queueFont"),
    external_system_queueFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.external_system_queueFontFamily,
        fontSize: this.external_system_queueFontSize,
        fontWeight: this.external_system_queueFontWeight
      };
    }, "external_system_queueFont"),
    containerFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.containerFontFamily,
        fontSize: this.containerFontSize,
        fontWeight: this.containerFontWeight
      };
    }, "containerFont"),
    external_containerFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.external_containerFontFamily,
        fontSize: this.external_containerFontSize,
        fontWeight: this.external_containerFontWeight
      };
    }, "external_containerFont"),
    container_dbFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.container_dbFontFamily,
        fontSize: this.container_dbFontSize,
        fontWeight: this.container_dbFontWeight
      };
    }, "container_dbFont"),
    external_container_dbFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.external_container_dbFontFamily,
        fontSize: this.external_container_dbFontSize,
        fontWeight: this.external_container_dbFontWeight
      };
    }, "external_container_dbFont"),
    container_queueFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.container_queueFontFamily,
        fontSize: this.container_queueFontSize,
        fontWeight: this.container_queueFontWeight
      };
    }, "container_queueFont"),
    external_container_queueFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.external_container_queueFontFamily,
        fontSize: this.external_container_queueFontSize,
        fontWeight: this.external_container_queueFontWeight
      };
    }, "external_container_queueFont"),
    componentFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.componentFontFamily,
        fontSize: this.componentFontSize,
        fontWeight: this.componentFontWeight
      };
    }, "componentFont"),
    external_componentFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.external_componentFontFamily,
        fontSize: this.external_componentFontSize,
        fontWeight: this.external_componentFontWeight
      };
    }, "external_componentFont"),
    component_dbFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.component_dbFontFamily,
        fontSize: this.component_dbFontSize,
        fontWeight: this.component_dbFontWeight
      };
    }, "component_dbFont"),
    external_component_dbFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.external_component_dbFontFamily,
        fontSize: this.external_component_dbFontSize,
        fontWeight: this.external_component_dbFontWeight
      };
    }, "external_component_dbFont"),
    component_queueFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.component_queueFontFamily,
        fontSize: this.component_queueFontSize,
        fontWeight: this.component_queueFontWeight
      };
    }, "component_queueFont"),
    external_component_queueFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.external_component_queueFontFamily,
        fontSize: this.external_component_queueFontSize,
        fontWeight: this.external_component_queueFontWeight
      };
    }, "external_component_queueFont"),
    boundaryFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.boundaryFontFamily,
        fontSize: this.boundaryFontSize,
        fontWeight: this.boundaryFontWeight
      };
    }, "boundaryFont"),
    messageFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.messageFontFamily,
        fontSize: this.messageFontSize,
        fontWeight: this.messageFontWeight
      };
    }, "messageFont")
  },
  pie: {
    ...Jt.pie,
    useWidth: 984
  },
  xyChart: {
    ...Jt.xyChart,
    useWidth: void 0
  },
  requirement: {
    ...Jt.requirement,
    useWidth: void 0
  },
  packet: { ...Jt.packet },
  eventmodeling: { ...Jt.eventmodeling },
  treeView: {
    ...Jt.treeView,
    useWidth: void 0
  },
  radar: { ...Jt.radar },
  usecase: { ...Jt.usecase },
  railroad: {
    ...Jt.railroad,
    fontSize: void 0,
    fontFamily: void 0,
    terminalFill: void 0,
    terminalStroke: void 0,
    terminalTextColor: void 0,
    nonTerminalFill: void 0,
    nonTerminalStroke: void 0,
    nonTerminalTextColor: void 0,
    lineColor: void 0,
    markerFill: void 0,
    commentFill: void 0,
    commentStroke: void 0,
    commentTextColor: void 0,
    specialFill: void 0,
    specialStroke: void 0,
    ruleNameColor: void 0
  },
  ishikawa: { ...Jt.ishikawa },
  sankey: {
    ...Jt.sankey,
    nodeColors: void 0
  },
  treemap: {
    useMaxWidth: !0,
    padding: 10,
    diagramPadding: 8,
    showValues: !0,
    nodeWidth: 100,
    nodeHeight: 40,
    borderWidth: 1,
    valueFontSize: 12,
    labelFontSize: 14,
    valueFormat: ","
  },
  venn: { ...Jt.venn },
  cynefin: { ...Jt.cynefin }
}, $g = /* @__PURE__ */ p((e, t = "") => Object.keys(e).reduce((r, i) => Array.isArray(e[i]) ? r : typeof e[i] == "object" && e[i] !== null ? [
  ...r,
  t + i,
  ...$g(e[i], "")
] : [...r, t + i], []), "keyify"), B2 = new Set($g(Bg, "")), zl = Bg, $2 = {
  "flowchart-v2": "flowchart",
  "flowchart-elk": "flowchart",
  classDiagram: "class",
  stateDiagram: "state",
  xychart: "xyChart",
  railroadAbnf: "railroad",
  railroadEbnf: "railroad",
  railroadPeg: "railroad"
}, v2 = /* @__PURE__ */ p((e) => $2[e] ?? e, "getDiagramConfigKey"), _2 = /* @__PURE__ */ new Set([
  "__proto__",
  "constructor",
  "prototype"
]), L2 = [
  "left",
  "center",
  "right"
], F2 = [
  "top",
  "center",
  "bottom"
];
function vg(e) {
  return typeof e == "number" && Number.isSafeInteger(e);
}
p(vg, "isValidGridCoordinate");
function _g(e) {
  return typeof e == "string" && L2.includes(e);
}
p(_g, "isGridHorizontalAlign");
function Lg(e) {
  return typeof e == "string" && F2.includes(e);
}
p(Lg, "isGridVerticalAlign");
function $i(e, t, r, i = e) {
  if (r !== void 0 && !vg(r)) {
    const o = i === e ? "" : ` (node "${i}")`, a = r === null ? "null" : typeof r;
    let s;
    switch (typeof r) {
      case "string":
        s = JSON.stringify(r);
        break;
      case "number":
      case "bigint":
      case "boolean":
      case "symbol":
        s = String(r);
        break;
      default:
        s = r === null ? "null" : Array.isArray(r) ? "[array]" : `[${typeof r}]`;
    }
    const n = /* @__PURE__ */ new Error(`GRID_INVALID_COORDINATE: Invalid ${t} for placement "${e}"${o}: expected a safe integer; received ${s} (${a}).`);
    throw n.code = "GRID_INVALID_COORDINATE", n.details = {
      nodeId: i,
      placementId: e,
      field: t,
      value: r
    }, n;
  }
}
p($i, "validateGridCoordinate");
function Fg(e, t) {
  if (typeof e == "object" && e !== null && !Array.isArray(e)) for (const [r, i] of Object.entries(e)) {
    const o = Array.isArray(i) ? i : [i];
    for (const [a, s] of o.entries()) {
      if (typeof s != "object" || s === null || Array.isArray(s)) continue;
      const n = s, h = Array.isArray(i) ? `${r}[${a}]` : r;
      Object.hasOwn(n, "row") && $i(h, "row", n.row), Object.hasOwn(n, "column") && $i(h, "column", n.column);
    }
  }
  for (const r of t) {
    if (typeof r.metadata != "object" || r.metadata === null || Array.isArray(r.metadata)) continue;
    const i = r.metadata;
    Object.hasOwn(i, "row") && $i(r.id, "row", i.row), Object.hasOwn(i, "column") && $i(r.id, "column", i.column);
  }
}
p(Fg, "validateGridPlacementCoordinates");
function Mg(e) {
  if (Array.isArray(e)) {
    et.debug("sanitize emptying grid placements array"), e.length = 0;
    return;
  }
  for (const t of Object.keys(e)) {
    const r = e[t];
    if (_2.has(t) || typeof r != "object" || r === null) {
      et.debug("sanitize deleting object dictionary entry:", t, r), delete e[t];
      continue;
    }
    const i = Array.isArray(r) ? r : [r];
    if (i.length === 0 || Object.keys(i).length !== i.length || i.some((o) => typeof o != "object" || o === null || Array.isArray(o))) {
      et.debug("sanitize deleting invalid grid placement sequence:", t, r), delete e[t];
      continue;
    }
    for (const [o, a] of i.entries()) {
      const s = a, n = Array.isArray(r) ? `${t}[${o}]` : t;
      for (const h of Object.keys(s)) {
        if (h === "row" || h === "column") {
          $i(n, h, s[h]);
          continue;
        }
        Ag(h, s[h]) || (et.debug("sanitize deleting grid placement property:", h), delete s[h]);
      }
    }
  }
}
p(Mg, "sanitizeGridPlacements");
function Ag(e, t) {
  switch (e) {
    case "horizontalAlign":
      return _g(t);
    case "verticalAlign":
      return Lg(t);
    default:
      return !1;
  }
}
p(Ag, "isValidGridPlacementProperty");
var M2 = {
  nodeColors: /^#[\da-f]{3,8}$|^rgb\([\d\s%,.]+\)$|^hsl\([\d\s%,.]+\)$|^[a-z]+$/i,
  filenameIcons: /^[\w-]+(?::[\w-]+)?$/,
  extensionIcons: /^[\w-]+(?::[\w-]+)?$/
}, A2 = /* @__PURE__ */ p((e, t) => {
  for (const r of Object.keys(e)) {
    const i = e[r];
    (r.startsWith("__") || r.includes("proto") || r.includes("constr") || typeof i != "string" || !t.test(i)) && (et.debug("sanitize deleting dictionary entry:", r, i), delete e[r]);
  }
}, "sanitizeDictionaryConfig"), Zn = /* @__PURE__ */ p((e, t) => {
  if (et.debug("sanitizeDirective called with", e), !(typeof e != "object" || e == null)) {
    if (Array.isArray(e)) {
      e.forEach((r) => Zn(r, t));
      return;
    }
    for (const r of Object.keys(e)) {
      if (et.debug("Checking key", r), r.startsWith("__") || r.includes("proto") || r.includes("constr") || !B2.has(r) || e[r] == null) {
        et.debug("sanitize deleting key: ", r), delete e[r];
        continue;
      }
      if (typeof e[r] == "object") {
        const i = M2[r];
        i ? A2(e[r], i) : t === "grid" && r === "placements" ? Mg(e[r]) : (et.debug("sanitizing object", r), Zn(e[r], r));
        continue;
      }
      for (const i of [
        "themeCSS",
        "fontFamily",
        "altFontFamily"
      ]) r.includes(i) && (et.debug("sanitizing css option", r), e[r] = Og(e[r]));
    }
    if (e.themeVariables) for (const r of Object.keys(e.themeVariables)) {
      const i = e.themeVariables[r];
      i?.match && !i.match(/^[\d "#%(),.;A-Za-z]+$/) && (e.themeVariables[r] = "");
    }
    et.debug("After sanitization", e);
  }
}, "sanitizeDirectiveValue"), Eg = /* @__PURE__ */ p((e) => {
  Zn(e);
}, "sanitizeDirective"), Og = /* @__PURE__ */ p((e) => {
  let t = 0, r = 0;
  for (const i of e) {
    if (t < r) return "{ /* ERROR: Unbalanced CSS */ }";
    i === "{" ? t++ : i === "}" && r++;
  }
  return t !== r ? "{ /* ERROR: Unbalanced CSS */ }" : e;
}, "sanitizeCss"), Rr = Object.freeze(zl), E2 = [
  "theme",
  "look",
  "layout"
], O2 = /* @__PURE__ */ new Set([
  "classic",
  "handDrawn",
  "neo"
]), I2 = /* @__PURE__ */ p((e, t) => e === "theme" ? t === "null" || Object.hasOwn(Br, t) : e !== "look" || O2.has(t), "isUsableAppearance"), D2 = /* @__PURE__ */ p((e, t, r) => {
  if (e)
    return [e[t]?.[r], e[r]].find((i) => i !== void 0 && I2(r, i));
}, "readAppearance"), hr = /* @__PURE__ */ p((e) => !(e === !1 || [
  "false",
  "null",
  "0"
].includes(String(e).trim().toLowerCase())), "evaluate"), ke = ie({}, Rr), Ia, Da = {}, vr = [], ko = ie({}, Rr), wo, q2 = /* @__PURE__ */ p((e, t) => {
  if (!wo) return;
  const r = [
    t,
    ...[...vr].reverse(),
    Da,
    Rr
  ], i = e[wo];
  for (const o of E2) for (const a of r) {
    const s = D2(a, wo, o);
    if (s !== void 0) {
      e[o] = s, i?.[o] !== void 0 && (i[o] = s);
      break;
    }
  }
}, "resolveAppearance"), zi = /* @__PURE__ */ p((e, t) => {
  let r = ie({}, e), i = {};
  for (const o of t)
    qg(o), i = ie(i, o);
  if (r = ie(r, i), q2(r, i), (i.theme || r.theme !== e.theme) && r.theme && Object.hasOwn(Br, r.theme)) {
    const o = ie(ie({}, Ia).themeVariables || {}, i.themeVariables);
    r.themeVariables = Br[r.theme].getThemeVariables(o);
  }
  return ko = r, j2(ko), ko;
}, "updateCurrentConfig"), Nl = /* @__PURE__ */ p((e) => {
  wo = e === void 0 ? void 0 : v2(e), zi(ke, vr);
}, "setDiagramConfigScope"), P2 = /* @__PURE__ */ p((e) => (ke = ie({}, Rr), ke = ie(ke, e), Da = ie({}, e), e.theme && Object.hasOwn(Br, e.theme) && (ke.themeVariables = Br[e.theme].getThemeVariables(e.themeVariables)), zi(ke, vr), ke), "setSiteConfig"), z2 = /* @__PURE__ */ p((e) => {
  Ia = ie({}, e);
}, "saveConfigFromInitialize"), N2 = /* @__PURE__ */ p((e) => (ke = ie(ke, e), Da = ie(Da, e), zi(ke, vr), ke), "updateSiteConfig"), Ig = /* @__PURE__ */ p(() => ie({}, ke), "getSiteConfig"), Dg = /* @__PURE__ */ p((e) => (zi(ko, [e]), Xt()), "setConfig"), Xt = /* @__PURE__ */ p(() => ie({}, ko), "getConfig"), qg = /* @__PURE__ */ p((e) => {
  e && (["secure", ...ke.secure ?? []].forEach((t) => {
    Object.hasOwn(e, t) && (et.debug(`Denied attempt to modify a secure key ${t}`, e[t]), delete e[t]);
  }), Object.keys(e).forEach((t) => {
    t.startsWith("__") && delete e[t];
  }), Object.keys(e).forEach((t) => {
    typeof e[t] == "string" && (e[t].includes("<") || e[t].includes(">") || e[t].includes("url(data:")) && delete e[t], typeof e[t] == "object" && qg(e[t]);
  }));
}, "sanitize"), R2 = /* @__PURE__ */ p((e) => {
  Eg(e), e.fontFamily && !e.themeVariables?.fontFamily && (e.themeVariables = {
    ...e.themeVariables,
    fontFamily: e.fontFamily
  }), vr.push(e), zi(ke, vr);
}, "addDirective"), Fo = /* @__PURE__ */ p((e = ke) => {
  vr = [], wo = void 0, zi(e, vr);
}, "reset"), W2 = {
  LAZY_LOAD_DEPRECATED: "The configuration options lazyLoadedDiagrams and loadExternalDiagramsAtStartup are deprecated. Please use registerExternalDiagrams instead.",
  FLOWCHART_HTML_LABELS_DEPRECATED: "flowchart.htmlLabels is deprecated. Please use global htmlLabels instead."
}, Xc = {}, Pg = /* @__PURE__ */ p((e) => {
  Xc[e] || (et.warn(W2[e]), Xc[e] = !0);
}, "issueWarning"), j2 = /* @__PURE__ */ p((e) => {
  e && (e.lazyLoadedDiagrams || e.loadExternalDiagramsAtStartup) && Pg("LAZY_LOAD_DEPRECATED");
}, "checkConfig"), mL = /* @__PURE__ */ p(() => {
  let e = {};
  Ia && (e = ie(e, Ia));
  for (const t of vr) e = ie(e, t);
  return e;
}, "getUserDefinedConfig"), le = /* @__PURE__ */ p((e) => (e.flowchart?.htmlLabels != null && Pg("FLOWCHART_HTML_LABELS_DEPRECATED"), hr(e.htmlLabels ?? e.flowchart?.htmlLabels ?? !0)), "getEffectiveHtmlLabels"), qo = /<\/?br\s*\/?>/gi, H2 = new RegExp(qo.source, "i"), Y2 = /* @__PURE__ */ p((e) => e ? Rg(e).replace(/\\n/g, "#br#").split("#br#") : [""], "getRows"), U2 = /* @__PURE__ */ (() => {
  let e = !1;
  return () => {
    e || (zg(), e = !0);
  };
})();
function zg() {
  const e = "data-temp-href-target";
  Ii.addHook("beforeSanitizeAttributes", (t) => {
    t.tagName === "A" && t.hasAttribute("target") && t.setAttribute(e, t.getAttribute("target") ?? "");
  }), Ii.addHook("afterSanitizeAttributes", (t) => {
    t.tagName === "A" && t.hasAttribute(e) && (t.setAttribute("target", t.getAttribute(e) ?? ""), t.removeAttribute(e), t.getAttribute("target") === "_blank" && t.setAttribute("rel", "noopener"));
  });
}
p(zg, "setupDompurifyHooks");
var Ng = /* @__PURE__ */ p((e) => (U2(), Ii.sanitize(e)), "removeScript"), Zc = /* @__PURE__ */ p((e, t) => {
  if (le(t)) {
    const r = t.securityLevel;
    r === "antiscript" || r === "strict" || r === "sandbox" ? e = Ng(e) : r !== "loose" && (e = Rg(e), e = e.replace(/</g, "&lt;").replace(/>/g, "&gt;"), e = e.replace(/=/g, "&equals;"), e = Z2(e));
  }
  return e;
}, "sanitizeMore"), Pe = /* @__PURE__ */ p((e, t) => e && (t.dompurifyConfig ? e = Ii.sanitize(Zc(e, t), t.dompurifyConfig).toString() : e = Ii.sanitize(Zc(e, t), { FORBID_TAGS: ["style"] }).toString(), e), "sanitizeText"), G2 = /* @__PURE__ */ p((e, t) => typeof e == "string" ? Pe(e, t) : e.flat().map((r) => Pe(r, t)), "sanitizeTextOrArray"), V2 = /* @__PURE__ */ p((e) => H2.test(e), "hasBreaks"), X2 = /* @__PURE__ */ p((e) => e.split(qo), "splitBreaks"), Z2 = /* @__PURE__ */ p((e) => e.replace(/#br#/g, "<br/>"), "placeholderToBreak"), Rg = /* @__PURE__ */ p((e) => e.replace(qo, "#br#"), "breakToPlaceholder"), Q2 = /* @__PURE__ */ p((e) => {
  let t = "";
  return e && (t = window.location.protocol + "//" + window.location.host + window.location.pathname + window.location.search, t = CSS.escape(t)), t;
}, "getUrl"), K2 = /* @__PURE__ */ p(function(...e) {
  const t = e.filter((r) => !isNaN(r));
  return Math.max(...t);
}, "getMax"), J2 = /* @__PURE__ */ p(function(...e) {
  const t = e.filter((r) => !isNaN(r));
  return Math.min(...t);
}, "getMin"), Qc = /* @__PURE__ */ p(function(e) {
  const t = e.split(/(,)/), r = [];
  for (let i = 0; i < t.length; i++) {
    let o = t[i];
    if (o === "," && i > 0 && i + 1 < t.length) {
      const a = t[i - 1], s = t[i + 1];
      tw(a, s) && (o = a + "," + s, i++, r.pop());
    }
    r.push(ew(o));
  }
  return r.join("");
}, "parseGenericTypes"), Qn = /* @__PURE__ */ p((e, t) => Math.max(0, e.split(t).length - 1), "countOccurrence"), tw = /* @__PURE__ */ p((e, t) => {
  const r = Qn(e, "~"), i = Qn(t, "~");
  return r === 1 && i === 1;
}, "shouldCombineSets"), ew = /* @__PURE__ */ p((e) => {
  const t = Qn(e, "~");
  let r = !1;
  if (t <= 1) return e;
  t % 2 !== 0 && e.startsWith("~") && (e = e.substring(1), r = !0);
  const i = [...e];
  let o = i.indexOf("~"), a = i.lastIndexOf("~");
  for (; o !== -1 && a !== -1 && o !== a; )
    i[o] = "<", i[a] = ">", o = i.indexOf("~"), a = i.lastIndexOf("~");
  return r && i.unshift("~"), i.join("");
}, "processSet"), Kc = /* @__PURE__ */ p(() => window.MathMLElement !== void 0, "isMathMLSupported"), Kn = /\$\$(.*?)\$\$/g, Mo = /* @__PURE__ */ p((e) => (e.match(Kn)?.length ?? 0) > 0, "hasKatex"), xL = /* @__PURE__ */ p(async (e, t) => {
  const r = document.createElement("div");
  r.innerHTML = await Wg(e, t), r.id = "katex-temp", r.style.visibility = "hidden", r.style.position = "absolute", r.style.top = "0", document.querySelector("body")?.insertAdjacentElement("beforeend", r);
  const i = {
    width: r.clientWidth,
    height: r.clientHeight
  };
  return r.remove(), i;
}, "calculateMathMLDimensions"), rw = /* @__PURE__ */ p(async (e, t) => {
  if (!Mo(e)) return e;
  if (!(Kc() || t.legacyMathML || t.forceLegacyMathML)) return e.replace(Kn, "MathML is unsupported in this environment.");
  {
    const { default: r } = await import("./katex-0w0ojgab-Bfm_At2U.js"), i = t.forceLegacyMathML || !Kc() && t.legacyMathML ? "htmlAndMathml" : "mathml";
    return e.split(qo).map((o) => Mo(o) ? `<div style="display: flex; align-items: center; justify-content: center; white-space: nowrap;">${o}</div>` : `<div>${o}</div>`).join("").replace(Kn, (o, a) => r.renderToString(a, {
      throwOnError: !0,
      displayMode: !0,
      output: i
    }).replace(/\n/g, " ").replace(/<annotation.*<\/annotation>/g, ""));
  }
}, "renderKatexUnsanitized"), Wg = /* @__PURE__ */ p(async (e, t) => Pe(await rw(e, t), t), "renderKatexSanitized"), Po = {
  getRows: Y2,
  sanitizeText: Pe,
  sanitizeTextOrArray: G2,
  hasBreaks: V2,
  splitBreaks: X2,
  lineBreakRegex: qo,
  removeScript: Ng,
  getUrl: Q2,
  evaluate: hr,
  getMax: K2,
  getMin: J2
}, iw = /* @__PURE__ */ p(function(e, t) {
  for (let r of t) e.attr(r[0], r[1]);
}, "d3Attrs"), ow = /* @__PURE__ */ p(function(e, t, r) {
  let i = /* @__PURE__ */ new Map();
  return r ? (i.set("width", "100%"), i.set("style", `max-width: ${t}px;`)) : (i.set("height", e), i.set("width", t)), i;
}, "calculateSvgSizeAttrs"), jg = /* @__PURE__ */ p(function(e, t, r, i) {
  iw(e, ow(t, r, i));
}, "configureSvgSize"), aw = /* @__PURE__ */ p(function(e, t, r, i) {
  const o = t.node().getBBox(), a = o.width, s = o.height;
  et.info(`SVG bounds: ${a}x${s}`, o);
  let n = 0, h = 0;
  et.info(`Graph bounds: ${n}x${h}`, e), n = a + r * 2, h = s + r * 2, et.info(`Calculated bounds: ${n}x${h}`), jg(t, h, n, i);
  const c = `${o.x - r} ${o.y - r} ${o.width + 2 * r} ${o.height + 2 * r}`;
  t.attr("viewBox", c);
}, "setupGraphViewbox"), ba = {};
function Jn(e) {
  return [...e.cssRules].map((t) => t.cssText).join(`
`);
}
p(Jn, "cssStyleSheetToString");
var sw = /* @__PURE__ */ p((e, t, r, i) => {
  let o = "";
  return e in ba && ba[e] ? o = ba[e]({
    ...r,
    svgId: i
  }) : et.warn(`No theme found for ${e}`), `& {
    font-family: ${r.fontFamily};
    font-size: ${r.fontSize};
    fill: ${r.textColor}
  }
  @keyframes edge-animation-frame {
    from {
      stroke-dashoffset: 0;
    }
  }
  @keyframes dash {
    to {
      stroke-dashoffset: 0;
    }
  }
  & .edge-animation-slow {
    stroke-dasharray: 9,5 !important;
    stroke-dashoffset: 900;
    animation: dash 50s linear infinite;
    stroke-linecap: round;
  }
  & .edge-animation-fast {
    stroke-dasharray: 9,5 !important;
    stroke-dashoffset: 900;
    animation: dash 20s linear infinite;
    stroke-linecap: round;
  }
  /* Classes common for multiple diagrams */

  & .error-icon {
    fill: ${r.errorBkgColor};
  }
  & .error-text {
    fill: ${r.errorTextColor};
    stroke: ${r.errorTextColor};
  }

  & .edge-thickness-normal {
    stroke-width: ${r.strokeWidth ?? 1}px;
  }
  & .edge-thickness-thick {
    stroke-width: 3.5px
  }
  & .edge-pattern-solid {
    stroke-dasharray: 0;
  }
  & .edge-thickness-invisible {
    stroke-width: 0;
    fill: none;
  }
  & .edge-pattern-dashed{
    stroke-dasharray: 3;
  }
  .edge-pattern-dotted {
    stroke-dasharray: 2;
  }

  & .marker {
    fill: ${r.lineColor};
    stroke: ${r.lineColor};
  }
  & .marker.cross {
    stroke: ${r.lineColor};
  }

  & svg {
    font-family: ${r.fontFamily};
    font-size: ${r.fontSize};
  }
   & p {
    margin: 0
   }

  ${o}
  .node .neo-node {
    stroke: ${r.nodeBorder};
  }

  [data-look="neo"].node rect, [data-look="neo"].cluster rect, [data-look="neo"].node polygon {
    stroke: ${r.useGradient ? "url(" + i + "-gradient)" : r.nodeBorder};
    filter: ${r.dropShadow ? r.dropShadow.replace("url(#drop-shadow)", `url(${i}-drop-shadow)`) : "none"};
  }
  [data-look="neo"].swimlane.cluster rect {
    filter: none;
  }


  [data-look="neo"].node path {
    stroke: ${r.useGradient ? "url(" + i + "-gradient)" : r.nodeBorder};
    stroke-width: ${r.strokeWidth ?? 1}px;
  }

  [data-look="neo"].node .outer-path {
    filter: ${r.dropShadow ? r.dropShadow.replace("url(#drop-shadow)", `url(${i}-drop-shadow)`) : "none"};
  }

  [data-look="neo"].node .neo-line path {
    stroke: ${r.nodeBorder};
    filter: none;
  }

  [data-look="neo"].node circle{
    stroke: ${r.useGradient ? "url(" + i + "-gradient)" : r.nodeBorder};
    filter: ${r.dropShadow ? r.dropShadow.replace("url(#drop-shadow)", `url(${i}-drop-shadow)`) : "none"};
  }

  [data-look="neo"].node circle .state-start{
    fill: #000000;
  }

  [data-look="neo"].icon-shape .icon {
    fill: ${r.useGradient ? "url(" + i + "-gradient)" : r.nodeBorder};
    filter: ${r.dropShadow ? r.dropShadow.replace("url(#drop-shadow)", `url(${i}-drop-shadow)`) : "none"};
  }

    [data-look="neo"].icon-shape .icon-neo path {
    stroke: ${r.useGradient ? "url(" + i + "-gradient)" : r.nodeBorder};
    filter: ${r.dropShadow ? r.dropShadow.replace("url(#drop-shadow)", `url(${i}-drop-shadow)`) : "none"};
  }

  ${t}
`;
}, "getStyles"), nw = /* @__PURE__ */ p((e, t) => {
  t !== void 0 && (ba[e] = t);
}, "addStylesForDiagram"), lw = sw, Hg = {};
jx(Hg, {
  clear: () => hw,
  getAccDescription: () => pw,
  getAccTitle: () => dw,
  getDiagramTitle: () => fw,
  setAccDescription: () => uw,
  setAccTitle: () => cw,
  setDiagramTitle: () => gw
});
var Rl = "", Wl = "", jl = "", Hl = /* @__PURE__ */ p((e) => Pe(e, Xt()), "sanitizeText"), hw = /* @__PURE__ */ p(() => {
  Rl = "", jl = "", Wl = "";
}, "clear"), cw = /* @__PURE__ */ p((e) => {
  Rl = Hl(e).replace(/^\s+/g, "");
}, "setAccTitle"), dw = /* @__PURE__ */ p(() => Rl, "getAccTitle"), uw = /* @__PURE__ */ p((e) => {
  jl = Hl(e).replace(/\n\s+/g, `
`);
}, "setAccDescription"), pw = /* @__PURE__ */ p(() => jl, "getAccDescription"), gw = /* @__PURE__ */ p((e) => {
  Wl = Hl(e);
}, "setDiagramTitle"), fw = /* @__PURE__ */ p(() => Wl, "getDiagramTitle"), Jc = et, yw = Fl, It = Xt, CL = Dg, bL = Rr, Yl = /* @__PURE__ */ p((e) => Pe(e, It()), "sanitizeText"), mw = aw, xw = /* @__PURE__ */ p(() => Hg, "getCommonDb"), qa = {}, Pa = /* @__PURE__ */ p((e, t, r) => {
  qa[e] && Jc.warn(`Diagram with id ${e} already registered. Overwriting.`), qa[e] = t, r && Tg(e, r), nw(e, t.styles), t.injectUtils?.(Jc, yw, It, Yl, mw, xw(), () => {
  });
}, "registerDiagram"), tl = /* @__PURE__ */ p((e) => {
  if (e in qa) return qa[e];
  throw new Cw(e);
}, "getDiagram"), Cw = (sn = class extends Error {
  constructor(e) {
    super(`Diagram ${e} not found.`);
  }
}, p(sn, "DiagramNotFoundError"), sn), bw = /* @__PURE__ */ p((e) => {
  const { securityLevel: t } = It();
  let r = Ot("body");
  if (t === "sandbox") {
    const i = Ot(`#i${e}`).node()?.contentDocument ?? document;
    r = Ot(i.body);
  }
  return r.select(`#${e}`);
}, "selectSvgElement");
function Yg(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
p(Yg, "getDefaultExportFromCjs");
var ye = {}, aa = {}, Ir = {}, td;
function Ni() {
  if (td) return Ir;
  td = 1;
  function e(s) {
    return typeof s > "u" || s === null;
  }
  p(e, "isNothing");
  function t(s) {
    return typeof s == "object" && s !== null;
  }
  p(t, "isObject");
  function r(s) {
    return Array.isArray(s) ? s : e(s) ? [] : [s];
  }
  p(r, "toArray");
  function i(s, n) {
    if (n) {
      const h = Object.keys(n);
      for (let c = 0, l = h.length; c < l; c += 1) {
        const d = h[c];
        s[d] = n[d];
      }
    }
    return s;
  }
  p(i, "extend");
  function o(s, n) {
    let h = "";
    for (let c = 0; c < n; c += 1) h += s;
    return h;
  }
  p(o, "repeat");
  function a(s) {
    return s === 0 && Number.NEGATIVE_INFINITY === 1 / s;
  }
  return p(a, "isNegativeZero"), Ir.isNothing = e, Ir.isObject = t, Ir.toArray = r, Ir.repeat = o, Ir.isNegativeZero = a, Ir.extend = i, Ir;
}
p(Ni, "requireCommon");
var nn, ed;
function Ri() {
  if (ed) return nn;
  ed = 1;
  function e(r, i) {
    let o = "";
    const a = r.reason || "(unknown reason)";
    return r.mark ? (r.mark.name && (o += 'in "' + r.mark.name + '" '), o += "(" + (r.mark.line + 1) + ":" + (r.mark.column + 1) + ")", !i && r.mark.snippet && (o += `

` + r.mark.snippet), a + " " + o) : a;
  }
  p(e, "formatError");
  function t(r, i) {
    Error.call(this), this.name = "YAMLException", this.reason = r, this.mark = i, this.message = e(this, !1), Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = (/* @__PURE__ */ new Error()).stack || "";
  }
  return p(t, "YAMLException2"), t.prototype = Object.create(Error.prototype), t.prototype.constructor = t, t.prototype.toString = /* @__PURE__ */ p(function(r) {
    return this.name + ": " + e(this, r);
  }, "toString"), nn = t, nn;
}
p(Ri, "requireException");
var ln, rd;
function Ug() {
  if (rd) return ln;
  rd = 1;
  const e = Ni();
  function t(o, a, s, n, h) {
    let c = "", l = "";
    const d = Math.floor(h / 2) - 1;
    return n - a > d && (c = " ... ", a = n - d + c.length), s - n > d && (l = " ...", s = n + d - l.length), {
      str: c + o.slice(a, s).replace(/\t/g, "→") + l,
      pos: n - a + c.length
    };
  }
  p(t, "getLine");
  function r(o, a) {
    return e.repeat(" ", a - o.length) + o;
  }
  p(r, "padStart");
  function i(o, a) {
    if (a = Object.create(a || null), !o.buffer) return null;
    a.maxLength || (a.maxLength = 79), typeof a.indent != "number" && (a.indent = 1), typeof a.linesBefore != "number" && (a.linesBefore = 3), typeof a.linesAfter != "number" && (a.linesAfter = 2);
    const s = /\r?\n|\r|\0/g, n = [0], h = [];
    let c, l = -1;
    for (; c = s.exec(o.buffer); )
      h.push(c.index), n.push(c.index + c[0].length), o.position <= c.index && l < 0 && (l = n.length - 2);
    l < 0 && (l = n.length - 1);
    let d = "";
    const u = Math.min(o.line + a.linesAfter, h.length).toString().length, g = a.maxLength - (a.indent + u + 3);
    for (let m = 1; m <= a.linesBefore && !(l - m < 0); m++) {
      const x = t(o.buffer, n[l - m], h[l - m], o.position - (n[l] - n[l - m]), g);
      d = e.repeat(" ", a.indent) + r((o.line - m + 1).toString(), u) + " | " + x.str + `
` + d;
    }
    const y = t(o.buffer, n[l], h[l], o.position, g);
    d += e.repeat(" ", a.indent) + r((o.line + 1).toString(), u) + " | " + y.str + `
`, d += e.repeat("-", a.indent + u + 3 + y.pos) + `^
`;
    for (let m = 1; m <= a.linesAfter && !(l + m >= h.length); m++) {
      const x = t(o.buffer, n[l + m], h[l + m], o.position - (n[l] - n[l + m]), g);
      d += e.repeat(" ", a.indent) + r((o.line + m + 1).toString(), u) + " | " + x.str + `
`;
    }
    return d.replace(/\n$/, "");
  }
  return p(i, "makeSnippet"), ln = i, ln;
}
p(Ug, "requireSnippet");
var hn, id;
function Ce() {
  if (id) return hn;
  id = 1;
  const e = Ri(), t = [
    "kind",
    "multi",
    "resolve",
    "construct",
    "instanceOf",
    "predicate",
    "represent",
    "representName",
    "defaultStyle",
    "styleAliases"
  ], r = [
    "scalar",
    "sequence",
    "mapping"
  ];
  function i(a) {
    const s = {};
    return a !== null && Object.keys(a).forEach(function(n) {
      a[n].forEach(function(h) {
        s[String(h)] = n;
      });
    }), s;
  }
  p(i, "compileStyleAliases");
  function o(a, s) {
    if (s = s || {}, Object.keys(s).forEach(function(n) {
      if (t.indexOf(n) === -1) throw new e('Unknown option "' + n + '" is met in definition of "' + a + '" YAML type.');
    }), this.options = s, this.tag = a, this.kind = s.kind || null, this.resolve = s.resolve || function() {
      return !0;
    }, this.construct = s.construct || function(n) {
      return n;
    }, this.instanceOf = s.instanceOf || null, this.predicate = s.predicate || null, this.represent = s.represent || null, this.representName = s.representName || null, this.defaultStyle = s.defaultStyle || null, this.multi = s.multi || !1, this.styleAliases = i(s.styleAliases || null), r.indexOf(this.kind) === -1) throw new e('Unknown kind "' + this.kind + '" is specified for "' + a + '" YAML type.');
  }
  return p(o, "Type2"), hn = o, hn;
}
p(Ce, "requireType");
var cn, od;
function Ul() {
  if (od) return cn;
  od = 1;
  const e = Ri(), t = Ce();
  function r(a, s) {
    const n = [];
    return a[s].forEach(function(h) {
      let c = n.length;
      n.forEach(function(l, d) {
        l.tag === h.tag && l.kind === h.kind && l.multi === h.multi && (c = d);
      }), n[c] = h;
    }), n;
  }
  p(r, "compileList");
  function i() {
    const a = {
      scalar: {},
      sequence: {},
      mapping: {},
      fallback: {},
      multi: {
        scalar: [],
        sequence: [],
        mapping: [],
        fallback: []
      }
    };
    function s(n) {
      n.multi ? (a.multi[n.kind].push(n), a.multi.fallback.push(n)) : a[n.kind][n.tag] = a.fallback[n.tag] = n;
    }
    p(s, "collectType");
    for (let n = 0, h = arguments.length; n < h; n += 1) arguments[n].forEach(s);
    return a;
  }
  p(i, "compileMap");
  function o(a) {
    return this.extend(a);
  }
  return p(o, "Schema2"), o.prototype.extend = /* @__PURE__ */ p(function(a) {
    let s = [], n = [];
    if (a instanceof t) n.push(a);
    else if (Array.isArray(a)) n = n.concat(a);
    else if (a && (Array.isArray(a.implicit) || Array.isArray(a.explicit)))
      a.implicit && (s = s.concat(a.implicit)), a.explicit && (n = n.concat(a.explicit));
    else throw new e("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");
    s.forEach(function(c) {
      if (!(c instanceof t)) throw new e("Specified list of YAML types (or a single Type object) contains a non-Type object.");
      if (c.loadKind && c.loadKind !== "scalar") throw new e("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");
      if (c.multi) throw new e("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.");
    }), n.forEach(function(c) {
      if (!(c instanceof t)) throw new e("Specified list of YAML types (or a single Type object) contains a non-Type object.");
    });
    const h = Object.create(o.prototype);
    return h.implicit = (this.implicit || []).concat(s), h.explicit = (this.explicit || []).concat(n), h.compiledImplicit = r(h, "implicit"), h.compiledExplicit = r(h, "explicit"), h.compiledTypeMap = i(h.compiledImplicit, h.compiledExplicit), h;
  }, "extend"), cn = o, cn;
}
p(Ul, "requireSchema");
var ad, sd;
function Gl() {
  return sd || (sd = 1, ad = new (Ce())("tag:yaml.org,2002:str", {
    kind: "scalar",
    construct: /* @__PURE__ */ p(function(e) {
      return e !== null ? e : "";
    }, "construct")
  })), ad;
}
p(Gl, "requireStr");
var nd, ld;
function Vl() {
  return ld || (ld = 1, nd = new (Ce())("tag:yaml.org,2002:seq", {
    kind: "sequence",
    construct: /* @__PURE__ */ p(function(e) {
      return e !== null ? e : [];
    }, "construct")
  })), nd;
}
p(Vl, "requireSeq");
var hd, cd;
function Xl() {
  return cd || (cd = 1, hd = new (Ce())("tag:yaml.org,2002:map", {
    kind: "mapping",
    construct: /* @__PURE__ */ p(function(e) {
      return e !== null ? e : {};
    }, "construct")
  })), hd;
}
p(Xl, "requireMap");
var dd, ud;
function Zl() {
  return ud || (ud = 1, dd = new (Ul())({ explicit: [
    Gl(),
    Vl(),
    Xl()
  ] })), dd;
}
p(Zl, "requireFailsafe");
var dn, pd;
function Ql() {
  if (pd) return dn;
  pd = 1;
  const e = Ce();
  function t(o) {
    if (o === null) return !0;
    const a = o.length;
    return a === 1 && o === "~" || a === 4 && (o === "null" || o === "Null" || o === "NULL");
  }
  p(t, "resolveYamlNull");
  function r() {
    return null;
  }
  p(r, "constructYamlNull");
  function i(o) {
    return o === null;
  }
  return p(i, "isNull"), dn = new e("tag:yaml.org,2002:null", {
    kind: "scalar",
    resolve: t,
    construct: r,
    predicate: i,
    represent: {
      canonical: /* @__PURE__ */ p(function() {
        return "~";
      }, "canonical"),
      lowercase: /* @__PURE__ */ p(function() {
        return "null";
      }, "lowercase"),
      uppercase: /* @__PURE__ */ p(function() {
        return "NULL";
      }, "uppercase"),
      camelcase: /* @__PURE__ */ p(function() {
        return "Null";
      }, "camelcase"),
      empty: /* @__PURE__ */ p(function() {
        return "";
      }, "empty")
    },
    defaultStyle: "lowercase"
  }), dn;
}
p(Ql, "require_null");
var un, gd;
function Kl() {
  if (gd) return un;
  gd = 1;
  const e = Ce();
  function t(o) {
    if (o === null) return !1;
    const a = o.length;
    return a === 4 && (o === "true" || o === "True" || o === "TRUE") || a === 5 && (o === "false" || o === "False" || o === "FALSE");
  }
  p(t, "resolveYamlBoolean");
  function r(o) {
    return o === "true" || o === "True" || o === "TRUE";
  }
  p(r, "constructYamlBoolean");
  function i(o) {
    return Object.prototype.toString.call(o) === "[object Boolean]";
  }
  return p(i, "isBoolean"), un = new e("tag:yaml.org,2002:bool", {
    kind: "scalar",
    resolve: t,
    construct: r,
    predicate: i,
    represent: {
      lowercase: /* @__PURE__ */ p(function(o) {
        return o ? "true" : "false";
      }, "lowercase"),
      uppercase: /* @__PURE__ */ p(function(o) {
        return o ? "TRUE" : "FALSE";
      }, "uppercase"),
      camelcase: /* @__PURE__ */ p(function(o) {
        return o ? "True" : "False";
      }, "camelcase")
    },
    defaultStyle: "lowercase"
  }), un;
}
p(Kl, "requireBool");
var pn, fd;
function Jl() {
  if (fd) return pn;
  fd = 1;
  const e = Ni(), t = Ce();
  function r(c) {
    return c >= 48 && c <= 57 || c >= 65 && c <= 70 || c >= 97 && c <= 102;
  }
  p(r, "isHexCode");
  function i(c) {
    return c >= 48 && c <= 55;
  }
  p(i, "isOctCode");
  function o(c) {
    return c >= 48 && c <= 57;
  }
  p(o, "isDecCode");
  function a(c) {
    if (c === null) return !1;
    const l = c.length;
    let d = 0, u = !1;
    if (!l) return !1;
    let g = c[d];
    if ((g === "-" || g === "+") && (g = c[++d]), g === "0") {
      if (d + 1 === l) return !0;
      if (g = c[++d], g === "b") {
        for (d++; d < l; d++) {
          if (g = c[d], g !== "0" && g !== "1") return !1;
          u = !0;
        }
        return u && isFinite(s(c));
      }
      if (g === "x") {
        for (d++; d < l; d++) {
          if (!r(c.charCodeAt(d))) return !1;
          u = !0;
        }
        return u && isFinite(s(c));
      }
      if (g === "o") {
        for (d++; d < l; d++) {
          if (!i(c.charCodeAt(d))) return !1;
          u = !0;
        }
        return u && isFinite(s(c));
      }
    }
    for (; d < l; d++) {
      if (!o(c.charCodeAt(d))) return !1;
      u = !0;
    }
    return u ? isFinite(s(c)) : !1;
  }
  p(a, "resolveYamlInteger");
  function s(c) {
    let l = c, d = 1, u = l[0];
    if ((u === "-" || u === "+") && (u === "-" && (d = -1), l = l.slice(1), u = l[0]), l === "0") return 0;
    if (u === "0") {
      if (l[1] === "b") return d * parseInt(l.slice(2), 2);
      if (l[1] === "x") return d * parseInt(l.slice(2), 16);
      if (l[1] === "o") return d * parseInt(l.slice(2), 8);
    }
    return d * parseInt(l, 10);
  }
  p(s, "parseYamlInteger");
  function n(c) {
    return s(c);
  }
  p(n, "constructYamlInteger");
  function h(c) {
    return Object.prototype.toString.call(c) === "[object Number]" && c % 1 === 0 && !e.isNegativeZero(c);
  }
  return p(h, "isInteger"), pn = new t("tag:yaml.org,2002:int", {
    kind: "scalar",
    resolve: a,
    construct: n,
    predicate: h,
    represent: {
      binary: /* @__PURE__ */ p(function(c) {
        return c >= 0 ? "0b" + c.toString(2) : "-0b" + c.toString(2).slice(1);
      }, "binary"),
      octal: /* @__PURE__ */ p(function(c) {
        return c >= 0 ? "0o" + c.toString(8) : "-0o" + c.toString(8).slice(1);
      }, "octal"),
      decimal: /* @__PURE__ */ p(function(c) {
        return c.toString(10);
      }, "decimal"),
      hexadecimal: /* @__PURE__ */ p(function(c) {
        return c >= 0 ? "0x" + c.toString(16).toUpperCase() : "-0x" + c.toString(16).toUpperCase().slice(1);
      }, "hexadecimal")
    },
    defaultStyle: "decimal",
    styleAliases: {
      binary: [2, "bin"],
      octal: [8, "oct"],
      decimal: [10, "dec"],
      hexadecimal: [16, "hex"]
    }
  }), pn;
}
p(Jl, "requireInt");
var gn, yd;
function th() {
  if (yd) return gn;
  yd = 1;
  const e = Ni(), t = Ce(), r = /* @__PURE__ */ new RegExp("^(?:[-+]?(?:[0-9]+)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), i = /* @__PURE__ */ new RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
  function o(c) {
    return c === null || !r.test(c) ? !1 : isFinite(parseFloat(c, 10)) ? !0 : i.test(c);
  }
  p(o, "resolveYamlFloat");
  function a(c) {
    let l = c.toLowerCase();
    const d = l[0] === "-" ? -1 : 1;
    return "+-".indexOf(l[0]) >= 0 && (l = l.slice(1)), l === ".inf" ? d === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY : l === ".nan" ? NaN : d * parseFloat(l, 10);
  }
  p(a, "constructYamlFloat");
  const s = /^[-+]?[0-9]+e/;
  function n(c, l) {
    if (isNaN(c)) switch (l) {
      case "lowercase":
        return ".nan";
      case "uppercase":
        return ".NAN";
      case "camelcase":
        return ".NaN";
    }
    else if (Number.POSITIVE_INFINITY === c) switch (l) {
      case "lowercase":
        return ".inf";
      case "uppercase":
        return ".INF";
      case "camelcase":
        return ".Inf";
    }
    else if (Number.NEGATIVE_INFINITY === c) switch (l) {
      case "lowercase":
        return "-.inf";
      case "uppercase":
        return "-.INF";
      case "camelcase":
        return "-.Inf";
    }
    else if (e.isNegativeZero(c)) return "-0.0";
    const d = c.toString(10);
    return s.test(d) ? d.replace("e", ".e") : d;
  }
  p(n, "representYamlFloat");
  function h(c) {
    return Object.prototype.toString.call(c) === "[object Number]" && (c % 1 !== 0 || e.isNegativeZero(c));
  }
  return p(h, "isFloat"), gn = new t("tag:yaml.org,2002:float", {
    kind: "scalar",
    resolve: o,
    construct: a,
    predicate: h,
    represent: n,
    defaultStyle: "lowercase"
  }), gn;
}
p(th, "requireFloat");
var md, xd;
function eh() {
  return xd || (xd = 1, md = Zl().extend({ implicit: [
    Ql(),
    Kl(),
    Jl(),
    th()
  ] })), md;
}
p(eh, "requireJson");
var Cd, bd;
function rh() {
  return bd || (bd = 1, Cd = eh()), Cd;
}
p(rh, "requireCore");
var fn, kd;
function ih() {
  if (kd) return fn;
  kd = 1;
  const e = Ce(), t = /* @__PURE__ */ new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"), r = /* @__PURE__ */ new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");
  function i(s) {
    return s === null ? !1 : t.exec(s) !== null || r.exec(s) !== null;
  }
  p(i, "resolveYamlTimestamp");
  function o(s) {
    let n = 0, h = null, c = t.exec(s);
    if (c === null && (c = r.exec(s)), c === null) throw new Error("Date resolve error");
    const l = +c[1], d = +c[2] - 1, u = +c[3];
    if (!c[4]) return new Date(Date.UTC(l, d, u));
    const g = +c[4], y = +c[5], m = +c[6];
    if (c[7]) {
      for (n = c[7].slice(0, 3); n.length < 3; ) n += "0";
      n = +n;
    }
    if (c[9]) {
      const C = +c[10], w = +(c[11] || 0);
      h = (C * 60 + w) * 6e4, c[9] === "-" && (h = -h);
    }
    const x = new Date(Date.UTC(l, d, u, g, y, m, n));
    return h && x.setTime(x.getTime() - h), x;
  }
  p(o, "constructYamlTimestamp");
  function a(s) {
    return s.toISOString();
  }
  return p(a, "representYamlTimestamp"), fn = new e("tag:yaml.org,2002:timestamp", {
    kind: "scalar",
    resolve: i,
    construct: o,
    instanceOf: Date,
    represent: a
  }), fn;
}
p(ih, "requireTimestamp");
var yn, wd;
function oh() {
  if (wd) return yn;
  wd = 1;
  const e = Ce();
  function t(r) {
    return r === "<<" || r === null;
  }
  return p(t, "resolveYamlMerge"), yn = new e("tag:yaml.org,2002:merge", {
    kind: "scalar",
    resolve: t
  }), yn;
}
p(oh, "requireMerge");
var mn, Sd;
function ah() {
  if (Sd) return mn;
  Sd = 1;
  const e = Ce(), t = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;
  function r(s) {
    if (s === null) return !1;
    let n = 0;
    const h = s.length, c = t;
    for (let l = 0; l < h; l++) {
      const d = c.indexOf(s.charAt(l));
      if (!(d > 64)) {
        if (d < 0) return !1;
        n += 6;
      }
    }
    return n % 8 === 0;
  }
  p(r, "resolveYamlBinary");
  function i(s) {
    const n = s.replace(/[\r\n=]/g, ""), h = n.length, c = t;
    let l = 0;
    const d = [];
    for (let g = 0; g < h; g++)
      g % 4 === 0 && g && (d.push(l >> 16 & 255), d.push(l >> 8 & 255), d.push(l & 255)), l = l << 6 | c.indexOf(n.charAt(g));
    const u = h % 4 * 6;
    return u === 0 ? (d.push(l >> 16 & 255), d.push(l >> 8 & 255), d.push(l & 255)) : u === 18 ? (d.push(l >> 10 & 255), d.push(l >> 2 & 255)) : u === 12 && d.push(l >> 4 & 255), new Uint8Array(d);
  }
  p(i, "constructYamlBinary");
  function o(s) {
    let n = "", h = 0;
    const c = s.length, l = t;
    for (let u = 0; u < c; u++)
      u % 3 === 0 && u && (n += l[h >> 18 & 63], n += l[h >> 12 & 63], n += l[h >> 6 & 63], n += l[h & 63]), h = (h << 8) + s[u];
    const d = c % 3;
    return d === 0 ? (n += l[h >> 18 & 63], n += l[h >> 12 & 63], n += l[h >> 6 & 63], n += l[h & 63]) : d === 2 ? (n += l[h >> 10 & 63], n += l[h >> 4 & 63], n += l[h << 2 & 63], n += l[64]) : d === 1 && (n += l[h >> 2 & 63], n += l[h << 4 & 63], n += l[64], n += l[64]), n;
  }
  p(o, "representYamlBinary");
  function a(s) {
    return Object.prototype.toString.call(s) === "[object Uint8Array]";
  }
  return p(a, "isBinary"), mn = new e("tag:yaml.org,2002:binary", {
    kind: "scalar",
    resolve: r,
    construct: i,
    predicate: a,
    represent: o
  }), mn;
}
p(ah, "requireBinary");
var xn, Td;
function sh() {
  if (Td) return xn;
  Td = 1;
  const e = Ce(), t = Object.prototype.hasOwnProperty, r = Object.prototype.toString;
  function i(a) {
    if (a === null) return !0;
    const s = {}, n = a;
    for (let h = 0, c = n.length; h < c; h += 1) {
      const l = n[h];
      let d = !1;
      if (r.call(l) !== "[object Object]") return !1;
      let u;
      for (u in l) if (t.call(l, u))
        if (!d) d = !0;
        else return !1;
      if (!d || t.call(s, u)) return !1;
      Object.defineProperty(s, u, { value: !0 });
    }
    return !0;
  }
  p(i, "resolveYamlOmap");
  function o(a) {
    return a !== null ? a : [];
  }
  return p(o, "constructYamlOmap"), xn = new e("tag:yaml.org,2002:omap", {
    kind: "sequence",
    resolve: i,
    construct: o
  }), xn;
}
p(sh, "requireOmap");
var Cn, Bd;
function nh() {
  if (Bd) return Cn;
  Bd = 1;
  const e = Ce(), t = Object.prototype.toString;
  function r(o) {
    if (o === null) return !0;
    const a = o, s = new Array(a.length);
    for (let n = 0, h = a.length; n < h; n += 1) {
      const c = a[n];
      if (t.call(c) !== "[object Object]") return !1;
      const l = Object.keys(c);
      if (l.length !== 1) return !1;
      s[n] = [l[0], c[l[0]]];
    }
    return !0;
  }
  p(r, "resolveYamlPairs");
  function i(o) {
    if (o === null) return [];
    const a = o, s = new Array(a.length);
    for (let n = 0, h = a.length; n < h; n += 1) {
      const c = a[n], l = Object.keys(c);
      s[n] = [l[0], c[l[0]]];
    }
    return s;
  }
  return p(i, "constructYamlPairs"), Cn = new e("tag:yaml.org,2002:pairs", {
    kind: "sequence",
    resolve: r,
    construct: i
  }), Cn;
}
p(nh, "requirePairs");
var bn, $d;
function lh() {
  if ($d) return bn;
  $d = 1;
  const e = Ce(), t = Object.prototype.hasOwnProperty;
  function r(o) {
    if (o === null) return !0;
    const a = o;
    for (const s in a) if (t.call(a, s) && a[s] !== null)
      return !1;
    return !0;
  }
  p(r, "resolveYamlSet");
  function i(o) {
    return o !== null ? o : {};
  }
  return p(i, "constructYamlSet"), bn = new e("tag:yaml.org,2002:set", {
    kind: "mapping",
    resolve: r,
    construct: i
  }), bn;
}
p(lh, "requireSet");
var vd, _d;
function hs() {
  return _d || (_d = 1, vd = rh().extend({
    implicit: [ih(), oh()],
    explicit: [
      ah(),
      sh(),
      nh(),
      lh()
    ]
  })), vd;
}
p(hs, "require_default");
var Ld;
function Gg() {
  if (Ld) return aa;
  Ld = 1;
  const e = Ni(), t = Ri(), r = Ug(), i = hs(), o = Object.prototype.hasOwnProperty, a = 1, s = 2, n = 3, h = 4, c = 1, l = 2, d = 3, u = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/, g = /[\x85\u2028\u2029]/, y = /[,\[\]{}]/, m = /^(?:!|!!|![0-9A-Za-z-]+!)$/, x = /^(?:!|[^,\[\]{}])(?:%[0-9a-f]{2}|[0-9a-z\-#;/?:@&=+$,_.!~*'()\[\]])*$/i;
  function C(f) {
    return Object.prototype.toString.call(f);
  }
  p(C, "_class");
  function w(f) {
    return f === 10 || f === 13;
  }
  p(w, "isEol");
  function T(f) {
    return f === 9 || f === 32;
  }
  p(T, "isWhiteSpace");
  function B(f) {
    return f === 9 || f === 32 || f === 10 || f === 13;
  }
  p(B, "isWsOrEol");
  function $(f) {
    return f === 44 || f === 91 || f === 93 || f === 123 || f === 125;
  }
  p($, "isFlowIndicator");
  function F(f) {
    if (f >= 48 && f <= 57) return f - 48;
    const q = f | 32;
    return q >= 97 && q <= 102 ? q - 97 + 10 : -1;
  }
  p(F, "fromHexCode");
  function M(f) {
    return f === 120 ? 2 : f === 117 ? 4 : f === 85 ? 8 : 0;
  }
  p(M, "escapedHexLen");
  function L(f) {
    return f >= 48 && f <= 57 ? f - 48 : -1;
  }
  p(L, "fromDecimalCode");
  function W(f) {
    switch (f) {
      case 48:
        return "\0";
      case 97:
        return "\x07";
      case 98:
        return "\b";
      case 116:
        return "	";
      case 9:
        return "	";
      case 110:
        return `
`;
      case 118:
        return "\v";
      case 102:
        return "\f";
      case 114:
        return "\r";
      case 101:
        return "\x1B";
      case 32:
        return " ";
      case 34:
        return '"';
      case 47:
        return "/";
      case 92:
        return "\\";
      case 78:
        return "";
      case 95:
        return " ";
      case 76:
        return "\u2028";
      case 80:
        return "\u2029";
      default:
        return "";
    }
  }
  p(W, "simpleEscapeSequence");
  function D(f) {
    return f <= 65535 ? String.fromCharCode(f) : String.fromCharCode((f - 65536 >> 10) + 55296, (f - 65536 & 1023) + 56320);
  }
  p(D, "charFromCodepoint");
  function Y(f, q, X) {
    q === "__proto__" ? Object.defineProperty(f, q, {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      value: X
    }) : f[q] = X;
  }
  p(Y, "setProperty");
  const j = new Array(256), N = new Array(256);
  for (let f = 0; f < 256; f++)
    j[f] = W(f) ? 1 : 0, N[f] = W(f);
  function G(f, q) {
    this.input = f, this.filename = q.filename || null, this.schema = q.schema || i, this.onWarning = q.onWarning || null, this.legacy = q.legacy || !1, this.json = q.json || !1, this.listener = q.listener || null, this.maxDepth = typeof q.maxDepth == "number" ? q.maxDepth : 100, this.maxTotalMergeKeys = typeof q.maxTotalMergeKeys == "number" ? q.maxTotalMergeKeys : 1e4, this.implicitTypes = this.schema.compiledImplicit, this.typeMap = this.schema.compiledTypeMap, this.length = f.length, this.position = 0, this.line = 0, this.lineStart = 0, this.lineIndent = 0, this.depth = 0, this.totalMergeKeys = 0, this.firstTabInLine = -1, this.documents = [], this.anchorMapTransactions = [];
  }
  p(G, "State");
  function I(f, q) {
    const X = {
      name: f.filename,
      buffer: f.input.slice(0, -1),
      position: f.position,
      line: f.line,
      column: f.position - f.lineStart
    };
    return X.snippet = r(X), new t(q, X);
  }
  p(I, "generateError");
  function v(f, q) {
    throw I(f, q);
  }
  p(v, "throwError");
  function O(f, q) {
    f.onWarning && f.onWarning.call(null, I(f, q));
  }
  p(O, "throwWarning");
  function rt(f, q, X) {
    const Z = f.anchorMapTransactions;
    if (Z.length !== 0) {
      const V = Z[Z.length - 1];
      o.call(V, q) || (V[q] = {
        existed: o.call(f.anchorMap, q),
        value: f.anchorMap[q]
      });
    }
    f.anchorMap[q] = X;
  }
  p(rt, "storeAnchor");
  function _(f) {
    f.anchorMapTransactions.push(/* @__PURE__ */ Object.create(null));
  }
  p(_, "beginAnchorTransaction");
  function J(f) {
    const q = f.anchorMapTransactions.pop(), X = f.anchorMapTransactions;
    if (X.length === 0) return;
    const Z = X[X.length - 1], V = Object.keys(q);
    for (let b = 0, z = V.length; b < z; b += 1) {
      const U = V[b];
      o.call(Z, U) || (Z[U] = q[U]);
    }
  }
  p(J, "commitAnchorTransaction");
  function K(f) {
    const q = f.anchorMapTransactions.pop(), X = Object.keys(q);
    for (let Z = X.length - 1; Z >= 0; Z -= 1) {
      const V = q[X[Z]];
      V.existed ? f.anchorMap[X[Z]] = V.value : delete f.anchorMap[X[Z]];
    }
  }
  p(K, "rollbackAnchorTransaction");
  function st(f) {
    return {
      position: f.position,
      line: f.line,
      lineStart: f.lineStart,
      lineIndent: f.lineIndent,
      firstTabInLine: f.firstTabInLine,
      tag: f.tag,
      anchor: f.anchor,
      kind: f.kind,
      result: f.result
    };
  }
  p(st, "snapshotState");
  function gt(f, q) {
    f.position = q.position, f.line = q.line, f.lineStart = q.lineStart, f.lineIndent = q.lineIndent, f.firstTabInLine = q.firstTabInLine, f.tag = q.tag, f.anchor = q.anchor, f.kind = q.kind, f.result = q.result;
  }
  p(gt, "restoreState");
  const yt = {
    YAML: /* @__PURE__ */ p(function(f, q, X) {
      f.version !== null && v(f, "duplication of %YAML directive"), X.length !== 1 && v(f, "YAML directive accepts exactly one argument");
      const Z = /^([0-9]+)\.([0-9]+)$/.exec(X[0]);
      Z === null && v(f, "ill-formed argument of the YAML directive");
      const V = parseInt(Z[1], 10), b = parseInt(Z[2], 10);
      V !== 1 && v(f, "unacceptable YAML version of the document"), f.version = X[0], f.checkLineBreaks = b < 2, b !== 1 && b !== 2 && O(f, "unsupported YAML version of the document");
    }, "handleYamlDirective"),
    TAG: /* @__PURE__ */ p(function(f, q, X) {
      let Z;
      X.length !== 2 && v(f, "TAG directive accepts exactly two arguments");
      const V = X[0];
      Z = X[1], m.test(V) || v(f, "ill-formed tag handle (first argument) of the TAG directive"), o.call(f.tagMap, V) && v(f, 'there is a previously declared suffix for "' + V + '" tag handle'), x.test(Z) || v(f, "ill-formed tag prefix (second argument) of the TAG directive");
      try {
        Z = decodeURIComponent(Z);
      } catch {
        v(f, "tag prefix is malformed: " + Z);
      }
      f.tagMap[V] = Z;
    }, "handleTagDirective")
  };
  function Ct(f, q, X, Z) {
    if (q < X) {
      const V = f.input.slice(q, X);
      if (Z) for (let b = 0, z = V.length; b < z; b += 1) {
        const U = V.charCodeAt(b);
        U === 9 || U >= 32 && U <= 1114111 || v(f, "expected valid JSON character");
      }
      else u.test(V) && v(f, "the stream contains non-printable characters");
      f.result += V;
    }
  }
  p(Ct, "captureSegment");
  function nt(f) {
    f.totalMergeKeys++, f.maxTotalMergeKeys !== -1 && f.totalMergeKeys > f.maxTotalMergeKeys && v(f, "merge keys exceeded maxTotalMergeKeys (" + f.maxTotalMergeKeys + ")");
  }
  p(nt, "chargeMergeWork");
  function ft(f, q, X, Z) {
    e.isObject(X) || v(f, "cannot merge mappings; the provided source object is unacceptable"), nt(f);
    const V = Object.keys(X);
    for (let b = 0, z = V.length; b < z; b += 1) {
      const U = V[b];
      nt(f), o.call(q, U) || (Y(q, U, X[U]), Z[U] = !0);
    }
  }
  p(ft, "mergeMappings");
  function St(f, q, X, Z, V, b, z, U, it) {
    if (Array.isArray(V)) {
      V = Array.prototype.slice.call(V);
      for (let ot = 0, at = V.length; ot < at; ot += 1)
        Array.isArray(V[ot]) && v(f, "nested arrays are not supported inside keys"), typeof V == "object" && C(V[ot]) === "[object Object]" && (V[ot] = "[object Object]");
    }
    if (typeof V == "object" && C(V) === "[object Object]" && (V = "[object Object]"), V = String(V), q === null && (q = {}), Z === "tag:yaml.org,2002:merge")
      if (Array.isArray(b)) {
        b.length > 100 && v(f, "abnormal merge sequence size");
        for (let ot = 0, at = b.length; ot < at; ot += 1) ft(f, q, b[ot], X);
      } else ft(f, q, b, X);
    else
      !f.json && !o.call(X, V) && o.call(q, V) && (f.line = z || f.line, f.lineStart = U || f.lineStart, f.position = it || f.position, v(f, "duplicated mapping key")), Y(q, V, b), delete X[V];
    return q;
  }
  p(St, "storeMappingPair");
  function wt(f) {
    const q = f.input.charCodeAt(f.position);
    q === 10 ? f.position++ : q === 13 ? (f.position++, f.input.charCodeAt(f.position) === 10 && f.position++) : v(f, "a line break is expected"), f.line += 1, f.lineStart = f.position, f.firstTabInLine = -1;
  }
  p(wt, "readLineBreak");
  function Et(f, q, X) {
    let Z = 0, V = f.input.charCodeAt(f.position);
    for (; V !== 0; ) {
      for (; T(V); )
        V === 9 && f.firstTabInLine === -1 && (f.firstTabInLine = f.position), V = f.input.charCodeAt(++f.position);
      if (q && V === 35) do
        V = f.input.charCodeAt(++f.position);
      while (V !== 10 && V !== 13 && V !== 0);
      if (w(V))
        for (wt(f), V = f.input.charCodeAt(f.position), Z++, f.lineIndent = 0; V === 32; )
          f.lineIndent++, V = f.input.charCodeAt(++f.position);
      else break;
    }
    return X !== -1 && Z !== 0 && f.lineIndent < X && O(f, "deficient indentation"), Z;
  }
  p(Et, "skipSeparationSpace");
  function Dt(f) {
    let q = f.position, X = f.input.charCodeAt(q);
    return !!((X === 45 || X === 46) && X === f.input.charCodeAt(q + 1) && X === f.input.charCodeAt(q + 2) && (q += 3, X = f.input.charCodeAt(q), X === 0 || B(X)));
  }
  p(Dt, "testDocumentSeparator");
  function jt(f, q) {
    q === 1 ? f.result += " " : q > 1 && (f.result += e.repeat(`
`, q - 1));
  }
  p(jt, "writeFoldedLines");
  function he(f, q, X) {
    let Z, V, b, z, U, it;
    const ot = f.kind, at = f.result;
    let Q = f.input.charCodeAt(f.position);
    if (B(Q) || $(Q) || Q === 35 || Q === 38 || Q === 42 || Q === 33 || Q === 124 || Q === 62 || Q === 39 || Q === 34 || Q === 37 || Q === 64 || Q === 96) return !1;
    if (Q === 63 || Q === 45) {
      const lt = f.input.charCodeAt(f.position + 1);
      if (B(lt) || X && $(lt)) return !1;
    }
    for (f.kind = "scalar", f.result = "", Z = V = f.position, b = !1; Q !== 0; ) {
      if (Q === 58) {
        const lt = f.input.charCodeAt(f.position + 1);
        if (B(lt) || X && $(lt)) break;
      } else if (Q === 35) {
        if (B(f.input.charCodeAt(f.position - 1))) break;
      } else {
        if (f.position === f.lineStart && Dt(f) || X && $(Q)) break;
        if (w(Q))
          if (z = f.line, U = f.lineStart, it = f.lineIndent, Et(f, !1, -1), f.lineIndent >= q) {
            b = !0, Q = f.input.charCodeAt(f.position);
            continue;
          } else {
            f.position = V, f.line = z, f.lineStart = U, f.lineIndent = it;
            break;
          }
      }
      b && (Ct(f, Z, V, !1), jt(f, f.line - z), Z = V = f.position, b = !1), T(Q) || (V = f.position + 1), Q = f.input.charCodeAt(++f.position);
    }
    return Ct(f, Z, V, !1), f.result ? !0 : (f.kind = ot, f.result = at, !1);
  }
  p(he, "readPlainScalar");
  function ve(f, q) {
    let X, Z, V = f.input.charCodeAt(f.position);
    if (V !== 39) return !1;
    for (f.kind = "scalar", f.result = "", f.position++, X = Z = f.position; (V = f.input.charCodeAt(f.position)) !== 0; ) if (V === 39)
      if (Ct(f, X, f.position, !0), V = f.input.charCodeAt(++f.position), V === 39)
        X = f.position, f.position++, Z = f.position;
      else return !0;
    else w(V) ? (Ct(f, X, Z, !0), jt(f, Et(f, !1, q)), X = Z = f.position) : f.position === f.lineStart && Dt(f) ? v(f, "unexpected end of the document within a single quoted scalar") : (f.position++, T(V) || (Z = f.position));
    v(f, "unexpected end of the stream within a single quoted scalar");
  }
  p(ve, "readSingleQuotedScalar");
  function Vr(f, q) {
    let X, Z, V, b = f.input.charCodeAt(f.position);
    if (b !== 34) return !1;
    for (f.kind = "scalar", f.result = "", f.position++, X = Z = f.position; (b = f.input.charCodeAt(f.position)) !== 0; ) {
      if (b === 34)
        return Ct(f, X, f.position, !0), f.position++, !0;
      if (b === 92) {
        if (Ct(f, X, f.position, !0), b = f.input.charCodeAt(++f.position), w(b)) Et(f, !1, q);
        else if (b < 256 && j[b])
          f.result += N[b], f.position++;
        else if ((V = M(b)) > 0) {
          let z = V, U = 0;
          for (; z > 0; z--)
            b = f.input.charCodeAt(++f.position), (V = F(b)) >= 0 ? U = (U << 4) + V : v(f, "expected hexadecimal character");
          f.result += D(U), f.position++;
        } else v(f, "unknown escape sequence");
        X = Z = f.position;
      } else w(b) ? (Ct(f, X, Z, !0), jt(f, Et(f, !1, q)), X = Z = f.position) : f.position === f.lineStart && Dt(f) ? v(f, "unexpected end of the document within a double quoted scalar") : (f.position++, T(b) || (Z = f.position));
    }
    v(f, "unexpected end of the stream within a double quoted scalar");
  }
  p(Vr, "readDoubleQuotedScalar");
  function Xr(f, q) {
    let X = !0, Z, V, b;
    const z = f.tag;
    let U;
    const it = f.anchor;
    let ot, at, Q, lt;
    const kt = /* @__PURE__ */ Object.create(null);
    let Tt, Bt, Mt, _t = f.input.charCodeAt(f.position);
    if (_t === 91)
      ot = 93, lt = !1, U = [];
    else if (_t === 123)
      ot = 125, lt = !0, U = {};
    else return !1;
    for (f.anchor !== null && rt(f, f.anchor, U), _t = f.input.charCodeAt(++f.position); _t !== 0; ) {
      if (Et(f, !0, q), _t = f.input.charCodeAt(f.position), _t === ot)
        return f.position++, f.tag = z, f.anchor = it, f.kind = lt ? "mapping" : "sequence", f.result = U, !0;
      X ? _t === 44 && v(f, "expected the node content, but found ','") : v(f, "missed comma between flow collection entries"), Bt = Tt = Mt = null, at = Q = !1, _t === 63 && B(f.input.charCodeAt(f.position + 1)) && (at = Q = !0, f.position++, Et(f, !0, q)), Z = f.line, V = f.lineStart, b = f.position, pe(f, q, a, !1, !0), Bt = f.tag, Tt = f.result, Et(f, !0, q), _t = f.input.charCodeAt(f.position), (Q || f.line === Z) && _t === 58 && (at = !0, _t = f.input.charCodeAt(++f.position), Et(f, !0, q), pe(f, q, a, !1, !0), Mt = f.result), lt ? St(f, U, kt, Bt, Tt, Mt, Z, V, b) : at ? U.push(St(f, null, kt, Bt, Tt, Mt, Z, V, b)) : U.push(Tt), Et(f, !0, q), _t = f.input.charCodeAt(f.position), _t === 44 ? (X = !0, _t = f.input.charCodeAt(++f.position)) : X = !1;
    }
    v(f, "unexpected end of the stream within a flow collection");
  }
  p(Xr, "readFlowCollection");
  function Re(f, q) {
    let X, Z = c, V = !1, b = !1, z = q, U = 0, it = !1, ot, at = f.input.charCodeAt(f.position);
    if (at === 124) X = !1;
    else if (at === 62) X = !0;
    else return !1;
    for (f.kind = "scalar", f.result = ""; at !== 0; )
      if (at = f.input.charCodeAt(++f.position), at === 43 || at === 45)
        c === Z ? Z = at === 43 ? d : l : v(f, "repeat of a chomping mode identifier");
      else if ((ot = L(at)) >= 0)
        ot === 0 ? v(f, "bad explicit indentation width of a block scalar; it cannot be less than one") : b ? v(f, "repeat of an indentation width identifier") : (z = q + ot - 1, b = !0);
      else break;
    if (T(at)) {
      do
        at = f.input.charCodeAt(++f.position);
      while (T(at));
      if (at === 35) do
        at = f.input.charCodeAt(++f.position);
      while (!w(at) && at !== 0);
    }
    for (; at !== 0; ) {
      for (wt(f), f.lineIndent = 0, at = f.input.charCodeAt(f.position); (!b || f.lineIndent < z) && at === 32; )
        f.lineIndent++, at = f.input.charCodeAt(++f.position);
      if (!b && f.lineIndent > z && (z = f.lineIndent), w(at)) {
        U++;
        continue;
      }
      if (!b && z === 0 && v(f, "missing indentation for block scalar"), f.lineIndent < z) {
        Z === d ? f.result += e.repeat(`
`, V ? 1 + U : U) : Z === c && V && (f.result += `
`);
        break;
      }
      X ? T(at) ? (it = !0, f.result += e.repeat(`
`, V ? 1 + U : U)) : it ? (it = !1, f.result += e.repeat(`
`, U + 1)) : U === 0 ? V && (f.result += " ") : f.result += e.repeat(`
`, U) : f.result += e.repeat(`
`, V ? 1 + U : U), V = !0, b = !0, U = 0;
      const Q = f.position;
      for (; !w(at) && at !== 0; ) at = f.input.charCodeAt(++f.position);
      Ct(f, Q, f.position, !1);
    }
    return !0;
  }
  p(Re, "readBlockScalar");
  function dr(f, q) {
    const X = f.tag, Z = f.anchor, V = [];
    let b = !1;
    if (f.firstTabInLine !== -1) return !1;
    f.anchor !== null && rt(f, f.anchor, V);
    let z = f.input.charCodeAt(f.position);
    for (; z !== 0 && (f.firstTabInLine !== -1 && (f.position = f.firstTabInLine, v(f, "tab characters must not be used in indentation")), !(z !== 45 || !B(f.input.charCodeAt(f.position + 1)))); ) {
      if (b = !0, f.position++, Et(f, !0, -1) && f.lineIndent <= q) {
        V.push(null), z = f.input.charCodeAt(f.position);
        continue;
      }
      const U = f.line;
      if (pe(f, q, n, !1, !0), V.push(f.result), Et(f, !0, -1), z = f.input.charCodeAt(f.position), (f.line === U || f.lineIndent > q) && z !== 0) v(f, "bad indentation of a sequence entry");
      else if (f.lineIndent < q) break;
    }
    return b ? (f.tag = X, f.anchor = Z, f.kind = "sequence", f.result = V, !0) : !1;
  }
  p(dr, "readBlockSequence");
  function zt(f, q, X) {
    let Z, V, b, z;
    const U = f.tag, it = f.anchor, ot = {}, at = /* @__PURE__ */ Object.create(null);
    let Q = null, lt = null, kt = null, Tt = !1, Bt = !1;
    if (f.firstTabInLine !== -1) return !1;
    f.anchor !== null && rt(f, f.anchor, ot);
    let Mt = f.input.charCodeAt(f.position);
    for (; Mt !== 0; ) {
      !Tt && f.firstTabInLine !== -1 && (f.position = f.firstTabInLine, v(f, "tab characters must not be used in indentation"));
      const _t = f.input.charCodeAt(f.position + 1), Se = f.line;
      if ((Mt === 63 || Mt === 58) && B(_t))
        Mt === 63 ? (Tt && (St(f, ot, at, Q, lt, null, V, b, z), Q = lt = kt = null), Bt = !0, Tt = !0, Z = !0) : Tt ? (Tt = !1, Z = !0) : v(f, "incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"), f.position += 1, Mt = _t;
      else {
        if (V = f.line, b = f.lineStart, z = f.position, !pe(f, X, s, !1, !0)) break;
        if (f.line === Se) {
          for (Mt = f.input.charCodeAt(f.position); T(Mt); ) Mt = f.input.charCodeAt(++f.position);
          if (Mt === 58)
            Mt = f.input.charCodeAt(++f.position), B(Mt) || v(f, "a whitespace character is expected after the key-value separator within a block mapping"), Tt && (St(f, ot, at, Q, lt, null, V, b, z), Q = lt = kt = null), Bt = !0, Tt = !1, Z = !1, Q = f.tag, lt = f.result;
          else if (Bt) v(f, "can not read an implicit mapping pair; a colon is missed");
          else
            return f.tag = U, f.anchor = it, !0;
        } else if (Bt) v(f, "can not read a block mapping entry; a multiline key may not be an implicit key");
        else
          return f.tag = U, f.anchor = it, !0;
      }
      if ((f.line === Se || f.lineIndent > q) && (Tt && (V = f.line, b = f.lineStart, z = f.position), pe(f, q, h, !0, Z) && (Tt ? lt = f.result : kt = f.result), Tt || (St(f, ot, at, Q, lt, kt, V, b, z), Q = lt = kt = null), Et(f, !0, -1), Mt = f.input.charCodeAt(f.position)), (f.line === Se || f.lineIndent > q) && Mt !== 0) v(f, "bad indentation of a mapping entry");
      else if (f.lineIndent < q) break;
    }
    return Tt && St(f, ot, at, Q, lt, null, V, b, z), Bt && (f.tag = U, f.anchor = it, f.kind = "mapping", f.result = ot), Bt;
  }
  p(zt, "readBlockMapping");
  function Xe(f) {
    let q = !1, X = !1, Z, V, b = f.input.charCodeAt(f.position);
    if (b !== 33) return !1;
    f.tag !== null && v(f, "duplication of a tag property"), b = f.input.charCodeAt(++f.position), b === 60 ? (q = !0, b = f.input.charCodeAt(++f.position)) : b === 33 ? (X = !0, Z = "!!", b = f.input.charCodeAt(++f.position)) : Z = "!";
    let z = f.position;
    if (q) {
      do
        b = f.input.charCodeAt(++f.position);
      while (b !== 0 && b !== 62);
      f.position < f.length ? (V = f.input.slice(z, f.position), b = f.input.charCodeAt(++f.position)) : v(f, "unexpected end of the stream within a verbatim tag");
    } else {
      for (; b !== 0 && !B(b); )
        b === 33 && (X ? v(f, "tag suffix cannot contain exclamation marks") : (Z = f.input.slice(z - 1, f.position + 1), m.test(Z) || v(f, "named tag handle cannot contain such characters"), X = !0, z = f.position + 1)), b = f.input.charCodeAt(++f.position);
      V = f.input.slice(z, f.position), y.test(V) && v(f, "tag suffix cannot contain flow indicator characters");
    }
    V && !x.test(V) && v(f, "tag name cannot contain such characters: " + V);
    try {
      V = decodeURIComponent(V);
    } catch {
      v(f, "tag name is malformed: " + V);
    }
    return q ? f.tag = V : o.call(f.tagMap, Z) ? f.tag = f.tagMap[Z] + V : Z === "!" ? f.tag = "!" + V : Z === "!!" ? f.tag = "tag:yaml.org,2002:" + V : v(f, 'undeclared tag handle "' + Z + '"'), !0;
  }
  p(Xe, "readTagProperty");
  function Nt(f) {
    let q = f.input.charCodeAt(f.position);
    if (q !== 38) return !1;
    f.anchor !== null && v(f, "duplication of an anchor property"), q = f.input.charCodeAt(++f.position);
    const X = f.position;
    for (; q !== 0 && !B(q) && !$(q); ) q = f.input.charCodeAt(++f.position);
    return f.position === X && v(f, "name of an anchor node must contain at least one character"), f.anchor = f.input.slice(X, f.position), !0;
  }
  p(Nt, "readAnchorProperty");
  function ur(f) {
    let q = f.input.charCodeAt(f.position);
    if (q !== 42) return !1;
    q = f.input.charCodeAt(++f.position);
    const X = f.position;
    for (; q !== 0 && !B(q) && !$(q); ) q = f.input.charCodeAt(++f.position);
    f.position === X && v(f, "name of an alias node must contain at least one character");
    const Z = f.input.slice(X, f.position);
    return o.call(f.anchorMap, Z) || v(f, 'unidentified alias "' + Z + '"'), f.result = f.anchorMap[Z], Et(f, !0, -1), !0;
  }
  p(ur, "readAlias");
  function ce(f, q, X, Z) {
    const V = st(f);
    return _(f), gt(f, q), f.tag = null, f.anchor = null, f.kind = null, f.result = null, zt(f, X, Z) && f.kind === "mapping" ? (J(f), !0) : (K(f), gt(f, V), !1);
  }
  p(ce, "tryReadBlockMappingFromProperty");
  function pe(f, q, X, Z, V) {
    let b, z, U = 1, it = !1, ot = !1, at = null, Q, lt, kt;
    f.depth >= f.maxDepth && v(f, "nesting exceeded maxDepth (" + f.maxDepth + ")"), f.depth += 1, f.listener !== null && f.listener("open", f), f.tag = null, f.anchor = null, f.kind = null, f.result = null;
    const Tt = b = z = h === X || n === X;
    if (Z && Et(f, !0, -1) && (it = !0, f.lineIndent > q ? U = 1 : f.lineIndent === q ? U = 0 : f.lineIndent < q && (U = -1)), U === 1) for (; ; ) {
      const Bt = f.input.charCodeAt(f.position), Mt = st(f);
      if (it && (Bt === 33 && f.tag !== null || Bt === 38 && f.anchor !== null) || !Xe(f) && !Nt(f)) break;
      at === null && (at = Mt), Et(f, !0, -1) ? (it = !0, z = Tt, f.lineIndent > q ? U = 1 : f.lineIndent === q ? U = 0 : f.lineIndent < q && (U = -1)) : z = !1;
    }
    if (z && (z = it || V), U === 1 || h === X)
      if (a === X || s === X ? lt = q : lt = q + 1, kt = f.position - f.lineStart, U === 1)
        if (z && (dr(f, kt) || zt(f, kt, lt)) || Xr(f, lt)) ot = !0;
        else {
          const Bt = f.input.charCodeAt(f.position);
          at !== null && Tt && !z && Bt !== 124 && Bt !== 62 && ce(f, at, at.position - at.lineStart, lt) || b && Re(f, lt) || ve(f, lt) || Vr(f, lt) ? ot = !0 : ur(f) ? (ot = !0, (f.tag !== null || f.anchor !== null) && v(f, "alias node should not have any properties")) : he(f, lt, a === X) && (ot = !0, f.tag === null && (f.tag = "?")), f.anchor !== null && rt(f, f.anchor, f.result);
        }
      else U === 0 && (ot = z && dr(f, kt));
    if (f.tag === null)
      f.anchor !== null && rt(f, f.anchor, f.result);
    else if (f.tag === "?") {
      f.result !== null && f.kind !== "scalar" && v(f, 'unacceptable node kind for !<?> tag; it should be "scalar", not "' + f.kind + '"');
      for (let Bt = 0, Mt = f.implicitTypes.length; Bt < Mt; Bt += 1)
        if (Q = f.implicitTypes[Bt], Q.resolve(f.result)) {
          f.result = Q.construct(f.result), f.tag = Q.tag, f.anchor !== null && rt(f, f.anchor, f.result);
          break;
        }
    } else if (f.tag !== "!") {
      if (o.call(f.typeMap[f.kind || "fallback"], f.tag)) Q = f.typeMap[f.kind || "fallback"][f.tag];
      else {
        Q = null;
        const Bt = f.typeMap.multi[f.kind || "fallback"];
        for (let Mt = 0, _t = Bt.length; Mt < _t; Mt += 1) if (f.tag.slice(0, Bt[Mt].tag.length) === Bt[Mt].tag) {
          Q = Bt[Mt];
          break;
        }
      }
      Q || v(f, "unknown tag !<" + f.tag + ">"), f.result !== null && Q.kind !== f.kind && v(f, "unacceptable node kind for !<" + f.tag + '> tag; it should be "' + Q.kind + '", not "' + f.kind + '"'), Q.resolve(f.result, f.tag) ? (f.result = Q.construct(f.result, f.tag), f.anchor !== null && rt(f, f.anchor, f.result)) : v(f, "cannot resolve a node with !<" + f.tag + "> explicit tag");
    }
    return f.listener !== null && f.listener("close", f), f.depth -= 1, f.tag !== null || f.anchor !== null || ot;
  }
  p(pe, "composeNode");
  function Mr(f) {
    const q = f.position;
    let X = !1, Z;
    for (f.version = null, f.checkLineBreaks = f.legacy, f.tagMap = /* @__PURE__ */ Object.create(null), f.anchorMap = /* @__PURE__ */ Object.create(null); (Z = f.input.charCodeAt(f.position)) !== 0 && (Et(f, !0, -1), Z = f.input.charCodeAt(f.position), !(f.lineIndent > 0 || Z !== 37)); ) {
      X = !0, Z = f.input.charCodeAt(++f.position);
      let V = f.position;
      for (; Z !== 0 && !B(Z); ) Z = f.input.charCodeAt(++f.position);
      const b = f.input.slice(V, f.position), z = [];
      for (b.length < 1 && v(f, "directive name must not be less than one character in length"); Z !== 0; ) {
        for (; T(Z); ) Z = f.input.charCodeAt(++f.position);
        if (Z === 35) {
          do
            Z = f.input.charCodeAt(++f.position);
          while (Z !== 0 && !w(Z));
          break;
        }
        if (w(Z)) break;
        for (V = f.position; Z !== 0 && !B(Z); ) Z = f.input.charCodeAt(++f.position);
        z.push(f.input.slice(V, f.position));
      }
      Z !== 0 && wt(f), o.call(yt, b) ? yt[b](f, b, z) : O(f, 'unknown document directive "' + b + '"');
    }
    if (Et(f, !0, -1), f.lineIndent === 0 && f.input.charCodeAt(f.position) === 45 && f.input.charCodeAt(f.position + 1) === 45 && f.input.charCodeAt(f.position + 2) === 45 ? (f.position += 3, Et(f, !0, -1)) : X && v(f, "directives end mark is expected"), pe(f, f.lineIndent - 1, h, !1, !0), Et(f, !0, -1), f.checkLineBreaks && g.test(f.input.slice(q, f.position)) && O(f, "non-ASCII line breaks are interpreted as content"), f.documents.push(f.result), f.position === f.lineStart && Dt(f)) {
      f.input.charCodeAt(f.position) === 46 && (f.position += 3, Et(f, !0, -1));
      return;
    }
    f.position < f.length - 1 && v(f, "end of the stream or a document separator is expected");
  }
  p(Mr, "readDocument");
  function ge(f, q) {
    f = String(f), q = q || {}, f.length !== 0 && (f.charCodeAt(f.length - 1) !== 10 && f.charCodeAt(f.length - 1) !== 13 && (f += `
`), f.charCodeAt(0) === 65279 && (f = f.slice(1)));
    const X = new G(f, q), Z = f.indexOf("\0");
    for (Z !== -1 && (X.position = Z, v(X, "null byte is not allowed in input")), X.input += "\0"; X.input.charCodeAt(X.position) === 32; )
      X.lineIndent += 1, X.position += 1;
    for (; X.position < X.length - 1; ) Mr(X);
    return X.documents;
  }
  p(ge, "loadDocuments");
  function Ar(f, q, X) {
    q !== null && typeof q == "object" && typeof X > "u" && (X = q, q = null);
    const Z = ge(f, X);
    if (typeof q != "function") return Z;
    for (let V = 0, b = Z.length; V < b; V += 1) q(Z[V]);
  }
  p(Ar, "loadAll2");
  function pr(f, q) {
    const X = ge(f, q);
    if (X.length !== 0) {
      if (X.length === 1) return X[0];
      throw new t("expected a single document in the stream, but found more");
    }
  }
  return p(pr, "load2"), aa.loadAll = Ar, aa.load = pr, aa;
}
p(Gg, "requireLoader");
var kn = {}, Fd;
function Vg() {
  if (Fd) return kn;
  Fd = 1;
  const e = Ni(), t = Ri(), r = hs(), i = Object.prototype.toString, o = Object.prototype.hasOwnProperty, a = 65279, s = 9, n = 10, h = 13, c = 32, l = 33, d = 34, u = 35, g = 37, y = 38, m = 39, x = 42, C = 44, w = 45, T = 58, B = 61, $ = 62, F = 63, M = 64, L = 91, W = 93, D = 96, Y = 123, j = 124, N = 125, G = {};
  G[0] = "\\0", G[7] = "\\a", G[8] = "\\b", G[9] = "\\t", G[10] = "\\n", G[11] = "\\v", G[12] = "\\f", G[13] = "\\r", G[27] = "\\e", G[34] = '\\"', G[92] = "\\\\", G[133] = "\\N", G[160] = "\\_", G[8232] = "\\L", G[8233] = "\\P";
  const I = [
    "y",
    "Y",
    "yes",
    "Yes",
    "YES",
    "on",
    "On",
    "ON",
    "n",
    "N",
    "no",
    "No",
    "NO",
    "off",
    "Off",
    "OFF"
  ], v = /^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;
  function O(b, z) {
    if (z === null) return {};
    const U = {}, it = Object.keys(z);
    for (let ot = 0, at = it.length; ot < at; ot += 1) {
      let Q = it[ot], lt = String(z[Q]);
      Q.slice(0, 2) === "!!" && (Q = "tag:yaml.org,2002:" + Q.slice(2));
      const kt = b.compiledTypeMap.fallback[Q];
      kt && o.call(kt.styleAliases, lt) && (lt = kt.styleAliases[lt]), U[Q] = lt;
    }
    return U;
  }
  p(O, "compileStyleMap");
  function rt(b) {
    let z, U;
    const it = b.toString(16).toUpperCase();
    if (b <= 255)
      z = "x", U = 2;
    else if (b <= 65535)
      z = "u", U = 4;
    else if (b <= 4294967295)
      z = "U", U = 8;
    else throw new t("code point within a string may not be greater than 0xFFFFFFFF");
    return "\\" + z + e.repeat("0", U - it.length) + it;
  }
  p(rt, "encodeHex");
  const _ = 1, J = 2;
  function K(b) {
    this.schema = b.schema || r, this.indent = Math.max(1, b.indent || 2), this.noArrayIndent = b.noArrayIndent || !1, this.skipInvalid = b.skipInvalid || !1, this.flowLevel = e.isNothing(b.flowLevel) ? -1 : b.flowLevel, this.styleMap = O(this.schema, b.styles || null), this.sortKeys = b.sortKeys || !1, this.lineWidth = b.lineWidth || 80, this.noRefs = b.noRefs || !1, this.noCompatMode = b.noCompatMode || !1, this.condenseFlow = b.condenseFlow || !1, this.quotingType = b.quotingType === '"' ? J : _, this.forceQuotes = b.forceQuotes || !1, this.replacer = typeof b.replacer == "function" ? b.replacer : null, this.implicitTypes = this.schema.compiledImplicit, this.explicitTypes = this.schema.compiledExplicit, this.tag = null, this.result = "", this.duplicates = [], this.usedDuplicates = null;
  }
  p(K, "State");
  function st(b, z) {
    const U = e.repeat(" ", z);
    let it = 0, ot = "";
    const at = b.length;
    for (; it < at; ) {
      let Q;
      const lt = b.indexOf(`
`, it);
      lt === -1 ? (Q = b.slice(it), it = at) : (Q = b.slice(it, lt + 1), it = lt + 1), Q.length && Q !== `
` && (ot += U), ot += Q;
    }
    return ot;
  }
  p(st, "indentString");
  function gt(b, z) {
    return `
` + e.repeat(" ", b.indent * z);
  }
  p(gt, "generateNextLine");
  function yt(b, z) {
    for (let U = 0, it = b.implicitTypes.length; U < it; U += 1) if (b.implicitTypes[U].resolve(z)) return !0;
    return !1;
  }
  p(yt, "testImplicitResolving");
  function Ct(b) {
    return b === c || b === s;
  }
  p(Ct, "isWhitespace");
  function nt(b) {
    return b >= 32 && b <= 126 || b >= 161 && b <= 55295 && b !== 8232 && b !== 8233 || b >= 57344 && b <= 65533 && b !== a || b >= 65536 && b <= 1114111;
  }
  p(nt, "isPrintable");
  function ft(b) {
    return nt(b) && b !== a && b !== h && b !== n;
  }
  p(ft, "isNsCharOrWhitespace");
  function St(b, z, U) {
    const it = ft(b), ot = it && !Ct(b);
    return (U ? it : it && b !== C && b !== L && b !== W && b !== Y && b !== N) && b !== u && !(z === T && !ot) || ft(z) && !Ct(z) && b === u || z === T && ot;
  }
  p(St, "isPlainSafe");
  function wt(b) {
    return nt(b) && b !== a && !Ct(b) && b !== w && b !== F && b !== T && b !== C && b !== L && b !== W && b !== Y && b !== N && b !== u && b !== y && b !== x && b !== l && b !== j && b !== B && b !== $ && b !== m && b !== d && b !== g && b !== M && b !== D;
  }
  p(wt, "isPlainSafeFirst");
  function Et(b) {
    return !Ct(b) && b !== T;
  }
  p(Et, "isPlainSafeLast");
  function Dt(b, z) {
    const U = b.charCodeAt(z);
    let it;
    return U >= 55296 && U <= 56319 && z + 1 < b.length && (it = b.charCodeAt(z + 1), it >= 56320 && it <= 57343) ? (U - 55296) * 1024 + it - 56320 + 65536 : U;
  }
  p(Dt, "codePointAt");
  function jt(b) {
    return /^\n* /.test(b);
  }
  p(jt, "needIndentIndicator");
  const he = 1, ve = 2, Vr = 3, Xr = 4, Re = 5;
  function dr(b, z, U, it, ot, at, Q, lt) {
    let kt, Tt = 0, Bt = null, Mt = !1, _t = !1;
    const Se = it !== -1;
    let Ie = -1, _e = wt(Dt(b, 0)) && Et(Dt(b, b.length - 1));
    if (z || Q) for (kt = 0; kt < b.length; Tt >= 65536 ? kt += 2 : kt++) {
      if (Tt = Dt(b, kt), !nt(Tt)) return Re;
      _e = _e && St(Tt, Bt, lt), Bt = Tt;
    }
    else {
      for (kt = 0; kt < b.length; Tt >= 65536 ? kt += 2 : kt++) {
        if (Tt = Dt(b, kt), Tt === n)
          Mt = !0, Se && (_t = _t || kt - Ie - 1 > it && b[Ie + 1] !== " ", Ie = kt);
        else if (!nt(Tt)) return Re;
        _e = _e && St(Tt, Bt, lt), Bt = Tt;
      }
      _t = _t || Se && kt - Ie - 1 > it && b[Ie + 1] !== " ";
    }
    return !Mt && !_t ? _e && !Q && !ot(b) ? he : at === J ? Re : ve : U > 9 && jt(b) ? Re : Q ? at === J ? Re : ve : _t ? Xr : Vr;
  }
  p(dr, "chooseScalarStyle");
  function zt(b, z, U, it, ot) {
    b.dump = (function() {
      if (z.length === 0) return b.quotingType === J ? '""' : "''";
      if (!b.noCompatMode && (I.indexOf(z) !== -1 || v.test(z)))
        return b.quotingType === J ? '"' + z + '"' : "'" + z + "'";
      const at = b.indent * Math.max(1, U), Q = b.lineWidth === -1 ? -1 : Math.max(Math.min(b.lineWidth, 40), b.lineWidth - at), lt = it || b.flowLevel > -1 && U >= b.flowLevel;
      function kt(Tt) {
        return yt(b, Tt);
      }
      switch (p(kt, "testAmbiguity"), dr(z, lt, b.indent, Q, kt, b.quotingType, b.forceQuotes && !it, ot)) {
        case he:
          return z;
        case ve:
          return "'" + z.replace(/'/g, "''") + "'";
        case Vr:
          return "|" + Xe(z, b.indent) + Nt(st(z, at));
        case Xr:
          return ">" + Xe(z, b.indent) + Nt(st(ur(z, Q), at));
        case Re:
          return '"' + pe(z) + '"';
        default:
          throw new t("impossible error: invalid scalar style");
      }
    })();
  }
  p(zt, "writeScalar");
  function Xe(b, z) {
    const U = jt(b) ? String(z) : "", it = b[b.length - 1] === `
`;
    return U + (it && (b[b.length - 2] === `
` || b === `
`) ? "+" : it ? "" : "-") + `
`;
  }
  p(Xe, "blockHeader");
  function Nt(b) {
    return b[b.length - 1] === `
` ? b.slice(0, -1) : b;
  }
  p(Nt, "dropEndingNewline");
  function ur(b, z) {
    const U = /(\n+)([^\n]*)/g;
    let it = (function() {
      let lt = b.indexOf(`
`);
      return lt = lt !== -1 ? lt : b.length, U.lastIndex = lt, ce(b.slice(0, lt), z);
    })(), ot = b[0] === `
` || b[0] === " ", at, Q;
    for (; Q = U.exec(b); ) {
      const lt = Q[1], kt = Q[2];
      at = kt[0] === " ", it += lt + (!ot && !at && kt !== "" ? `
` : "") + ce(kt, z), ot = at;
    }
    return it;
  }
  p(ur, "foldString");
  function ce(b, z) {
    if (b === "" || b[0] === " ") return b;
    const U = / [^ ]/g;
    let it, ot = 0, at, Q = 0, lt = 0, kt = "";
    for (; it = U.exec(b); )
      lt = it.index, lt - ot > z && (at = Q > ot ? Q : lt, kt += `
` + b.slice(ot, at), ot = at + 1), Q = lt;
    return kt += `
`, b.length - ot > z && Q > ot ? kt += b.slice(ot, Q) + `
` + b.slice(Q + 1) : kt += b.slice(ot), kt.slice(1);
  }
  p(ce, "foldLine");
  function pe(b) {
    let z = "", U = 0;
    for (let it = 0; it < b.length; U >= 65536 ? it += 2 : it++) {
      U = Dt(b, it);
      const ot = G[U];
      !ot && nt(U) ? (z += b[it], U >= 65536 && (z += b[it + 1])) : z += ot || rt(U);
    }
    return z;
  }
  p(pe, "escapeString");
  function Mr(b, z, U) {
    let it = "";
    const ot = b.tag;
    for (let at = 0, Q = U.length; at < Q; at += 1) {
      let lt = U[at];
      b.replacer && (lt = b.replacer.call(U, String(at), lt)), (q(b, z, lt, !1, !1) || typeof lt > "u" && q(b, z, null, !1, !1)) && (it !== "" && (it += "," + (b.condenseFlow ? "" : " ")), it += b.dump);
    }
    b.tag = ot, b.dump = "[" + it + "]";
  }
  p(Mr, "writeFlowSequence");
  function ge(b, z, U, it) {
    let ot = "";
    const at = b.tag;
    for (let Q = 0, lt = U.length; Q < lt; Q += 1) {
      let kt = U[Q];
      b.replacer && (kt = b.replacer.call(U, String(Q), kt)), (q(b, z + 1, kt, !0, !0, !1, !0) || typeof kt > "u" && q(b, z + 1, null, !0, !0, !1, !0)) && ((!it || ot !== "") && (ot += gt(b, z)), b.dump && n === b.dump.charCodeAt(0) ? ot += "-" : ot += "- ", ot += b.dump);
    }
    b.tag = at, b.dump = ot || "[]";
  }
  p(ge, "writeBlockSequence");
  function Ar(b, z, U) {
    let it = "";
    const ot = b.tag, at = Object.keys(U);
    for (let Q = 0, lt = at.length; Q < lt; Q += 1) {
      let kt = "";
      it !== "" && (kt += ", "), b.condenseFlow && (kt += '"');
      const Tt = at[Q];
      let Bt = U[Tt];
      b.replacer && (Bt = b.replacer.call(U, Tt, Bt)), q(b, z, Tt, !1, !1) && (b.dump.length > 1024 && (kt += "? "), kt += b.dump + (b.condenseFlow ? '"' : "") + ":" + (b.condenseFlow ? "" : " "), q(b, z, Bt, !1, !1) && (kt += b.dump, it += kt));
    }
    b.tag = ot, b.dump = "{" + it + "}";
  }
  p(Ar, "writeFlowMapping");
  function pr(b, z, U, it) {
    let ot = "";
    const at = b.tag, Q = Object.keys(U);
    if (b.sortKeys === !0) Q.sort();
    else if (typeof b.sortKeys == "function") Q.sort(b.sortKeys);
    else if (b.sortKeys) throw new t("sortKeys must be a boolean or a function");
    for (let lt = 0, kt = Q.length; lt < kt; lt += 1) {
      let Tt = "";
      (!it || ot !== "") && (Tt += gt(b, z));
      const Bt = Q[lt];
      let Mt = U[Bt];
      if (b.replacer && (Mt = b.replacer.call(U, Bt, Mt)), !q(b, z + 1, Bt, !0, !0, !0)) continue;
      const _t = b.tag !== null && b.tag !== "?" || b.dump && b.dump.length > 1024;
      _t && (b.dump && n === b.dump.charCodeAt(0) ? Tt += "?" : Tt += "? "), Tt += b.dump, _t && (Tt += gt(b, z)), q(b, z + 1, Mt, !0, _t) && (b.dump && n === b.dump.charCodeAt(0) ? Tt += ":" : Tt += ": ", Tt += b.dump, ot += Tt);
    }
    b.tag = at, b.dump = ot || "{}";
  }
  p(pr, "writeBlockMapping");
  function f(b, z, U) {
    const it = U ? b.explicitTypes : b.implicitTypes;
    for (let ot = 0, at = it.length; ot < at; ot += 1) {
      const Q = it[ot];
      if ((Q.instanceOf || Q.predicate) && (!Q.instanceOf || typeof z == "object" && z instanceof Q.instanceOf) && (!Q.predicate || Q.predicate(z))) {
        if (U ? Q.multi && Q.representName ? b.tag = Q.representName(z) : b.tag = Q.tag : b.tag = "?", Q.represent) {
          const lt = b.styleMap[Q.tag] || Q.defaultStyle;
          let kt;
          if (i.call(Q.represent) === "[object Function]") kt = Q.represent(z, lt);
          else if (o.call(Q.represent, lt)) kt = Q.represent[lt](z, lt);
          else throw new t("!<" + Q.tag + '> tag resolver accepts not "' + lt + '" style');
          b.dump = kt;
        }
        return !0;
      }
    }
    return !1;
  }
  p(f, "detectType");
  function q(b, z, U, it, ot, at, Q) {
    b.tag = null, b.dump = U, f(b, U, !1) || f(b, U, !0);
    const lt = i.call(b.dump), kt = it;
    it && (it = b.flowLevel < 0 || b.flowLevel > z);
    const Tt = lt === "[object Object]" || lt === "[object Array]";
    let Bt, Mt;
    if (Tt && (Bt = b.duplicates.indexOf(U), Mt = Bt !== -1), (b.tag !== null && b.tag !== "?" || Mt || b.indent !== 2 && z > 0) && (ot = !1), Mt && b.usedDuplicates[Bt]) b.dump = "*ref_" + Bt;
    else {
      if (Tt && Mt && !b.usedDuplicates[Bt] && (b.usedDuplicates[Bt] = !0), lt === "[object Object]")
        it && Object.keys(b.dump).length !== 0 ? (pr(b, z, b.dump, ot), Mt && (b.dump = "&ref_" + Bt + b.dump)) : (Ar(b, z, b.dump), Mt && (b.dump = "&ref_" + Bt + " " + b.dump));
      else if (lt === "[object Array]")
        it && b.dump.length !== 0 ? (b.noArrayIndent && !Q && z > 0 ? ge(b, z - 1, b.dump, ot) : ge(b, z, b.dump, ot), Mt && (b.dump = "&ref_" + Bt + b.dump)) : (Mr(b, z, b.dump), Mt && (b.dump = "&ref_" + Bt + " " + b.dump));
      else if (lt === "[object String]")
        b.tag !== "?" && zt(b, b.dump, z, at, kt);
      else {
        if (lt === "[object Undefined]" || b.skipInvalid) return !1;
        throw new t("unacceptable kind of an object to dump " + lt);
      }
      if (b.tag !== null && b.tag !== "?") {
        let _t = encodeURI(b.tag[0] === "!" ? b.tag.slice(1) : b.tag).replace(/!/g, "%21");
        b.tag[0] === "!" ? _t = "!" + _t : _t.slice(0, 18) === "tag:yaml.org,2002:" ? _t = "!!" + _t.slice(18) : _t = "!<" + _t + ">", b.dump = _t + " " + b.dump;
      }
    }
    return !0;
  }
  p(q, "writeNode");
  function X(b, z) {
    const U = [], it = [];
    Z(b, U, it);
    const ot = it.length;
    for (let at = 0; at < ot; at += 1) z.duplicates.push(U[it[at]]);
    z.usedDuplicates = new Array(ot);
  }
  p(X, "getDuplicateReferences");
  function Z(b, z, U) {
    if (b !== null && typeof b == "object") {
      const it = z.indexOf(b);
      if (it !== -1)
        U.indexOf(it) === -1 && U.push(it);
      else if (z.push(b), Array.isArray(b)) for (let ot = 0, at = b.length; ot < at; ot += 1) Z(b[ot], z, U);
      else {
        const ot = Object.keys(b);
        for (let at = 0, Q = ot.length; at < Q; at += 1) Z(b[ot[at]], z, U);
      }
    }
  }
  p(Z, "inspectNode");
  function V(b, z) {
    z = z || {};
    const U = new K(z);
    U.noRefs || X(b, U);
    let it = b;
    return U.replacer && (it = U.replacer.call({ "": it }, "", it)), q(U, 0, it, !0, !0) ? U.dump + `
` : "";
  }
  return p(V, "dump2"), kn.dump = V, kn;
}
p(Vg, "requireDumper");
var Md;
function Xg() {
  if (Md) return ye;
  Md = 1;
  const e = Gg(), t = Vg();
  function r(i, o) {
    return function() {
      throw new Error("Function yaml." + i + " is removed in js-yaml 4. Use yaml." + o + " instead, which is now safe by default.");
    };
  }
  return p(r, "renamed"), ye.Type = Ce(), ye.Schema = Ul(), ye.FAILSAFE_SCHEMA = Zl(), ye.JSON_SCHEMA = eh(), ye.CORE_SCHEMA = rh(), ye.DEFAULT_SCHEMA = hs(), ye.load = e.load, ye.loadAll = e.loadAll, ye.dump = t.dump, ye.YAMLException = Ri(), ye.types = {
    binary: ah(),
    float: th(),
    map: Xl(),
    null: Ql(),
    pairs: nh(),
    set: lh(),
    timestamp: ih(),
    bool: Kl(),
    int: Jl(),
    merge: oh(),
    omap: sh(),
    seq: Vl(),
    str: Gl()
  }, ye.safeLoad = r("safeLoad", "load"), ye.safeLoadAll = r("safeLoadAll", "loadAll"), ye.safeDump = r("safeDump", "dump"), ye;
}
p(Xg, "requireJsYaml");
var { Type: kL, Schema: wL, FAILSAFE_SCHEMA: SL, JSON_SCHEMA: kw, CORE_SCHEMA: TL, DEFAULT_SCHEMA: BL, load: ww, loadAll: $L, dump: vL, YAMLException: _L, types: LL, safeLoad: FL, safeLoadAll: ML, safeDump: AL } = /* @__PURE__ */ Yg(Xg()), Sw = /* @__PURE__ */ p((e, t) => {
  const { theme: r, themeVariables: i } = t, { useGradient: o, gradientStart: a, gradientStop: s } = i ?? {}, n = e.attr("id"), h = r?.includes("dark") ? "#FFFFFF" : "#000000", c = /* @__PURE__ */ p((d, u, g) => e.append("defs").append("filter").attr("id", d).attr("height", u).attr("width", u).append("feDropShadow").attr("dx", g).attr("dy", g).attr("stdDeviation", 0).attr("flood-opacity", "0.06").attr("flood-color", h), "dropShadow");
  if (c(`${n}-drop-shadow`, "130%", "4"), c(`${n}-drop-shadow-small`, "150%", "2"), !o) return;
  const l = e.append("linearGradient").attr("id", `${n}-gradient`).attr("gradientUnits", "objectBoundingBox").attr("x1", "0%").attr("y1", "0%").attr("x2", "100%").attr("y2", "0%");
  l.append("svg:stop").attr("offset", "0%").attr("stop-color", a).attr("stop-opacity", 1), l.append("svg:stop").attr("offset", "100%").attr("stop-color", s).attr("stop-opacity", 1);
}, "insertLookDefs"), Tw = /* @__PURE__ */ p((e) => {
  const { handDrawnSeed: t } = It();
  return {
    fill: e,
    hachureAngle: 120,
    hachureGap: 1.5,
    fillWeight: 1.5,
    roughness: 0.7,
    stroke: e,
    seed: t
  };
}, "solidStateFill"), Bw = /* @__PURE__ */ p((e) => Array.isArray(e) ? e : e ? e.split(";").map((t) => t.trim()).filter(Boolean) : [], "normalizeStyleList"), Gr = /* @__PURE__ */ p((e) => {
  const t = $w([
    ...e.cssCompiledStyles || [],
    ...e.cssStyles || [],
    ...Bw(e.labelStyle)
  ]);
  return {
    stylesMap: t,
    stylesArray: [...t]
  };
}, "compileStyles"), $w = /* @__PURE__ */ p((e) => {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r) => {
    const [i, o] = r.split(":");
    t.set(i.trim(), o?.trim());
  }), t;
}, "styles2Map"), Zg = /* @__PURE__ */ p((e) => e === "color" || e === "font-size" || e === "font-family" || e === "font-weight" || e === "font-style" || e === "text-decoration" || e === "text-align" || e === "text-transform" || e === "line-height" || e === "letter-spacing" || e === "word-spacing" || e === "text-shadow" || e === "text-overflow" || e === "white-space" || e === "word-wrap" || e === "word-break" || e === "overflow-wrap" || e === "hyphens", "isLabelStyle"), dt = /* @__PURE__ */ p((e) => {
  const { stylesArray: t } = Gr(e), r = [], i = [], o = [], a = [];
  return t.forEach((s) => {
    const n = s[0];
    Zg(n) ? r.push(s.join(":") + " !important") : (i.push(s.join(":") + " !important"), n.includes("stroke") && o.push(s.join(":") + " !important"), n === "fill" && a.push(s.join(":") + " !important"));
  }), {
    labelStyles: r.join(";"),
    nodeStyles: i.join(";"),
    stylesArray: t,
    borderStyles: o,
    backgroundStyles: a
  };
}, "styles2String"), ct = /* @__PURE__ */ p((e, t) => {
  const { themeVariables: r, handDrawnSeed: i } = It(), { nodeBorder: o, mainBkg: a } = r, { stylesMap: s } = Gr(e);
  return Object.assign({
    roughness: 0.7,
    fill: s.get("fill") || a,
    fillStyle: "hachure",
    fillWeight: 1.5,
    hachureGap: 1.5,
    stroke: s.get("stroke") || o,
    seed: i,
    strokeWidth: s.get("stroke-width")?.replace("px", "") || 1.3,
    fillLineDash: [0, 0],
    strokeLineDash: vw(s.get("stroke-dasharray"))
  }, t);
}, "userNodeOverrides"), vw = /* @__PURE__ */ p((e) => {
  if (!e) return [0, 0];
  const t = e.trim().split(/\s+/).map(Number);
  if (t.length === 1) {
    const r = isNaN(t[0]) ? 0 : t[0];
    return [r, r];
  }
  return [isNaN(t[0]) ? 0 : t[0], isNaN(t[1]) ? 0 : t[1]];
}, "getStrokeDashArray"), _w = /* @__PURE__ */ new Set(["redux-color", "redux-dark-color"]), Lw = 12, Fw = 64, hh = /* @__PURE__ */ p((e) => Array.isArray(e) && e.length > 0, "hasPalette"), Mw = /* @__PURE__ */ p((e, t) => e != null && _w.has(e) && hh(t), "isColorTheme"), Aw = /^[\w-]+$/, EL = /* @__PURE__ */ p((e) => {
  const t = typeof e == "string" || typeof e == "number" ? String(e) : "";
  return Aw.test(t) ? t : "classic";
}, "safeLook"), Qg = /* @__PURE__ */ p((e) => hh(e) ? e.length : 0, "paletteSlotCount"), OL = /* @__PURE__ */ p((e, t) => hh(t) ? Qg(t) : typeof e == "number" && Number.isInteger(e) && e > 0 && e <= Fw ? e : Lw, "colorSlotCount"), Ne = /* @__PURE__ */ p((e, t, r, i) => {
  if (t === void 0 || !Mw(r, i)) return;
  const o = t % Qg(i);
  e.attr("data-color-id", `color-${o}`);
}, "stampColorSlot"), Ew = Object.freeze({
  left: 0,
  top: 0,
  width: 16,
  height: 16
}), za = Object.freeze({
  rotate: 0,
  vFlip: !1,
  hFlip: !1
}), Kg = Object.freeze({
  ...Ew,
  ...za
}), Ow = Object.freeze({
  ...Kg,
  body: "",
  hidden: !1
}), Iw = Object.freeze({
  width: null,
  height: null
}), Dw = Object.freeze({
  ...Iw,
  ...za
}), qw = (e, t, r, i = "") => {
  const o = e.split(":");
  if (e.slice(0, 1) === "@") {
    if (o.length < 2 || o.length > 3) return null;
    i = o.shift().slice(1);
  }
  if (o.length > 3 || !o.length) return null;
  if (o.length > 1) {
    const n = o.pop(), h = o.pop(), c = {
      provider: o.length > 0 ? o[0] : i,
      prefix: h,
      name: n
    };
    return wn(c) ? c : null;
  }
  const a = o[0], s = a.split("-");
  if (s.length > 1) {
    const n = {
      provider: i,
      prefix: s.shift(),
      name: s.join("-")
    };
    return wn(n) ? n : null;
  }
  if (r && i === "") {
    const n = {
      provider: i,
      prefix: "",
      name: a
    };
    return wn(n, r) ? n : null;
  }
  return null;
}, wn = (e, t) => e ? !!((t && e.prefix === "" || e.prefix) && e.name) : !1;
function Pw(e, t) {
  const r = {};
  !e.hFlip != !t.hFlip && (r.hFlip = !0), !e.vFlip != !t.vFlip && (r.vFlip = !0);
  const i = ((e.rotate || 0) + (t.rotate || 0)) % 4;
  return i && (r.rotate = i), r;
}
function Ad(e, t) {
  const r = Pw(e, t);
  for (const i in Ow) i in za ? i in e && !(i in r) && (r[i] = za[i]) : i in t ? r[i] = t[i] : i in e && (r[i] = e[i]);
  return r;
}
function zw(e, t) {
  const r = e.icons, i = e.aliases || /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null);
  function a(s) {
    if (r[s]) return o[s] = [];
    if (!(s in o)) {
      o[s] = null;
      const n = i[s] && i[s].parent, h = n && a(n);
      h && (o[s] = [n].concat(h));
    }
    return o[s];
  }
  return (t || Object.keys(r).concat(Object.keys(i))).forEach(a), o;
}
function Ed(e, t, r) {
  const i = e.icons, o = e.aliases || /* @__PURE__ */ Object.create(null);
  let a = {};
  function s(n) {
    a = Ad(i[n] || o[n], a);
  }
  return s(t), r.forEach(s), Ad(e, a);
}
function Nw(e, t) {
  if (e.icons[t]) return Ed(e, t, []);
  const r = zw(e, [t])[t];
  return r ? Ed(e, t, r) : null;
}
var Rw = /(-?[0-9.]*[0-9]+[0-9.]*)/g, Ww = /^-?[0-9.]*[0-9]+[0-9.]*$/g;
function Od(e, t, r) {
  if (t === 1) return e;
  if (r = r || 100, typeof e == "number") return Math.ceil(e * t * r) / r;
  if (typeof e != "string") return e;
  const i = e.split(Rw);
  if (i === null || !i.length) return e;
  const o = [];
  let a = i.shift(), s = Ww.test(a);
  for (; ; ) {
    if (s) {
      const n = parseFloat(a);
      isNaN(n) ? o.push(a) : o.push(Math.ceil(n * t * r) / r);
    } else o.push(a);
    if (a = i.shift(), a === void 0) return o.join("");
    s = !s;
  }
}
function jw(e, t = "defs") {
  let r = "";
  const i = e.indexOf("<" + t);
  for (; i >= 0; ) {
    const o = e.indexOf(">", i), a = e.indexOf("</" + t);
    if (o === -1 || a === -1) break;
    const s = e.indexOf(">", a);
    if (s === -1) break;
    r += e.slice(o + 1, a).trim(), e = e.slice(0, i).trim() + e.slice(s + 1);
  }
  return {
    defs: r,
    content: e
  };
}
function Hw(e, t) {
  return e ? "<defs>" + e + "</defs>" + t : t;
}
function Yw(e, t, r) {
  const i = jw(e);
  return Hw(i.defs, t + i.content + r);
}
var Uw = (e) => e === "unset" || e === "undefined" || e === "none";
function Gw(e, t) {
  const r = {
    ...Kg,
    ...e
  }, i = {
    ...Dw,
    ...t
  }, o = {
    left: r.left,
    top: r.top,
    width: r.width,
    height: r.height
  };
  let a = r.body;
  [r, i].forEach((m) => {
    const x = [], C = m.hFlip, w = m.vFlip;
    let T = m.rotate;
    C ? w ? T += 2 : (x.push("translate(" + (o.width + o.left).toString() + " " + (0 - o.top).toString() + ")"), x.push("scale(-1 1)"), o.top = o.left = 0) : w && (x.push("translate(" + (0 - o.left).toString() + " " + (o.height + o.top).toString() + ")"), x.push("scale(1 -1)"), o.top = o.left = 0);
    let B;
    switch (T < 0 && (T -= Math.floor(T / 4) * 4), T = T % 4, T) {
      case 1:
        B = o.height / 2 + o.top, x.unshift("rotate(90 " + B.toString() + " " + B.toString() + ")");
        break;
      case 2:
        x.unshift("rotate(180 " + (o.width / 2 + o.left).toString() + " " + (o.height / 2 + o.top).toString() + ")");
        break;
      case 3:
        B = o.width / 2 + o.left, x.unshift("rotate(-90 " + B.toString() + " " + B.toString() + ")");
    }
    T % 2 === 1 && (o.left !== o.top && (B = o.left, o.left = o.top, o.top = B), o.width !== o.height && (B = o.width, o.width = o.height, o.height = B)), x.length && (a = Yw(a, '<g transform="' + x.join(" ") + '">', "</g>"));
  });
  const s = i.width, n = i.height, h = o.width, c = o.height;
  let l, d;
  s === null ? (d = n === null ? "1em" : n === "auto" ? c : n, l = Od(d, h / c)) : (l = s === "auto" ? h : s, d = n === null ? Od(l, c / h) : n === "auto" ? c : n);
  const u = {}, g = (m, x) => {
    Uw(x) || (u[m] = x.toString());
  };
  g("width", l), g("height", d);
  const y = [
    o.left,
    o.top,
    h,
    c
  ];
  return u.viewBox = y.join(" "), {
    attributes: u,
    viewBox: y,
    body: a
  };
}
var Vw = /\sid="(\S+)"/g, Id = /* @__PURE__ */ new Map();
function Xw(e) {
  e = e.replace(/[0-9]+$/, "") || "a";
  const t = Id.get(e) || 0;
  return Id.set(e, t + 1), t ? `${e}${t}` : e;
}
function Zw(e) {
  const t = [];
  let r;
  for (; r = Vw.exec(e); ) t.push(r[1]);
  if (!t.length) return e;
  const i = "suffix" + (Math.random() * 16777216 | Date.now()).toString(16);
  return t.forEach((o) => {
    const a = Xw(o), s = o.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    e = e.replace(new RegExp('([#;"])(' + s + ')([")]|\\.[a-z])', "g"), "$1" + a + i + "$3");
  }), e = e.replace(new RegExp(i, "g"), ""), e;
}
function Qw(e, t) {
  let r = e.indexOf("xlink:") === -1 ? "" : ' xmlns:xlink="http://www.w3.org/1999/xlink"';
  for (const i in t) r += " " + i + '="' + t[i] + '"';
  return '<svg xmlns="http://www.w3.org/2000/svg"' + r + ">" + e + "</svg>";
}
var Kw = {
  body: '<g><rect width="80" height="80" style="fill: #087ebf; stroke-width: 0px;"/><text transform="translate(21.16 64.67)" style="fill: #fff; font-family: ArialMT, Arial; font-size: 67.75px;"><tspan x="0" y="0">?</tspan></text></g>',
  height: 80,
  width: 80
}, Na = /* @__PURE__ */ new Map(), ch = /* @__PURE__ */ new Map(), Jg = /* @__PURE__ */ p((e) => {
  for (const t of e) {
    if (!t.name) throw new Error('Invalid icon loader. Must have a "name" property with non-empty string value.');
    if (et.debug("Registering icon pack:", t.name), "loader" in t) ch.set(t.name, t.loader);
    else if ("icons" in t) Na.set(t.name, t.icons);
    else
      throw et.error("Invalid icon loader:", t), new Error('Invalid icon loader. Must have either "icons" or "loader" property.');
  }
}, "registerIconPacks"), Jw = /* @__PURE__ */ p((e) => Na.has(e) || ch.has(e), "isIconPackRegistered"), tf = /* @__PURE__ */ p(async (e, t) => {
  const r = qw(e, !0, t !== void 0);
  if (!r) throw new Error(`Invalid icon name: ${e}`);
  const i = r.prefix || t;
  if (!i) throw new Error(`Icon name must contain a prefix: ${e}`);
  let o = Na.get(i);
  if (!o) {
    const s = ch.get(i);
    if (!s) throw new Error(`Icon set not found: ${r.prefix}`);
    try {
      o = {
        ...await s(),
        prefix: i
      }, Na.set(i, o);
    } catch (n) {
      throw et.error(n), new Error(`Failed to load icon set: ${r.prefix}`);
    }
  }
  const a = Nw(o, r.name);
  if (!a) throw new Error(`Icon not found: ${e}`);
  return a;
}, "getRegisteredIconData"), ef = /* @__PURE__ */ p(async (e) => {
  try {
    return await tf(e), !0;
  } catch {
    return !1;
  }
}, "isIconAvailable"), di = /* @__PURE__ */ p(async (e, t, r) => {
  let i;
  try {
    i = await tf(e, t?.fallbackPrefix);
  } catch (s) {
    et.error(s), i = Kw;
  }
  const o = Gw(i, t), a = Qw(Zw(o.body), {
    ...o.attributes,
    ...r
  });
  return Pe(a, Xt());
}, "getIconSVG"), IL = Math.abs, DL = Math.atan2, qL = Math.cos, PL = Math.max, zL = Math.min, NL = Math.sin, RL = Math.sqrt, dh = Math.PI, Dd = dh / 2, WL = 2 * dh;
function jL(e) {
  return e > 1 ? 0 : e < -1 ? dh : Math.acos(e);
}
function HL(e) {
  return e >= 1 ? Dd : e <= -1 ? -Dd : Math.asin(e);
}
var tS = /* @__PURE__ */ Ll(((e) => {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.BLANK_URL = e.relativeFirstCharacters = e.whitespaceEscapeCharsRegex = e.urlSchemeRegex = e.ctrlCharactersRegex = e.htmlCtrlEntityRegex = e.htmlEntitiesRegex = e.invalidProtocolRegex = void 0, e.invalidProtocolRegex = /^([^\w]*)(javascript|data|vbscript)/im, e.htmlEntitiesRegex = /&#(\w+)(^\w|;)?/g, e.htmlCtrlEntityRegex = /&(newline|tab);/gi, e.ctrlCharactersRegex = /[\u0000-\u001F\u007F-\u009F\u2000-\u200D\uFEFF]/gim, e.urlSchemeRegex = /^.+(:|&colon;)/gim, e.whitespaceEscapeCharsRegex = /(\\|%5[cC])((%(6[eE]|72|74))|[nrt])/g, e.relativeFirstCharacters = [".", "/"], e.BLANK_URL = "about:blank";
})), eS = /* @__PURE__ */ Ll(((e) => {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.sanitizeUrl = s;
  var t = tS();
  function r(n) {
    return t.relativeFirstCharacters.indexOf(n[0]) > -1;
  }
  function i(n) {
    return n.replace(t.ctrlCharactersRegex, "").replace(t.htmlEntitiesRegex, function(h, c) {
      return String.fromCharCode(c);
    });
  }
  function o(n) {
    return URL.canParse(n);
  }
  function a(n) {
    try {
      return decodeURIComponent(n);
    } catch {
      return n;
    }
  }
  function s(n) {
    if (!n) return t.BLANK_URL;
    var h, c = a(n.trim());
    do
      c = i(c).replace(t.htmlCtrlEntityRegex, "").replace(t.ctrlCharactersRegex, "").replace(t.whitespaceEscapeCharsRegex, "").trim(), c = a(c), h = c.match(t.ctrlCharactersRegex) || c.match(t.htmlEntitiesRegex) || c.match(t.htmlCtrlEntityRegex) || c.match(t.whitespaceEscapeCharsRegex);
    while (h && h.length > 0);
    var l = c;
    if (!l) return t.BLANK_URL;
    if (r(l)) return l;
    var d = l.trimStart(), u = d.match(t.urlSchemeRegex);
    if (!u) return l;
    var g = u[0].toLowerCase().trim();
    if (t.invalidProtocolRegex.test(g)) return t.BLANK_URL;
    var y = d.replace(/\\/g, "/");
    if (g === "mailto:" || g.includes("://")) return y;
    if (g === "http:" || g === "https:") {
      if (!o(y)) return t.BLANK_URL;
      var m = new URL(y);
      return m.protocol = m.protocol.toLowerCase(), m.hostname = m.hostname.toLowerCase(), m.toString();
    }
    return y;
  }
}));
function rf(e) {
  this._context = e;
}
rf.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._point = 0;
  },
  lineEnd: function() {
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
        break;
      case 1:
        this._point = 2;
      default:
        this._context.lineTo(e, t);
    }
  }
};
function So(e) {
  return new rf(e);
}
var of = class {
  constructor(t, r) {
    this._context = t, this._x = r;
  }
  areaStart() {
    this._line = 0;
  }
  areaEnd() {
    this._line = NaN;
  }
  lineStart() {
    this._point = 0;
  }
  lineEnd() {
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  }
  point(t, r) {
    switch (t = +t, r = +r, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(t, r) : this._context.moveTo(t, r);
        break;
      case 1:
        this._point = 2;
      default:
        this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + t) / 2, this._y0, this._x0, r, t, r) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + r) / 2, t, this._y0, t, r);
    }
    this._x0 = t, this._y0 = r;
  }
};
function af(e) {
  return new of(e, !0);
}
function sf(e) {
  return new of(e, !1);
}
function Wr() {
}
function Ra(e, t, r) {
  e._context.bezierCurveTo((2 * e._x0 + e._x1) / 3, (2 * e._y0 + e._y1) / 3, (e._x0 + 2 * e._x1) / 3, (e._y0 + 2 * e._y1) / 3, (e._x0 + 4 * e._x1 + t) / 6, (e._y0 + 4 * e._y1 + r) / 6);
}
function cs(e) {
  this._context = e;
}
cs.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 3:
        Ra(this, this._x1, this._y1);
      case 2:
        this._context.lineTo(this._x1, this._y1);
    }
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
      default:
        Ra(this, e, t);
    }
    this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
  }
};
function el(e) {
  return new cs(e);
}
function nf(e) {
  this._context = e;
}
nf.prototype = {
  areaStart: Wr,
  areaEnd: Wr,
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 1:
        this._context.moveTo(this._x2, this._y2), this._context.closePath();
        break;
      case 2:
        this._context.moveTo((this._x2 + 2 * this._x3) / 3, (this._y2 + 2 * this._y3) / 3), this._context.lineTo((this._x3 + 2 * this._x2) / 3, (this._y3 + 2 * this._y2) / 3), this._context.closePath();
        break;
      case 3:
        this.point(this._x2, this._y2), this.point(this._x3, this._y3), this.point(this._x4, this._y4);
    }
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._x2 = e, this._y2 = t;
        break;
      case 1:
        this._point = 2, this._x3 = e, this._y3 = t;
        break;
      case 2:
        this._point = 3, this._x4 = e, this._y4 = t, this._context.moveTo((this._x0 + 4 * this._x1 + e) / 6, (this._y0 + 4 * this._y1 + t) / 6);
        break;
      default:
        Ra(this, e, t);
    }
    this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
  }
};
function rS(e) {
  return new nf(e);
}
function lf(e) {
  this._context = e;
}
lf.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0;
  },
  lineEnd: function() {
    (this._line || this._line !== 0 && this._point === 3) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1;
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3;
        var r = (this._x0 + 4 * this._x1 + e) / 6, i = (this._y0 + 4 * this._y1 + t) / 6;
        this._line ? this._context.lineTo(r, i) : this._context.moveTo(r, i);
        break;
      case 3:
        this._point = 4;
      default:
        Ra(this, e, t);
    }
    this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
  }
};
function iS(e) {
  return new lf(e);
}
function hf(e, t) {
  this._basis = new cs(e), this._beta = t;
}
hf.prototype = {
  lineStart: function() {
    this._x = [], this._y = [], this._basis.lineStart();
  },
  lineEnd: function() {
    var e = this._x, t = this._y, r = e.length - 1;
    if (r > 0)
      for (var i = e[0], o = t[0], a = e[r] - i, s = t[r] - o, n = -1, h; ++n <= r; )
        h = n / r, this._basis.point(this._beta * e[n] + (1 - this._beta) * (i + h * a), this._beta * t[n] + (1 - this._beta) * (o + h * s));
    this._x = this._y = null, this._basis.lineEnd();
  },
  point: function(e, t) {
    this._x.push(+e), this._y.push(+t);
  }
};
var oS = (function e(t) {
  function r(i) {
    return t === 1 ? new cs(i) : new hf(i, t);
  }
  return r.beta = function(i) {
    return e(+i);
  }, r;
})(0.85);
function Wa(e, t, r) {
  e._context.bezierCurveTo(e._x1 + e._k * (e._x2 - e._x0), e._y1 + e._k * (e._y2 - e._y0), e._x2 + e._k * (e._x1 - t), e._y2 + e._k * (e._y1 - r), e._x2, e._y2);
}
function uh(e, t) {
  this._context = e, this._k = (1 - t) / 6;
}
uh.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 2:
        this._context.lineTo(this._x2, this._y2);
        break;
      case 3:
        Wa(this, this._x1, this._y1);
    }
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
        break;
      case 1:
        this._point = 2, this._x1 = e, this._y1 = t;
        break;
      case 2:
        this._point = 3;
      default:
        Wa(this, e, t);
    }
    this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
  }
};
var cf = (function e(t) {
  function r(i) {
    return new uh(i, t);
  }
  return r.tension = function(i) {
    return e(+i);
  }, r;
})(0);
function ph(e, t) {
  this._context = e, this._k = (1 - t) / 6;
}
ph.prototype = {
  areaStart: Wr,
  areaEnd: Wr,
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._x5 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = this._y5 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 1:
        this._context.moveTo(this._x3, this._y3), this._context.closePath();
        break;
      case 2:
        this._context.lineTo(this._x3, this._y3), this._context.closePath();
        break;
      case 3:
        this.point(this._x3, this._y3), this.point(this._x4, this._y4), this.point(this._x5, this._y5);
    }
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._x3 = e, this._y3 = t;
        break;
      case 1:
        this._point = 2, this._context.moveTo(this._x4 = e, this._y4 = t);
        break;
      case 2:
        this._point = 3, this._x5 = e, this._y5 = t;
        break;
      default:
        Wa(this, e, t);
    }
    this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
  }
};
var aS = (function e(t) {
  function r(i) {
    return new ph(i, t);
  }
  return r.tension = function(i) {
    return e(+i);
  }, r;
})(0);
function gh(e, t) {
  this._context = e, this._k = (1 - t) / 6;
}
gh.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._point = 0;
  },
  lineEnd: function() {
    (this._line || this._line !== 0 && this._point === 3) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1;
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3, this._line ? this._context.lineTo(this._x2, this._y2) : this._context.moveTo(this._x2, this._y2);
        break;
      case 3:
        this._point = 4;
      default:
        Wa(this, e, t);
    }
    this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
  }
};
var sS = (function e(t) {
  function r(i) {
    return new gh(i, t);
  }
  return r.tension = function(i) {
    return e(+i);
  }, r;
})(0);
function fh(e, t, r) {
  var i = e._x1, o = e._y1, a = e._x2, s = e._y2;
  if (e._l01_a > 1e-12) {
    var n = 2 * e._l01_2a + 3 * e._l01_a * e._l12_a + e._l12_2a, h = 3 * e._l01_a * (e._l01_a + e._l12_a);
    i = (i * n - e._x0 * e._l12_2a + e._x2 * e._l01_2a) / h, o = (o * n - e._y0 * e._l12_2a + e._y2 * e._l01_2a) / h;
  }
  if (e._l23_a > 1e-12) {
    var c = 2 * e._l23_2a + 3 * e._l23_a * e._l12_a + e._l12_2a, l = 3 * e._l23_a * (e._l23_a + e._l12_a);
    a = (a * c + e._x1 * e._l23_2a - t * e._l12_2a) / l, s = (s * c + e._y1 * e._l23_2a - r * e._l12_2a) / l;
  }
  e._context.bezierCurveTo(i, o, a, s, e._x2, e._y2);
}
function df(e, t) {
  this._context = e, this._alpha = t;
}
df.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 2:
        this._context.lineTo(this._x2, this._y2);
        break;
      case 3:
        this.point(this._x2, this._y2);
    }
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    if (e = +e, t = +t, this._point) {
      var r = this._x2 - e, i = this._y2 - t;
      this._l23_a = Math.sqrt(this._l23_2a = Math.pow(r * r + i * i, this._alpha));
    }
    switch (this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3;
      default:
        fh(this, e, t);
    }
    this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
  }
};
var uf = (function e(t) {
  function r(i) {
    return t ? new df(i, t) : new uh(i, 0);
  }
  return r.alpha = function(i) {
    return e(+i);
  }, r;
})(0.5);
function pf(e, t) {
  this._context = e, this._alpha = t;
}
pf.prototype = {
  areaStart: Wr,
  areaEnd: Wr,
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._x5 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = this._y5 = NaN, this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 1:
        this._context.moveTo(this._x3, this._y3), this._context.closePath();
        break;
      case 2:
        this._context.lineTo(this._x3, this._y3), this._context.closePath();
        break;
      case 3:
        this.point(this._x3, this._y3), this.point(this._x4, this._y4), this.point(this._x5, this._y5);
    }
  },
  point: function(e, t) {
    if (e = +e, t = +t, this._point) {
      var r = this._x2 - e, i = this._y2 - t;
      this._l23_a = Math.sqrt(this._l23_2a = Math.pow(r * r + i * i, this._alpha));
    }
    switch (this._point) {
      case 0:
        this._point = 1, this._x3 = e, this._y3 = t;
        break;
      case 1:
        this._point = 2, this._context.moveTo(this._x4 = e, this._y4 = t);
        break;
      case 2:
        this._point = 3, this._x5 = e, this._y5 = t;
        break;
      default:
        fh(this, e, t);
    }
    this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
  }
};
var nS = (function e(t) {
  function r(i) {
    return t ? new pf(i, t) : new ph(i, 0);
  }
  return r.alpha = function(i) {
    return e(+i);
  }, r;
})(0.5);
function gf(e, t) {
  this._context = e, this._alpha = t;
}
gf.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
  },
  lineEnd: function() {
    (this._line || this._line !== 0 && this._point === 3) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    if (e = +e, t = +t, this._point) {
      var r = this._x2 - e, i = this._y2 - t;
      this._l23_a = Math.sqrt(this._l23_2a = Math.pow(r * r + i * i, this._alpha));
    }
    switch (this._point) {
      case 0:
        this._point = 1;
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3, this._line ? this._context.lineTo(this._x2, this._y2) : this._context.moveTo(this._x2, this._y2);
        break;
      case 3:
        this._point = 4;
      default:
        fh(this, e, t);
    }
    this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
  }
};
var lS = (function e(t) {
  function r(i) {
    return t ? new gf(i, t) : new gh(i, 0);
  }
  return r.alpha = function(i) {
    return e(+i);
  }, r;
})(0.5);
function ff(e) {
  this._context = e;
}
ff.prototype = {
  areaStart: Wr,
  areaEnd: Wr,
  lineStart: function() {
    this._point = 0;
  },
  lineEnd: function() {
    this._point && this._context.closePath();
  },
  point: function(e, t) {
    e = +e, t = +t, this._point ? this._context.lineTo(e, t) : (this._point = 1, this._context.moveTo(e, t));
  }
};
function hS(e) {
  return new ff(e);
}
function qd(e) {
  return e < 0 ? -1 : 1;
}
function Pd(e, t, r) {
  var i = e._x1 - e._x0, o = t - e._x1, a = (e._y1 - e._y0) / (i || o < 0 && -0), s = (r - e._y1) / (o || i < 0 && -0), n = (a * o + s * i) / (i + o);
  return (qd(a) + qd(s)) * Math.min(Math.abs(a), Math.abs(s), 0.5 * Math.abs(n)) || 0;
}
function zd(e, t) {
  var r = e._x1 - e._x0;
  return r ? (3 * (e._y1 - e._y0) / r - t) / 2 : t;
}
function Sn(e, t, r) {
  var i = e._x0, o = e._y0, a = e._x1, s = e._y1, n = (a - i) / 3;
  e._context.bezierCurveTo(i + n, o + n * t, a - n, s - n * r, a, s);
}
function ja(e) {
  this._context = e;
}
ja.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 2:
        this._context.lineTo(this._x1, this._y1);
        break;
      case 3:
        Sn(this, this._t0, zd(this, this._t0));
    }
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    var r = NaN;
    if (e = +e, t = +t, !(e === this._x1 && t === this._y1)) {
      switch (this._point) {
        case 0:
          this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
          break;
        case 1:
          this._point = 2;
          break;
        case 2:
          this._point = 3, Sn(this, zd(this, r = Pd(this, e, t)), r);
          break;
        default:
          Sn(this, this._t0, r = Pd(this, e, t));
      }
      this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t, this._t0 = r;
    }
  }
};
function yf(e) {
  this._context = new mf(e);
}
(yf.prototype = Object.create(ja.prototype)).point = function(e, t) {
  ja.prototype.point.call(this, t, e);
};
function mf(e) {
  this._context = e;
}
mf.prototype = {
  moveTo: function(e, t) {
    this._context.moveTo(t, e);
  },
  closePath: function() {
    this._context.closePath();
  },
  lineTo: function(e, t) {
    this._context.lineTo(t, e);
  },
  bezierCurveTo: function(e, t, r, i, o, a) {
    this._context.bezierCurveTo(t, e, i, r, a, o);
  }
};
function xf(e) {
  return new ja(e);
}
function Cf(e) {
  return new yf(e);
}
function bf(e) {
  this._context = e;
}
bf.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x = [], this._y = [];
  },
  lineEnd: function() {
    var e = this._x, t = this._y, r = e.length;
    if (r)
      if (this._line ? this._context.lineTo(e[0], t[0]) : this._context.moveTo(e[0], t[0]), r === 2) this._context.lineTo(e[1], t[1]);
      else
        for (var i = Nd(e), o = Nd(t), a = 0, s = 1; s < r; ++a, ++s) this._context.bezierCurveTo(i[0][a], o[0][a], i[1][a], o[1][a], e[s], t[s]);
    (this._line || this._line !== 0 && r === 1) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null;
  },
  point: function(e, t) {
    this._x.push(+e), this._y.push(+t);
  }
};
function Nd(e) {
  var t, r = e.length - 1, i, o = new Array(r), a = new Array(r), s = new Array(r);
  for (o[0] = 0, a[0] = 2, s[0] = e[0] + 2 * e[1], t = 1; t < r - 1; ++t) o[t] = 1, a[t] = 4, s[t] = 4 * e[t] + 2 * e[t + 1];
  for (o[r - 1] = 2, a[r - 1] = 7, s[r - 1] = 8 * e[r - 1] + e[r], t = 1; t < r; ++t) i = o[t] / a[t - 1], a[t] -= i, s[t] -= i * s[t - 1];
  for (o[r - 1] = s[r - 1] / a[r - 1], t = r - 2; t >= 0; --t) o[t] = (s[t] - o[t + 1]) / a[t];
  for (a[r - 1] = (e[r] + o[r - 1]) / 2, t = 0; t < r - 1; ++t) a[t] = 2 * e[t + 1] - o[t + 1];
  return [o, a];
}
function kf(e) {
  return new bf(e);
}
function ds(e, t) {
  this._context = e, this._t = t;
}
ds.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x = this._y = NaN, this._point = 0;
  },
  lineEnd: function() {
    0 < this._t && this._t < 1 && this._point === 2 && this._context.lineTo(this._x, this._y), (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line >= 0 && (this._t = 1 - this._t, this._line = 1 - this._line);
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
        break;
      case 1:
        this._point = 2;
      default:
        if (this._t <= 0)
          this._context.lineTo(this._x, t), this._context.lineTo(e, t);
        else {
          var r = this._x * (1 - this._t) + e * this._t;
          this._context.lineTo(r, this._y), this._context.lineTo(r, t);
        }
    }
    this._x = e, this._y = t;
  }
};
function wf(e) {
  return new ds(e, 0.5);
}
function Sf(e) {
  return new ds(e, 0);
}
function Tf(e) {
  return new ds(e, 1);
}
function cS(e) {
  return Number.isSafeInteger(e) && e >= 0;
}
function Bf(e) {
  return e != null && typeof e != "function" && cS(e.length);
}
function dS(e) {
  return e === "__proto__";
}
function yh(e) {
  return e == null || typeof e != "object" && typeof e != "function";
}
function $f(e) {
  return Object.getOwnPropertySymbols(e).filter((t) => Object.prototype.propertyIsEnumerable.call(e, t));
}
function mh(e) {
  return e == null ? e === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(e);
}
var uS = "[object RegExp]", vf = "[object String]", _f = "[object Number]", Lf = "[object Boolean]", Ff = "[object Arguments]", pS = "[object Symbol]", gS = "[object Date]", fS = "[object Map]", yS = "[object Set]", mS = "[object Array]", xS = "[object ArrayBuffer]", CS = "[object Object]", bS = "[object DataView]", kS = "[object Uint8Array]", wS = "[object Uint8ClampedArray]", SS = "[object Uint16Array]", TS = "[object Uint32Array]", BS = "[object Int8Array]", $S = "[object Int16Array]", vS = "[object Int32Array]", _S = "[object Float32Array]", LS = "[object Float64Array]", Rd = typeof globalThis == "object" && globalThis || typeof window == "object" && window || typeof self == "object" && self || typeof global == "object" && global || /* @__PURE__ */ (function() {
  return this;
})() || Function("return this")();
function xh(e) {
  return typeof Rd.Buffer < "u" && Rd.Buffer.isBuffer(e);
}
function Ch(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function FS(e, t) {
  return vi(e, void 0, e, /* @__PURE__ */ new Map(), t);
}
function vi(e, t, r, i = /* @__PURE__ */ new Map(), o = void 0) {
  const a = o?.(e, t, r, i);
  if (a !== void 0) return a;
  if (yh(e)) return e;
  if (i.has(e)) return i.get(e);
  if (Array.isArray(e)) {
    const s = new Array(e.length);
    i.set(e, s);
    for (let n = 0; n < e.length; n++) s[n] = vi(e[n], n, r, i, o);
    return Object.hasOwn(e, "index") && (s.index = e.index), Object.hasOwn(e, "input") && (s.input = e.input), s;
  }
  if (e instanceof Date) return new Date(e.getTime());
  if (e instanceof RegExp) {
    const s = new RegExp(e.source, e.flags);
    return s.lastIndex = e.lastIndex, s;
  }
  if (e instanceof Map) {
    const s = /* @__PURE__ */ new Map();
    i.set(e, s);
    for (const [n, h] of e) s.set(n, vi(h, n, r, i, o));
    return s;
  }
  if (e instanceof Set) {
    const s = /* @__PURE__ */ new Set();
    i.set(e, s);
    for (const n of e) s.add(vi(n, void 0, r, i, o));
    return s;
  }
  if (xh(e)) return e.subarray();
  if (Ch(e)) {
    const s = new (Object.getPrototypeOf(e)).constructor(e.length);
    i.set(e, s);
    for (let n = 0; n < e.length; n++) s[n] = vi(e[n], n, r, i, o);
    return s;
  }
  if (e instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && e instanceof SharedArrayBuffer) return e.slice(0);
  if (e instanceof DataView) {
    const s = new DataView(e.buffer.slice(0), e.byteOffset, e.byteLength);
    return i.set(e, s), je(s, e, r, i, o), s;
  }
  if (typeof File < "u" && e instanceof File) {
    const s = new File([e], e.name, { type: e.type });
    return i.set(e, s), je(s, e, r, i, o), s;
  }
  if (typeof Blob < "u" && e instanceof Blob) {
    const s = new Blob([e], { type: e.type });
    return i.set(e, s), je(s, e, r, i, o), s;
  }
  if (e instanceof Error) {
    const s = structuredClone(e);
    return i.set(e, s), s.message = e.message, s.name = e.name, s.stack = e.stack, s.cause = e.cause, s.constructor = e.constructor, je(s, e, r, i, o), s;
  }
  if (e instanceof Boolean) {
    const s = new Boolean(e.valueOf());
    return i.set(e, s), je(s, e, r, i, o), s;
  }
  if (e instanceof Number) {
    const s = new Number(e.valueOf());
    return i.set(e, s), je(s, e, r, i, o), s;
  }
  if (e instanceof String) {
    const s = new String(e.valueOf());
    return i.set(e, s), je(s, e, r, i, o), s;
  }
  if (typeof e == "object" && MS(e)) {
    const s = Object.create(Object.getPrototypeOf(e));
    return i.set(e, s), je(s, e, r, i, o), s;
  }
  return e;
}
function je(e, t, r = e, i, o) {
  const a = [...Object.keys(t), ...$f(t)];
  for (let s = 0; s < a.length; s++) {
    const n = a[s], h = Object.getOwnPropertyDescriptor(e, n);
    (h == null || h.writable) && (e[n] = vi(t[n], n, r, i, o));
  }
}
function MS(e) {
  switch (mh(e)) {
    case Ff:
    case mS:
    case xS:
    case bS:
    case Lf:
    case gS:
    case _S:
    case LS:
    case BS:
    case $S:
    case vS:
    case fS:
    case _f:
    case CS:
    case uS:
    case yS:
    case vf:
    case pS:
    case kS:
    case wS:
    case SS:
    case TS:
      return !0;
    default:
      return !1;
  }
}
function AS(e, t) {
  return FS(e, (r, i, o, a) => {
    if (typeof e == "object") {
      if (mh(e) === "[object Object]" && typeof e.constructor != "function") {
        const s = {};
        return a.set(e, s), je(s, e, o, a), s;
      }
      switch (Object.prototype.toString.call(e)) {
        case _f:
        case vf:
        case Lf: {
          const s = new e.constructor(e?.valueOf());
          return je(s, e), s;
        }
        case Ff: {
          const s = {};
          return je(s, e), s.length = e.length, s[Symbol.iterator] = e[Symbol.iterator], s;
        }
        default:
          return;
      }
    }
  });
}
function Wd(e) {
  return AS(e);
}
function rl(e) {
  return e !== null && typeof e == "object" && mh(e) === "[object Arguments]";
}
function il(e) {
  return typeof e == "object" && e !== null;
}
function ES(e) {
  return il(e) && Bf(e);
}
function zo(e, t) {
  if (typeof e != "function" || t != null && typeof t != "function") throw new TypeError("Expected a function");
  const r = function(...i) {
    const o = t ? t.apply(this, i) : i[0], a = r.cache;
    if (a.has(o)) return a.get(o);
    const s = e.apply(this, i);
    return r.cache = a.set(o, s) || a, s;
  };
  return r.cache = new (zo.Cache || Map)(), r;
}
zo.Cache = Map;
function OS() {
}
function ka(e) {
  return Ch(e);
}
function Tn(e) {
  if (typeof e != "object" || e == null) return !1;
  if (Object.getPrototypeOf(e) === null) return !0;
  if (Object.prototype.toString.call(e) !== "[object Object]") {
    const r = e[Symbol.toStringTag];
    return r == null || !Object.getOwnPropertyDescriptor(e, Symbol.toStringTag)?.writable ? !1 : e.toString() === `[object ${r}]`;
  }
  let t = e;
  for (; Object.getPrototypeOf(t) !== null; ) t = Object.getPrototypeOf(t);
  return Object.getPrototypeOf(e) === t;
}
function IS(e) {
  if (yh(e)) return e;
  if (Array.isArray(e) || Ch(e) || e instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && e instanceof SharedArrayBuffer) return e.slice(0);
  const t = Object.getPrototypeOf(e);
  if (t == null) return Object.assign(Object.create(t), e);
  const r = t.constructor;
  if (e instanceof Date || e instanceof Map || e instanceof Set) return new r(e);
  if (e instanceof RegExp) {
    const i = new r(e);
    return i.lastIndex = e.lastIndex, i;
  }
  if (e instanceof DataView) return new r(e.buffer.slice(0));
  if (e instanceof Error) {
    let i;
    return e instanceof AggregateError ? i = new r(e.errors, e.message, { cause: e.cause }) : i = new r(e.message, { cause: e.cause }), i.stack = e.stack, Object.assign(i, e), i;
  }
  if (typeof File < "u" && e instanceof File) return new r([e], e.name, {
    type: e.type,
    lastModified: e.lastModified
  });
  if (typeof e == "object") {
    const i = Object.create(t);
    return Object.assign(i, e);
  }
  return e;
}
function DS(e, ...t) {
  const r = t.slice(0, -1), i = t[t.length - 1];
  let o = e;
  for (let a = 0; a < r.length; a++) {
    const s = r[a];
    o = ol(o, s, i, /* @__PURE__ */ new Map());
  }
  return o;
}
function ol(e, t, r, i) {
  if (yh(e) && (e = Object(e)), t == null || typeof t != "object") return e;
  if (i.has(t)) return IS(i.get(t));
  if (i.set(t, e), Array.isArray(t)) {
    t = t.slice();
    for (let a = 0; a < t.length; a++) t[a] = t[a] ?? void 0;
  }
  const o = [...Object.keys(t), ...$f(t)];
  for (let a = 0; a < o.length; a++) {
    const s = o[a];
    if (dS(s)) continue;
    let n = t[s], h = e[s];
    if (rl(n) && (n = { ...n }), rl(h) && (h = { ...h }), xh(n) && (n = Wd(n)), Array.isArray(n))
      if (Array.isArray(h)) {
        const l = [], d = Reflect.ownKeys(h);
        for (let u = 0; u < d.length; u++) {
          const g = d[u];
          l[g] = h[g];
        }
        h = l;
      } else if (ES(h)) {
        const l = [];
        for (let d = 0; d < h.length; d++) l[d] = h[d];
        h = l;
      } else h = [];
    const c = r(h, n, s, e, t, i);
    c !== void 0 ? e[s] = c : Array.isArray(n) || il(h) && il(n) && (Tn(h) || Tn(n) || ka(h) || ka(n)) ? e[s] = ol(h, n, r, i) : h == null && Tn(n) ? e[s] = ol({}, n, r, i) : h == null && ka(n) ? e[s] = Wd(n) : (h === void 0 || n !== void 0) && (e[s] = n);
  }
  return e;
}
function qS(e, ...t) {
  return DS(e, ...t, OS);
}
var PS = eS(), Bn, zS = {
  curveBasis: el,
  curveBasisClosed: rS,
  curveBasisOpen: iS,
  curveBumpX: af,
  curveBumpY: sf,
  curveBundle: oS,
  curveCardinalClosed: aS,
  curveCardinalOpen: sS,
  curveCardinal: cf,
  curveCatmullRomClosed: nS,
  curveCatmullRomOpen: lS,
  curveCatmullRom: uf,
  curveLinear: So,
  curveLinearClosed: hS,
  curveMonotoneX: xf,
  curveMonotoneY: Cf,
  curveNatural: kf,
  curveStep: wf,
  curveStepAfter: Tf,
  curveStepBefore: Sf
}, NS = /\s*(?:(\w+)(?=:):|(\w+))\s*(?:(\w+)|((?:(?!}%{2}).|\r?\n)*))?\s*(?:}%{2})?/gi, RS = /* @__PURE__ */ p(function(e, t) {
  const r = Mf(e, /(?:init\b)|(?:initialize\b)/);
  let i = {};
  if (Array.isArray(r)) {
    const s = r.map((n) => n.args);
    Eg(s), i = ie(i, [...s]);
  } else i = r.args;
  if (!i) return;
  let o = ls(e, t);
  const a = "config";
  return i[a] !== void 0 && (o === "flowchart-v2" && (o = "flowchart"), i[o] = i[a], delete i[a]), i;
}, "detectInit"), Mf = /* @__PURE__ */ p(function(e, t = null) {
  try {
    const r = new RegExp(`[%]{2}(?![{]${NS.source})(?=[}][%]{2}).*
`, "ig");
    e = e.trim().replace(r, "").replace(/'/gm, '"'), et.debug(`Detecting diagram directive${t !== null ? " type:" + t : ""} based on the text:${e}`);
    let i;
    const o = [];
    for (; (i = bo.exec(e)) !== null; )
      if (i.index === bo.lastIndex && bo.lastIndex++, i && !t || t && i[1]?.match(t) || t && i[2]?.match(t)) {
        const a = i[1] ? i[1] : i[2], s = i[3] ? i[3].trim() : i[4] ? JSON.parse(i[4].trim()) : null;
        o.push({
          type: a,
          args: s
        });
      }
    return o.length === 0 ? {
      type: e,
      args: null
    } : o.length === 1 ? o[0] : o;
  } catch (r) {
    return et.error(`ERROR: ${r.message} - Unable to parse directive type: '${t}' based on the text: '${e}'`), {
      type: void 0,
      args: null
    };
  }
}, "detectDirective"), WS = /* @__PURE__ */ p(function(e) {
  return e.replace(bo, "");
}, "removeDirectives"), jS = /* @__PURE__ */ p(function(e, t) {
  for (const [r, i] of t.entries()) if (i.match(e)) return r;
  return -1;
}, "isSubstringInArray");
function bh(e, t) {
  return e ? zS[`curve${e.charAt(0).toUpperCase() + e.slice(1)}`] ?? t : t;
}
p(bh, "interpolateToCurve");
function Af(e, t) {
  const r = e.trim();
  if (r)
    return t.securityLevel !== "loose" ? (0, PS.sanitizeUrl)(r) : r;
}
p(Af, "formatUrl");
var HS = /* @__PURE__ */ p((e, ...t) => {
  const r = e.split("."), i = r.length - 1, o = r[i];
  let a = window;
  for (let s = 0; s < i; s++)
    if (a = a[r[s]], !a) {
      et.error(`Function name: ${e} not found in window`);
      return;
    }
  a[o](...t);
}, "runFunc");
function kh(e, t) {
  return !e || !t ? 0 : Math.sqrt(Math.pow(t.x - e.x, 2) + Math.pow(t.y - e.y, 2));
}
p(kh, "distance");
function Ef(e) {
  let t, r = 0;
  return e.forEach((i) => {
    r += kh(i, t), t = i;
  }), wh(e, r / 2);
}
p(Ef, "traverseEdge");
function Of(e) {
  return e.length === 1 ? e[0] : Ef(e);
}
p(Of, "calcLabelPosition");
var jd = /* @__PURE__ */ p((e, t = 2) => {
  const r = Math.pow(10, t);
  return Math.round(e * r) / r;
}, "roundNumber"), wh = /* @__PURE__ */ p((e, t) => {
  let r, i = t;
  for (const o of e) {
    if (r) {
      const a = kh(o, r);
      if (a === 0) return r;
      if (a < i) i -= a;
      else {
        const s = i / a;
        if (s <= 0) return r;
        if (s >= 1) return {
          x: o.x,
          y: o.y
        };
        if (s > 0 && s < 1) return {
          x: jd((1 - s) * r.x + s * o.x, 5),
          y: jd((1 - s) * r.y + s * o.y, 5)
        };
      }
    }
    r = o;
  }
  throw new Error("Could not find a suitable point for the given distance");
}, "calculatePoint"), YS = /* @__PURE__ */ p((e, t, r) => {
  et.info(`our points ${JSON.stringify(t)}`), t[0] !== r && (t = t.reverse());
  const i = wh(t, 25), o = e ? 10 : 5, a = Math.atan2(t[0].y - i.y, t[0].x - i.x), s = {
    x: 0,
    y: 0
  };
  return s.x = Math.sin(a) * o + (t[0].x + i.x) / 2, s.y = -Math.cos(a) * o + (t[0].y + i.y) / 2, s;
}, "calcCardinalityPosition");
function If(e, t, r) {
  const i = structuredClone(r);
  et.info("our points", i), t !== "start_left" && t !== "start_right" && i.reverse();
  const o = wh(i, 25 + e), a = 10 + e * 0.5, s = Math.atan2(i[0].y - o.y, i[0].x - o.x), n = {
    x: 0,
    y: 0
  };
  return t === "start_left" ? (n.x = Math.sin(s + Math.PI) * a + (i[0].x + o.x) / 2, n.y = -Math.cos(s + Math.PI) * a + (i[0].y + o.y) / 2) : t === "end_right" ? (n.x = Math.sin(s - Math.PI) * a + (i[0].x + o.x) / 2, n.y = -Math.cos(s - Math.PI) * a + (i[0].y + o.y) / 2) : (n.x = Math.sin(s) * a + (i[0].x + o.x) / 2, n.y = -Math.cos(s) * a + (i[0].y + o.y) / 2), n;
}
p(If, "calcTerminalLabelPosition");
function Df(e) {
  let t = "", r = "";
  for (const i of e) i !== void 0 && (i.startsWith("color:") || i.startsWith("text-align:") ? r = r + i + ";" : t = t + i + ";");
  return {
    style: t,
    labelStyle: r
  };
}
p(Df, "getStylesFromArray");
var Hd = 0, US = /* @__PURE__ */ p(() => (Hd++, "id-" + Math.random().toString(36).substr(2, 12) + "-" + Hd), "generateId");
function qf(e) {
  let t = "";
  const r = "0123456789abcdef";
  for (let i = 0; i < e; i++) t += r.charAt(Math.floor(Math.random() * 16));
  return t;
}
p(qf, "makeRandomHex");
var GS = /* @__PURE__ */ p((e) => qf(e.length), "random"), VS = /* @__PURE__ */ p(function() {
  return {
    x: 0,
    y: 0,
    fill: void 0,
    anchor: "start",
    style: "#666",
    width: 100,
    height: 100,
    textMargin: 0,
    rx: 0,
    ry: 0,
    valign: void 0,
    text: ""
  };
}, "getTextObj"), XS = /* @__PURE__ */ p(function(e, t) {
  const r = t.text.replace(Po.lineBreakRegex, " "), [, i] = us(t.fontSize), o = e.append("text");
  o.attr("x", t.x), o.attr("y", t.y), o.style("text-anchor", t.anchor), o.style("font-family", t.fontFamily), o.style("font-size", i), o.style("font-weight", t.fontWeight), o.attr("fill", t.fill), t.class !== void 0 && o.attr("class", t.class);
  const a = o.append("tspan");
  return a.attr("x", t.x + t.textMargin * 2), a.attr("fill", t.fill), a.text(r), o;
}, "drawSimpleText"), ZS = zo((e, t, r) => {
  if (!e || (r = Object.assign({
    fontSize: 12,
    fontWeight: 400,
    fontFamily: "Arial",
    joinWith: "<br/>"
  }, r), Po.hasBreaks(e))) return e;
  const i = e.split(" ").filter(Boolean), o = [];
  let a = "";
  return i.forEach((s, n) => {
    const h = _r(`${s} `, r), c = _r(a, r);
    if (h > t) {
      const { hyphenatedStrings: l, remainingWord: d } = QS(s, t, "-", r);
      o.push(a, ...l), a = d;
    } else c + h >= t ? (o.push(a), a = s) : a = [a, s].filter(Boolean).join(" ");
    n + 1 === i.length && o.push(a);
  }), o.filter((s) => s !== "").join(r.joinWith);
}, (e, t, r) => `${e}${t}${r.fontSize}${r.fontWeight}${r.fontFamily}${r.joinWith}`), QS = zo((e, t, r = "-", i) => {
  i = Object.assign({
    fontSize: 12,
    fontWeight: 400,
    fontFamily: "Arial",
    margin: 0
  }, i);
  const o = [...e], a = [];
  let s = "";
  return o.forEach((n, h) => {
    const c = `${s}${n}`;
    if (_r(c, i) >= t) {
      const l = h + 1, d = o.length === l, u = `${c}${r}`;
      a.push(d ? c : u), s = "";
    } else s = c;
  }), {
    hyphenatedStrings: a,
    remainingWord: s
  };
}, (e, t, r = "-", i) => `${e}${t}${r}${i.fontSize}${i.fontWeight}${i.fontFamily}`);
function Pf(e, t) {
  return Sh(e, t).height;
}
p(Pf, "calculateTextHeight");
function _r(e, t) {
  return Sh(e, t).width;
}
p(_r, "calculateTextWidth");
var Sh = zo((e, t) => {
  const { fontSize: r = 12, fontFamily: i = "Arial", fontWeight: o = 400 } = t;
  if (!e) return {
    width: 0,
    height: 0
  };
  const [, a] = us(r), s = ["sans-serif", i], n = e.split(Po.lineBreakRegex), h = [], c = Ot("body");
  if (!c.remove) return {
    width: 0,
    height: 0,
    lineHeight: 0
  };
  const l = c.append("svg");
  for (const d of s) {
    let u = 0;
    const g = {
      width: 0,
      height: 0,
      lineHeight: 0
    };
    for (const y of n) {
      const m = VS();
      m.text = y || "​";
      const x = XS(l, m).style("font-size", a).style("font-weight", o).style("font-family", d), C = (x._groups || x)[0][0].getBBox();
      if (C.width === 0 && C.height === 0) throw new Error("svg element not in render tree");
      g.width = Math.round(Math.max(g.width, C.width)), u = Math.round(C.height), g.height += u, g.lineHeight = Math.round(Math.max(g.lineHeight, u));
    }
    h.push(g);
  }
  return l.remove(), h[isNaN(h[1].height) || isNaN(h[1].width) || isNaN(h[1].lineHeight) || h[0].height > h[1].height && h[0].width > h[1].width && h[0].lineHeight > h[1].lineHeight ? 0 : 1];
}, (e, t) => `${e}${t.fontSize}${t.fontWeight}${t.fontFamily}`), KS = (Bn = class {
  constructor(e = !1, t) {
    this.count = 0, this.count = t ? t.length : 0, this.next = e ? () => this.count++ : () => Date.now();
  }
}, p(Bn, "InitIDGenerator"), Bn), sa, JS = /* @__PURE__ */ p(function(e) {
  return sa = sa || document.createElement("div"), e = escape(e).replace(/%26/g, "&").replace(/%23/g, "#").replace(/%3B/g, ";"), sa.innerHTML = e, unescape(sa.textContent);
}, "entityDecode");
function Th(e) {
  return "str" in e;
}
p(Th, "isDetailedError");
function zf(e) {
  return e instanceof Error ? e.message : String(e);
}
p(zf, "getErrorMessage");
var tT = /* @__PURE__ */ p((e, t, r, i) => {
  if (!i) return;
  const o = e.node()?.getBBox();
  o && e.append("text").text(i).attr("text-anchor", "middle").attr("x", o.x + o.width / 2).attr("y", -r).attr("class", t);
}, "insertTitle"), us = /* @__PURE__ */ p((e) => {
  if (typeof e == "number") return [e, e + "px"];
  const t = parseInt(e ?? "", 10);
  return Number.isNaN(t) ? [void 0, void 0] : e === String(t) ? [t, e + "px"] : [t, e];
}, "parseFontSize");
function Bh(e, t) {
  return qS({}, e, t);
}
p(Bh, "cleanAndMerge");
var Me = {
  assignWithDepth: ie,
  wrapLabel: ZS,
  calculateTextHeight: Pf,
  calculateTextWidth: _r,
  calculateTextDimensions: Sh,
  cleanAndMerge: Bh,
  detectInit: RS,
  detectDirective: Mf,
  isSubstringInArray: jS,
  interpolateToCurve: bh,
  calcLabelPosition: Of,
  calcCardinalityPosition: YS,
  calcTerminalLabelPosition: If,
  formatUrl: Af,
  getStylesFromArray: Df,
  generateId: US,
  random: GS,
  runFunc: HS,
  entityDecode: JS,
  insertTitle: tT,
  isLabelCoordinateInPath: Nf,
  parseFontSize: us,
  InitIDGenerator: KS
}, eT = /* @__PURE__ */ p(function(e) {
  let t = e;
  return t = t.replace(/style.*:\S*#.*;/g, function(r) {
    return r.substring(0, r.length - 1);
  }), t = t.replace(/classDef.*:\S*#.*;/g, function(r) {
    return r.substring(0, r.length - 1);
  }), t = t.replace(/#\w+;/g, function(r) {
    const i = r.substring(1, r.length - 1);
    return /^\+?\d+$/.test(i) ? "ﬂ°°" + i + "¶ß" : "ﬂ°" + i + "¶ß";
  }), t;
}, "encodeEntities"), jr = /* @__PURE__ */ p(function(e) {
  return e.replace(/ﬂ°°/g, "&#").replace(/ﬂ°/g, "&").replace(/¶ß/g, ";");
}, "decodeEntities"), UL = /* @__PURE__ */ p((e, t, { counter: r = 0, prefix: i, suffix: o }, a) => a || `${i ? `${i}_` : ""}${e}_${t}_${r}${o ? `_${o}` : ""}`, "getEdgeId");
function ae(e) {
  return e ?? null;
}
p(ae, "handleUndefinedAttr");
function Nf(e, t) {
  const r = Math.round(e.x), i = Math.round(e.y), o = t.replace(/(\d+\.\d+)/g, (a) => Math.round(parseFloat(a)).toString());
  return o.includes(r.toString()) || o.includes(i.toString());
}
p(Nf, "isLabelCoordinateInPath");
function Ao(e) {
  "@babel/helpers - typeof";
  return Ao = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Ao(e);
}
function rT(e, t) {
  if (Ao(e) != "object" || !e) return e;
  var r;
  if (typeof Symbol < "u" && (r = e[Symbol.toPrimitive]) !== void 0) {
    var i = r.call(e, t);
    if (Ao(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function iT(e) {
  var t = rT(e, "string");
  return Ao(t) == "symbol" ? t : t + "";
}
function Ht(e, t, r) {
  return (t = iT(t)) in e ? Object.defineProperty(e, t, {
    value: r,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = r, e;
}
var na;
function $h() {
  return {
    async: !1,
    breaks: !1,
    extensions: null,
    gfm: !0,
    hooks: null,
    pedantic: !1,
    renderer: null,
    silent: !1,
    tokenizer: null,
    walkTokens: null
  };
}
var ui = $h();
function Rf(e) {
  ui = e;
}
var To = { exec: () => null };
function Wt(e, t = "") {
  let r = typeof e == "string" ? e : e.source, i = {
    replace: (o, a) => {
      let s = typeof a == "string" ? a : a.source;
      return s = s.replace(we.caret, "$1"), r = r.replace(o, s), i;
    },
    getRegex: () => new RegExp(r, t)
  };
  return i;
}
var we = {
  codeRemoveIndent: /^(?: {1,4}| {0,3}\t)/gm,
  outputLinkReplace: /\\([\[\]])/g,
  indentCodeCompensation: /^(\s+)(?:```)/,
  beginningSpace: /^\s+/,
  endingHash: /#$/,
  startingSpaceChar: /^ /,
  endingSpaceChar: / $/,
  nonSpaceChar: /[^ ]/,
  newLineCharGlobal: /\n/g,
  tabCharGlobal: /\t/g,
  multipleSpaceGlobal: /\s+/g,
  blankLine: /^[ \t]*$/,
  doubleBlankLine: /\n[ \t]*\n[ \t]*$/,
  blockquoteStart: /^ {0,3}>/,
  blockquoteSetextReplace: /\n {0,3}((?:=+|-+) *)(?=\n|$)/g,
  blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm,
  listReplaceTabs: /^\t+/,
  listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g,
  listIsTask: /^\[[ xX]\] /,
  listReplaceTask: /^\[[ xX]\] +/,
  anyLine: /\n.*\n/,
  hrefBrackets: /^<(.*)>$/,
  tableDelimiter: /[:|]/,
  tableAlignChars: /^\||\| *$/g,
  tableRowBlankLine: /\n[ \t]*$/,
  tableAlignRight: /^ *-+: *$/,
  tableAlignCenter: /^ *:-+: *$/,
  tableAlignLeft: /^ *:-+ *$/,
  startATag: /^<a /i,
  endATag: /^<\/a>/i,
  startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i,
  endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i,
  startAngleBracket: /^</,
  endAngleBracket: />$/,
  pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/,
  unicodeAlphaNumeric: /[\p{L}\p{N}]/u,
  escapeTest: /[&<>"']/,
  escapeReplace: /[&<>"']/g,
  escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,
  escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,
  unescapeTest: /&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/gi,
  caret: /(^|[^\[])\^/g,
  percentDecode: /%25/g,
  findPipe: /\|/g,
  splitPipe: / \|/,
  slashPipe: /\\\|/g,
  carriageReturn: /\r\n|\r/g,
  spaceLine: /^ +$/gm,
  notSpaceStart: /^\S*/,
  endingNewline: /\n$/,
  listItemRegex: (e) => new RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),
  nextBulletRegex: (e) => new RegExp(`^ {0,${Math.min(3, e - 1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),
  hrRegex: (e) => new RegExp(`^ {0,${Math.min(3, e - 1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),
  fencesBeginRegex: (e) => new RegExp(`^ {0,${Math.min(3, e - 1)}}(?:\`\`\`|~~~)`),
  headingBeginRegex: (e) => new RegExp(`^ {0,${Math.min(3, e - 1)}}#`),
  htmlBeginRegex: (e) => new RegExp(`^ {0,${Math.min(3, e - 1)}}<(?:[a-z].*>|!--)`, "i")
}, oT = /^(?:[ \t]*(?:\n|$))+/, aT = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, sT = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, No = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, nT = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, vh = /(?:[*+-]|\d{1,9}[.)])/, Wf = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/, jf = Wt(Wf).replace(/bull/g, vh).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), lT = Wt(Wf).replace(/bull/g, vh).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), _h = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, hT = /^[^\n]+/, Lh = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/, cT = Wt(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", Lh).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), dT = Wt(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, vh).getRegex(), ps = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", Fh = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, uT = Wt("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", Fh).replace("tag", ps).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), Yd = Wt(_h).replace("hr", No).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", ps).getRegex(), Mh = {
  blockquote: Wt(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", Yd).getRegex(),
  code: aT,
  def: cT,
  fences: sT,
  heading: nT,
  hr: No,
  html: uT,
  lheading: jf,
  list: dT,
  newline: oT,
  paragraph: Yd,
  table: To,
  text: hT
}, Ud = Wt("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", No).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", ps).getRegex(), pT = {
  ...Mh,
  lheading: lT,
  table: Ud,
  paragraph: Wt(_h).replace("hr", No).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", Ud).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", ps).getRegex()
}, gT = {
  ...Mh,
  html: Wt(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment", Fh).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
  def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
  heading: /^(#{1,6})(.*)(?:\n+|$)/,
  fences: To,
  lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
  paragraph: Wt(_h).replace("hr", No).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", jf).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
}, fT = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, yT = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, Hf = /^( {2,}|\\)\n(?!\s*$)/, mT = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, gs = /[\p{P}\p{S}]/u, Ah = /[\s\p{P}\p{S}]/u, Yf = /[^\s\p{P}\p{S}]/u, xT = Wt(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, Ah).getRegex(), Uf = /(?!~)[\p{P}\p{S}]/u, CT = /(?!~)[\s\p{P}\p{S}]/u, bT = /(?:[^\s\p{P}\p{S}]|~)/u, kT = /\[[^\[\]]*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)|`[^`]*?`|<(?! )[^<>]*?>/g, Gf = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, wT = Wt(Gf, "u").replace(/punct/g, gs).getRegex(), ST = Wt(Gf, "u").replace(/punct/g, Uf).getRegex(), Vf = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", TT = Wt(Vf, "gu").replace(/notPunctSpace/g, Yf).replace(/punctSpace/g, Ah).replace(/punct/g, gs).getRegex(), BT = Wt(Vf, "gu").replace(/notPunctSpace/g, bT).replace(/punctSpace/g, CT).replace(/punct/g, Uf).getRegex(), $T = Wt("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, Yf).replace(/punctSpace/g, Ah).replace(/punct/g, gs).getRegex(), vT = Wt(/\\(punct)/, "gu").replace(/punct/g, gs).getRegex(), _T = Wt(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), LT = Wt(Fh).replace("(?:-->|$)", "-->").getRegex(), FT = Wt("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", LT).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), Ha = /(?:\[(?:\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`[^`]*`|[^\[\]\\`])*?/, MT = Wt(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", Ha).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), Gd = Wt(/^!?\[(label)\]\[(ref)\]/).replace("label", Ha).replace("ref", Lh).getRegex(), Vd = Wt(/^!?\[(ref)\](?:\[\])?/).replace("ref", Lh).getRegex(), Eh = {
  _backpedal: To,
  anyPunctuation: vT,
  autolink: _T,
  blockSkip: kT,
  br: Hf,
  code: yT,
  del: To,
  emStrongLDelim: wT,
  emStrongRDelimAst: TT,
  emStrongRDelimUnd: $T,
  escape: fT,
  link: MT,
  nolink: Vd,
  punctuation: xT,
  reflink: Gd,
  reflinkSearch: Wt("reflink|nolink(?!\\()", "g").replace("reflink", Gd).replace("nolink", Vd).getRegex(),
  tag: FT,
  text: mT,
  url: To
}, AT = {
  ...Eh,
  link: Wt(/^!?\[(label)\]\((.*?)\)/).replace("label", Ha).getRegex(),
  reflink: Wt(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", Ha).getRegex()
}, al = {
  ...Eh,
  emStrongRDelimAst: BT,
  emStrongLDelim: ST,
  url: Wt(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/, "i").replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
  _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
  del: /^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,
  text: /^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/
}, ET = {
  ...al,
  br: Wt(Hf).replace("{2,}", "*").getRegex(),
  text: Wt(al.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
}, la = {
  normal: Mh,
  gfm: pT,
  pedantic: gT
}, to = {
  normal: Eh,
  gfm: al,
  breaks: ET,
  pedantic: AT
}, OT = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}, Xd = (e) => OT[e];
function er(e, t) {
  if (t) {
    if (we.escapeTest.test(e)) return e.replace(we.escapeReplace, Xd);
  } else if (we.escapeTestNoEncode.test(e)) return e.replace(we.escapeReplaceNoEncode, Xd);
  return e;
}
function Zd(e) {
  try {
    e = encodeURI(e).replace(we.percentDecode, "%");
  } catch {
    return null;
  }
  return e;
}
function Qd(e, t) {
  let r = e.replace(we.findPipe, (o, a, s) => {
    let n = !1, h = a;
    for (; --h >= 0 && s[h] === "\\"; ) n = !n;
    return n ? "|" : " |";
  }).split(we.splitPipe), i = 0;
  if (r[0].trim() || r.shift(), r.length > 0 && !r.at(-1)?.trim() && r.pop(), t) if (r.length > t) r.splice(t);
  else for (; r.length < t; ) r.push("");
  for (; i < r.length; i++) r[i] = r[i].trim().replace(we.slashPipe, "|");
  return r;
}
function eo(e, t, r) {
  let i = e.length;
  if (i === 0) return "";
  let o = 0;
  for (; o < i && e.charAt(i - o - 1) === t; )
    o++;
  return e.slice(0, i - o);
}
function IT(e, t) {
  if (e.indexOf(t[1]) === -1) return -1;
  let r = 0;
  for (let i = 0; i < e.length; i++) if (e[i] === "\\") i++;
  else if (e[i] === t[0]) r++;
  else if (e[i] === t[1] && (r--, r < 0)) return i;
  return r > 0 ? -2 : -1;
}
function Kd(e, t, r, i, o) {
  let a = t.href, s = t.title || null, n = e[1].replace(o.other.outputLinkReplace, "$1");
  i.state.inLink = !0;
  let h = {
    type: e[0].charAt(0) === "!" ? "image" : "link",
    raw: r,
    href: a,
    title: s,
    text: n,
    tokens: i.inlineTokens(n)
  };
  return i.state.inLink = !1, h;
}
function DT(e, t, r) {
  let i = e.match(r.other.indentCodeCompensation);
  if (i === null) return t;
  let o = i[1];
  return t.split(`
`).map((a) => {
    let s = a.match(r.other.beginningSpace);
    if (s === null) return a;
    let [n] = s;
    return n.length >= o.length ? a.slice(o.length) : a;
  }).join(`
`);
}
var Ya = class {
  constructor(t) {
    Ht(this, "options", void 0), Ht(this, "rules", void 0), Ht(this, "lexer", void 0), this.options = t || ui;
  }
  space(t) {
    let r = this.rules.block.newline.exec(t);
    if (r && r[0].length > 0) return {
      type: "space",
      raw: r[0]
    };
  }
  code(t) {
    let r = this.rules.block.code.exec(t);
    if (r) {
      let i = r[0].replace(this.rules.other.codeRemoveIndent, "");
      return {
        type: "code",
        raw: r[0],
        codeBlockStyle: "indented",
        text: this.options.pedantic ? i : eo(i, `
`)
      };
    }
  }
  fences(t) {
    let r = this.rules.block.fences.exec(t);
    if (r) {
      let i = r[0], o = DT(i, r[3] || "", this.rules);
      return {
        type: "code",
        raw: i,
        lang: r[2] ? r[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : r[2],
        text: o
      };
    }
  }
  heading(t) {
    let r = this.rules.block.heading.exec(t);
    if (r) {
      let i = r[2].trim();
      if (this.rules.other.endingHash.test(i)) {
        let o = eo(i, "#");
        (this.options.pedantic || !o || this.rules.other.endingSpaceChar.test(o)) && (i = o.trim());
      }
      return {
        type: "heading",
        raw: r[0],
        depth: r[1].length,
        text: i,
        tokens: this.lexer.inline(i)
      };
    }
  }
  hr(t) {
    let r = this.rules.block.hr.exec(t);
    if (r) return {
      type: "hr",
      raw: eo(r[0], `
`)
    };
  }
  blockquote(t) {
    let r = this.rules.block.blockquote.exec(t);
    if (r) {
      let i = eo(r[0], `
`).split(`
`), o = "", a = "", s = [];
      for (; i.length > 0; ) {
        let n = !1, h = [], c = 0;
        for (; c < i.length; c++) if (this.rules.other.blockquoteStart.test(i[c])) h.push(i[c]), n = !0;
        else if (!n) h.push(i[c]);
        else break;
        i = i.slice(c);
        let l = h.join(`
`), d = l.replace(this.rules.other.blockquoteSetextReplace, `
    $1`).replace(this.rules.other.blockquoteSetextReplace2, "");
        o = o ? `${o}
${l}` : l, a = a ? `${a}
${d}` : d;
        let u = this.lexer.state.top;
        if (this.lexer.state.top = !0, this.lexer.blockTokens(d, s, !0), this.lexer.state.top = u, i.length === 0) break;
        let g = s.at(-1);
        if (g?.type === "code") break;
        if (g?.type === "blockquote") {
          let y = g, m = y.raw + `
` + i.join(`
`), x = this.blockquote(m);
          s[s.length - 1] = x, o = o.substring(0, o.length - y.raw.length) + x.raw, a = a.substring(0, a.length - y.text.length) + x.text;
          break;
        } else if (g?.type === "list") {
          let y = g, m = y.raw + `
` + i.join(`
`), x = this.list(m);
          s[s.length - 1] = x, o = o.substring(0, o.length - g.raw.length) + x.raw, a = a.substring(0, a.length - y.raw.length) + x.raw, i = m.substring(s.at(-1).raw.length).split(`
`);
          continue;
        }
      }
      return {
        type: "blockquote",
        raw: o,
        tokens: s,
        text: a
      };
    }
  }
  list(t) {
    let r = this.rules.block.list.exec(t);
    if (r) {
      let i = r[1].trim(), o = i.length > 1, a = {
        type: "list",
        raw: "",
        ordered: o,
        start: o ? +i.slice(0, -1) : "",
        loose: !1,
        items: []
      };
      i = o ? `\\d{1,9}\\${i.slice(-1)}` : `\\${i}`, this.options.pedantic && (i = o ? i : "[*+-]");
      let s = this.rules.other.listItemRegex(i), n = !1;
      for (; t; ) {
        let c = !1, l = "", d = "";
        if (!(r = s.exec(t)) || this.rules.block.hr.test(t)) break;
        l = r[0], t = t.substring(l.length);
        let u = r[2].split(`
`, 1)[0].replace(this.rules.other.listReplaceTabs, (w) => " ".repeat(3 * w.length)), g = t.split(`
`, 1)[0], y = !u.trim(), m = 0;
        if (this.options.pedantic ? (m = 2, d = u.trimStart()) : y ? m = r[1].length + 1 : (m = r[2].search(this.rules.other.nonSpaceChar), m = m > 4 ? 1 : m, d = u.slice(m), m += r[1].length), y && this.rules.other.blankLine.test(g) && (l += g + `
`, t = t.substring(g.length + 1), c = !0), !c) {
          let w = this.rules.other.nextBulletRegex(m), T = this.rules.other.hrRegex(m), B = this.rules.other.fencesBeginRegex(m), $ = this.rules.other.headingBeginRegex(m), F = this.rules.other.htmlBeginRegex(m);
          for (; t; ) {
            let M = t.split(`
`, 1)[0], L;
            if (g = M, this.options.pedantic ? (g = g.replace(this.rules.other.listReplaceNesting, "  "), L = g) : L = g.replace(this.rules.other.tabCharGlobal, "    "), B.test(g) || $.test(g) || F.test(g) || w.test(g) || T.test(g)) break;
            if (L.search(this.rules.other.nonSpaceChar) >= m || !g.trim()) d += `
` + L.slice(m);
            else {
              if (y || u.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || B.test(u) || $.test(u) || T.test(u)) break;
              d += `
` + g;
            }
            !y && !g.trim() && (y = !0), l += M + `
`, t = t.substring(M.length + 1), u = L.slice(m);
          }
        }
        a.loose || (n ? a.loose = !0 : this.rules.other.doubleBlankLine.test(l) && (n = !0));
        let x = null, C;
        this.options.gfm && (x = this.rules.other.listIsTask.exec(d), x && (C = x[0] !== "[ ] ", d = d.replace(this.rules.other.listReplaceTask, ""))), a.items.push({
          type: "list_item",
          raw: l,
          task: !!x,
          checked: C,
          loose: !1,
          text: d,
          tokens: []
        }), a.raw += l;
      }
      let h = a.items.at(-1);
      if (h) h.raw = h.raw.trimEnd(), h.text = h.text.trimEnd();
      else return;
      a.raw = a.raw.trimEnd();
      for (let c = 0; c < a.items.length; c++) if (this.lexer.state.top = !1, a.items[c].tokens = this.lexer.blockTokens(a.items[c].text, []), !a.loose) {
        let l = a.items[c].tokens.filter((d) => d.type === "space");
        a.loose = l.length > 0 && l.some((d) => this.rules.other.anyLine.test(d.raw));
      }
      if (a.loose) for (let c = 0; c < a.items.length; c++) a.items[c].loose = !0;
      return a;
    }
  }
  html(t) {
    let r = this.rules.block.html.exec(t);
    if (r) return {
      type: "html",
      block: !0,
      raw: r[0],
      pre: r[1] === "pre" || r[1] === "script" || r[1] === "style",
      text: r[0]
    };
  }
  def(t) {
    let r = this.rules.block.def.exec(t);
    if (r) {
      let i = r[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal, " "), o = r[2] ? r[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", a = r[3] ? r[3].substring(1, r[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : r[3];
      return {
        type: "def",
        tag: i,
        raw: r[0],
        href: o,
        title: a
      };
    }
  }
  table(t) {
    let r = this.rules.block.table.exec(t);
    if (!r || !this.rules.other.tableDelimiter.test(r[2])) return;
    let i = Qd(r[1]), o = r[2].replace(this.rules.other.tableAlignChars, "").split("|"), a = r[3]?.trim() ? r[3].replace(this.rules.other.tableRowBlankLine, "").split(`
`) : [], s = {
      type: "table",
      raw: r[0],
      header: [],
      align: [],
      rows: []
    };
    if (i.length === o.length) {
      for (let n of o) this.rules.other.tableAlignRight.test(n) ? s.align.push("right") : this.rules.other.tableAlignCenter.test(n) ? s.align.push("center") : this.rules.other.tableAlignLeft.test(n) ? s.align.push("left") : s.align.push(null);
      for (let n = 0; n < i.length; n++) s.header.push({
        text: i[n],
        tokens: this.lexer.inline(i[n]),
        header: !0,
        align: s.align[n]
      });
      for (let n of a) s.rows.push(Qd(n, s.header.length).map((h, c) => ({
        text: h,
        tokens: this.lexer.inline(h),
        header: !1,
        align: s.align[c]
      })));
      return s;
    }
  }
  lheading(t) {
    let r = this.rules.block.lheading.exec(t);
    if (r) return {
      type: "heading",
      raw: r[0],
      depth: r[2].charAt(0) === "=" ? 1 : 2,
      text: r[1],
      tokens: this.lexer.inline(r[1])
    };
  }
  paragraph(t) {
    let r = this.rules.block.paragraph.exec(t);
    if (r) {
      let i = r[1].charAt(r[1].length - 1) === `
` ? r[1].slice(0, -1) : r[1];
      return {
        type: "paragraph",
        raw: r[0],
        text: i,
        tokens: this.lexer.inline(i)
      };
    }
  }
  text(t) {
    let r = this.rules.block.text.exec(t);
    if (r) return {
      type: "text",
      raw: r[0],
      text: r[0],
      tokens: this.lexer.inline(r[0])
    };
  }
  escape(t) {
    let r = this.rules.inline.escape.exec(t);
    if (r) return {
      type: "escape",
      raw: r[0],
      text: r[1]
    };
  }
  tag(t) {
    let r = this.rules.inline.tag.exec(t);
    if (r) return !this.lexer.state.inLink && this.rules.other.startATag.test(r[0]) ? this.lexer.state.inLink = !0 : this.lexer.state.inLink && this.rules.other.endATag.test(r[0]) && (this.lexer.state.inLink = !1), !this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(r[0]) ? this.lexer.state.inRawBlock = !0 : this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(r[0]) && (this.lexer.state.inRawBlock = !1), {
      type: "html",
      raw: r[0],
      inLink: this.lexer.state.inLink,
      inRawBlock: this.lexer.state.inRawBlock,
      block: !1,
      text: r[0]
    };
  }
  link(t) {
    let r = this.rules.inline.link.exec(t);
    if (r) {
      let i = r[2].trim();
      if (!this.options.pedantic && this.rules.other.startAngleBracket.test(i)) {
        if (!this.rules.other.endAngleBracket.test(i)) return;
        let s = eo(i.slice(0, -1), "\\");
        if ((i.length - s.length) % 2 === 0) return;
      } else {
        let s = IT(r[2], "()");
        if (s === -2) return;
        if (s > -1) {
          let n = (r[0].indexOf("!") === 0 ? 5 : 4) + r[1].length + s;
          r[2] = r[2].substring(0, s), r[0] = r[0].substring(0, n).trim(), r[3] = "";
        }
      }
      let o = r[2], a = "";
      if (this.options.pedantic) {
        let s = this.rules.other.pedanticHrefTitle.exec(o);
        s && (o = s[1], a = s[3]);
      } else a = r[3] ? r[3].slice(1, -1) : "";
      return o = o.trim(), this.rules.other.startAngleBracket.test(o) && (this.options.pedantic && !this.rules.other.endAngleBracket.test(i) ? o = o.slice(1) : o = o.slice(1, -1)), Kd(r, {
        href: o && o.replace(this.rules.inline.anyPunctuation, "$1"),
        title: a && a.replace(this.rules.inline.anyPunctuation, "$1")
      }, r[0], this.lexer, this.rules);
    }
  }
  reflink(t, r) {
    let i;
    if ((i = this.rules.inline.reflink.exec(t)) || (i = this.rules.inline.nolink.exec(t))) {
      let o = r[(i[2] || i[1]).replace(this.rules.other.multipleSpaceGlobal, " ").toLowerCase()];
      if (!o) {
        let a = i[0].charAt(0);
        return {
          type: "text",
          raw: a,
          text: a
        };
      }
      return Kd(i, o, i[0], this.lexer, this.rules);
    }
  }
  emStrong(t, r, i = "") {
    let o = this.rules.inline.emStrongLDelim.exec(t);
    if (!(!o || o[3] && i.match(this.rules.other.unicodeAlphaNumeric)) && (!(o[1] || o[2]) || !i || this.rules.inline.punctuation.exec(i))) {
      let a = [...o[0]].length - 1, s, n, h = a, c = 0, l = o[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
      for (l.lastIndex = 0, r = r.slice(-1 * t.length + a); (o = l.exec(r)) != null; ) {
        if (s = o[1] || o[2] || o[3] || o[4] || o[5] || o[6], !s) continue;
        if (n = [...s].length, o[3] || o[4]) {
          h += n;
          continue;
        } else if ((o[5] || o[6]) && a % 3 && !((a + n) % 3)) {
          c += n;
          continue;
        }
        if (h -= n, h > 0) continue;
        n = Math.min(n, n + h + c);
        let d = [...o[0]][0].length, u = t.slice(0, a + o.index + d + n);
        if (Math.min(a, n) % 2) {
          let y = u.slice(1, -1);
          return {
            type: "em",
            raw: u,
            text: y,
            tokens: this.lexer.inlineTokens(y)
          };
        }
        let g = u.slice(2, -2);
        return {
          type: "strong",
          raw: u,
          text: g,
          tokens: this.lexer.inlineTokens(g)
        };
      }
    }
  }
  codespan(t) {
    let r = this.rules.inline.code.exec(t);
    if (r) {
      let i = r[2].replace(this.rules.other.newLineCharGlobal, " "), o = this.rules.other.nonSpaceChar.test(i), a = this.rules.other.startingSpaceChar.test(i) && this.rules.other.endingSpaceChar.test(i);
      return o && a && (i = i.substring(1, i.length - 1)), {
        type: "codespan",
        raw: r[0],
        text: i
      };
    }
  }
  br(t) {
    let r = this.rules.inline.br.exec(t);
    if (r) return {
      type: "br",
      raw: r[0]
    };
  }
  del(t) {
    let r = this.rules.inline.del.exec(t);
    if (r) return {
      type: "del",
      raw: r[0],
      text: r[2],
      tokens: this.lexer.inlineTokens(r[2])
    };
  }
  autolink(t) {
    let r = this.rules.inline.autolink.exec(t);
    if (r) {
      let i, o;
      return r[2] === "@" ? (i = r[1], o = "mailto:" + i) : (i = r[1], o = i), {
        type: "link",
        raw: r[0],
        text: i,
        href: o,
        tokens: [{
          type: "text",
          raw: i,
          text: i
        }]
      };
    }
  }
  url(t) {
    let r;
    if (r = this.rules.inline.url.exec(t)) {
      let i, o;
      if (r[2] === "@") i = r[0], o = "mailto:" + i;
      else {
        let a;
        do
          a = r[0], r[0] = this.rules.inline._backpedal.exec(r[0])?.[0] ?? "";
        while (a !== r[0]);
        i = r[0], r[1] === "www." ? o = "http://" + r[0] : o = r[0];
      }
      return {
        type: "link",
        raw: r[0],
        text: i,
        href: o,
        tokens: [{
          type: "text",
          raw: i,
          text: i
        }]
      };
    }
  }
  inlineText(t) {
    let r = this.rules.inline.text.exec(t);
    if (r) {
      let i = this.lexer.state.inRawBlock;
      return {
        type: "text",
        raw: r[0],
        text: r[0],
        escaped: i
      };
    }
  }
}, br = class sl {
  constructor(t) {
    Ht(this, "tokens", void 0), Ht(this, "options", void 0), Ht(this, "state", void 0), Ht(this, "tokenizer", void 0), Ht(this, "inlineQueue", void 0), this.tokens = [], this.tokens.links = /* @__PURE__ */ Object.create(null), this.options = t || ui, this.options.tokenizer = this.options.tokenizer || new Ya(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
      inLink: !1,
      inRawBlock: !1,
      top: !0
    };
    let r = {
      other: we,
      block: la.normal,
      inline: to.normal
    };
    this.options.pedantic ? (r.block = la.pedantic, r.inline = to.pedantic) : this.options.gfm && (r.block = la.gfm, this.options.breaks ? r.inline = to.breaks : r.inline = to.gfm), this.tokenizer.rules = r;
  }
  static get rules() {
    return {
      block: la,
      inline: to
    };
  }
  static lex(t, r) {
    return new sl(r).lex(t);
  }
  static lexInline(t, r) {
    return new sl(r).inlineTokens(t);
  }
  lex(t) {
    t = t.replace(we.carriageReturn, `
`), this.blockTokens(t, this.tokens);
    for (let r = 0; r < this.inlineQueue.length; r++) {
      let i = this.inlineQueue[r];
      this.inlineTokens(i.src, i.tokens);
    }
    return this.inlineQueue = [], this.tokens;
  }
  blockTokens(t, r = [], i = !1) {
    for (this.options.pedantic && (t = t.replace(we.tabCharGlobal, "    ").replace(we.spaceLine, "")); t; ) {
      let o;
      if (this.options.extensions?.block?.some((s) => (o = s.call({ lexer: this }, t, r)) ? (t = t.substring(o.raw.length), r.push(o), !0) : !1)) continue;
      if (o = this.tokenizer.space(t)) {
        t = t.substring(o.raw.length);
        let s = r.at(-1);
        o.raw.length === 1 && s !== void 0 ? s.raw += `
` : r.push(o);
        continue;
      }
      if (o = this.tokenizer.code(t)) {
        t = t.substring(o.raw.length);
        let s = r.at(-1);
        s?.type === "paragraph" || s?.type === "text" ? (s.raw += (s.raw.endsWith(`
`) ? "" : `
`) + o.raw, s.text += `
` + o.text, this.inlineQueue.at(-1).src = s.text) : r.push(o);
        continue;
      }
      if (o = this.tokenizer.fences(t)) {
        t = t.substring(o.raw.length), r.push(o);
        continue;
      }
      if (o = this.tokenizer.heading(t)) {
        t = t.substring(o.raw.length), r.push(o);
        continue;
      }
      if (o = this.tokenizer.hr(t)) {
        t = t.substring(o.raw.length), r.push(o);
        continue;
      }
      if (o = this.tokenizer.blockquote(t)) {
        t = t.substring(o.raw.length), r.push(o);
        continue;
      }
      if (o = this.tokenizer.list(t)) {
        t = t.substring(o.raw.length), r.push(o);
        continue;
      }
      if (o = this.tokenizer.html(t)) {
        t = t.substring(o.raw.length), r.push(o);
        continue;
      }
      if (o = this.tokenizer.def(t)) {
        t = t.substring(o.raw.length);
        let s = r.at(-1);
        s?.type === "paragraph" || s?.type === "text" ? (s.raw += (s.raw.endsWith(`
`) ? "" : `
`) + o.raw, s.text += `
` + o.raw, this.inlineQueue.at(-1).src = s.text) : this.tokens.links[o.tag] || (this.tokens.links[o.tag] = {
          href: o.href,
          title: o.title
        }, r.push(o));
        continue;
      }
      if (o = this.tokenizer.table(t)) {
        t = t.substring(o.raw.length), r.push(o);
        continue;
      }
      if (o = this.tokenizer.lheading(t)) {
        t = t.substring(o.raw.length), r.push(o);
        continue;
      }
      let a = t;
      if (this.options.extensions?.startBlock) {
        let s = 1 / 0, n = t.slice(1), h;
        this.options.extensions.startBlock.forEach((c) => {
          h = c.call({ lexer: this }, n), typeof h == "number" && h >= 0 && (s = Math.min(s, h));
        }), s < 1 / 0 && s >= 0 && (a = t.substring(0, s + 1));
      }
      if (this.state.top && (o = this.tokenizer.paragraph(a))) {
        let s = r.at(-1);
        i && s?.type === "paragraph" ? (s.raw += (s.raw.endsWith(`
`) ? "" : `
`) + o.raw, s.text += `
` + o.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = s.text) : r.push(o), i = a.length !== t.length, t = t.substring(o.raw.length);
        continue;
      }
      if (o = this.tokenizer.text(t)) {
        t = t.substring(o.raw.length);
        let s = r.at(-1);
        s?.type === "text" ? (s.raw += (s.raw.endsWith(`
`) ? "" : `
`) + o.raw, s.text += `
` + o.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = s.text) : r.push(o);
        continue;
      }
      if (t) {
        let s = "Infinite loop on byte: " + t.charCodeAt(0);
        if (this.options.silent) {
          console.error(s);
          break;
        } else throw new Error(s);
      }
    }
    return this.state.top = !0, r;
  }
  inline(t, r = []) {
    return this.inlineQueue.push({
      src: t,
      tokens: r
    }), r;
  }
  inlineTokens(t, r = []) {
    let i = t, o = null;
    if (this.tokens.links) {
      let n = Object.keys(this.tokens.links);
      if (n.length > 0) for (; (o = this.tokenizer.rules.inline.reflinkSearch.exec(i)) != null; ) n.includes(o[0].slice(o[0].lastIndexOf("[") + 1, -1)) && (i = i.slice(0, o.index) + "[" + "a".repeat(o[0].length - 2) + "]" + i.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
    }
    for (; (o = this.tokenizer.rules.inline.anyPunctuation.exec(i)) != null; ) i = i.slice(0, o.index) + "++" + i.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
    for (; (o = this.tokenizer.rules.inline.blockSkip.exec(i)) != null; ) i = i.slice(0, o.index) + "[" + "a".repeat(o[0].length - 2) + "]" + i.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
    i = this.options.hooks?.emStrongMask?.call({ lexer: this }, i) ?? i;
    let a = !1, s = "";
    for (; t; ) {
      a || (s = ""), a = !1;
      let n;
      if (this.options.extensions?.inline?.some((c) => (n = c.call({ lexer: this }, t, r)) ? (t = t.substring(n.raw.length), r.push(n), !0) : !1)) continue;
      if (n = this.tokenizer.escape(t)) {
        t = t.substring(n.raw.length), r.push(n);
        continue;
      }
      if (n = this.tokenizer.tag(t)) {
        t = t.substring(n.raw.length), r.push(n);
        continue;
      }
      if (n = this.tokenizer.link(t)) {
        t = t.substring(n.raw.length), r.push(n);
        continue;
      }
      if (n = this.tokenizer.reflink(t, this.tokens.links)) {
        t = t.substring(n.raw.length);
        let c = r.at(-1);
        n.type === "text" && c?.type === "text" ? (c.raw += n.raw, c.text += n.text) : r.push(n);
        continue;
      }
      if (n = this.tokenizer.emStrong(t, i, s)) {
        t = t.substring(n.raw.length), r.push(n);
        continue;
      }
      if (n = this.tokenizer.codespan(t)) {
        t = t.substring(n.raw.length), r.push(n);
        continue;
      }
      if (n = this.tokenizer.br(t)) {
        t = t.substring(n.raw.length), r.push(n);
        continue;
      }
      if (n = this.tokenizer.del(t)) {
        t = t.substring(n.raw.length), r.push(n);
        continue;
      }
      if (n = this.tokenizer.autolink(t)) {
        t = t.substring(n.raw.length), r.push(n);
        continue;
      }
      if (!this.state.inLink && (n = this.tokenizer.url(t))) {
        t = t.substring(n.raw.length), r.push(n);
        continue;
      }
      let h = t;
      if (this.options.extensions?.startInline) {
        let c = 1 / 0, l = t.slice(1), d;
        this.options.extensions.startInline.forEach((u) => {
          d = u.call({ lexer: this }, l), typeof d == "number" && d >= 0 && (c = Math.min(c, d));
        }), c < 1 / 0 && c >= 0 && (h = t.substring(0, c + 1));
      }
      if (n = this.tokenizer.inlineText(h)) {
        t = t.substring(n.raw.length), n.raw.slice(-1) !== "_" && (s = n.raw.slice(-1)), a = !0;
        let c = r.at(-1);
        c?.type === "text" ? (c.raw += n.raw, c.text += n.text) : r.push(n);
        continue;
      }
      if (t) {
        let c = "Infinite loop on byte: " + t.charCodeAt(0);
        if (this.options.silent) {
          console.error(c);
          break;
        } else throw new Error(c);
      }
    }
    return r;
  }
}, Ua = class {
  constructor(t) {
    Ht(this, "options", void 0), Ht(this, "parser", void 0), this.options = t || ui;
  }
  space(t) {
    return "";
  }
  code({ text: t, lang: r, escaped: i }) {
    let o = (r || "").match(we.notSpaceStart)?.[0], a = t.replace(we.endingNewline, "") + `
`;
    return o ? '<pre><code class="language-' + er(o) + '">' + (i ? a : er(a, !0)) + `</code></pre>
` : "<pre><code>" + (i ? a : er(a, !0)) + `</code></pre>
`;
  }
  blockquote({ tokens: t }) {
    return `<blockquote>
${this.parser.parse(t)}</blockquote>
`;
  }
  html({ text: t }) {
    return t;
  }
  def(t) {
    return "";
  }
  heading({ tokens: t, depth: r }) {
    return `<h${r}>${this.parser.parseInline(t)}</h${r}>
`;
  }
  hr(t) {
    return `<hr>
`;
  }
  list(t) {
    let r = t.ordered, i = t.start, o = "";
    for (let n = 0; n < t.items.length; n++) {
      let h = t.items[n];
      o += this.listitem(h);
    }
    let a = r ? "ol" : "ul", s = r && i !== 1 ? ' start="' + i + '"' : "";
    return "<" + a + s + `>
` + o + "</" + a + `>
`;
  }
  listitem(t) {
    let r = "";
    if (t.task) {
      let i = this.checkbox({ checked: !!t.checked });
      t.loose ? t.tokens[0]?.type === "paragraph" ? (t.tokens[0].text = i + " " + t.tokens[0].text, t.tokens[0].tokens && t.tokens[0].tokens.length > 0 && t.tokens[0].tokens[0].type === "text" && (t.tokens[0].tokens[0].text = i + " " + er(t.tokens[0].tokens[0].text), t.tokens[0].tokens[0].escaped = !0)) : t.tokens.unshift({
        type: "text",
        raw: i + " ",
        text: i + " ",
        escaped: !0
      }) : r += i + " ";
    }
    return r += this.parser.parse(t.tokens, !!t.loose), `<li>${r}</li>
`;
  }
  checkbox({ checked: t }) {
    return "<input " + (t ? 'checked="" ' : "") + 'disabled="" type="checkbox">';
  }
  paragraph({ tokens: t }) {
    return `<p>${this.parser.parseInline(t)}</p>
`;
  }
  table(t) {
    let r = "", i = "";
    for (let a = 0; a < t.header.length; a++) i += this.tablecell(t.header[a]);
    r += this.tablerow({ text: i });
    let o = "";
    for (let a = 0; a < t.rows.length; a++) {
      let s = t.rows[a];
      i = "";
      for (let n = 0; n < s.length; n++) i += this.tablecell(s[n]);
      o += this.tablerow({ text: i });
    }
    return o && (o = `<tbody>${o}</tbody>`), `<table>
<thead>
` + r + `</thead>
` + o + `</table>
`;
  }
  tablerow({ text: t }) {
    return `<tr>
${t}</tr>
`;
  }
  tablecell(t) {
    let r = this.parser.parseInline(t.tokens), i = t.header ? "th" : "td";
    return (t.align ? `<${i} align="${t.align}">` : `<${i}>`) + r + `</${i}>
`;
  }
  strong({ tokens: t }) {
    return `<strong>${this.parser.parseInline(t)}</strong>`;
  }
  em({ tokens: t }) {
    return `<em>${this.parser.parseInline(t)}</em>`;
  }
  codespan({ text: t }) {
    return `<code>${er(t, !0)}</code>`;
  }
  br(t) {
    return "<br>";
  }
  del({ tokens: t }) {
    return `<del>${this.parser.parseInline(t)}</del>`;
  }
  link({ href: t, title: r, tokens: i }) {
    let o = this.parser.parseInline(i), a = Zd(t);
    if (a === null) return o;
    t = a;
    let s = '<a href="' + t + '"';
    return r && (s += ' title="' + er(r) + '"'), s += ">" + o + "</a>", s;
  }
  image({ href: t, title: r, text: i, tokens: o }) {
    o && (i = this.parser.parseInline(o, this.parser.textRenderer));
    let a = Zd(t);
    if (a === null) return er(i);
    t = a;
    let s = `<img src="${t}" alt="${i}"`;
    return r && (s += ` title="${er(r)}"`), s += ">", s;
  }
  text(t) {
    return "tokens" in t && t.tokens ? this.parser.parseInline(t.tokens) : "escaped" in t && t.escaped ? t.text : er(t.text);
  }
}, Oh = class {
  strong({ text: t }) {
    return t;
  }
  em({ text: t }) {
    return t;
  }
  codespan({ text: t }) {
    return t;
  }
  del({ text: t }) {
    return t;
  }
  html({ text: t }) {
    return t;
  }
  text({ text: t }) {
    return t;
  }
  link({ text: t }) {
    return "" + t;
  }
  image({ text: t }) {
    return "" + t;
  }
  br() {
    return "";
  }
}, kr = class nl {
  constructor(t) {
    Ht(this, "options", void 0), Ht(this, "renderer", void 0), Ht(this, "textRenderer", void 0), this.options = t || ui, this.options.renderer = this.options.renderer || new Ua(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new Oh();
  }
  static parse(t, r) {
    return new nl(r).parse(t);
  }
  static parseInline(t, r) {
    return new nl(r).parseInline(t);
  }
  parse(t, r = !0) {
    let i = "";
    for (let o = 0; o < t.length; o++) {
      let a = t[o];
      if (this.options.extensions?.renderers?.[a.type]) {
        let n = a, h = this.options.extensions.renderers[n.type].call({ parser: this }, n);
        if (h !== !1 || ![
          "space",
          "hr",
          "heading",
          "code",
          "table",
          "blockquote",
          "list",
          "html",
          "def",
          "paragraph",
          "text"
        ].includes(n.type)) {
          i += h || "";
          continue;
        }
      }
      let s = a;
      switch (s.type) {
        case "space":
          i += this.renderer.space(s);
          continue;
        case "hr":
          i += this.renderer.hr(s);
          continue;
        case "heading":
          i += this.renderer.heading(s);
          continue;
        case "code":
          i += this.renderer.code(s);
          continue;
        case "table":
          i += this.renderer.table(s);
          continue;
        case "blockquote":
          i += this.renderer.blockquote(s);
          continue;
        case "list":
          i += this.renderer.list(s);
          continue;
        case "html":
          i += this.renderer.html(s);
          continue;
        case "def":
          i += this.renderer.def(s);
          continue;
        case "paragraph":
          i += this.renderer.paragraph(s);
          continue;
        case "text": {
          let n = s, h = this.renderer.text(n);
          for (; o + 1 < t.length && t[o + 1].type === "text"; ) n = t[++o], h += `
` + this.renderer.text(n);
          r ? i += this.renderer.paragraph({
            type: "paragraph",
            raw: h,
            text: h,
            tokens: [{
              type: "text",
              raw: h,
              text: h,
              escaped: !0
            }]
          }) : i += h;
          continue;
        }
        default: {
          let n = 'Token with "' + s.type + '" type was not found.';
          if (this.options.silent) return console.error(n), "";
          throw new Error(n);
        }
      }
    }
    return i;
  }
  parseInline(t, r = this.renderer) {
    let i = "";
    for (let o = 0; o < t.length; o++) {
      let a = t[o];
      if (this.options.extensions?.renderers?.[a.type]) {
        let n = this.options.extensions.renderers[a.type].call({ parser: this }, a);
        if (n !== !1 || ![
          "escape",
          "html",
          "link",
          "image",
          "strong",
          "em",
          "codespan",
          "br",
          "del",
          "text"
        ].includes(a.type)) {
          i += n || "";
          continue;
        }
      }
      let s = a;
      switch (s.type) {
        case "escape":
          i += r.text(s);
          break;
        case "html":
          i += r.html(s);
          break;
        case "link":
          i += r.link(s);
          break;
        case "image":
          i += r.image(s);
          break;
        case "strong":
          i += r.strong(s);
          break;
        case "em":
          i += r.em(s);
          break;
        case "codespan":
          i += r.codespan(s);
          break;
        case "br":
          i += r.br(s);
          break;
        case "del":
          i += r.del(s);
          break;
        case "text":
          i += r.text(s);
          break;
        default: {
          let n = 'Token with "' + s.type + '" type was not found.';
          if (this.options.silent) return console.error(n), "";
          throw new Error(n);
        }
      }
    }
    return i;
  }
}, go = (na = class {
  constructor(e) {
    Ht(this, "options", void 0), Ht(this, "block", void 0), this.options = e || ui;
  }
  preprocess(e) {
    return e;
  }
  postprocess(e) {
    return e;
  }
  processAllTokens(e) {
    return e;
  }
  emStrongMask(e) {
    return e;
  }
  provideLexer() {
    return this.block ? br.lex : br.lexInline;
  }
  provideParser() {
    return this.block ? kr.parse : kr.parseInline;
  }
}, Ht(na, "passThroughHooks", /* @__PURE__ */ new Set([
  "preprocess",
  "postprocess",
  "processAllTokens",
  "emStrongMask"
])), Ht(na, "passThroughHooksRespectAsync", /* @__PURE__ */ new Set([
  "preprocess",
  "postprocess",
  "processAllTokens"
])), na), qT = class {
  constructor(...t) {
    Ht(this, "defaults", $h()), Ht(this, "options", this.setOptions), Ht(this, "parse", this.parseMarkdown(!0)), Ht(this, "parseInline", this.parseMarkdown(!1)), Ht(this, "Parser", kr), Ht(this, "Renderer", Ua), Ht(this, "TextRenderer", Oh), Ht(this, "Lexer", br), Ht(this, "Tokenizer", Ya), Ht(this, "Hooks", go), this.use(...t);
  }
  walkTokens(t, r) {
    let i = [];
    for (let o of t) switch (i = i.concat(r.call(this, o)), o.type) {
      case "table": {
        let a = o;
        for (let s of a.header) i = i.concat(this.walkTokens(s.tokens, r));
        for (let s of a.rows) for (let n of s) i = i.concat(this.walkTokens(n.tokens, r));
        break;
      }
      case "list": {
        let a = o;
        i = i.concat(this.walkTokens(a.items, r));
        break;
      }
      default: {
        let a = o;
        this.defaults.extensions?.childTokens?.[a.type] ? this.defaults.extensions.childTokens[a.type].forEach((s) => {
          let n = a[s].flat(1 / 0);
          i = i.concat(this.walkTokens(n, r));
        }) : a.tokens && (i = i.concat(this.walkTokens(a.tokens, r)));
      }
    }
    return i;
  }
  use(...t) {
    let r = this.defaults.extensions || {
      renderers: {},
      childTokens: {}
    };
    return t.forEach((i) => {
      let o = { ...i };
      if (o.async = this.defaults.async || o.async || !1, i.extensions && (i.extensions.forEach((a) => {
        if (!a.name) throw new Error("extension name required");
        if ("renderer" in a) {
          let s = r.renderers[a.name];
          s ? r.renderers[a.name] = function(...n) {
            let h = a.renderer.apply(this, n);
            return h === !1 && (h = s.apply(this, n)), h;
          } : r.renderers[a.name] = a.renderer;
        }
        if ("tokenizer" in a) {
          if (!a.level || a.level !== "block" && a.level !== "inline") throw new Error("extension level must be 'block' or 'inline'");
          let s = r[a.level];
          s ? s.unshift(a.tokenizer) : r[a.level] = [a.tokenizer], a.start && (a.level === "block" ? r.startBlock ? r.startBlock.push(a.start) : r.startBlock = [a.start] : a.level === "inline" && (r.startInline ? r.startInline.push(a.start) : r.startInline = [a.start]));
        }
        "childTokens" in a && a.childTokens && (r.childTokens[a.name] = a.childTokens);
      }), o.extensions = r), i.renderer) {
        let a = this.defaults.renderer || new Ua(this.defaults);
        for (let s in i.renderer) {
          if (!(s in a)) throw new Error(`renderer '${s}' does not exist`);
          if (["options", "parser"].includes(s)) continue;
          let n = s, h = i.renderer[n], c = a[n];
          a[n] = (...l) => {
            let d = h.apply(a, l);
            return d === !1 && (d = c.apply(a, l)), d || "";
          };
        }
        o.renderer = a;
      }
      if (i.tokenizer) {
        let a = this.defaults.tokenizer || new Ya(this.defaults);
        for (let s in i.tokenizer) {
          if (!(s in a)) throw new Error(`tokenizer '${s}' does not exist`);
          if ([
            "options",
            "rules",
            "lexer"
          ].includes(s)) continue;
          let n = s, h = i.tokenizer[n], c = a[n];
          a[n] = (...l) => {
            let d = h.apply(a, l);
            return d === !1 && (d = c.apply(a, l)), d;
          };
        }
        o.tokenizer = a;
      }
      if (i.hooks) {
        let a = this.defaults.hooks || new go();
        for (let s in i.hooks) {
          if (!(s in a)) throw new Error(`hook '${s}' does not exist`);
          if (["options", "block"].includes(s)) continue;
          let n = s, h = i.hooks[n], c = a[n];
          go.passThroughHooks.has(s) ? a[n] = (l) => {
            if (this.defaults.async && go.passThroughHooksRespectAsync.has(s)) return Promise.resolve(h.call(a, l)).then((u) => c.call(a, u));
            let d = h.call(a, l);
            return c.call(a, d);
          } : a[n] = (...l) => {
            let d = h.apply(a, l);
            return d === !1 && (d = c.apply(a, l)), d;
          };
        }
        o.hooks = a;
      }
      if (i.walkTokens) {
        let a = this.defaults.walkTokens, s = i.walkTokens;
        o.walkTokens = function(n) {
          let h = [];
          return h.push(s.call(this, n)), a && (h = h.concat(a.call(this, n))), h;
        };
      }
      this.defaults = {
        ...this.defaults,
        ...o
      };
    }), this;
  }
  setOptions(t) {
    return this.defaults = {
      ...this.defaults,
      ...t
    }, this;
  }
  lexer(t, r) {
    return br.lex(t, r ?? this.defaults);
  }
  parser(t, r) {
    return kr.parse(t, r ?? this.defaults);
  }
  parseMarkdown(t) {
    return (r, i) => {
      let o = { ...i }, a = {
        ...this.defaults,
        ...o
      }, s = this.onError(!!a.silent, !!a.async);
      if (this.defaults.async === !0 && o.async === !1) return s(/* @__PURE__ */ new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
      if (typeof r > "u" || r === null) return s(/* @__PURE__ */ new Error("marked(): input parameter is undefined or null"));
      if (typeof r != "string") return s(/* @__PURE__ */ new Error("marked(): input parameter is of type " + Object.prototype.toString.call(r) + ", string expected"));
      a.hooks && (a.hooks.options = a, a.hooks.block = t);
      let n = a.hooks ? a.hooks.provideLexer() : t ? br.lex : br.lexInline, h = a.hooks ? a.hooks.provideParser() : t ? kr.parse : kr.parseInline;
      if (a.async) return Promise.resolve(a.hooks ? a.hooks.preprocess(r) : r).then((c) => n(c, a)).then((c) => a.hooks ? a.hooks.processAllTokens(c) : c).then((c) => a.walkTokens ? Promise.all(this.walkTokens(c, a.walkTokens)).then(() => c) : c).then((c) => h(c, a)).then((c) => a.hooks ? a.hooks.postprocess(c) : c).catch(s);
      try {
        a.hooks && (r = a.hooks.preprocess(r));
        let c = n(r, a);
        a.hooks && (c = a.hooks.processAllTokens(c)), a.walkTokens && this.walkTokens(c, a.walkTokens);
        let l = h(c, a);
        return a.hooks && (l = a.hooks.postprocess(l)), l;
      } catch (c) {
        return s(c);
      }
    };
  }
  onError(t, r) {
    return (i) => {
      if (i.message += `
Please report this to https://github.com/markedjs/marked.`, t) {
        let o = "<p>An error occurred:</p><pre>" + er(i.message + "", !0) + "</pre>";
        return r ? Promise.resolve(o) : o;
      }
      if (r) return Promise.reject(i);
      throw i;
    };
  }
}, li = new qT();
function Rt(e, t) {
  return li.parse(e, t);
}
Rt.options = Rt.setOptions = function(e) {
  return li.setOptions(e), Rt.defaults = li.defaults, Rf(Rt.defaults), Rt;
};
Rt.getDefaults = $h;
Rt.defaults = ui;
Rt.use = function(...e) {
  return li.use(...e), Rt.defaults = li.defaults, Rf(Rt.defaults), Rt;
};
Rt.walkTokens = function(e, t) {
  return li.walkTokens(e, t);
};
Rt.parseInline = li.parseInline;
Rt.Parser = kr;
Rt.parser = kr.parse;
Rt.Renderer = Ua;
Rt.TextRenderer = Oh;
Rt.Lexer = br;
Rt.lexer = br.lex;
Rt.Tokenizer = Ya;
Rt.Hooks = go;
Rt.parse = Rt;
Rt.options;
Rt.setOptions;
Rt.use;
Rt.walkTokens;
Rt.parseInline;
kr.parse;
br.lex;
function Xf(e) {
  for (var t = [], r = 1; r < arguments.length; r++) t[r - 1] = arguments[r];
  var i = Array.from(typeof e == "string" ? [e] : e);
  i[i.length - 1] = i[i.length - 1].replace(/\r?\n([\t ]*)$/, "");
  var o = i.reduce(function(n, h) {
    var c = h.match(/\n([\t ]+|(?!\s).)/g);
    return c ? n.concat(c.map(function(l) {
      var d, u;
      return (u = (d = l.match(/[\t ]/g)) === null || d === void 0 ? void 0 : d.length) !== null && u !== void 0 ? u : 0;
    })) : n;
  }, []);
  if (o.length) {
    var a = new RegExp(`
[	 ]{`.concat(Math.min.apply(Math, o), "}"), "g");
    i = i.map(function(n) {
      return n.replace(a, `
`);
    });
  }
  i[0] = i[0].replace(/^\r?\n/, "");
  var s = i[0];
  return t.forEach(function(n, h) {
    var c = s.match(/(?:^|\n)( *)$/), l = c ? c[1] : "", d = n;
    typeof n == "string" && n.includes(`
`) && (d = String(n).split(`
`).map(function(u, g) {
      return g === 0 ? u : "".concat(l).concat(u);
    }).join(`
`)), s += d + i[h + 1];
  }), s;
}
var Jd, tu, ll = typeof performance < "u" && typeof performance.now == "function", mi = /* @__PURE__ */ p(() => ll ? performance.now() : 0, "now"), $n = "🧜 ", PT = "Mermaid render", zT = "Mermaid", NT = {
  parse: "tertiary",
  prepare: "secondary",
  measure: "primary",
  layout: "primary-dark",
  layoutCore: "error",
  draw: "primary-light",
  paint: "secondary-dark",
  serialize: "tertiary-dark",
  render: "primary-light"
};
Jd = class {
  constructor() {
    this.enabled = !1, this.autoPrint = !0, this.records = [], this.maxRecords = 200, this.roots = [], this.stack = [], this.buckets = {};
  }
  enable() {
    return this.enabled = !0, this;
  }
  disable() {
    return this.enabled = !1, this;
  }
  start(e) {
    this.enabled && (this.roots = [], this.stack = [], this.buckets = {}, this.begin(e));
  }
  tickSync(e, t) {
    if (!this.enabled) return t();
    const r = mi();
    try {
      return t();
    } finally {
      this.buckets[e] = (this.buckets[e] ?? 0) + (mi() - r);
    }
  }
  async tick(e, t) {
    if (!this.enabled) return t();
    const r = mi();
    try {
      return await t();
    } finally {
      this.buckets[e] = (this.buckets[e] ?? 0) + (mi() - r);
    }
  }
  stop() {
    if (!this.enabled) return;
    for (; this.stack.length > 0; ) this.end();
    const e = this.roots.at(-1), t = this.runLabel ?? e?.name;
    return e && (this.records.push({
      label: t ?? e.name,
      tree: e,
      buckets: { ...this.buckets }
    }), this.records.length > this.maxRecords && this.records.splice(0, this.records.length - this.maxRecords), this.autoPrint && this.printSummary(e, t)), this.runLabel = void 0, e;
  }
  begin(e) {
    if (!this.enabled) return;
    const t = {
      name: e,
      start: mi(),
      duration: -1,
      children: []
    }, r = this.stack.at(-1);
    if (r ? r.children.push(t) : this.roots.push(t), this.stack.push(t), ll && typeof performance.mark == "function") try {
      performance.mark(`${$n}${e} ▶`);
    } catch {
    }
  }
  end() {
    if (!this.enabled) return;
    const e = this.stack.pop();
    if (!e) return;
    const t = mi();
    if (e.duration = t - e.start, ll && typeof performance.measure == "function") try {
      performance.measure(`${$n}${e.name}`, {
        start: e.start,
        end: t,
        detail: { devtools: {
          dataType: "track-entry",
          track: PT,
          trackGroup: zT,
          color: NT[e.name] ?? "primary",
          tooltipText: `${e.name} — ${e.duration.toFixed(1)} ms`
        } }
      });
    } catch {
    }
  }
  async span(e, t) {
    if (!this.enabled) return t();
    this.begin(e);
    try {
      return await t();
    } finally {
      this.end();
    }
  }
  report() {
    return this.records.at(-1)?.tree ?? this.roots.at(-1);
  }
  clear() {
    this.records.length = 0, this.roots = [], this.stack = [], this.runLabel = void 0;
  }
  reset() {
    this.roots = [], this.stack = [];
  }
  printSummary(e = this.report(), t) {
    if (!e) return;
    const r = e.duration, i = t && t !== e.name ? `${e.name} [${t}]` : e.name, o = ["ms        %    phase"], a = /* @__PURE__ */ p((n, h) => {
      const c = "  ".repeat(h), l = n.duration.toFixed(1).padStart(8), d = r > 0 ? `${(n.duration / r * 100).toFixed(0).padStart(3)}%` : "   -";
      o.push(`${l}  ${d}  ${c}${n.name}`);
      for (const u of n.children) a(u, h + 1);
      if (n.children.length > 0) {
        const u = n.children.reduce((y, m) => y + m.duration, 0), g = n.duration - u;
        if (g > 0.5) {
          const y = g.toFixed(1).padStart(8);
          o.push(`${y}       ${c}  (self)`);
        }
      }
    }, "walk");
    a(e, 0);
    const s = Object.keys(this.buckets);
    if (s.length > 0) {
      o.push("—— buckets (summed) ——");
      for (const n of s) o.push(`${this.buckets[n].toFixed(1).padStart(8)}       ${n}`);
    }
    console.log(`${$n}mermaid render profile · ${i}
${o.join(`
`)}`);
  }
}, p(Jd, "Profiler");
(tu = globalThis).injected ?? (tu.injected = {
  includeLargeFeatures: !0,
  profiling: !1,
  version: "0.0.0"
});
function Zf(e, { markdownAutoWrap: t }) {
  const r = e.replace(/<br\/>/g, `
`).replace(/\n{2,}/g, `
`);
  return Xf(r);
}
p(Zf, "preprocessMarkdown");
function Qf(e) {
  return e.split(/\\n|\n|<br\s*\/?>/gi).map((t) => t.trim().match(/<[^>]+>|[^\s<>]+/g)?.map((r) => ({
    content: r,
    type: "normal"
  })) ?? []);
}
p(Qf, "nonMarkdownToLines");
function Kf(e, t = {}) {
  const r = Zf(e, t), i = Rt.lexer(r), o = [[]];
  let a = 0;
  function s(n, h = "normal") {
    n.type === "text" ? n.text.split(`
`).forEach((c, l) => {
      l !== 0 && (a++, o.push([])), c.split(" ").forEach((d) => {
        d = d.replace(/&#39;/g, "'"), d && o[a].push({
          content: d,
          type: h
        });
      });
    }) : n.type === "strong" || n.type === "em" ? n.tokens.forEach((c) => {
      s(c, n.type);
    }) : n.type === "html" && o[a].push({
      content: n.text,
      type: "normal"
    });
  }
  return p(s, "processNode"), i.forEach((n) => {
    n.type === "paragraph" ? n.tokens?.forEach((h) => {
      s(h);
    }) : n.type === "html" ? o[a].push({
      content: n.text,
      type: "normal"
    }) : o[a].push({
      content: n.raw,
      type: "normal"
    });
  }), o;
}
p(Kf, "markdownToLines");
function Jf(e) {
  return e ? `<p>${e.replace(/\\n|\n/g, "<br />")}</p>` : "";
}
p(Jf, "nonMarkdownToHTML");
function ty(e, { markdownAutoWrap: t } = {}) {
  const r = Rt.lexer(e);
  function i(o) {
    return o.type === "text" ? t === !1 ? o.text.replace(/\n */g, "<br/>").replace(/ /g, "&nbsp;") : o.text.replace(/\n */g, "<br/>") : o.type === "strong" ? `<strong>${o.tokens?.map(i).join("")}</strong>` : o.type === "em" ? `<em>${o.tokens?.map(i).join("")}</em>` : o.type === "paragraph" ? `<p>${o.tokens?.map(i).join("")}</p>` : o.type === "space" ? "" : o.type === "html" ? `${o.text}` : o.type === "escape" ? o.text : (et.warn(`Unsupported markdown: ${o.type}`), o.raw);
  }
  return p(i, "output"), r.map(i).join("");
}
p(ty, "markdownToHTML");
var RT = (function(e) {
  var t = e.requestAnimationFrame || e.webkitRequestAnimationFrame || e.mozRequestAnimationFrame || e.msRequestAnimationFrame || function(n) {
    return setTimeout(n, 16);
  };
  function r() {
    var n = this;
    n.reads = [], n.writes = [], n.raf = t.bind(e);
  }
  p(r, "FastDom"), r.prototype = {
    constructor: r,
    runTasks: /* @__PURE__ */ p(function(n) {
      for (var h; h = n.shift(); ) h();
    }, "runTasks"),
    measure: /* @__PURE__ */ p(function(n, h) {
      var c = h ? n.bind(h) : n;
      return this.reads.push(c), i(this), c;
    }, "measure"),
    mutate: /* @__PURE__ */ p(function(n, h) {
      var c = h ? n.bind(h) : n;
      return this.writes.push(c), i(this), c;
    }, "mutate"),
    clear: /* @__PURE__ */ p(function(n) {
      return a(this.reads, n) || a(this.writes, n);
    }, "clear"),
    extend: /* @__PURE__ */ p(function(n) {
      if (typeof n != "object") throw new Error("expected object");
      var h = Object.create(this);
      return s(h, n), h.fastdom = this, h.initialize && h.initialize(), h;
    }, "extend"),
    catch: null
  };
  function i(n) {
    n.scheduled || (n.scheduled = !0, n.raf(o.bind(null, n)));
  }
  p(i, "scheduleFlush");
  function o(n) {
    var h = n.writes, c = n.reads, l;
    try {
      c.length, n.runTasks(c), h.length, n.runTasks(h);
    } catch (d) {
      l = d;
    }
    if (n.scheduled = !1, (c.length || h.length) && i(n), l)
      if (l.message, n.catch) n.catch(l);
      else throw l;
  }
  p(o, "flush");
  function a(n, h) {
    var c = n.indexOf(h);
    return !!~c && !!n.splice(c, 1);
  }
  p(a, "remove");
  function s(n, h) {
    for (var c in h) h.hasOwnProperty(c) && (n[c] = h[c]);
  }
  return p(s, "mixin"), e.fastdom = e.fastdom || new r();
})(typeof window < "u" ? window : globalThis), ey = {
  initialize: /* @__PURE__ */ p(function() {
    this._tasks = /* @__PURE__ */ new Map();
  }, "initialize"),
  mutate: /* @__PURE__ */ p(function(e, t) {
    return hl(this, "mutate", e, t);
  }, "mutate"),
  measure: /* @__PURE__ */ p(function(e, t) {
    return hl(this, "measure", e, t);
  }, "measure"),
  clear: /* @__PURE__ */ p(function(e) {
    var t = this._tasks, r = t.get(e);
    this.fastdom.clear(r), t.delete(e);
  }, "clear")
};
function hl(e, t, r, i) {
  var o = e._tasks, a = e.fastdom, s, n = new Promise(function(h, c) {
    s = a[t](function() {
      o.delete(n);
      try {
        h(i ? r.call(i) : r());
      } catch (l) {
        c(l);
      }
    }, i);
  });
  return o.set(n, s), n;
}
p(hl, "create");
var { initialize: QL, mutate: KL, measure: JL, clear: tF } = ey, WT = ey, hi = RT.extend({ raf(e) {
  typeof queueMicrotask == "function" ? queueMicrotask(e) : setTimeout(e, 0);
} }).extend(WT);
function ry(e) {
  return Intl.Segmenter ? [...new Intl.Segmenter().segment(e)].map((t) => t.segment) : [...e];
}
p(ry, "splitTextToChars");
function iy(e, t) {
  return Ih(e, [], ry(t.content), t.type);
}
p(iy, "splitWordToFitWidth");
function Ih(e, t, r, i) {
  if (r.length === 0) return [{
    content: t.join(""),
    type: i
  }, {
    content: "",
    type: i
  }];
  const [o, ...a] = r, s = [...t, o];
  return e([{
    content: s.join(""),
    type: i
  }]) ? Ih(e, s, a, i) : (t.length === 0 && o && (t.push(o), r.shift()), [{
    content: t.join(""),
    type: i
  }, {
    content: r.join(""),
    type: i
  }]);
}
p(Ih, "splitWordToFitWidthRecursion");
function oy(e, t) {
  if (e.some(({ content: r }) => r.includes(`
`))) throw new Error("splitLineToFitWidth does not support newlines in the line");
  return Ga(e, t);
}
p(oy, "splitLineToFitWidth");
function Ga(e, t, r = [], i = []) {
  if (e.length === 0)
    return i.length > 0 && r.push(i), r.length > 0 ? r : [];
  let o = "";
  e[0].content === " " && (o = " ", e.shift());
  const a = e.shift() ?? {
    content: " ",
    type: "normal"
  }, s = [...i];
  if (o !== "" && s.push({
    content: o,
    type: "normal"
  }), s.push(a), t(s)) return Ga(e, t, r, s);
  if (i.length > 0)
    r.push(i), e.unshift(a);
  else if (a.content) {
    const [n, h] = iy(t, a);
    r.push([n]), h.content && e.unshift(h);
  }
  return Ga(e, t, r);
}
p(Ga, "splitLineToFitWidthRecursion");
function cl(e, t) {
  t && e.attr("style", t);
}
p(cl, "applyStyle");
var eu = 16384;
async function ay(e, t, r, i, o = !1, a = Xt(), s = 0) {
  const n = e.append("foreignObject");
  n.attr("width", `${Math.min(10 * r, eu)}px`), n.attr("height", `${Math.min(10 * r, eu)}px`);
  const h = n.append("xhtml:div"), c = Mo(t.label) ? await Wg(t.label.replace(Po.lineBreakRegex, `
`), a) : Pe(t.label, a), l = t.isNode ? "nodeLabel" : "edgeLabel", d = h.append("span");
  d.html(c), cl(d, t.labelStyle), d.attr("class", `${l} ${i}`), cl(h, t.labelStyle), h.style("display", "table-cell"), h.style("white-space", "nowrap"), h.style("line-height", "1.5"), r !== Number.POSITIVE_INFINITY && (h.style("max-width", r + "px"), h.style("text-align", "center")), h.attr("xmlns", "http://www.w3.org/1999/xhtml"), o && h.attr("class", "labelBkg");
  const u = await hi.measure(() => h.node().getBoundingClientRect());
  return u.width === r ? (h.style("display", "table"), h.style("white-space", "break-spaces"), h.style("width", r + "px")) : u.width < s && (h.style("display", "table"), h.style("width", s + "px"), h.style("text-align", "center")), n.node();
}
p(ay, "addHtmlSpan");
function fs(e, t, r, i = !1) {
  const o = e.append("tspan").attr("class", "text-outer-tspan").attr("x", 0).attr("y", t * r - 0.1 + "em").attr("dy", r + "em");
  return i && o.attr("text-anchor", "middle"), o;
}
p(fs, "createTspan");
function sy(e, t, r) {
  const i = e.append("text"), o = fs(i, 1, t);
  ys(o, r);
  const a = o.node().getComputedTextLength();
  return i.remove(), a;
}
p(sy, "computeWidthOfText");
function jT(e, t, r) {
  const i = e.append("text"), o = fs(i, 1, t);
  ys(o, [{
    content: r,
    type: "normal"
  }]);
  const a = o.node()?.getBoundingClientRect();
  return a && i.remove(), a;
}
p(jT, "computeDimensionOfText");
function ny(e, t, r, i = !1, o = !1) {
  const a = t.append("g"), s = a.insert("rect").attr("class", "background").attr("style", "stroke: none"), n = a.append("text").attr("y", "-10.1");
  o && n.attr("text-anchor", "middle");
  let h = 0;
  for (const c of r) {
    const l = /* @__PURE__ */ p((u) => sy(a, 1.1, u) <= e, "checkWidth"), d = l(c) ? [c] : oy(c, l);
    for (const u of d)
      ys(fs(n, h, 1.1, o), u), h++;
  }
  if (i) {
    const c = n.node().getBBox(), l = 2;
    return s.attr("x", c.x - l).attr("y", c.y - l).attr("width", c.width + 4).attr("height", c.height + 4), a.node();
  } else return n.node();
}
p(ny, "createFormattedText");
function dl(e) {
  return e.replace(/&(amp|lt|gt);/g, (t, r) => {
    switch (r) {
      case "amp":
        return "&";
      case "lt":
        return "<";
      case "gt":
        return ">";
      default:
        return t;
    }
  });
}
p(dl, "decodeHTMLEntities");
function ys(e, t) {
  e.text(""), t.forEach((r, i) => {
    const o = e.append("tspan").attr("font-style", r.type === "em" ? "italic" : "normal").attr("class", "text-inner-tspan").attr("font-weight", r.type === "strong" ? "bold" : "normal");
    i === 0 ? o.text(dl(r.content)) : o.text(" " + dl(r.content));
  });
}
p(ys, "updateTextContentAndStyles");
async function ly(e, t = {}) {
  const r = [];
  e.replace(/(fa[bklrs]?):fa-([\w-]+)/g, (o, a, s) => (r.push((async () => {
    const n = `${a}:${s}`;
    return await ef(n) ? await di(n, void 0, { class: "label-icon" }) : `<i class='${Pe(o, t).replace(":", " ")}'></i>`;
  })()), o));
  const i = await Promise.all(r);
  return e.replace(/(fa[bklrs]?):fa-([\w-]+)/g, () => i.shift() ?? "");
}
p(ly, "replaceIconSubstring");
var Ee = /* @__PURE__ */ p(async (e, t = "", { style: r = "", isTitle: i = !1, classes: o = "", useHtmlLabels: a = !0, markdown: s = !0, isNode: n = !0, width: h = 200, minWidth: c = 0, addSvgBackground: l = !1 } = {}, d) => {
  if (et.debug("XYZ createText", t, r, i, o, a, n, "addSvgBackground: ", l), a) {
    const u = s ? ty(t, d) : Jf(t), g = await ly(jr(u), d), y = t.replace(/\\\\/g, "\\");
    return await ay(e, {
      isNode: n,
      label: Mo(t) ? y : g,
      labelStyle: r.replace("fill:", "color:")
    }, h, o, l, d, c);
  } else {
    const u = jr(t.replace(/<br\s*\/?>/g, "<br/>")), g = ny(h, e, s ? Kf(u.replace("<br>", "<br/>"), d) : Qf(u), t ? l : !1, !n);
    if (n) {
      /stroke:/.exec(r) && (r = r.replace("stroke:", "lineColor:"));
      const y = r.replace(/stroke:[^;]+;?/g, "").replace(/stroke-width:[^;]+;?/g, "").replace(/fill:[^;]+;?/g, "").replace(/color:/g, "fill:");
      Ot(g).attr("style", y);
    } else {
      const y = r.replace(/stroke:[^;]+;?/g, "").replace(/stroke-width:[^;]+;?/g, "").replace(/fill:[^;]+;?/g, "").replace(/background:/g, "fill:");
      Ot(g).select("rect").attr("style", y.replace(/background:/g, "fill:"));
      const m = r.replace(/stroke:[^;]+;?/g, "").replace(/stroke-width:[^;]+;?/g, "").replace(/fill:[^;]+;?/g, "").replace(/color:/g, "fill:");
      Ot(g).select("text").attr("style", m);
    }
    return i ? Ot(g).selectAll("tspan.text-outer-tspan").classed("title-row", !0) : Ot(g).selectAll("tspan.text-outer-tspan").classed("row", !0), g;
  }
}, "createText");
function vn(e, t, r) {
  if (e && e.length) {
    const [i, o] = t, a = Math.PI / 180 * r, s = Math.cos(a), n = Math.sin(a);
    for (const h of e) {
      const [c, l] = h;
      h[0] = (c - i) * s - (l - o) * n + i, h[1] = (c - i) * n + (l - o) * s + o;
    }
  }
}
function HT(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}
function YT(e, t, r, i = 1) {
  const o = r, a = Math.max(t, 0.1), s = e[0] && e[0][0] && typeof e[0][0] == "number" ? [e] : e, n = [0, 0];
  if (o) for (const c of s) vn(c, n, o);
  const h = (function(c, l, d) {
    const u = [];
    for (const w of c) {
      const T = [...w];
      HT(T[0], T[T.length - 1]) || T.push([T[0][0], T[0][1]]), T.length > 2 && u.push(T);
    }
    const g = [];
    l = Math.max(l, 0.1);
    const y = [];
    for (const w of u) for (let T = 0; T < w.length - 1; T++) {
      const B = w[T], $ = w[T + 1];
      if (B[1] !== $[1]) {
        const F = Math.min(B[1], $[1]);
        y.push({
          ymin: F,
          ymax: Math.max(B[1], $[1]),
          x: F === B[1] ? B[0] : $[0],
          islope: ($[0] - B[0]) / ($[1] - B[1])
        });
      }
    }
    if (y.sort(((w, T) => w.ymin < T.ymin ? -1 : w.ymin > T.ymin ? 1 : w.x < T.x ? -1 : w.x > T.x ? 1 : w.ymax === T.ymax ? 0 : (w.ymax - T.ymax) / Math.abs(w.ymax - T.ymax))), !y.length) return g;
    let m = [], x = y[0].ymin, C = 0;
    for (; m.length || y.length; ) {
      if (y.length) {
        let w = -1;
        for (let T = 0; T < y.length && !(y[T].ymin > x); T++) w = T;
        y.splice(0, w + 1).forEach(((T) => {
          m.push({
            s: x,
            edge: T
          });
        }));
      }
      if (m = m.filter(((w) => !(w.edge.ymax <= x))), m.sort(((w, T) => w.edge.x === T.edge.x ? 0 : (w.edge.x - T.edge.x) / Math.abs(w.edge.x - T.edge.x))), (d !== 1 || C % l == 0) && m.length > 1) for (let w = 0; w < m.length; w += 2) {
        const T = w + 1;
        if (T >= m.length) break;
        const B = m[w].edge, $ = m[T].edge;
        g.push([[Math.round(B.x), x], [Math.round($.x), x]]);
      }
      x += d, m.forEach(((w) => {
        w.edge.x = w.edge.x + d * w.edge.islope;
      })), C++;
    }
    return g;
  })(s, a, i);
  if (o) {
    for (const c of s) vn(c, n, -o);
    (function(c, l, d) {
      const u = [];
      c.forEach(((g) => u.push(...g))), vn(u, l, d);
    })(h, n, -o);
  }
  return h;
}
function Ro(e, t) {
  var r;
  const i = t.hachureAngle + 90;
  let o = t.hachureGap;
  o < 0 && (o = 4 * t.strokeWidth), o = Math.round(Math.max(o, 0.1));
  let a = 1;
  return t.roughness >= 1 && (((r = t.randomizer) === null || r === void 0 ? void 0 : r.next()) || Math.random()) > 0.7 && (a = o), YT(e, o, i, a || 1);
}
var Dh = class {
  constructor(t) {
    this.helper = t;
  }
  fillPolygons(t, r) {
    return this._fillPolygons(t, r);
  }
  _fillPolygons(t, r) {
    const i = Ro(t, r);
    return {
      type: "fillSketch",
      ops: this.renderLines(i, r)
    };
  }
  renderLines(t, r) {
    const i = [];
    for (const o of t) i.push(...this.helper.doubleLineOps(o[0][0], o[0][1], o[1][0], o[1][1], r));
    return i;
  }
};
function ms(e) {
  const t = e[0], r = e[1];
  return Math.sqrt(Math.pow(t[0] - r[0], 2) + Math.pow(t[1] - r[1], 2));
}
var UT = class extends Dh {
  fillPolygons(t, r) {
    let i = r.hachureGap;
    i < 0 && (i = 4 * r.strokeWidth), i = Math.max(i, 0.1);
    const o = Ro(t, Object.assign({}, r, { hachureGap: i })), a = Math.PI / 180 * r.hachureAngle, s = [], n = 0.5 * i * Math.cos(a), h = 0.5 * i * Math.sin(a);
    for (const [c, l] of o) ms([c, l]) && s.push([[c[0] - n, c[1] + h], [...l]], [[c[0] + n, c[1] - h], [...l]]);
    return {
      type: "fillSketch",
      ops: this.renderLines(s, r)
    };
  }
}, GT = class extends Dh {
  fillPolygons(t, r) {
    const i = this._fillPolygons(t, r), o = Object.assign({}, r, { hachureAngle: r.hachureAngle + 90 }), a = this._fillPolygons(t, o);
    return i.ops = i.ops.concat(a.ops), i;
  }
}, VT = class {
  constructor(t) {
    this.helper = t;
  }
  fillPolygons(t, r) {
    const i = Ro(t, r = Object.assign({}, r, { hachureAngle: 0 }));
    return this.dotsOnLines(i, r);
  }
  dotsOnLines(t, r) {
    const i = [];
    let o = r.hachureGap;
    o < 0 && (o = 4 * r.strokeWidth), o = Math.max(o, 0.1);
    let a = r.fillWeight;
    a < 0 && (a = r.strokeWidth / 2);
    const s = o / 4;
    for (const n of t) {
      const h = ms(n), c = h / o, l = Math.ceil(c) - 1, d = h - l * o, u = (n[0][0] + n[1][0]) / 2 - o / 4, g = Math.min(n[0][1], n[1][1]);
      for (let y = 0; y < l; y++) {
        const m = g + d + y * o, x = u - s + 2 * Math.random() * s, C = m - s + 2 * Math.random() * s, w = this.helper.ellipse(x, C, a, a, r);
        i.push(...w.ops);
      }
    }
    return {
      type: "fillSketch",
      ops: i
    };
  }
}, XT = class {
  constructor(t) {
    this.helper = t;
  }
  fillPolygons(t, r) {
    const i = Ro(t, r);
    return {
      type: "fillSketch",
      ops: this.dashedLine(i, r)
    };
  }
  dashedLine(t, r) {
    const i = r.dashOffset < 0 ? r.hachureGap < 0 ? 4 * r.strokeWidth : r.hachureGap : r.dashOffset, o = r.dashGap < 0 ? r.hachureGap < 0 ? 4 * r.strokeWidth : r.hachureGap : r.dashGap, a = [];
    return t.forEach(((s) => {
      const n = ms(s), h = Math.floor(n / (i + o)), c = (n + o - h * (i + o)) / 2;
      let l = s[0], d = s[1];
      l[0] > d[0] && (l = s[1], d = s[0]);
      const u = Math.atan((d[1] - l[1]) / (d[0] - l[0]));
      for (let g = 0; g < h; g++) {
        const y = g * (i + o), m = y + i, x = [l[0] + y * Math.cos(u) + c * Math.cos(u), l[1] + y * Math.sin(u) + c * Math.sin(u)], C = [l[0] + m * Math.cos(u) + c * Math.cos(u), l[1] + m * Math.sin(u) + c * Math.sin(u)];
        a.push(...this.helper.doubleLineOps(x[0], x[1], C[0], C[1], r));
      }
    })), a;
  }
}, ZT = class {
  constructor(t) {
    this.helper = t;
  }
  fillPolygons(t, r) {
    const i = r.hachureGap < 0 ? 4 * r.strokeWidth : r.hachureGap, o = r.zigzagOffset < 0 ? i : r.zigzagOffset, a = Ro(t, r = Object.assign({}, r, { hachureGap: i + o }));
    return {
      type: "fillSketch",
      ops: this.zigzagLines(a, o, r)
    };
  }
  zigzagLines(t, r, i) {
    const o = [];
    return t.forEach(((a) => {
      const s = ms(a), n = Math.round(s / (2 * r));
      let h = a[0], c = a[1];
      h[0] > c[0] && (h = a[1], c = a[0]);
      const l = Math.atan((c[1] - h[1]) / (c[0] - h[0]));
      for (let d = 0; d < n; d++) {
        const u = 2 * d * r, g = 2 * (d + 1) * r, y = Math.sqrt(2 * Math.pow(r, 2)), m = [h[0] + u * Math.cos(l), h[1] + u * Math.sin(l)], x = [h[0] + g * Math.cos(l), h[1] + g * Math.sin(l)], C = [m[0] + y * Math.cos(l + Math.PI / 4), m[1] + y * Math.sin(l + Math.PI / 4)];
        o.push(...this.helper.doubleLineOps(m[0], m[1], C[0], C[1], i), ...this.helper.doubleLineOps(C[0], C[1], x[0], x[1], i));
      }
    })), o;
  }
}, Te = {}, QT = class {
  constructor(t) {
    this.seed = t;
  }
  next() {
    return this.seed ? (2 ** 31 - 1 & (this.seed = Math.imul(48271, this.seed))) / 2 ** 31 : Math.random();
  }
}, KT = 0, _n = 1, ru = 2, ha = {
  A: 7,
  a: 7,
  C: 6,
  c: 6,
  H: 1,
  h: 1,
  L: 2,
  l: 2,
  M: 2,
  m: 2,
  Q: 4,
  q: 4,
  S: 4,
  s: 4,
  T: 2,
  t: 2,
  V: 1,
  v: 1,
  Z: 0,
  z: 0
};
function Ln(e, t) {
  return e.type === t;
}
function qh(e) {
  const t = [], r = (function(s) {
    const n = new Array();
    for (; s !== ""; ) if (s.match(/^([ \t\r\n,]+)/)) s = s.substr(RegExp.$1.length);
    else if (s.match(/^([aAcChHlLmMqQsStTvVzZ])/)) n[n.length] = {
      type: KT,
      text: RegExp.$1
    }, s = s.substr(RegExp.$1.length);
    else {
      if (!s.match(/^(([-+]?[0-9]+(\.[0-9]*)?|[-+]?\.[0-9]+)([eE][-+]?[0-9]+)?)/)) return [];
      n[n.length] = {
        type: _n,
        text: `${parseFloat(RegExp.$1)}`
      }, s = s.substr(RegExp.$1.length);
    }
    return n[n.length] = {
      type: ru,
      text: ""
    }, n;
  })(e);
  let i = "BOD", o = 0, a = r[o];
  for (; !Ln(a, ru); ) {
    let s = 0;
    const n = [];
    if (i === "BOD") {
      if (a.text !== "M" && a.text !== "m") return qh("M0,0" + e);
      o++, s = ha[a.text], i = a.text;
    } else Ln(a, _n) ? s = ha[i] : (o++, s = ha[a.text], i = a.text);
    if (!(o + s < r.length)) throw new Error("Path data ended short");
    for (let h = o; h < o + s; h++) {
      const c = r[h];
      if (!Ln(c, _n)) throw new Error("Param not a number: " + i + "," + c.text);
      n[n.length] = +c.text;
    }
    if (typeof ha[i] != "number") throw new Error("Bad segment: " + i);
    {
      const h = {
        key: i,
        data: n
      };
      t.push(h), o += s, a = r[o], i === "M" && (i = "L"), i === "m" && (i = "l");
    }
  }
  return t;
}
function hy(e) {
  let t = 0, r = 0, i = 0, o = 0;
  const a = [];
  for (const { key: s, data: n } of e) switch (s) {
    case "M":
      a.push({
        key: "M",
        data: [...n]
      }), [t, r] = n, [i, o] = n;
      break;
    case "m":
      t += n[0], r += n[1], a.push({
        key: "M",
        data: [t, r]
      }), i = t, o = r;
      break;
    case "L":
      a.push({
        key: "L",
        data: [...n]
      }), [t, r] = n;
      break;
    case "l":
      t += n[0], r += n[1], a.push({
        key: "L",
        data: [t, r]
      });
      break;
    case "C":
      a.push({
        key: "C",
        data: [...n]
      }), t = n[4], r = n[5];
      break;
    case "c": {
      const h = n.map(((c, l) => l % 2 ? c + r : c + t));
      a.push({
        key: "C",
        data: h
      }), t = h[4], r = h[5];
      break;
    }
    case "Q":
      a.push({
        key: "Q",
        data: [...n]
      }), t = n[2], r = n[3];
      break;
    case "q": {
      const h = n.map(((c, l) => l % 2 ? c + r : c + t));
      a.push({
        key: "Q",
        data: h
      }), t = h[2], r = h[3];
      break;
    }
    case "A":
      a.push({
        key: "A",
        data: [...n]
      }), t = n[5], r = n[6];
      break;
    case "a":
      t += n[5], r += n[6], a.push({
        key: "A",
        data: [
          n[0],
          n[1],
          n[2],
          n[3],
          n[4],
          t,
          r
        ]
      });
      break;
    case "H":
      a.push({
        key: "H",
        data: [...n]
      }), t = n[0];
      break;
    case "h":
      t += n[0], a.push({
        key: "H",
        data: [t]
      });
      break;
    case "V":
      a.push({
        key: "V",
        data: [...n]
      }), r = n[0];
      break;
    case "v":
      r += n[0], a.push({
        key: "V",
        data: [r]
      });
      break;
    case "S":
      a.push({
        key: "S",
        data: [...n]
      }), t = n[2], r = n[3];
      break;
    case "s": {
      const h = n.map(((c, l) => l % 2 ? c + r : c + t));
      a.push({
        key: "S",
        data: h
      }), t = h[2], r = h[3];
      break;
    }
    case "T":
      a.push({
        key: "T",
        data: [...n]
      }), t = n[0], r = n[1];
      break;
    case "t":
      t += n[0], r += n[1], a.push({
        key: "T",
        data: [t, r]
      });
      break;
    case "Z":
    case "z":
      a.push({
        key: "Z",
        data: []
      }), t = i, r = o;
  }
  return a;
}
function cy(e) {
  const t = [];
  let r = "", i = 0, o = 0, a = 0, s = 0, n = 0, h = 0;
  for (const { key: c, data: l } of e) {
    switch (c) {
      case "M":
        t.push({
          key: "M",
          data: [...l]
        }), [i, o] = l, [a, s] = l;
        break;
      case "C":
        t.push({
          key: "C",
          data: [...l]
        }), i = l[4], o = l[5], n = l[2], h = l[3];
        break;
      case "L":
        t.push({
          key: "L",
          data: [...l]
        }), [i, o] = l;
        break;
      case "H":
        i = l[0], t.push({
          key: "L",
          data: [i, o]
        });
        break;
      case "V":
        o = l[0], t.push({
          key: "L",
          data: [i, o]
        });
        break;
      case "S": {
        let d = 0, u = 0;
        r === "C" || r === "S" ? (d = i + (i - n), u = o + (o - h)) : (d = i, u = o), t.push({
          key: "C",
          data: [
            d,
            u,
            ...l
          ]
        }), n = l[0], h = l[1], i = l[2], o = l[3];
        break;
      }
      case "T": {
        const [d, u] = l;
        let g = 0, y = 0;
        r === "Q" || r === "T" ? (g = i + (i - n), y = o + (o - h)) : (g = i, y = o);
        const m = i + 2 * (g - i) / 3, x = o + 2 * (y - o) / 3, C = d + 2 * (g - d) / 3, w = u + 2 * (y - u) / 3;
        t.push({
          key: "C",
          data: [
            m,
            x,
            C,
            w,
            d,
            u
          ]
        }), n = g, h = y, i = d, o = u;
        break;
      }
      case "Q": {
        const [d, u, g, y] = l, m = i + 2 * (d - i) / 3, x = o + 2 * (u - o) / 3, C = g + 2 * (d - g) / 3, w = y + 2 * (u - y) / 3;
        t.push({
          key: "C",
          data: [
            m,
            x,
            C,
            w,
            g,
            y
          ]
        }), n = d, h = u, i = g, o = y;
        break;
      }
      case "A": {
        const d = Math.abs(l[0]), u = Math.abs(l[1]), g = l[2], y = l[3], m = l[4], x = l[5], C = l[6];
        d === 0 || u === 0 ? (t.push({
          key: "C",
          data: [
            i,
            o,
            x,
            C,
            x,
            C
          ]
        }), i = x, o = C) : (i !== x || o !== C) && (dy(i, o, x, C, d, u, g, y, m).forEach((function(w) {
          t.push({
            key: "C",
            data: w
          });
        })), i = x, o = C);
        break;
      }
      case "Z":
        t.push({
          key: "Z",
          data: []
        }), i = a, o = s;
    }
    r = c;
  }
  return t;
}
function ro(e, t, r) {
  return [e * Math.cos(r) - t * Math.sin(r), e * Math.sin(r) + t * Math.cos(r)];
}
function dy(e, t, r, i, o, a, s, n, h, c) {
  const l = (d = s, Math.PI * d / 180);
  var d;
  let u = [], g = 0, y = 0, m = 0, x = 0;
  if (c) [g, y, m, x] = c;
  else {
    [e, t] = ro(e, t, -l), [r, i] = ro(r, i, -l);
    const N = (e - r) / 2, G = (t - i) / 2;
    let I = N * N / (o * o) + G * G / (a * a);
    I > 1 && (I = Math.sqrt(I), o *= I, a *= I);
    const v = o * o, O = a * a, rt = v * O - v * G * G - O * N * N, _ = v * G * G + O * N * N, J = (n === h ? -1 : 1) * Math.sqrt(Math.abs(rt / _));
    m = J * o * G / a + (e + r) / 2, x = J * -a * N / o + (t + i) / 2, g = Math.asin(parseFloat(((t - x) / a).toFixed(9))), y = Math.asin(parseFloat(((i - x) / a).toFixed(9))), e < m && (g = Math.PI - g), r < m && (y = Math.PI - y), g < 0 && (g = 2 * Math.PI + g), y < 0 && (y = 2 * Math.PI + y), h && g > y && (g -= 2 * Math.PI), !h && y > g && (y -= 2 * Math.PI);
  }
  let C = y - g;
  if (Math.abs(C) > 120 * Math.PI / 180) {
    const N = y, G = r, I = i;
    y = h && y > g ? g + 120 * Math.PI / 180 * 1 : g + 120 * Math.PI / 180 * -1, u = dy(r = m + o * Math.cos(y), i = x + a * Math.sin(y), G, I, o, a, s, 0, h, [
      y,
      N,
      m,
      x
    ]);
  }
  C = y - g;
  const w = Math.cos(g), T = Math.sin(g), B = Math.cos(y), $ = Math.sin(y), F = Math.tan(C / 4), M = 4 / 3 * o * F, L = 4 / 3 * a * F, W = [e, t], D = [e + M * T, t - L * w], Y = [r + M * $, i - L * B], j = [r, i];
  if (D[0] = 2 * W[0] - D[0], D[1] = 2 * W[1] - D[1], c) return [
    D,
    Y,
    j
  ].concat(u);
  {
    u = [
      D,
      Y,
      j
    ].concat(u);
    const N = [];
    for (let G = 0; G < u.length; G += 3) {
      const I = ro(u[G][0], u[G][1], l), v = ro(u[G + 1][0], u[G + 1][1], l), O = ro(u[G + 2][0], u[G + 2][1], l);
      N.push([
        I[0],
        I[1],
        v[0],
        v[1],
        O[0],
        O[1]
      ]);
    }
    return N;
  }
}
var JT = {
  randOffset: function(e, t) {
    return Lt(e, t);
  },
  randOffsetWithRange: function(e, t, r) {
    return Va(e, t, r);
  },
  ellipse: function(e, t, r, i, o) {
    return ul(e, t, o, py(r, i, o)).opset;
  },
  doubleLineOps: function(e, t, r, i, o) {
    return Hr(e, t, r, i, o, !0);
  }
};
function uy(e, t, r, i, o) {
  return {
    type: "path",
    ops: Hr(e, t, r, i, o)
  };
}
function wa(e, t, r) {
  const i = (e || []).length;
  if (i > 2) {
    const o = [];
    for (let a = 0; a < i - 1; a++) o.push(...Hr(e[a][0], e[a][1], e[a + 1][0], e[a + 1][1], r));
    return t && o.push(...Hr(e[i - 1][0], e[i - 1][1], e[0][0], e[0][1], r)), {
      type: "path",
      ops: o
    };
  }
  return i === 2 ? uy(e[0][0], e[0][1], e[1][0], e[1][1], r) : {
    type: "path",
    ops: []
  };
}
function tB(e, t, r, i, o) {
  return (function(a, s) {
    return wa(a, !0, s);
  })([
    [e, t],
    [e + r, t],
    [e + r, t + i],
    [e, t + i]
  ], o);
}
function iu(e, t) {
  if (e.length) {
    const r = typeof e[0][0] == "number" ? [e] : e, i = ca(r[0], 1 * (1 + 0.2 * t.roughness), t), o = t.disableMultiStroke ? [] : ca(r[0], 1.5 * (1 + 0.22 * t.roughness), su(t));
    for (let a = 1; a < r.length; a++) {
      const s = r[a];
      if (s.length) {
        const n = ca(s, 1 * (1 + 0.2 * t.roughness), t), h = t.disableMultiStroke ? [] : ca(s, 1.5 * (1 + 0.22 * t.roughness), su(t));
        for (const c of n) c.op !== "move" && i.push(c);
        for (const c of h) c.op !== "move" && o.push(c);
      }
    }
    return {
      type: "path",
      ops: i.concat(o)
    };
  }
  return {
    type: "path",
    ops: []
  };
}
function py(e, t, r) {
  const i = Math.sqrt(2 * Math.PI * Math.sqrt((Math.pow(e / 2, 2) + Math.pow(t / 2, 2)) / 2)), o = Math.ceil(Math.max(r.curveStepCount, r.curveStepCount / Math.sqrt(200) * i)), a = 2 * Math.PI / o;
  let s = Math.abs(e / 2), n = Math.abs(t / 2);
  const h = 1 - r.curveFitting;
  return s += Lt(s * h, r), n += Lt(n * h, r), {
    increment: a,
    rx: s,
    ry: n
  };
}
function ul(e, t, r, i) {
  const [o, a] = nu(i.increment, e, t, i.rx, i.ry, 1, i.increment * Va(0.1, Va(0.4, 1, r), r), r);
  let s = Xa(o, null, r);
  if (!r.disableMultiStroke && r.roughness !== 0) {
    const [n] = nu(i.increment, e, t, i.rx, i.ry, 1.5, 0, r), h = Xa(n, null, r);
    s = s.concat(h);
  }
  return {
    estimatedPoints: a,
    opset: {
      type: "path",
      ops: s
    }
  };
}
function ou(e, t, r, i, o, a, s, n, h) {
  const c = e, l = t;
  let d = Math.abs(r / 2), u = Math.abs(i / 2);
  d += Lt(0.01 * d, h), u += Lt(0.01 * u, h);
  let g = o, y = a;
  for (; g < 0; ) g += 2 * Math.PI, y += 2 * Math.PI;
  y - g > 2 * Math.PI && (g = 0, y = 2 * Math.PI);
  const m = 2 * Math.PI / h.curveStepCount, x = Math.min(m / 2, (y - g) / 2), C = lu(x, c, l, d, u, g, y, 1, h);
  if (!h.disableMultiStroke) {
    const w = lu(x, c, l, d, u, g, y, 1.5, h);
    C.push(...w);
  }
  return s && (n ? C.push(...Hr(c, l, c + d * Math.cos(g), l + u * Math.sin(g), h), ...Hr(c, l, c + d * Math.cos(y), l + u * Math.sin(y), h)) : C.push({
    op: "lineTo",
    data: [c, l]
  }, {
    op: "lineTo",
    data: [c + d * Math.cos(g), l + u * Math.sin(g)]
  })), {
    type: "path",
    ops: C
  };
}
function au(e, t) {
  const r = cy(hy(qh(e))), i = [];
  let o = [0, 0], a = [0, 0];
  for (const { key: s, data: n } of r) switch (s) {
    case "M":
      a = [n[0], n[1]], o = [n[0], n[1]];
      break;
    case "L":
      i.push(...Hr(a[0], a[1], n[0], n[1], t)), a = [n[0], n[1]];
      break;
    case "C": {
      const [h, c, l, d, u, g] = n;
      i.push(...eB(h, c, l, d, u, g, a, t)), a = [u, g];
      break;
    }
    case "Z":
      i.push(...Hr(a[0], a[1], o[0], o[1], t)), a = [o[0], o[1]];
  }
  return {
    type: "path",
    ops: i
  };
}
function Fn(e, t) {
  const r = [];
  for (const i of e) if (i.length) {
    const o = t.maxRandomnessOffset || 0, a = i.length;
    if (a > 2) {
      r.push({
        op: "move",
        data: [i[0][0] + Lt(o, t), i[0][1] + Lt(o, t)]
      });
      for (let s = 1; s < a; s++) r.push({
        op: "lineTo",
        data: [i[s][0] + Lt(o, t), i[s][1] + Lt(o, t)]
      });
    }
  }
  return {
    type: "fillPath",
    ops: r
  };
}
function xi(e, t) {
  return (function(r, i) {
    let o = r.fillStyle || "hachure";
    if (!Te[o]) switch (o) {
      case "zigzag":
        Te[o] || (Te[o] = new UT(i));
        break;
      case "cross-hatch":
        Te[o] || (Te[o] = new GT(i));
        break;
      case "dots":
        Te[o] || (Te[o] = new VT(i));
        break;
      case "dashed":
        Te[o] || (Te[o] = new XT(i));
        break;
      case "zigzag-line":
        Te[o] || (Te[o] = new ZT(i));
        break;
      default:
        o = "hachure", Te[o] || (Te[o] = new Dh(i));
    }
    return Te[o];
  })(t, JT).fillPolygons(e, t);
}
function su(e) {
  const t = Object.assign({}, e);
  return t.randomizer = void 0, e.seed && (t.seed = e.seed + 1), t;
}
function gy(e) {
  return e.randomizer || (e.randomizer = new QT(e.seed || 0)), e.randomizer.next();
}
function Va(e, t, r, i = 1) {
  return r.roughness * i * (gy(r) * (t - e) + e);
}
function Lt(e, t, r = 1) {
  return Va(-e, e, t, r);
}
function Hr(e, t, r, i, o, a = !1) {
  const s = a ? o.disableMultiStrokeFill : o.disableMultiStroke, n = pl(e, t, r, i, o, !0, !1);
  if (s) return n;
  const h = pl(e, t, r, i, o, !0, !0);
  return n.concat(h);
}
function pl(e, t, r, i, o, a, s) {
  const n = Math.pow(e - r, 2) + Math.pow(t - i, 2), h = Math.sqrt(n);
  let c = 1;
  c = h < 200 ? 1 : h > 500 ? 0.4 : -16668e-7 * h + 1.233334;
  let l = o.maxRandomnessOffset || 0;
  l * l * 100 > n && (l = h / 10);
  const d = l / 2, u = 0.2 + 0.2 * gy(o);
  let g = o.bowing * o.maxRandomnessOffset * (i - t) / 200, y = o.bowing * o.maxRandomnessOffset * (e - r) / 200;
  g = Lt(g, o, c), y = Lt(y, o, c);
  const m = [], x = () => Lt(d, o, c), C = () => Lt(l, o, c), w = o.preserveVertices;
  return s ? m.push({
    op: "move",
    data: [e + (w ? 0 : x()), t + (w ? 0 : x())]
  }) : m.push({
    op: "move",
    data: [e + (w ? 0 : Lt(l, o, c)), t + (w ? 0 : Lt(l, o, c))]
  }), s ? m.push({
    op: "bcurveTo",
    data: [
      g + e + (r - e) * u + x(),
      y + t + (i - t) * u + x(),
      g + e + 2 * (r - e) * u + x(),
      y + t + 2 * (i - t) * u + x(),
      r + (w ? 0 : x()),
      i + (w ? 0 : x())
    ]
  }) : m.push({
    op: "bcurveTo",
    data: [
      g + e + (r - e) * u + C(),
      y + t + (i - t) * u + C(),
      g + e + 2 * (r - e) * u + C(),
      y + t + 2 * (i - t) * u + C(),
      r + (w ? 0 : C()),
      i + (w ? 0 : C())
    ]
  }), m;
}
function ca(e, t, r) {
  if (!e.length) return [];
  const i = [];
  i.push([e[0][0] + Lt(t, r), e[0][1] + Lt(t, r)]), i.push([e[0][0] + Lt(t, r), e[0][1] + Lt(t, r)]);
  for (let o = 1; o < e.length; o++) i.push([e[o][0] + Lt(t, r), e[o][1] + Lt(t, r)]), o === e.length - 1 && i.push([e[o][0] + Lt(t, r), e[o][1] + Lt(t, r)]);
  return Xa(i, null, r);
}
function Xa(e, t, r) {
  const i = e.length, o = [];
  if (i > 3) {
    const a = [], s = 1 - r.curveTightness;
    o.push({
      op: "move",
      data: [e[1][0], e[1][1]]
    });
    for (let n = 1; n + 2 < i; n++) {
      const h = e[n];
      a[0] = [h[0], h[1]], a[1] = [h[0] + (s * e[n + 1][0] - s * e[n - 1][0]) / 6, h[1] + (s * e[n + 1][1] - s * e[n - 1][1]) / 6], a[2] = [e[n + 1][0] + (s * e[n][0] - s * e[n + 2][0]) / 6, e[n + 1][1] + (s * e[n][1] - s * e[n + 2][1]) / 6], a[3] = [e[n + 1][0], e[n + 1][1]], o.push({
        op: "bcurveTo",
        data: [
          a[1][0],
          a[1][1],
          a[2][0],
          a[2][1],
          a[3][0],
          a[3][1]
        ]
      });
    }
  } else i === 3 ? (o.push({
    op: "move",
    data: [e[1][0], e[1][1]]
  }), o.push({
    op: "bcurveTo",
    data: [
      e[1][0],
      e[1][1],
      e[2][0],
      e[2][1],
      e[2][0],
      e[2][1]
    ]
  })) : i === 2 && o.push(...pl(e[0][0], e[0][1], e[1][0], e[1][1], r, !0, !0));
  return o;
}
function nu(e, t, r, i, o, a, s, n) {
  const h = [], c = [];
  if (n.roughness === 0) {
    e /= 4, c.push([t + i * Math.cos(-e), r + o * Math.sin(-e)]);
    for (let l = 0; l <= 2 * Math.PI; l += e) {
      const d = [t + i * Math.cos(l), r + o * Math.sin(l)];
      h.push(d), c.push(d);
    }
    c.push([t + i * Math.cos(0), r + o * Math.sin(0)]), c.push([t + i * Math.cos(e), r + o * Math.sin(e)]);
  } else {
    const l = Lt(0.5, n) - Math.PI / 2;
    c.push([Lt(a, n) + t + 0.9 * i * Math.cos(l - e), Lt(a, n) + r + 0.9 * o * Math.sin(l - e)]);
    const d = 2 * Math.PI + l - 0.01;
    for (let u = l; u < d; u += e) {
      const g = [Lt(a, n) + t + i * Math.cos(u), Lt(a, n) + r + o * Math.sin(u)];
      h.push(g), c.push(g);
    }
    c.push([Lt(a, n) + t + i * Math.cos(l + 2 * Math.PI + 0.5 * s), Lt(a, n) + r + o * Math.sin(l + 2 * Math.PI + 0.5 * s)]), c.push([Lt(a, n) + t + 0.98 * i * Math.cos(l + s), Lt(a, n) + r + 0.98 * o * Math.sin(l + s)]), c.push([Lt(a, n) + t + 0.9 * i * Math.cos(l + 0.5 * s), Lt(a, n) + r + 0.9 * o * Math.sin(l + 0.5 * s)]);
  }
  return [c, h];
}
function lu(e, t, r, i, o, a, s, n, h) {
  const c = a + Lt(0.1, h), l = [];
  l.push([Lt(n, h) + t + 0.9 * i * Math.cos(c - e), Lt(n, h) + r + 0.9 * o * Math.sin(c - e)]);
  for (let d = c; d <= s; d += e) l.push([Lt(n, h) + t + i * Math.cos(d), Lt(n, h) + r + o * Math.sin(d)]);
  return l.push([t + i * Math.cos(s), r + o * Math.sin(s)]), l.push([t + i * Math.cos(s), r + o * Math.sin(s)]), Xa(l, null, h);
}
function eB(e, t, r, i, o, a, s, n) {
  const h = [], c = [n.maxRandomnessOffset || 1, (n.maxRandomnessOffset || 1) + 0.3];
  let l = [0, 0];
  const d = n.disableMultiStroke ? 1 : 2, u = n.preserveVertices;
  for (let g = 0; g < d; g++) g === 0 ? h.push({
    op: "move",
    data: [s[0], s[1]]
  }) : h.push({
    op: "move",
    data: [s[0] + (u ? 0 : Lt(c[0], n)), s[1] + (u ? 0 : Lt(c[0], n))]
  }), l = u ? [o, a] : [o + Lt(c[g], n), a + Lt(c[g], n)], h.push({
    op: "bcurveTo",
    data: [
      e + Lt(c[g], n),
      t + Lt(c[g], n),
      r + Lt(c[g], n),
      i + Lt(c[g], n),
      l[0],
      l[1]
    ]
  });
  return h;
}
function io(e) {
  return [...e];
}
function hu(e, t = 0) {
  const r = e.length;
  if (r < 3) throw new Error("A curve must have at least three points.");
  const i = [];
  if (r === 3) i.push(io(e[0]), io(e[1]), io(e[2]), io(e[2]));
  else {
    const o = [];
    o.push(e[0], e[0]);
    for (let n = 1; n < e.length; n++) o.push(e[n]), n === e.length - 1 && o.push(e[n]);
    const a = [], s = 1 - t;
    i.push(io(o[0]));
    for (let n = 1; n + 2 < o.length; n++) {
      const h = o[n];
      a[0] = [h[0], h[1]], a[1] = [h[0] + (s * o[n + 1][0] - s * o[n - 1][0]) / 6, h[1] + (s * o[n + 1][1] - s * o[n - 1][1]) / 6], a[2] = [o[n + 1][0] + (s * o[n][0] - s * o[n + 2][0]) / 6, o[n + 1][1] + (s * o[n][1] - s * o[n + 2][1]) / 6], a[3] = [o[n + 1][0], o[n + 1][1]], i.push(a[1], a[2], a[3]);
    }
  }
  return i;
}
function Sa(e, t) {
  return Math.pow(e[0] - t[0], 2) + Math.pow(e[1] - t[1], 2);
}
function rB(e, t, r) {
  const i = Sa(t, r);
  if (i === 0) return Sa(e, t);
  let o = ((e[0] - t[0]) * (r[0] - t[0]) + (e[1] - t[1]) * (r[1] - t[1])) / i;
  return o = Math.max(0, Math.min(1, o)), Sa(e, ti(t, r, o));
}
function ti(e, t, r) {
  return [e[0] + (t[0] - e[0]) * r, e[1] + (t[1] - e[1]) * r];
}
function gl(e, t, r, i) {
  const o = i || [];
  if ((function(n, h) {
    const c = n[h + 0], l = n[h + 1], d = n[h + 2], u = n[h + 3];
    let g = 3 * l[0] - 2 * c[0] - u[0];
    g *= g;
    let y = 3 * l[1] - 2 * c[1] - u[1];
    y *= y;
    let m = 3 * d[0] - 2 * u[0] - c[0];
    m *= m;
    let x = 3 * d[1] - 2 * u[1] - c[1];
    return x *= x, g < m && (g = m), y < x && (y = x), g + y;
  })(e, t) < r) {
    const n = e[t + 0];
    o.length ? (a = o[o.length - 1], s = n, Math.sqrt(Sa(a, s)) > 1 && o.push(n)) : o.push(n), o.push(e[t + 3]);
  } else {
    const n = e[t + 0], h = e[t + 1], c = e[t + 2], l = e[t + 3], d = ti(n, h, 0.5), u = ti(h, c, 0.5), g = ti(c, l, 0.5), y = ti(d, u, 0.5), m = ti(u, g, 0.5), x = ti(y, m, 0.5);
    gl([
      n,
      d,
      y,
      x
    ], 0, r, o), gl([
      x,
      m,
      g,
      l
    ], 0, r, o);
  }
  var a, s;
  return o;
}
function iB(e, t) {
  return Za(e, 0, e.length, t);
}
function Za(e, t, r, i, o) {
  const a = o || [], s = e[t], n = e[r - 1];
  let h = 0, c = 1;
  for (let l = t + 1; l < r - 1; ++l) {
    const d = rB(e[l], s, n);
    d > h && (h = d, c = l);
  }
  return Math.sqrt(h) > i ? (Za(e, t, c + 1, i, a), Za(e, c, r, i, a)) : (a.length || a.push(s), a.push(n)), a;
}
function Mn(e, t = 0.15, r) {
  const i = [], o = (e.length - 1) / 3;
  for (let a = 0; a < o; a++) gl(e, 3 * a, t, i);
  return r && r > 0 ? Za(i, 0, i.length, r) : i;
}
var Le = "none", Qa = class {
  constructor(t) {
    this.defaultOptions = {
      maxRandomnessOffset: 2,
      roughness: 1,
      bowing: 1,
      stroke: "#000",
      strokeWidth: 1,
      curveTightness: 0,
      curveFitting: 0.95,
      curveStepCount: 9,
      fillStyle: "hachure",
      fillWeight: -1,
      hachureAngle: -41,
      hachureGap: -1,
      dashOffset: -1,
      dashGap: -1,
      zigzagOffset: -1,
      seed: 0,
      disableMultiStroke: !1,
      disableMultiStrokeFill: !1,
      preserveVertices: !1,
      fillShapeRoughnessGain: 0.8
    }, this.config = t || {}, this.config.options && (this.defaultOptions = this._o(this.config.options));
  }
  static newSeed() {
    return Math.floor(Math.random() * 2 ** 31);
  }
  _o(t) {
    return t ? Object.assign({}, this.defaultOptions, t) : this.defaultOptions;
  }
  _d(t, r, i) {
    return {
      shape: t,
      sets: r || [],
      options: i || this.defaultOptions
    };
  }
  line(t, r, i, o, a) {
    const s = this._o(a);
    return this._d("line", [uy(t, r, i, o, s)], s);
  }
  rectangle(t, r, i, o, a) {
    const s = this._o(a), n = [], h = tB(t, r, i, o, s);
    if (s.fill) {
      const c = [
        [t, r],
        [t + i, r],
        [t + i, r + o],
        [t, r + o]
      ];
      s.fillStyle === "solid" ? n.push(Fn([c], s)) : n.push(xi([c], s));
    }
    return s.stroke !== Le && n.push(h), this._d("rectangle", n, s);
  }
  ellipse(t, r, i, o, a) {
    const s = this._o(a), n = [], h = py(i, o, s), c = ul(t, r, s, h);
    if (s.fill) if (s.fillStyle === "solid") {
      const l = ul(t, r, s, h).opset;
      l.type = "fillPath", n.push(l);
    } else n.push(xi([c.estimatedPoints], s));
    return s.stroke !== Le && n.push(c.opset), this._d("ellipse", n, s);
  }
  circle(t, r, i, o) {
    const a = this.ellipse(t, r, i, i, o);
    return a.shape = "circle", a;
  }
  linearPath(t, r) {
    const i = this._o(r);
    return this._d("linearPath", [wa(t, !1, i)], i);
  }
  arc(t, r, i, o, a, s, n = !1, h) {
    const c = this._o(h), l = [], d = ou(t, r, i, o, a, s, n, !0, c);
    if (n && c.fill) if (c.fillStyle === "solid") {
      const u = Object.assign({}, c);
      u.disableMultiStroke = !0;
      const g = ou(t, r, i, o, a, s, !0, !1, u);
      g.type = "fillPath", l.push(g);
    } else l.push((function(u, g, y, m, x, C, w) {
      const T = u, B = g;
      let $ = Math.abs(y / 2), F = Math.abs(m / 2);
      $ += Lt(0.01 * $, w), F += Lt(0.01 * F, w);
      let M = x, L = C;
      for (; M < 0; ) M += 2 * Math.PI, L += 2 * Math.PI;
      L - M > 2 * Math.PI && (M = 0, L = 2 * Math.PI);
      const W = (L - M) / w.curveStepCount, D = [];
      for (let Y = M; Y <= L; Y += W) D.push([T + $ * Math.cos(Y), B + F * Math.sin(Y)]);
      return D.push([T + $ * Math.cos(L), B + F * Math.sin(L)]), D.push([T, B]), xi([D], w);
    })(t, r, i, o, a, s, c));
    return c.stroke !== Le && l.push(d), this._d("arc", l, c);
  }
  curve(t, r) {
    const i = this._o(r), o = [], a = iu(t, i);
    if (i.fill && i.fill !== Le) if (i.fillStyle === "solid") {
      const s = iu(t, Object.assign(Object.assign({}, i), {
        disableMultiStroke: !0,
        roughness: i.roughness ? i.roughness + i.fillShapeRoughnessGain : 0
      }));
      o.push({
        type: "fillPath",
        ops: this._mergedShape(s.ops)
      });
    } else {
      const s = [], n = t;
      if (n.length) {
        const h = typeof n[0][0] == "number" ? [n] : n;
        for (const c of h) c.length < 3 ? s.push(...c) : c.length === 3 ? s.push(...Mn(hu([
          c[0],
          c[0],
          c[1],
          c[2]
        ]), 10, (1 + i.roughness) / 2)) : s.push(...Mn(hu(c), 10, (1 + i.roughness) / 2));
      }
      s.length && o.push(xi([s], i));
    }
    return i.stroke !== Le && o.push(a), this._d("curve", o, i);
  }
  polygon(t, r) {
    const i = this._o(r), o = [], a = wa(t, !0, i);
    return i.fill && (i.fillStyle === "solid" ? o.push(Fn([t], i)) : o.push(xi([t], i))), i.stroke !== Le && o.push(a), this._d("polygon", o, i);
  }
  path(t, r) {
    const i = this._o(r), o = [];
    if (!t) return this._d("path", o, i);
    t = (t || "").replace(/\n/g, " ").replace(/(-\s)/g, "-").replace("/(ss)/g", " ");
    const a = i.fill && i.fill !== "transparent" && i.fill !== Le, s = i.stroke !== Le, n = !!(i.simplification && i.simplification < 1), h = (function(l, d, u) {
      const g = cy(hy(qh(l))), y = [];
      let m = [], x = [0, 0], C = [];
      const w = () => {
        C.length >= 4 && m.push(...Mn(C, d)), C = [];
      }, T = () => {
        w(), m.length && (y.push(m), m = []);
      };
      for (const { key: $, data: F } of g) switch ($) {
        case "M":
          T(), x = [F[0], F[1]], m.push(x);
          break;
        case "L":
          w(), m.push([F[0], F[1]]);
          break;
        case "C":
          if (!C.length) {
            const M = m.length ? m[m.length - 1] : x;
            C.push([M[0], M[1]]);
          }
          C.push([F[0], F[1]]), C.push([F[2], F[3]]), C.push([F[4], F[5]]);
          break;
        case "Z":
          w(), m.push([x[0], x[1]]);
      }
      if (T(), !u) return y;
      const B = [];
      for (const $ of y) {
        const F = iB($, u);
        F.length && B.push(F);
      }
      return B;
    })(t, 1, n ? 4 - 4 * (i.simplification || 1) : (1 + i.roughness) / 2), c = au(t, i);
    if (a) if (i.fillStyle === "solid") if (h.length === 1) {
      const l = au(t, Object.assign(Object.assign({}, i), {
        disableMultiStroke: !0,
        roughness: i.roughness ? i.roughness + i.fillShapeRoughnessGain : 0
      }));
      o.push({
        type: "fillPath",
        ops: this._mergedShape(l.ops)
      });
    } else o.push(Fn(h, i));
    else o.push(xi(h, i));
    return s && (n ? h.forEach(((l) => {
      o.push(wa(l, !1, i));
    })) : o.push(c)), this._d("path", o, i);
  }
  opsToPath(t, r) {
    let i = "";
    for (const o of t.ops) {
      const a = typeof r == "number" && r >= 0 ? o.data.map(((s) => +s.toFixed(r))) : o.data;
      switch (o.op) {
        case "move":
          i += `M${a[0]} ${a[1]} `;
          break;
        case "bcurveTo":
          i += `C${a[0]} ${a[1]}, ${a[2]} ${a[3]}, ${a[4]} ${a[5]} `;
          break;
        case "lineTo":
          i += `L${a[0]} ${a[1]} `;
      }
    }
    return i.trim();
  }
  toPaths(t) {
    const r = t.sets || [], i = t.options || this.defaultOptions, o = [];
    for (const a of r) {
      let s = null;
      switch (a.type) {
        case "path":
          s = {
            d: this.opsToPath(a),
            stroke: i.stroke,
            strokeWidth: i.strokeWidth,
            fill: Le
          };
          break;
        case "fillPath":
          s = {
            d: this.opsToPath(a),
            stroke: Le,
            strokeWidth: 0,
            fill: i.fill || Le
          };
          break;
        case "fillSketch":
          s = this.fillSketch(a, i);
      }
      s && o.push(s);
    }
    return o;
  }
  fillSketch(t, r) {
    let i = r.fillWeight;
    return i < 0 && (i = r.strokeWidth / 2), {
      d: this.opsToPath(t),
      stroke: r.fill || Le,
      strokeWidth: i,
      fill: Le
    };
  }
  _mergedShape(t) {
    return t.filter(((r, i) => i === 0 || r.op !== "move"));
  }
}, oB = class {
  constructor(t, r) {
    this.canvas = t, this.ctx = this.canvas.getContext("2d"), this.gen = new Qa(r);
  }
  draw(t) {
    const r = t.sets || [], i = t.options || this.getDefaultOptions(), o = this.ctx, a = t.options.fixedDecimalPlaceDigits;
    for (const s of r) switch (s.type) {
      case "path":
        o.save(), o.strokeStyle = i.stroke === "none" ? "transparent" : i.stroke, o.lineWidth = i.strokeWidth, i.strokeLineDash && o.setLineDash(i.strokeLineDash), i.strokeLineDashOffset && (o.lineDashOffset = i.strokeLineDashOffset), this._drawToContext(o, s, a), o.restore();
        break;
      case "fillPath": {
        o.save(), o.fillStyle = i.fill || "";
        const n = t.shape === "curve" || t.shape === "polygon" || t.shape === "path" ? "evenodd" : "nonzero";
        this._drawToContext(o, s, a, n), o.restore();
        break;
      }
      case "fillSketch":
        this.fillSketch(o, s, i);
    }
  }
  fillSketch(t, r, i) {
    let o = i.fillWeight;
    o < 0 && (o = i.strokeWidth / 2), t.save(), i.fillLineDash && t.setLineDash(i.fillLineDash), i.fillLineDashOffset && (t.lineDashOffset = i.fillLineDashOffset), t.strokeStyle = i.fill || "", t.lineWidth = o, this._drawToContext(t, r, i.fixedDecimalPlaceDigits), t.restore();
  }
  _drawToContext(t, r, i, o = "nonzero") {
    t.beginPath();
    for (const a of r.ops) {
      const s = typeof i == "number" && i >= 0 ? a.data.map(((n) => +n.toFixed(i))) : a.data;
      switch (a.op) {
        case "move":
          t.moveTo(s[0], s[1]);
          break;
        case "bcurveTo":
          t.bezierCurveTo(s[0], s[1], s[2], s[3], s[4], s[5]);
          break;
        case "lineTo":
          t.lineTo(s[0], s[1]);
      }
    }
    r.type === "fillPath" ? t.fill(o) : t.stroke();
  }
  get generator() {
    return this.gen;
  }
  getDefaultOptions() {
    return this.gen.defaultOptions;
  }
  line(t, r, i, o, a) {
    const s = this.gen.line(t, r, i, o, a);
    return this.draw(s), s;
  }
  rectangle(t, r, i, o, a) {
    const s = this.gen.rectangle(t, r, i, o, a);
    return this.draw(s), s;
  }
  ellipse(t, r, i, o, a) {
    const s = this.gen.ellipse(t, r, i, o, a);
    return this.draw(s), s;
  }
  circle(t, r, i, o) {
    const a = this.gen.circle(t, r, i, o);
    return this.draw(a), a;
  }
  linearPath(t, r) {
    const i = this.gen.linearPath(t, r);
    return this.draw(i), i;
  }
  polygon(t, r) {
    const i = this.gen.polygon(t, r);
    return this.draw(i), i;
  }
  arc(t, r, i, o, a, s, n = !1, h) {
    const c = this.gen.arc(t, r, i, o, a, s, n, h);
    return this.draw(c), c;
  }
  curve(t, r) {
    const i = this.gen.curve(t, r);
    return this.draw(i), i;
  }
  path(t, r) {
    const i = this.gen.path(t, r);
    return this.draw(i), i;
  }
}, da = "http://www.w3.org/2000/svg", aB = class {
  constructor(t, r) {
    this.svg = t, this.gen = new Qa(r);
  }
  draw(t) {
    const r = t.sets || [], i = t.options || this.getDefaultOptions(), o = this.svg.ownerDocument || window.document, a = o.createElementNS(da, "g"), s = t.options.fixedDecimalPlaceDigits;
    for (const n of r) {
      let h = null;
      switch (n.type) {
        case "path":
          h = o.createElementNS(da, "path"), h.setAttribute("d", this.opsToPath(n, s)), h.setAttribute("stroke", i.stroke), h.setAttribute("stroke-width", i.strokeWidth + ""), h.setAttribute("fill", "none"), i.strokeLineDash && h.setAttribute("stroke-dasharray", i.strokeLineDash.join(" ").trim()), i.strokeLineDashOffset && h.setAttribute("stroke-dashoffset", `${i.strokeLineDashOffset}`);
          break;
        case "fillPath":
          h = o.createElementNS(da, "path"), h.setAttribute("d", this.opsToPath(n, s)), h.setAttribute("stroke", "none"), h.setAttribute("stroke-width", "0"), h.setAttribute("fill", i.fill || ""), t.shape !== "curve" && t.shape !== "polygon" || h.setAttribute("fill-rule", "evenodd");
          break;
        case "fillSketch":
          h = this.fillSketch(o, n, i);
      }
      h && a.appendChild(h);
    }
    return a;
  }
  fillSketch(t, r, i) {
    let o = i.fillWeight;
    o < 0 && (o = i.strokeWidth / 2);
    const a = t.createElementNS(da, "path");
    return a.setAttribute("d", this.opsToPath(r, i.fixedDecimalPlaceDigits)), a.setAttribute("stroke", i.fill || ""), a.setAttribute("stroke-width", o + ""), a.setAttribute("fill", "none"), i.fillLineDash && a.setAttribute("stroke-dasharray", i.fillLineDash.join(" ").trim()), i.fillLineDashOffset && a.setAttribute("stroke-dashoffset", `${i.fillLineDashOffset}`), a;
  }
  get generator() {
    return this.gen;
  }
  getDefaultOptions() {
    return this.gen.defaultOptions;
  }
  opsToPath(t, r) {
    return this.gen.opsToPath(t, r);
  }
  line(t, r, i, o, a) {
    const s = this.gen.line(t, r, i, o, a);
    return this.draw(s);
  }
  rectangle(t, r, i, o, a) {
    const s = this.gen.rectangle(t, r, i, o, a);
    return this.draw(s);
  }
  ellipse(t, r, i, o, a) {
    const s = this.gen.ellipse(t, r, i, o, a);
    return this.draw(s);
  }
  circle(t, r, i, o) {
    const a = this.gen.circle(t, r, i, o);
    return this.draw(a);
  }
  linearPath(t, r) {
    const i = this.gen.linearPath(t, r);
    return this.draw(i);
  }
  polygon(t, r) {
    const i = this.gen.polygon(t, r);
    return this.draw(i);
  }
  arc(t, r, i, o, a, s, n = !1, h) {
    const c = this.gen.arc(t, r, i, o, a, s, n, h);
    return this.draw(c);
  }
  curve(t, r) {
    const i = this.gen.curve(t, r);
    return this.draw(i);
  }
  path(t, r) {
    const i = this.gen.path(t, r);
    return this.draw(i);
  }
}, ut = {
  canvas: (e, t) => new oB(e, t),
  svg: (e, t) => new aB(e, t),
  generator: (e) => new Qa(e),
  newSeed: () => Qa.newSeed()
}, sB = 1, nB = 3;
async function Ph(e) {
  const t = e.getElementsByTagName("img");
  if (!t || t.length === 0) return;
  const r = !zh(e);
  await Promise.all([...t].map((i) => new Promise((o) => {
    function a() {
      if (i.style.display = "flex", i.style.flexDirection = "column", r) {
        const s = It().fontSize ? It().fontSize : window.getComputedStyle(document.body).fontSize, n = 5, [h = zl.fontSize] = us(s), c = h * n + "px";
        i.style.minWidth = c, i.style.maxWidth = c;
      } else i.style.width = "100%";
      o(i);
    }
    p(a, "setupImage"), setTimeout(() => {
      i.complete && a();
    }), i.addEventListener("error", a), i.addEventListener("load", a);
  })));
}
p(Ph, "configureLabelImages");
function zh(e) {
  return e.nodeType === nB ? e.textContent?.trim() !== "" : e.nodeType !== sB || e.tagName.toLowerCase() === "img" ? !1 : [...e.childNodes].some(zh);
}
p(zh, "hasTextBesidesImages");
var cu = 3, lB = 32, hB = /* @__PURE__ */ p(async (e, t, r) => {
  const i = It(), o = e.insert("g").attr("class", r ?? "node default").attr("id", t.domId || t.id), a = o.insert("g").attr("class", "label").attr("style", ae(t.labelStyle)), s = [
    {
      text: typeof t.label == "string" ? t.label : t.label?.[0] ?? "",
      cssClass: "c4-name"
    },
    {
      text: t.stereotype,
      cssClass: "c4-type"
    },
    ...(t.description ?? []).map((g) => ({
      text: g,
      cssClass: "c4-descr"
    }))
  ].filter((g) => g.text), n = t.width ? Math.max(t.width - 2 * (t.padding ?? 0), lB) : It().flowchart?.wrappingWidth ?? 200, h = i.c4?.wrap ?? !0 ? n : Number.POSITIVE_INFINITY, c = await Promise.all(s.map(async (g) => {
    const y = a.append("g").attr("class", g.cssClass), m = await Ee(y, Pe(jr(g.text ?? ""), i), {
      useHtmlLabels: !1,
      markdown: !1,
      isNode: !0,
      width: h,
      style: t.labelStyle
    }, i);
    return Ot(m).selectAll("tspan.text-outer-tspan").attr("text-anchor", "middle"), Ot(m).selectAll("tspan.text-inner-tspan").attr("font-weight", null).attr("font-style", null), {
      el: y,
      box: y.node().getBBox()
    };
  })), l = Math.max(...c.map(({ box: g }) => g.width), 0);
  let d = 0;
  for (const { el: g, box: y } of c)
    g.attr("transform", `translate(${l / 2 - y.x - y.width / 2}, ${d - y.y})`), d += y.height + cu;
  const u = c.length > 0 ? d - cu : 0;
  return a.insert("rect", ":first-child"), a.attr("transform", `translate(${-l / 2}, ${-u / 2})`), {
    shapeSvg: o,
    bbox: a.node().getBBox(),
    halfPadding: (t.padding ?? 0) / 2,
    label: a
  };
}, "c4LabelHelper"), du = /* @__PURE__ */ p((e, t) => {
  const { x: r, y: i, width: o, height: a } = e;
  return o >= t ? e : "left" in e ? {
    x: r,
    y: i,
    width: t,
    height: a,
    top: i,
    left: r,
    bottom: i + a,
    right: r + t,
    toJSON: /* @__PURE__ */ p(() => ({}), "toJSON")
  } : {
    x: r - (t - o) / 2,
    y: i,
    width: t,
    height: a
  };
}, "withMinWidth"), bt = /* @__PURE__ */ p(async (e, t, r, { ignoreMinWidth: i = !1 } = {}) => {
  if (t.stereotype !== void 0) return hB(e, t, r);
  let o;
  const a = t.useHtmlLabels || hr(It()?.htmlLabels);
  r ? o = r : o = "node default";
  const s = e.insert("g").attr("class", o).attr("id", t.domId || t.id), n = s.insert("g").attr("class", "label").attr("style", ae(t.labelStyle));
  let h;
  t.label === void 0 ? h = "" : h = typeof t.label == "string" ? t.label : t.label[0];
  const c = !!t.icon || !!t.img, l = t.labelType === "markdown", d = h && !t.width && !i ? t.minWidth ?? 0 : 0, u = await Ee(n, Pe(jr(h), It()), {
    useHtmlLabels: a,
    width: t.width || t.wrappingWidth || It().flowchart?.wrappingWidth,
    minWidth: d,
    classes: l ? "markdown-node-label" : "",
    style: t.labelStyle,
    addSvgBackground: c,
    markdown: l
  }, It()), g = (t?.padding ?? 0) / 2;
  let y;
  if (a) {
    const m = u.children[0], x = Ot(u);
    await Ph(m), y = await hi.measure(() => m.getBoundingClientRect()), y = du(y, d), x.attr("width", y.width), x.attr("height", y.height);
  } else
    y = await hi.measure(() => u.getBBox()), y = du(y, d);
  return a ? n.attr("transform", "translate(" + -y.width / 2 + ", " + -y.height / 2 + ")") : n.attr("transform", "translate(0, " + -y.height / 2 + ")"), t.centerLabel && n.attr("transform", "translate(" + -y.width / 2 + ", " + -y.height / 2 + ")"), n.insert("rect", ":first-child"), {
    shapeSvg: s,
    bbox: y,
    halfPadding: g,
    label: n
  };
}, "labelHelper"), ai = /* @__PURE__ */ p(async (e, t, r) => {
  const i = r.useHtmlLabels ?? le(It()), o = e.insert("g").attr("class", "label").attr("style", r.labelStyle || ""), a = await Ee(o, Pe(jr(t), It()), {
    useHtmlLabels: i,
    width: r.width || It()?.flowchart?.wrappingWidth,
    style: r.labelStyle,
    addSvgBackground: !!r.icon || !!r.img
  }), s = r.padding / 2;
  let n;
  if (le(It())) {
    const h = a.children[0], c = Ot(a);
    n = await hi.measure(() => h.getBoundingClientRect()), c.attr("width", n.width), c.attr("height", n.height);
  } else n = await hi.measure(() => a.getBBox());
  return i ? o.attr("transform", "translate(" + -n.width / 2 + ", " + -n.height / 2 + ")") : o.attr("transform", "translate(0, " + -n.height / 2 + ")"), r.centerLabel && o.attr("transform", "translate(" + -n.width / 2 + ", " + -n.height / 2 + ")"), o.insert("rect", ":first-child"), {
    shapeSvg: e,
    bbox: n,
    halfPadding: s,
    label: o
  };
}, "insertLabel"), pt = /* @__PURE__ */ p((e, t, r) => {
  if (r) {
    e.width = r.width, e.height = r.height;
    return;
  }
  const i = t.node().getBBox();
  e.width = i.width, e.height = i.height;
}, "updateNodeBounds"), xt = /* @__PURE__ */ p((e, t) => (e.look === "handDrawn" ? "rough-node" : "node") + " " + e.cssClasses + " " + (t || ""), "getNodeClasses");
function qt(e) {
  const t = e.map((r, i) => `${i === 0 ? "M" : "L"}${r.x},${r.y}`);
  return t.push("Z"), t.join(" ");
}
p(qt, "createPathFromPoints");
function Yr(e, t, r, i, o, a) {
  const s = [], n = r - e, h = i - t, c = n / a, l = 2 * Math.PI / c, d = t + h / 2;
  for (let u = 0; u <= 50; u++) {
    const g = e + u / 50 * n, y = d + o * Math.sin(l * (g - e));
    s.push({
      x: g,
      y
    });
  }
  return s;
}
p(Yr, "generateFullSineWavePoints");
function or(e, t, r, i, o, a) {
  const s = [], n = o * Math.PI / 180, h = (a * Math.PI / 180 - n) / (i - 1);
  for (let c = 0; c < i; c++) {
    const l = n + c * h, d = e + r * Math.cos(l), u = t + r * Math.sin(l);
    s.push({
      x: -d,
      y: -u
    });
  }
  return s;
}
p(or, "generateCirclePoints");
function fl(e) {
  const t = Array.from(e.childNodes).filter((h) => h.tagName === "path"), r = document.createElementNS("http://www.w3.org/2000/svg", "path"), i = t.map((h) => h.getAttribute("d")).filter((h) => h !== null).join(" ");
  r.setAttribute("d", i);
  const o = t.find((h) => h.getAttribute("fill") !== "none"), a = t.find((h) => h.getAttribute("stroke") !== "none"), s = /* @__PURE__ */ p((h, c) => h?.getAttribute(c) ?? void 0, "getAttr");
  if (o) {
    const h = {
      fill: s(o, "fill"),
      "fill-opacity": s(o, "fill-opacity") ?? "1"
    };
    Object.entries(h).forEach(([c, l]) => {
      l && r.setAttribute(c, l);
    });
  }
  if (a) {
    const h = {
      stroke: s(a, "stroke"),
      "stroke-width": s(a, "stroke-width") ?? "1",
      "stroke-opacity": s(a, "stroke-opacity") ?? "1"
    };
    Object.entries(h).forEach(([c, l]) => {
      l && r.setAttribute(c, l);
    });
  }
  const n = document.createElementNS("http://www.w3.org/2000/svg", "g");
  return n.appendChild(r), n;
}
p(fl, "mergePaths");
var fy = /* @__PURE__ */ Symbol("lineIntersectionOrigin"), cB = /* @__PURE__ */ p((e, t) => ({
  ...e,
  [fy]: t
}), "withLineIntersectionOrigin"), Nh = /* @__PURE__ */ p((e, t) => e?.[fy] ?? t, "getLineIntersectionOrigin");
function yy(e, t, r, i) {
  {
    const o = t.y - e.y, a = e.x - t.x, s = t.x * e.y - e.x * t.y, n = o * r.x + a * r.y + s, h = o * i.x + a * i.y + s, c = 1e-6;
    if (n !== 0 && h !== 0 && yl(n, h)) return;
    const l = i.y - r.y, d = r.x - i.x, u = i.x * r.y - r.x * i.y, g = l * e.x + d * e.y + u, y = l * t.x + d * t.y + u;
    if (Math.abs(g) < c && Math.abs(y) < c && yl(g, y)) return;
    const m = o * d - l * a;
    return m === 0 ? void 0 : {
      x: (a * u - d * s) / m,
      y: (l * s - o * u) / m
    };
  }
}
p(yy, "intersectLine");
function yl(e, t) {
  return e * t > 0;
}
p(yl, "sameSign");
var dB = yy;
function my(e, t, r) {
  let i = e.x, o = e.y;
  const a = Nh(r, e);
  let s = [], n = Number.POSITIVE_INFINITY, h = Number.POSITIVE_INFINITY;
  typeof t.forEach == "function" ? t.forEach(function(d) {
    n = Math.min(n, d.x), h = Math.min(h, d.y);
  }) : (n = Math.min(n, t.x), h = Math.min(h, t.y));
  let c = i - e.width / 2 - n, l = o - e.height / 2 - h;
  for (let d = 0; d < t.length; d++) {
    let u = t[d], g = t[d < t.length - 1 ? d + 1 : 0], y = dB(a, r, {
      x: c + u.x,
      y: l + u.y
    }, {
      x: c + g.x,
      y: l + g.y
    });
    y && s.push(y);
  }
  return s.length ? (s.length > 1 && s.sort(function(d, u) {
    let g = d.x - r.x, y = d.y - r.y, m = Math.sqrt(g * g + y * y), x = u.x - r.x, C = u.y - r.y, w = Math.sqrt(x * x + C * C);
    return m < w ? -1 : m === w ? 0 : 1;
  }), s[0]) : e;
}
p(my, "intersectPolygon");
var xy = my, Fr = /* @__PURE__ */ p((e, t) => {
  if (Nh(t, e) !== e) return xy(e, [
    {
      x: 0,
      y: 0
    },
    {
      x: e.width,
      y: 0
    },
    {
      x: e.width,
      y: e.height
    },
    {
      x: 0,
      y: e.height
    }
  ], t);
  var r = e.x, i = e.y, o = t.x - r, a = t.y - i, s = e.width / 2, n = e.height / 2, h, c;
  return Math.abs(a) * s > Math.abs(o) * n ? (a < 0 && (n = -n), h = a === 0 ? 0 : n * o / a, c = n) : (o < 0 && (s = -s), h = s, c = o === 0 ? 0 : s * a / o), {
    x: r + h,
    y: i + c
  };
}, "intersectRect");
function Cy(e, t) {
  return e.intersect(t);
}
p(Cy, "intersectNode");
var uB = Cy;
function by(e, t, r, i) {
  var o = e.x, a = e.y;
  const s = Nh(i, e);
  if (s !== e) {
    const u = s.x - o, g = s.y - a, y = i.x - s.x, m = i.y - s.y, x = t * t, C = r * r, w = y * y / x + m * m / C, T = 2 * u * y / x + 2 * g * m / C, B = u * u / x + g * g / C - 1, $ = T * T - 4 * w * B;
    if (w > 0 && $ >= 0) {
      const F = Math.sqrt($), M = [(-T - F) / (2 * w), (-T + F) / (2 * w)].filter((L) => L >= 0 && L <= 1).sort((L, W) => W - L);
      if (M.length) {
        const L = M[0];
        return {
          x: s.x + L * y,
          y: s.y + L * m
        };
      }
    }
  }
  var n = o - i.x, h = a - i.y, c = Math.sqrt(t * t * h * h + r * r * n * n), l = Math.abs(t * r * n / c);
  i.x < o && (l = -l);
  var d = Math.abs(t * r * h / c);
  return i.y < a && (d = -d), {
    x: o + l,
    y: a + d
  };
}
p(by, "intersectEllipse");
var ky = by;
function wy(e, t, r) {
  return ky(e, t, t, r);
}
p(wy, "intersectCircle");
var ht = {
  node: uB,
  circle: wy,
  ellipse: ky,
  polygon: xy,
  rect: Fr
}, Oe = /* @__PURE__ */ p((e, t, r, i, o) => [
  "M",
  e + o,
  t,
  "H",
  e + r - o,
  "A",
  o,
  o,
  0,
  0,
  1,
  e + r,
  t + o,
  "V",
  t + i - o,
  "A",
  o,
  o,
  0,
  0,
  1,
  e + r - o,
  t + i,
  "H",
  e + o,
  "A",
  o,
  o,
  0,
  0,
  1,
  e,
  t + i - o,
  "V",
  t + o,
  "A",
  o,
  o,
  0,
  0,
  1,
  e + o,
  t,
  "Z"
].join(" "), "createRoundedRectPathD"), wr = /* @__PURE__ */ p(async (e, t, r, i = !1, o = !1) => {
  let a = t || "";
  typeof a == "object" && (a = a[0]);
  const s = It(), n = le(s);
  return await Ee(e, a, {
    style: r,
    isTitle: i,
    useHtmlLabels: n,
    markdown: !1,
    isNode: o,
    width: Number.POSITIVE_INFINITY
  }, s);
}, "createLabel");
function Sy(e, t) {
  const { labelStyles: r } = dt(t);
  t.labelStyle = r;
  const i = xt(t);
  let o = i;
  i || (o = "anchor");
  const a = e.insert("g").attr("class", o).attr("id", t.domId || t.id), s = 1, { cssStyles: n } = t, h = ut.svg(a), c = ct(t, {
    fill: "black",
    stroke: "none",
    fillStyle: "solid"
  });
  t.look !== "handDrawn" && (c.roughness = 0);
  const l = h.circle(0, 0, 2, c), d = a.insert(() => l, ":first-child");
  return d.attr("class", "anchor").attr("style", ae(n)), pt(t, d), t.intersect = function(u) {
    return et.info("Circle intersect", t, s, u), ht.circle(t, s, u);
  }, a;
}
p(Sy, "anchor");
function ml(e, t, r, i, o, a, s) {
  const n = (e + r) / 2, h = (t + i) / 2, c = Math.atan2(i - t, r - e), l = (r - e) / 2, d = (i - t) / 2, u = l / o, g = d / a, y = Math.sqrt(u ** 2 + g ** 2);
  if (y > 1) throw new Error("The given radii are too small to create an arc between the points.");
  const m = Math.sqrt(1 - y ** 2), x = n + m * a * Math.sin(c) * (s ? -1 : 1), C = h - m * o * Math.cos(c) * (s ? -1 : 1), w = Math.atan2((t - C) / a, (e - x) / o);
  let T = Math.atan2((i - C) / a, (r - x) / o) - w;
  s && T < 0 && (T += 2 * Math.PI), !s && T > 0 && (T -= 2 * Math.PI);
  const B = [];
  for (let $ = 0; $ < 20; $++) {
    const F = w + $ / 19 * T, M = x + o * Math.cos(F), L = C + a * Math.sin(F);
    B.push({
      x: M,
      y: L
    });
  }
  return B;
}
p(ml, "generateArcPoints");
function Ty(e, t, r) {
  const [i, o] = [t, r].sort((a, s) => s - a);
  return o * (1 - Math.sqrt(1 - (e / i / 2) ** 2));
}
p(Ty, "calculateArcSagitta");
async function By(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const o = t.padding ?? 0, a = t.look === "neo" ? 16 : o, s = t.look === "neo" ? 12 : o, n = /* @__PURE__ */ p((L) => L + s, "calcTotalHeight"), h = /* @__PURE__ */ p((L) => {
    const W = L / 2;
    return [W / (2.5 + L / 50), W];
  }, "calcEllipseRadius"), { shapeSvg: c, bbox: l } = await bt(e, t, xt(t)), d = n(t?.height ? t?.height : l.height), [u, g] = h(d), y = Ty(d, u, g), m = (t?.width ? t?.width : l.width) + a * 2 + y - y, x = d, { cssStyles: C } = t, w = [
    {
      x: m / 2,
      y: -x / 2
    },
    {
      x: -m / 2,
      y: -x / 2
    },
    ...ml(-m / 2, -x / 2, -m / 2, x / 2, u, g, !1),
    {
      x: m / 2,
      y: x / 2
    },
    ...ml(m / 2, x / 2, m / 2, -x / 2, u, g, !0)
  ], T = ut.svg(c), B = ct(t, {});
  t.look !== "handDrawn" && (B.roughness = 0, B.fillStyle = "solid");
  const $ = qt(w), F = T.path($, B), M = c.insert(() => F, ":first-child");
  return M.attr("class", "basic label-container outer-path"), C && t.look !== "handDrawn" && M.selectAll("path").attr("style", C), i && t.look !== "handDrawn" && M.selectAll("path").attr("style", i), M.attr("transform", `translate(${u / 2}, 0)`), pt(t, M), t.intersect = function(L) {
    return ht.polygon(t, w, L);
  }, c;
}
p(By, "bowTieRect");
async function $y(e, t, { config: { themeVariables: r } }) {
  const { labelStyles: i, nodeStyles: o } = dt(t);
  t.labelStyle = i;
  const { shapeSvg: a, bbox: s, label: n } = await bt(e, t, xt(t)), h = r?.nodeBorder ?? r?.lineColor ?? "currentColor", c = t.padding ?? 12, l = Math.max(s.width + c * 2, t.width ?? 0, 80), d = Math.max(Math.min(l * 0.08, 12), 5), u = Math.max(s.height + c * 2 + d, t.height ?? 0), g = -u / 2 + d, y = u / 2, m = l * 0.72, x = [
    `M${-l / 2},${g}`,
    `L${-m / 2},${y}`,
    `A${m / 2},${d} 0 0 0 ${m / 2},${y}`,
    `L${l / 2},${g}`,
    `A${l / 2},${d} 0 0 0 ${-l / 2},${g}`,
    "Z"
  ].join(" "), { cssStyles: C } = t, w = a.insert("g", ":first-child").attr("class", "basic label-container");
  if (t.look === "handDrawn") {
    const M = ut.svg(a).path(x, ct(t, {}));
    w.node()?.appendChild(M), C && w.attr("style", C);
  } else w.append("path").attr("d", x).attr("style", o);
  w.append("ellipse").attr("cx", 0).attr("cy", g).attr("rx", l / 2).attr("ry", d).attr("style", `fill:none;stroke:${h};stroke-width:1px`), pt(t, w);
  const T = g + (y - g) / 2;
  n.attr("transform", `translate(${-(s.width / 2) - (s.x - (s.left ?? 0))}, ${T - s.height / 2 - (s.y - (s.top ?? 0))})`);
  const B = 12, $ = /* @__PURE__ */ p((M, L, W) => Array.from({ length: 13 }, (D, Y) => {
    const j = Math.PI - Y * Math.PI / B;
    return {
      x: M * Math.cos(j),
      y: L + W * d * Math.sin(j)
    };
  }), "arc"), F = [...$(l / 2, g, -1), ...$(m / 2, y, 1).reverse()];
  return t.intersect = function(M) {
    return ht.polygon(t, F, M);
  }, a;
}
p($y, "bucket");
var uu = 20, pu = 8, pB = 80, gB = 8;
function vy(e) {
  const { themeVariables: t } = It(), r = t.clusterBkg, i = t.clusterBorder;
  return e === "flow" ? {
    rx: 10,
    fill: "none",
    stroke: t.flowContainerStroke || t.secondaryBorderColor,
    strokeWidth: 0.75,
    cssClass: "flow-collapsed"
  } : {
    rx: gB,
    fill: r,
    stroke: i,
    cssClass: "collapsed-group"
  };
}
p(vy, "getCollapsedStyle");
async function _y(e, t) {
  const r = vy(t.metadata?.containerType), { fill: i, stroke: o } = r, { nodeStyles: a } = dt(t), { shapeSvg: s, bbox: n } = await bt(e, t, xt(t)), { theme: h, themeVariables: c } = It();
  Ne(s, t.colorIndex, h, c.borderColorArray);
  const l = t.padding ?? 8, d = n.height, u = Math.max(n.width + l * 2, pB, t?.width ?? 0), g = Math.max(d + pu + uu + l * 2, t?.height ?? 0), y = -u / 2, m = -g / 2, x = -28 / 2, C = s.select(".label");
  C && (t.useHtmlLabels ?? le(It()) ? C.attr("transform", `translate(${-n.width / 2}, ${-n.height / 2 + x})`) : C.attr("transform", `translate(0, ${-n.height / 2 + x})`));
  let w;
  if (t.look === "handDrawn") {
    const M = ut.svg(s), L = ct(t, {
      fill: i,
      stroke: o,
      ...r.strokeWidth === void 0 ? {} : { strokeWidth: r.strokeWidth },
      ...i === "none" ? { fillWeight: 0 } : { fillStyle: "solid" }
    }), W = M.path(Oe(y, m, u, g, r.rx), L);
    w = s.insert(() => W, ":first-child"), w.attr("class", "basic label-container " + r.cssClass).attr("style", ae(t.cssStyles));
  } else
    w = s.insert("rect", ":first-child"), w.attr("class", "basic label-container " + r.cssClass).attr("style", a).attr("rx", r.rx).attr("ry", r.rx).attr("x", y).attr("y", m).attr("width", u).attr("height", g).attr("fill", i).attr("stroke", o), r.strokeWidth !== void 0 && w.attr("stroke-width", r.strokeWidth + "px");
  const T = m + l + d + pu;
  s.append("line").attr("class", "collapsed-separator").attr("x1", y + 8).attr("y1", T).attr("x2", y + u - 8).attr("y2", T).attr("stroke", o).attr("stroke-dasharray", "3, 3");
  const B = T + uu / 2, $ = 2.5, F = 10;
  for (let M = -1; M <= 1; M++) s.append("circle").attr("class", "collapsed-indicator").attr("cx", M * F).attr("cy", B).attr("r", $).attr("fill", o);
  return pt(t, w), t.calcIntersect = function(M, L) {
    return ht.rect(M, L);
  }, t.intersect = function(M) {
    return ht.rect(t, M);
  }, s;
}
p(_y, "collapsedGroup");
function cr(e, t, r, i) {
  return e.insert("polygon", ":first-child").attr("points", i.map(function(o) {
    return o.x + "," + o.y;
  }).join(" ")).attr("class", "label-container").attr("transform", "translate(" + -t / 2 + "," + r / 2 + ")");
}
p(cr, "insertPolygonShape");
var fB = [
  "right",
  "left",
  "up",
  "down"
], Rh = "point", yB = /* @__PURE__ */ p((e) => {
  const t = /* @__PURE__ */ new Set();
  for (const r of e) switch (r) {
    case "x":
      t.add("right"), t.add("left");
      break;
    case "y":
      t.add("up"), t.add("down");
      break;
    default:
      t.add(r);
  }
  return t;
}, "expandAndDeduplicateDirections"), mB = /* @__PURE__ */ p((e) => fB.filter((t) => e.has(t)).join("|") || Rh, "getDirectionKey"), gu = {
  "right|left|up|down": /* @__PURE__ */ p(({ height: e, midpoint: t, padding: r, width: i }) => [
    {
      x: 0,
      y: 0
    },
    {
      x: t,
      y: 0
    },
    {
      x: i / 2,
      y: 2 * r
    },
    {
      x: i - t,
      y: 0
    },
    {
      x: i,
      y: 0
    },
    {
      x: i,
      y: -e / 3
    },
    {
      x: i + 2 * r,
      y: -e / 2
    },
    {
      x: i,
      y: -2 * e / 3
    },
    {
      x: i,
      y: -e
    },
    {
      x: i - t,
      y: -e
    },
    {
      x: i / 2,
      y: -e - 2 * r
    },
    {
      x: t,
      y: -e
    },
    {
      x: 0,
      y: -e
    },
    {
      x: 0,
      y: -2 * e / 3
    },
    {
      x: -2 * r,
      y: -e / 2
    },
    {
      x: 0,
      y: -e / 3
    }
  ], "right|left|up|down"),
  "right|left|up": /* @__PURE__ */ p(({ height: e, midpoint: t, width: r }) => [
    {
      x: t,
      y: 0
    },
    {
      x: r - t,
      y: 0
    },
    {
      x: r,
      y: -e / 2
    },
    {
      x: r - t,
      y: -e
    },
    {
      x: t,
      y: -e
    },
    {
      x: 0,
      y: -e / 2
    }
  ], "right|left|up"),
  "right|left|down": /* @__PURE__ */ p(({ height: e, midpoint: t, width: r }) => [
    {
      x: 0,
      y: 0
    },
    {
      x: t,
      y: -e
    },
    {
      x: r - t,
      y: -e
    },
    {
      x: r,
      y: 0
    }
  ], "right|left|down"),
  "right|up|down": /* @__PURE__ */ p(({ height: e, midpoint: t, width: r }) => [
    {
      x: 0,
      y: 0
    },
    {
      x: r,
      y: -t
    },
    {
      x: r,
      y: -e + t
    },
    {
      x: 0,
      y: -e
    }
  ], "right|up|down"),
  "left|up|down": /* @__PURE__ */ p(({ height: e, midpoint: t, width: r }) => [
    {
      x: r,
      y: 0
    },
    {
      x: 0,
      y: -t
    },
    {
      x: 0,
      y: -e + t
    },
    {
      x: r,
      y: -e
    }
  ], "left|up|down"),
  "right|left": /* @__PURE__ */ p(({ height: e, midpoint: t, padding: r, width: i }) => [
    {
      x: t,
      y: 0
    },
    {
      x: t,
      y: -r
    },
    {
      x: i - t,
      y: -r
    },
    {
      x: i - t,
      y: 0
    },
    {
      x: i,
      y: -e / 2
    },
    {
      x: i - t,
      y: -e
    },
    {
      x: i - t,
      y: -e + r
    },
    {
      x: t,
      y: -e + r
    },
    {
      x: t,
      y: -e
    },
    {
      x: 0,
      y: -e / 2
    }
  ], "right|left"),
  "up|down": /* @__PURE__ */ p(({ height: e, midpoint: t, padding: r, width: i }) => [
    {
      x: i / 2,
      y: 0
    },
    {
      x: 0,
      y: -r
    },
    {
      x: t,
      y: -r
    },
    {
      x: t,
      y: -e + r
    },
    {
      x: 0,
      y: -e + r
    },
    {
      x: i / 2,
      y: -e
    },
    {
      x: i,
      y: -e + r
    },
    {
      x: i - t,
      y: -e + r
    },
    {
      x: i - t,
      y: -r
    },
    {
      x: i,
      y: -r
    }
  ], "up|down"),
  "right|up": /* @__PURE__ */ p(({ height: e, midpoint: t, width: r }) => [
    {
      x: 0,
      y: 0
    },
    {
      x: r,
      y: -t
    },
    {
      x: 0,
      y: -e
    }
  ], "right|up"),
  "right|down": /* @__PURE__ */ p(({ height: e, width: t }) => [
    {
      x: 0,
      y: 0
    },
    {
      x: t,
      y: 0
    },
    {
      x: 0,
      y: -e
    }
  ], "right|down"),
  "left|up": /* @__PURE__ */ p(({ height: e, midpoint: t, width: r }) => [
    {
      x: r,
      y: 0
    },
    {
      x: 0,
      y: -t
    },
    {
      x: r,
      y: -e
    }
  ], "left|up"),
  "left|down": /* @__PURE__ */ p(({ height: e, width: t }) => [
    {
      x: t,
      y: 0
    },
    {
      x: 0,
      y: 0
    },
    {
      x: t,
      y: -e
    }
  ], "left|down"),
  right: /* @__PURE__ */ p(({ height: e, midpoint: t, padding: r, width: i }) => [
    {
      x: t,
      y: -r
    },
    {
      x: t,
      y: -r
    },
    {
      x: i - t,
      y: -r
    },
    {
      x: i - t,
      y: 0
    },
    {
      x: i,
      y: -e / 2
    },
    {
      x: i - t,
      y: -e
    },
    {
      x: i - t,
      y: -e + r
    },
    {
      x: t,
      y: -e + r
    },
    {
      x: t,
      y: -e + r
    }
  ], "right"),
  left: /* @__PURE__ */ p(({ height: e, midpoint: t, padding: r, width: i }) => [
    {
      x: t,
      y: 0
    },
    {
      x: t,
      y: -r
    },
    {
      x: i - t,
      y: -r
    },
    {
      x: i - t,
      y: -e + r
    },
    {
      x: t,
      y: -e + r
    },
    {
      x: t,
      y: -e
    },
    {
      x: 0,
      y: -e / 2
    }
  ], "left"),
  up: /* @__PURE__ */ p(({ height: e, midpoint: t, padding: r, width: i }) => [
    {
      x: t,
      y: -r
    },
    {
      x: t,
      y: -e + r
    },
    {
      x: 0,
      y: -e + r
    },
    {
      x: i / 2,
      y: -e
    },
    {
      x: i,
      y: -e + r
    },
    {
      x: i - t,
      y: -e + r
    },
    {
      x: i - t,
      y: -r
    }
  ], "up"),
  down: /* @__PURE__ */ p(({ height: e, midpoint: t, padding: r, width: i }) => [
    {
      x: i / 2,
      y: 0
    },
    {
      x: 0,
      y: -r
    },
    {
      x: t,
      y: -r
    },
    {
      x: t,
      y: -e + r
    },
    {
      x: i - t,
      y: -e + r
    },
    {
      x: i - t,
      y: -r
    },
    {
      x: i,
      y: -r
    }
  ], "down"),
  [Rh]: () => [{
    x: 0,
    y: 0
  }]
}, xB = /* @__PURE__ */ p((e, t, r, i) => {
  const o = yB(e), a = (r.padding ?? 0) / 2, s = t.height + 4 * a, n = s / 2, h = i ?? t.width + 2 * n + 2 * a;
  return (gu[mB(o)] ?? gu[Rh])({
    height: s,
    midpoint: n,
    padding: a,
    width: h
  });
}, "getArrowPoints");
async function Ly(e, t) {
  const r = t, { shapeSvg: i, bbox: o } = await bt(e, r, xt(r)), a = r.padding ?? 0, s = o.height + 2 * a, n = s / 2, h = o.width + 2 * n + a, c = r.width ?? 0, l = r.positioned && (r.widthInColumns ?? 1) > 1 && c > h ? c : h, d = xB(r.directions ?? [], o, r, l), u = cr(i, l, s, d);
  return u.attr("style", r.style ?? null), pt(r, u), r.intersect = function(g) {
    return ht.polygon(r, d, g);
  }, i;
}
p(Ly, "block_arrow");
async function Fy(e, t, { config: { themeVariables: r } }) {
  const { labelStyles: i, nodeStyles: o } = dt(t);
  t.labelStyle = i;
  const { shapeSvg: a, bbox: s, label: n } = await bt(e, t, xt(t)), h = r?.nodeBorder ?? r?.lineColor ?? "currentColor", c = t.padding ?? 12, l = 18, d = 12, u = Math.max(s.width + c * 2, t.width ?? 0, 90), g = Math.max(s.height + c * 2 + l, t.height ?? 0), y = -g / 2, { cssStyles: m } = t, x = a.insert("g", ":first-child").attr("class", "basic label-container");
  if (t.look === "handDrawn") {
    const w = ut.svg(a).path(Oe(-u / 2, y, u, g, d), ct(t, {}));
    x.node()?.appendChild(w), m && x.attr("style", m);
  } else x.append("rect").attr("x", -u / 2).attr("y", y).attr("width", u).attr("height", g).attr("rx", d).attr("ry", d).attr("style", o);
  x.append("line").attr("x1", -u / 2).attr("y1", y + l).attr("x2", u / 2).attr("y2", y + l).attr("style", `stroke:${h};stroke-width:1px`);
  for (let w = 0; w < 3; w++) x.append("circle").attr("cx", -u / 2 + 12 + w * 9).attr("cy", y + l / 2).attr("r", 2.5).attr("style", `fill:${h};stroke:none`);
  x.append("rect").attr("class", "browser-address-bar").attr("x", -u / 2 + 44).attr("y", y + 4).attr("width", Math.max(u - 56, 10)).attr("height", 10).attr("rx", 3).attr("ry", 3).attr("style", `fill:none;stroke:${h};stroke-width:1px;opacity:0.6`), pt(t, x);
  const C = y + l + (g - l) / 2;
  return n.attr("transform", `translate(${-(s.width / 2) - (s.x - (s.left ?? 0))}, ${C - s.height / 2 - (s.y - (s.top ?? 0))})`), t.intersect = function(w) {
    return ht.rect(t, w);
  }, a;
}
p(Fy, "browser");
var ua = 12;
async function My(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const o = t.padding ?? 0, a = t.look === "neo" ? 28 : o, s = t.look === "neo" ? 24 : o, { shapeSvg: n, bbox: h } = await bt(e, t, xt(t)), c = (t?.width ?? h.width) + (t.look === "neo" ? a * 2 : a + ua), l = (t?.height ?? h.height) + (t.look === "neo" ? s * 2 : s), d = 0, u = c, g = -l, y = 0, m = [
    {
      x: d + ua,
      y: g
    },
    {
      x: u,
      y: g
    },
    {
      x: u,
      y
    },
    {
      x: d,
      y
    },
    {
      x: d,
      y: g + ua
    },
    {
      x: d + ua,
      y: g
    }
  ];
  let x;
  const { cssStyles: C } = t;
  if (t.look === "handDrawn") {
    const w = ut.svg(n), T = ct(t, {}), B = qt(m), $ = w.path(B, T);
    x = n.insert(() => $, ":first-child").attr("transform", `translate(${-c / 2}, ${l / 2})`), C && x.attr("style", C);
  } else x = cr(n, c, l, m);
  return i && x.attr("style", i), pt(t, x), t.intersect = function(w) {
    return ht.polygon(t, m, w);
  }, n;
}
p(My, "card");
function Ay(e, t) {
  const { nodeStyles: r } = dt(t);
  t.label = "";
  const i = e.insert("g").attr("class", xt(t)).attr("id", t.domId ?? t.id), { cssStyles: o } = t, a = Math.max(28, t.width ?? 0), s = [
    {
      x: 0,
      y: a / 2
    },
    {
      x: a / 2,
      y: 0
    },
    {
      x: 0,
      y: -a / 2
    },
    {
      x: -a / 2,
      y: 0
    }
  ], n = ut.svg(i), h = ct(t, {});
  t.look !== "handDrawn" && (h.roughness = 0, h.fillStyle = "solid");
  const c = qt(s), l = n.path(c, h), d = i.insert(() => l, ":first-child");
  return o && t.look !== "handDrawn" && d.selectAll("path").attr("style", o), r && t.look !== "handDrawn" && d.selectAll("path").attr("style", r), t.width = 28, t.height = 28, t.intersect = function(u) {
    return ht.polygon(t, s, u);
  }, i;
}
p(Ay, "choice");
async function Wh(e, t, r) {
  const { labelStyles: i, nodeStyles: o } = dt(t);
  t.labelStyle = i;
  const { shapeSvg: a, bbox: s, halfPadding: n } = await bt(e, t, xt(t), { ignoreMinWidth: !0 }), h = 16, c = r?.padding ?? n, l = Math.sqrt(s.width ** 2 + s.height ** 2) / 2, d = t.look === "neo" ? l + h : l + c;
  let u;
  const { cssStyles: g } = t;
  if (t.look === "handDrawn") {
    const y = ut.svg(a), m = ct(t, {}), x = y.circle(0, 0, d * 2, m);
    u = a.insert(() => x, ":first-child"), u.attr("class", "basic label-container").attr("style", ae(g));
  } else u = a.insert("circle", ":first-child").attr("class", "basic label-container").attr("style", o).attr("r", d).attr("cx", 0).attr("cy", 0);
  return pt(t, u), t.calcIntersect = function(y, m) {
    const x = y.width / 2;
    return ht.circle(y, x, m);
  }, t.intersect = function(y) {
    return et.info("Circle intersect", t, d, y), ht.circle(t, d, y);
  }, a;
}
p(Wh, "circle");
async function Ey(e, t) {
  const r = t, { shapeSvg: i, bbox: o, halfPadding: a } = await bt(e, r, [
    "node",
    r.cssClasses,
    r.class
  ].filter(Boolean).join(" ")), s = i.insert("rect", ":first-child"), n = r.padding ?? 0, h = r.positioned ? r.width ?? 0 : o.width + n, c = r.positioned ? r.height ?? 0 : o.height + n, l = r.positioned ? -h / 2 : -o.width / 2 - a, d = r.positioned ? -c / 2 : -o.height / 2 - a;
  return s.attr("class", "basic cluster composite label-container").attr("style", r.style ?? null).attr("rx", r.rx ?? null).attr("ry", r.ry ?? null).attr("x", l).attr("y", d).attr("width", h).attr("height", c), pt(r, s), r.intersect = function(u) {
    return ht.rect(r, u);
  }, i;
}
p(Ey, "composite");
async function Oy(e, t, { config: { themeVariables: r } }) {
  const { labelStyles: i, nodeStyles: o } = dt(t);
  t.labelStyle = i;
  const { shapeSvg: a, bbox: s, label: n } = await bt(e, t, xt(t)), h = r?.nodeBorder ?? r?.lineColor ?? "currentColor", c = t.padding ?? 12, l = 20, d = 12, u = Math.max(s.width + c * 2, t.width ?? 0, 90), g = Math.max(s.height + c * 2 + l, t.height ?? 0), y = -g / 2, { cssStyles: m } = t, x = a.insert("g", ":first-child").attr("class", "basic label-container");
  if (t.look === "handDrawn") {
    const w = ut.svg(a).path(Oe(-u / 2, y, u, g, d), ct(t, {}));
    x.node()?.appendChild(w), m && x.attr("style", m);
  } else x.append("rect").attr("x", -u / 2).attr("y", y).attr("width", u).attr("height", g).attr("rx", d).attr("ry", d).attr("style", o);
  x.append("text").attr("x", -u / 2 + 12).attr("y", y + 16).attr("class", "console-glyph").attr("style", `font-family:monospace;font-weight:bold;font-size:14px;fill:${h}`).text(">_"), pt(t, x);
  const C = y + l + (g - l) / 2;
  return n.attr("transform", `translate(${-(s.width / 2) - (s.x - (s.left ?? 0))}, ${C - s.height / 2 - (s.y - (s.top ?? 0))})`), t.intersect = function(w) {
    return ht.rect(t, w);
  }, a;
}
p(Oy, "consoleWindow");
function Iy(e) {
  const t = Math.cos(Math.PI / 4), r = Math.sin(Math.PI / 4), i = e * 2, o = {
    x: i / 2 * t,
    y: i / 2 * r
  }, a = {
    x: -(i / 2) * t,
    y: i / 2 * r
  }, s = {
    x: -(i / 2) * t,
    y: -(i / 2) * r
  }, n = {
    x: i / 2 * t,
    y: -(i / 2) * r
  };
  return `M ${a.x},${a.y} L ${n.x},${n.y}
                   M ${o.x},${o.y} L ${s.x},${s.y}`;
}
p(Iy, "createLine");
function Dy(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r, t.label = "";
  const o = e.insert("g").attr("class", xt(t)).attr("id", t.domId ?? t.id), a = Math.max(30, t?.width ?? 0), { cssStyles: s } = t, n = ut.svg(o), h = ct(t, {});
  t.look !== "handDrawn" && (h.roughness = 0, h.fillStyle = "solid");
  const c = n.circle(0, 0, a * 2, h), l = Iy(a), d = n.path(l, h), u = o.insert(() => c, ":first-child");
  return u.insert(() => d), u.attr("class", "outer-path"), s && t.look !== "handDrawn" && u.selectAll("path").attr("style", s), i && t.look !== "handDrawn" && u.selectAll("path").attr("style", i), pt(t, u), t.intersect = function(g) {
    return et.info("crossedCircle intersect", t, {
      radius: a,
      point: g
    }), ht.circle(t, a, g);
  }, o;
}
p(Dy, "crossedCircle");
function mr(e, t, r, i = 100, o = 0, a = 180) {
  const s = [], n = o * Math.PI / 180, h = (a * Math.PI / 180 - n) / (i - 1);
  for (let c = 0; c < i; c++) {
    const l = n + c * h, d = e + r * Math.cos(l), u = t + r * Math.sin(l);
    s.push({
      x: -d,
      y: -u
    });
  }
  return s;
}
p(mr, "generateCirclePoints");
async function qy(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const { shapeSvg: o, bbox: a, label: s } = await bt(e, t, xt(t)), n = t.look === "neo" ? 18 : t.padding ?? 0, h = t.look === "neo" ? 12 : t.padding ?? 0, c = a.width + n, l = a.height + h, d = Math.max(5, l * 0.1), { cssStyles: u } = t, g = [
    ...mr(c / 2, -l / 2, d, 30, -90, 0),
    {
      x: -c / 2 - d,
      y: d
    },
    ...mr(c / 2 + d * 2, -d, d, 20, -180, -270),
    ...mr(c / 2 + d * 2, d, d, 20, -90, -180),
    {
      x: -c / 2 - d,
      y: -l / 2
    },
    ...mr(c / 2, l / 2, d, 20, 0, 90)
  ], y = [
    {
      x: c / 2,
      y: -l / 2 - d
    },
    {
      x: -c / 2,
      y: -l / 2 - d
    },
    ...mr(c / 2, -l / 2, d, 20, -90, 0),
    {
      x: -c / 2 - d,
      y: -d
    },
    ...mr(c / 2 + c * 0.1, -d, d, 20, -180, -270),
    ...mr(c / 2 + c * 0.1, d, d, 20, -90, -180),
    {
      x: -c / 2 - d,
      y: l / 2
    },
    ...mr(c / 2, l / 2, d, 20, 0, 90),
    {
      x: -c / 2,
      y: l / 2 + d
    },
    {
      x: c / 2,
      y: l / 2 + d
    }
  ], m = ut.svg(o), x = ct(t, { fill: "none" });
  t.look !== "handDrawn" && (x.roughness = 0, x.fillStyle = "solid");
  const C = qt(g).replace("Z", ""), w = m.path(C, x), T = qt(y), B = m.path(T, { ...x }), $ = o.insert("g", ":first-child");
  return $.insert(() => B, ":first-child").attr("stroke-opacity", 0), $.insert(() => w, ":first-child"), $.attr("class", "text"), u && t.look !== "handDrawn" && $.selectAll("path").attr("style", u), i && t.look !== "handDrawn" && $.selectAll("path").attr("style", i), $.attr("transform", `translate(${d}, 0)`), s.attr("transform", `translate(${-c / 2 + d - (a.x - (a.left ?? 0))},${-a.height / 2 - (a.y - (a.top ?? 0))})`), pt(t, $), t.intersect = function(F) {
    return ht.polygon(t, y, F);
  }, o;
}
p(qy, "curlyBraceLeft");
function xr(e, t, r, i = 100, o = 0, a = 180) {
  const s = [], n = o * Math.PI / 180, h = (a * Math.PI / 180 - n) / (i - 1);
  for (let c = 0; c < i; c++) {
    const l = n + c * h, d = e + r * Math.cos(l), u = t + r * Math.sin(l);
    s.push({
      x: d,
      y: u
    });
  }
  return s;
}
p(xr, "generateCirclePoints");
async function Py(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const { shapeSvg: o, bbox: a, label: s } = await bt(e, t, xt(t)), n = t.look === "neo" ? 18 : t.padding ?? 0, h = t.look === "neo" ? 12 : t.padding ?? 0, c = a.width + (t.look === "neo" ? n * 2 : n), l = a.height + (t.look === "neo" ? h * 2 : h), d = Math.max(5, l * 0.1), { cssStyles: u } = t, g = [
    ...xr(c / 2, -l / 2, d, 20, -90, 0),
    {
      x: c / 2 + d,
      y: -d
    },
    ...xr(c / 2 + d * 2, -d, d, 20, -180, -270),
    ...xr(c / 2 + d * 2, d, d, 20, -90, -180),
    {
      x: c / 2 + d,
      y: l / 2
    },
    ...xr(c / 2, l / 2, d, 20, 0, 90)
  ], y = [
    {
      x: -c / 2,
      y: -l / 2 - d
    },
    {
      x: c / 2,
      y: -l / 2 - d
    },
    ...xr(c / 2, -l / 2, d, 20, -90, 0),
    {
      x: c / 2 + d,
      y: -d
    },
    ...xr(c / 2 + d * 2, -d, d, 20, -180, -270),
    ...xr(c / 2 + d * 2, d, d, 20, -90, -180),
    {
      x: c / 2 + d,
      y: l / 2
    },
    ...xr(c / 2, l / 2, d, 20, 0, 90),
    {
      x: c / 2,
      y: l / 2 + d
    },
    {
      x: -c / 2,
      y: l / 2 + d
    }
  ], m = ut.svg(o), x = ct(t, { fill: "none" });
  t.look !== "handDrawn" && (x.roughness = 0, x.fillStyle = "solid");
  const C = qt(g).replace("Z", ""), w = m.path(C, x), T = qt(y), B = m.path(T, { ...x }), $ = o.insert("g", ":first-child");
  return $.insert(() => B, ":first-child").attr("stroke-opacity", 0), $.insert(() => w, ":first-child"), $.attr("class", "text"), u && t.look !== "handDrawn" && $.selectAll("path").attr("style", u), i && t.look !== "handDrawn" && $.selectAll("path").attr("style", i), $.attr("transform", `translate(${-d}, 0)`), s.attr("transform", `translate(${-a.width / 2 - (a.x - (a.left ?? 0))},${-a.height / 2 - (a.y - (a.top ?? 0))})`), pt(t, $), t.intersect = function(F) {
    return ht.polygon(t, y, F);
  }, o;
}
p(Py, "curlyBraceRight");
function de(e, t, r, i = 100, o = 0, a = 180) {
  const s = [], n = o * Math.PI / 180, h = (a * Math.PI / 180 - n) / (i - 1);
  for (let c = 0; c < i; c++) {
    const l = n + c * h, d = e + r * Math.cos(l), u = t + r * Math.sin(l);
    s.push({
      x: -d,
      y: -u
    });
  }
  return s;
}
p(de, "generateCirclePoints");
async function zy(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const { shapeSvg: o, bbox: a, label: s } = await bt(e, t, xt(t)), n = t.look === "neo" ? 18 : t.padding ?? 0, h = t.look === "neo" ? 12 : t.padding ?? 0, c = a.width + (t.look === "neo" ? n * 2 : n), l = a.height + (t.look === "neo" ? h * 2 : h), d = Math.max(5, l * 0.1), { cssStyles: u } = t, g = [
    ...de(c / 2, -l / 2, d, 30, -90, 0),
    {
      x: -c / 2 - d,
      y: d
    },
    ...de(c / 2 + d * 2, -d, d, 20, -180, -270),
    ...de(c / 2 + d * 2, d, d, 20, -90, -180),
    {
      x: -c / 2 - d,
      y: -l / 2
    },
    ...de(c / 2, l / 2, d, 20, 0, 90)
  ], y = [
    ...de(-c / 2 + d + d / 2, -l / 2, d, 20, -90, -180),
    {
      x: c / 2 - d / 2,
      y: d
    },
    ...de(-c / 2 - d / 2, -d, d, 20, 0, 90),
    ...de(-c / 2 - d / 2, d, d, 20, -90, 0),
    {
      x: c / 2 - d / 2,
      y: -d
    },
    ...de(-c / 2 + d + d / 2, l / 2, d, 30, -180, -270)
  ], m = [
    {
      x: c / 2,
      y: -l / 2 - d
    },
    {
      x: -c / 2,
      y: -l / 2 - d
    },
    ...de(c / 2, -l / 2, d, 20, -90, 0),
    {
      x: -c / 2 - d,
      y: -d
    },
    ...de(c / 2 + d * 2, -d, d, 20, -180, -270),
    ...de(c / 2 + d * 2, d, d, 20, -90, -180),
    {
      x: -c / 2 - d,
      y: l / 2
    },
    ...de(c / 2, l / 2, d, 20, 0, 90),
    {
      x: -c / 2,
      y: l / 2 + d
    },
    {
      x: c / 2 - d - d / 2,
      y: l / 2 + d
    },
    ...de(-c / 2 + d + d / 2, -l / 2, d, 20, -90, -180),
    {
      x: c / 2 - d / 2,
      y: d
    },
    ...de(-c / 2 - d / 2, -d, d, 20, 0, 90),
    ...de(-c / 2 - d / 2, d, d, 20, -90, 0),
    {
      x: c / 2 - d / 2,
      y: -d
    },
    ...de(-c / 2 + d + d / 2, l / 2, d, 30, -180, -270)
  ], x = ut.svg(o), C = ct(t, { fill: "none" });
  t.look !== "handDrawn" && (C.roughness = 0, C.fillStyle = "solid");
  const w = qt(g).replace("Z", ""), T = x.path(w, C), B = qt(y).replace("Z", ""), $ = x.path(B, C), F = qt(m), M = x.path(F, { ...C }), L = o.insert("g", ":first-child");
  return L.insert(() => M, ":first-child").attr("stroke-opacity", 0), L.insert(() => T, ":first-child"), L.insert(() => $, ":first-child"), L.attr("class", "text"), u && t.look !== "handDrawn" && L.selectAll("path").attr("style", u), i && t.look !== "handDrawn" && L.selectAll("path").attr("style", i), L.attr("transform", `translate(${d - d / 4}, 0)`), s.attr("transform", `translate(${-a.width / 2 - (a.x - (a.left ?? 0))},${-a.height / 2 - (a.y - (a.top ?? 0))})`), pt(t, L), t.intersect = function(W) {
    return ht.polygon(t, m, W);
  }, o;
}
p(zy, "curlyBraces");
async function Ny(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const o = t.padding ?? 0, a = t.look === "neo" ? 16 : o, s = t.look === "neo" ? 12 : o, n = 20, h = 5, { shapeSvg: c, bbox: l } = await bt(e, t, xt(t)), d = Math.max(h, l.height + s * 2, t?.height ?? 0), u = d / 2, g = u - Math.sqrt(Math.max(0, u ** 2 - (l.height / 2) ** 2)), y = Math.max(d / 4, g), m = Math.max(n, l.width + a * 2 + y * 2, (l.width + a * 2) * 1.25, t?.width ?? 0), { cssStyles: x } = t, C = ut.svg(c), w = ct(t, {});
  t.look !== "handDrawn" && (w.roughness = 0, w.fillStyle = "solid");
  const T = m, B = d, $ = T - u, F = B / 4, M = [
    {
      x: $,
      y: 0
    },
    {
      x: F,
      y: 0
    },
    {
      x: 0,
      y: B / 2
    },
    {
      x: F,
      y: B
    },
    {
      x: $,
      y: B
    },
    ...or(-$, -B / 2, u, 50, 270, 90)
  ], L = qt(M), W = C.path(L, w), D = c.insert(() => W, ":first-child");
  return D.attr("class", "basic label-container outer-path"), x && t.look !== "handDrawn" && D.selectChildren("path").attr("style", x), i && t.look !== "handDrawn" && D.selectChildren("path").attr("style", i), D.attr("transform", `translate(${-m / 2}, ${-d / 2})`), pt(t, D), t.intersect = function(Y) {
    return ht.polygon(t, M, Y);
  }, c;
}
p(Ny, "curvedTrapezoid");
async function Ry(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const { shapeSvg: o, bbox: a, label: s } = await bt(e, t, xt(t)), n = t.padding ?? 20, h = Math.max(a.width + n * 2, t.width ?? 0, 100), c = Math.min(Math.max(h * 0.23, 16), 56), l = c * 0.27, d = Math.max(a.height + n * 2, t.height ? t.height - (2 * c - l) : 0), u = Math.min(h * 0.177, d * 0.45), g = d + 2 * c - l, y = -g / 2, m = y + 2 * c - l, x = o.insert("g", ":first-child").attr("class", "basic label-container"), { cssStyles: C } = t;
  if (t.look === "handDrawn") {
    const F = ut.svg(o), M = ct(t, {}), L = F.path(Oe(-h / 2, m, h, d, u), M), W = F.circle(0, y + c, c * 2, M);
    x.insert(() => W, ":first-child"), x.insert(() => L, ":first-child"), C && x.attr("style", C);
  } else
    x.append("rect").attr("x", -h / 2).attr("y", m).attr("width", h).attr("height", d).attr("rx", u).attr("ry", u).attr("style", i), x.append("circle").attr("cx", 0).attr("cy", y + c).attr("r", c).attr("style", i);
  pt(t, x);
  const w = m + d / 2;
  s.attr("transform", `translate(${-(a.width / 2) - (a.x - (a.left ?? 0))}, ${w - a.height / 2 - (a.y - (a.top ?? 0))})`);
  const T = y + c, B = Math.asin(Math.min(1, (m - T) / c)) * 180 / Math.PI, $ = [
    ...or(0, -T, c, 24, 180 + B, -B),
    ...or(-(-h / 2 + u), -(m + u), u, 12, 90, 0),
    ...or(-(-h / 2 + u), -(g / 2 - u), u, 12, 360, 270),
    ...or(-(h / 2 - u), -(g / 2 - u), u, 12, 270, 180),
    ...or(-(h / 2 - u), -(m + u), u, 12, 180, 90)
  ];
  return t.intersect = function(F) {
    return ht.polygon(t, $, F);
  }, o;
}
p(Ry, "person");
var CB = /* @__PURE__ */ p((e, t, r, i, o, a) => [
  `M${e},${t + a}`,
  `a${o},${a} 0,0,0 ${r},0`,
  `a${o},${a} 0,0,0 ${-r},0`,
  `l0,${i}`,
  `a${o},${a} 0,0,0 ${r},0`,
  `l0,${-i}`
].join(" "), "createCylinderPathD"), bB = /* @__PURE__ */ p((e, t, r, i, o, a) => [
  `M${e},${t + a}`,
  `M${e + r},${t + a}`,
  `a${o},${a} 0,0,0 ${-r},0`,
  `l0,${i}`,
  `a${o},${a} 0,0,0 ${r},0`,
  `l0,${-i}`
].join(" "), "createOuterCylinderPathD"), kB = /* @__PURE__ */ p((e, t, r, i, o, a) => [`M${e - r / 2},${-i / 2}`, `a${o},${a} 0,0,0 ${r},0`].join(" "), "createInnerCylinderPathD"), fu = 8, yu = 8;
async function Wy(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const o = t.padding ?? 0, a = t.look === "neo" ? 24 : o, s = t.look === "neo" ? 24 : o, n = t.width ?? 0;
  if (t.width && (t.width = t.width - s, t.width < yu && (t.width = yu)), t.height) {
    const C = n / 2 / (2.5 + n / 50);
    t.height = t.height - a - C * 3, t.height < fu && (t.height = fu);
  }
  const { shapeSvg: h, bbox: c, label: l } = await bt(e, t, xt(t)), d = Math.max(t.width ?? 0, c.width) + s, u = d / 2, g = u / (2.5 + d / 50), y = Math.max(t.height ?? 0, c.height) + a + g;
  let m;
  const { cssStyles: x } = t;
  if (t.look === "handDrawn") {
    const C = ut.svg(h), w = bB(0, 0, d, y, u, g), T = kB(0, g, d, y, u, g), B = ct(t, {}), $ = C.path(w, B), F = C.path(T, ct(t, { fill: "none" }));
    m = h.insert(() => F, ":first-child"), m = h.insert(() => $, ":first-child"), m.attr("class", "basic label-container"), x && m.attr("style", x);
  } else {
    const C = CB(0, 0, d, y, u, g);
    m = h.insert("path", ":first-child").attr("d", C).attr("class", "basic label-container outer-path").attr("style", ae(x)).attr("style", i);
  }
  return m.attr("label-offset-y", g), m.attr("transform", `translate(${-d / 2}, ${-(y / 2 + g)})`), pt(t, m), l.attr("transform", `translate(${-(c.width / 2) - (c.x - (c.left ?? 0))}, ${-(c.height / 2) + (t.padding ?? 0) / 1.5 - (c.y - (c.top ?? 0))})`), t.intersect = function(C) {
    const w = ht.rect(t, C), T = w.x - (t.x ?? 0);
    if (u != 0 && (Math.abs(T) < (t.width ?? 0) / 2 || Math.abs(T) == (t.width ?? 0) / 2 && Math.abs(w.y - (t.y ?? 0)) > (t.height ?? 0) / 2 - g)) {
      let B = g * g * (1 - T * T / (u * u));
      B > 0 && (B = Math.sqrt(B)), B = g - B, C.y - (t.y ?? 0) > 0 && (B = -B), w.y += B;
    }
    return w;
  }, h;
}
p(Wy, "cylinder");
async function Wi(e, t, r) {
  const { labelStyles: i, nodeStyles: o } = dt(t);
  t.labelStyle = i;
  const { shapeSvg: a, bbox: s } = await bt(e, t, xt(t)), n = Math.max(s.width + r.labelPaddingX * 2, t?.width || 0), h = Math.max(s.height + r.labelPaddingY * 2, t?.height || 0), c = -n / 2, l = -h / 2;
  let d, { rx: u, ry: g } = t;
  const { cssStyles: y } = t;
  if (r?.rx && r.ry && (u = r.rx, g = r.ry), t.look === "handDrawn") {
    const m = ut.svg(a), x = ct(t, {}), C = u || g ? m.path(Oe(c, l, n, h, u || 0), x) : m.rectangle(c, l, n, h, x);
    d = a.insert(() => C, ":first-child"), d.attr("class", "basic label-container").attr("style", ae(y));
  } else
    d = a.insert("rect", ":first-child"), d.attr("class", "basic label-container").attr("style", o).attr("rx", ae(u)).attr("ry", ae(g)).attr("x", c).attr("y", l).attr("width", n).attr("height", h);
  return pt(t, d, t.look === "handDrawn" ? void 0 : {
    width: n,
    height: h
  }), t.calcIntersect = function(m, x) {
    return ht.rect(m, x);
  }, t.intersect = function(m) {
    return ht.rect(t, m);
  }, a;
}
p(Wi, "drawRect");
async function jy(e, t) {
  const { cssClasses: r, labelPaddingX: i, labelPaddingY: o, padding: a, width: s, height: n } = t, h = await Wi(e, t, {
    rx: 0,
    ry: 0,
    labelPaddingX: i ?? (a ?? 0) * 2,
    labelPaddingY: o ?? a ?? 0
  });
  if (t.look === "handDrawn") {
    const u = ut.svg(h), g = ct(t, {}), y = h.select(".basic.label-container > path:nth-child(2)"), m = y.node();
    if (!m) return h;
    let x = null;
    if (m instanceof SVGGraphicsElement) x = m.getBBox();
    else return h;
    return h.insert(() => u.line(x.x, x.y, x.x + x.width, x.y, g), ".basic.label-container g.label"), h.insert(() => u.line(x.x, x.y + x.height, x.x + x.width, x.y + x.height, g), ".basic.label-container g.label"), y.remove(), h;
  }
  const c = h.select(".basic.label-container"), l = (Number(c.attr("width")) || s) ?? 0, d = (Number(c.attr("height")) || n) ?? 0;
  return l > 0 && d > 0 && c.attr("stroke-dasharray", `${l} ${d}`), h;
}
p(jy, "datastore");
async function Hy(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const o = t.look === "neo" ? 16 : t.padding ?? 0, a = t.look === "neo" ? 16 : t.padding ?? 0, { shapeSvg: s, bbox: n, label: h } = await bt(e, t, xt(t)), c = n.width + o, l = n.height + a, d = l * 0.2, u = -c / 2, g = -l / 2 - d / 2, { cssStyles: y } = t, m = ut.svg(s), x = ct(t, {});
  t.look !== "handDrawn" && (x.roughness = 0, x.fillStyle = "solid");
  const C = [
    {
      x: u,
      y: g + d
    },
    {
      x: -u,
      y: g + d
    },
    {
      x: -u,
      y: -g
    },
    {
      x: u,
      y: -g
    },
    {
      x: u,
      y: g
    },
    {
      x: -u,
      y: g
    },
    {
      x: -u,
      y: g + d
    }
  ], w = m.polygon(C.map((B) => [B.x, B.y]), x), T = s.insert(() => w, ":first-child");
  return T.attr("class", "basic label-container outer-path"), y && t.look !== "handDrawn" && T.selectAll("path").attr("style", y), i && t.look !== "handDrawn" && T.selectAll("path").attr("style", i), h.attr("transform", `translate(${u + (t.padding ?? 0) / 2 - (n.x - (n.left ?? 0))}, ${g + d + (t.padding ?? 0) / 2 - (n.y - (n.top ?? 0))})`), pt(t, T), t.intersect = function(B) {
    return ht.rect(t, B);
  }, s;
}
p(Hy, "dividedRectangle");
async function Yy(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t), o = t.look === "neo" ? 12 : 5;
  t.labelStyle = r;
  const a = t.padding ?? 0, s = t.look === "neo" ? 16 : a, { shapeSvg: n, bbox: h } = await bt(e, t, xt(t), { ignoreMinWidth: !0 }), c = Math.sqrt(h.width ** 2 + h.height ** 2) / 2, l = (t?.width ? t?.width / 2 : c) + (s ?? 0), d = l + o;
  let u;
  const { cssStyles: g } = t;
  if (t.look === "handDrawn") {
    const y = ut.svg(n), m = ct(t, {
      roughness: 0.2,
      strokeWidth: 2.5
    }), x = ct(t, {
      roughness: 0.2,
      strokeWidth: 1.5
    }), C = y.circle(0, 0, d * 2, m), w = y.circle(0, 0, l * 2, x);
    u = n.insert("g", ":first-child"), u.attr("class", ae(t.cssClasses)).attr("style", ae(g)), u.node()?.appendChild(C), u.node()?.appendChild(w);
  } else {
    u = n.insert("g", ":first-child");
    const y = u.insert("circle", ":first-child"), m = u.insert("circle");
    u.attr("class", "basic label-container").attr("style", i), y.attr("class", "outer-circle").attr("style", i).attr("r", d).attr("cx", 0).attr("cy", 0), m.attr("class", "inner-circle").attr("style", i).attr("r", l).attr("cx", 0).attr("cy", 0);
  }
  return pt(t, u), t.intersect = function(y) {
    return et.info("DoubleCircle intersect", t, d, y), ht.circle(t, d, y);
  }, n;
}
p(Yy, "doublecircle");
async function Uy(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const { shapeSvg: o, bbox: a, halfPadding: s } = await bt(e, t, xt(t)), { theme: n, themeVariables: h } = It();
  Ne(o, t.colorIndex, n, h.borderColorArray);
  const c = s ?? 10, l = a.width / 2 + c * 2, d = a.height / 2 + c * 2;
  let u;
  const { cssStyles: g } = t;
  if (t.look === "handDrawn") {
    const y = ut.svg(o), m = ct(t, {}), x = y.ellipse(0, 0, l * 2, d * 2, m);
    u = o.insert(() => x, ":first-child"), u.attr("class", "basic label-container"), g && u.attr("style", g);
  } else u = o.insert("ellipse", ":first-child").attr("class", "basic label-container").attr("style", i).attr("rx", l).attr("ry", d).attr("cx", 0).attr("cy", 0);
  return t.width = l * 2, t.height = d * 2, pt(t, u), t.calcIntersect = function(y, m) {
    const x = y.width / 2, C = y.height / 2;
    return ht.ellipse(y, x, C, m);
  }, t.intersect = function(y) {
    return ht.ellipse(t, l, d, y);
  }, o;
}
p(Uy, "usecaseEllipse");
function Gy(e, t, { config: { themeVariables: r } }) {
  const { labelStyles: i, nodeStyles: o } = dt(t);
  t.label = "", t.labelStyle = i;
  const a = e.insert("g").attr("class", xt(t)).attr("id", t.domId ?? t.id), s = 7, { cssStyles: n } = t, h = ut.svg(a), { nodeBorder: c } = r, l = ct(t, { fillStyle: "solid" });
  t.look !== "handDrawn" && (l.roughness = 0);
  const d = h.circle(0, 0, 14, l), u = a.insert(() => d, ":first-child");
  return u.selectAll("path").attr("style", `fill: ${c} !important;`), n && n.length > 0 && t.look !== "handDrawn" && u.selectAll("path").attr("style", n), o && t.look !== "handDrawn" && u.selectAll("path").attr("style", o), pt(t, u), t.intersect = function(g) {
    return et.info("filledCircle intersect", t, {
      radius: s,
      point: g
    }), ht.circle(t, s, g);
  }, a;
}
p(Gy, "filledCircle");
var mu = 10, xu = 10;
async function Vy(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const o = t.padding ?? 0, a = t.look === "neo" ? o * 2 : o;
  (t.width || t.height) && (t.height = t?.height ?? 0, t.height < mu && (t.height = mu), t.width = (t?.width ?? 0) - a - a / 2, t.width < xu && (t.width = xu));
  const { shapeSvg: s, bbox: n, label: h } = await bt(e, t, xt(t)), c = (t?.width ? t?.width : n.width) + (a ?? 0), l = t?.height ? t?.height : c + n.height, d = l, u = [
    {
      x: 0,
      y: -l
    },
    {
      x: d,
      y: -l
    },
    {
      x: d / 2,
      y: 0
    }
  ], { cssStyles: g } = t, y = ut.svg(s), m = ct(t, {});
  t.look !== "handDrawn" && (m.roughness = 0, m.fillStyle = "solid");
  const x = qt(u), C = y.path(x, m), w = s.insert(() => C, ":first-child").attr("transform", `translate(${-l / 2}, ${l / 2})`).attr("class", "outer-path");
  return g && t.look !== "handDrawn" && w.selectChildren("path").attr("style", g), i && t.look !== "handDrawn" && w.selectChildren("path").attr("style", i), t.width = c, t.height = l, pt(t, w), h.attr("transform", `translate(${-n.width / 2 - (n.x - (n.left ?? 0))}, ${-l / 2 + (t.padding ?? 0) / 2 + (n.y - (n.top ?? 0))})`), t.intersect = function(T) {
    return et.info("Triangle intersect", t, u, T), ht.polygon(t, u, T);
  }, s;
}
p(Vy, "flippedTriangle");
async function Xy(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const { shapeSvg: o, bbox: a, label: s } = await bt(e, t, xt(t)), n = t.padding ?? 12, h = Math.max(a.width + n * 2, t.width ?? 0, 90), c = a.height + n * 2, l = Math.max(Math.min(c * 0.16, 14), 8), d = Math.max(c + l, t.height ?? 0), u = d - l, g = Math.max(h * 0.38, 28), y = -d / 2, m = [
    {
      x: -h / 2,
      y
    },
    {
      x: -h / 2 + g,
      y
    },
    {
      x: -h / 2 + g,
      y: y + l
    },
    {
      x: h / 2,
      y: y + l
    },
    {
      x: h / 2,
      y: d / 2
    },
    {
      x: -h / 2,
      y: d / 2
    }
  ], x = [
    `M${m[0].x},${m[0].y}`,
    ...m.slice(1).map((B) => `L${B.x},${B.y}`),
    "Z"
  ].join(" "), { cssStyles: C } = t;
  let w;
  if (t.look === "handDrawn") {
    const B = ut.svg(o).path(x, ct(t, {}));
    w = o.insert(() => B, ":first-child").attr("class", "basic label-container"), C && w.attr("style", C);
  } else w = o.insert("path", ":first-child").attr("d", x).attr("class", "basic label-container").attr("style", i);
  t.look === "handDrawn" ? pt(t, w) : pt(t, w, {
    width: h,
    height: d
  });
  const T = y + l + u / 2;
  return s.attr("transform", `translate(${-(a.width / 2) - (a.x - (a.left ?? 0))}, ${T - a.height / 2 - (a.y - (a.top ?? 0))})`), t.intersect = function(B) {
    return ht.polygon(t, m, B);
  }, o;
}
p(Xy, "folder");
function Zy(e, t, { dir: r, config: { state: i, themeVariables: o } }) {
  const { nodeStyles: a } = dt(t);
  t.label = "";
  const s = e.insert("g").attr("class", xt(t)).attr("id", t.domId ?? t.id), { cssStyles: n } = t;
  let h = Math.max(70, t?.width ?? 0), c = Math.max(10, t?.height ?? 0);
  (r === "LR" || r === "RL") && (h = Math.max(10, t?.width ?? 0), c = Math.max(70, t?.height ?? 0));
  const l = -1 * h / 2, d = -1 * c / 2, u = ut.svg(s), g = ct(t, {
    stroke: o.lineColor,
    fill: o.lineColor
  });
  t.look !== "handDrawn" && (g.roughness = 0, g.fillStyle = "solid");
  const y = u.rectangle(l, d, h, c, g), m = s.insert(() => y, ":first-child");
  n && t.look !== "handDrawn" && m.selectAll("path").attr("style", n), a && t.look !== "handDrawn" && m.selectAll("path").attr("style", a), pt(t, m);
  const x = i?.padding ?? 0;
  return t.width && t.height && (t.width += x / 2 || 0, t.height += x / 2 || 0), t.intersect = function(C) {
    return ht.rect(t, C);
  }, s;
}
p(Zy, "forkJoin");
async function Qy(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const o = 15, a = 10, s = t.look === "neo" ? 16 : t.padding ?? 0, n = t.look === "neo" ? 12 : t.padding ?? 0;
  (t.width || t.height) && (t.height = (t?.height ?? 0) - n * 2, t.height < a && (t.height = a), t.width = (t?.width ?? 0) - s * 2, t.width < o && (t.width = o));
  const { shapeSvg: h, bbox: c } = await bt(e, t, xt(t)), l = (t?.height ? t?.height : Math.max(a, c.height)) + n * 2, d = l / 2, u = d - Math.sqrt(Math.max(0, d ** 2 - (c.height / 2) ** 2)), g = (t?.width ? t?.width : Math.max(o, c.width) + u * 2) + s * 2, { cssStyles: y } = t, m = ut.svg(h), x = ct(t, {});
  t.look !== "handDrawn" && (x.roughness = 0, x.fillStyle = "solid");
  const C = [
    {
      x: -g / 2,
      y: -l / 2
    },
    {
      x: g / 2 - d,
      y: -l / 2
    },
    ...or(-g / 2 + d, 0, d, 50, 90, 270),
    {
      x: g / 2 - d,
      y: l / 2
    },
    {
      x: -g / 2,
      y: l / 2
    }
  ], w = qt(C), T = m.path(w, x), B = h.insert(() => T, ":first-child");
  return B.attr("class", "basic label-container outer-path"), y && t.look !== "handDrawn" && B.selectChildren("path").attr("style", y), i && t.look !== "handDrawn" && B.selectChildren("path").attr("style", i), pt(t, B), t.intersect = function($) {
    return et.info("Pill intersect", t, {
      radius: d,
      point: $
    }), ht.polygon(t, C, $);
  }, h;
}
p(Qy, "halfRoundedRectangle");
var wB = /* @__PURE__ */ p((e, t, r, i, o) => [
  `M${e + o},${t}`,
  `L${e + r - o},${t}`,
  `L${e + r},${t - i / 2}`,
  `L${e + r - o},${t - i}`,
  `L${e + o},${t - i}`,
  `L${e},${t - i / 2}`,
  "Z"
].join(" "), "createHexagonPathD");
async function Ky(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t), o = t.look === "neo" ? 3.5 : 4;
  t.labelStyle = r;
  const a = t.padding ?? 0, s = 70, n = 32, h = t.look === "neo" ? s : a, c = t.look === "neo" ? n : a;
  if (t.width || t.height) {
    const w = (t.height ?? 0) / o;
    t.width = (t?.width ?? 0) - 2 * w - c, t.height = (t.height ?? 0) - h;
  }
  const { shapeSvg: l, bbox: d } = await bt(e, t, xt(t)), u = (t?.height ? t?.height : d.height) + h, g = u / o, y = (t?.width ? t?.width : d.width) + 2 * g + c, m = [
    {
      x: g,
      y: 0
    },
    {
      x: y - g,
      y: 0
    },
    {
      x: y,
      y: -u / 2
    },
    {
      x: y - g,
      y: -u
    },
    {
      x: g,
      y: -u
    },
    {
      x: 0,
      y: -u / 2
    }
  ];
  let x;
  const { cssStyles: C } = t;
  if (t.look === "handDrawn") {
    const w = ut.svg(l), T = ct(t, {}), B = wB(0, 0, y, u, g), $ = w.path(B, T);
    x = l.insert(() => $, ":first-child").attr("transform", `translate(${-y / 2}, ${u / 2})`), C && x.attr("style", C);
  } else x = cr(l, y, u, m);
  return i && x.attr("style", i), t.width = y, t.height = u, pt(t, x), t.intersect = function(w) {
    return ht.polygon(t, m, w);
  }, l;
}
p(Ky, "hexagon");
async function Jy(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.label = "", t.labelStyle = r;
  const { shapeSvg: o } = await bt(e, t, xt(t)), a = Math.max(30, t?.width ?? 0), s = Math.max(30, t?.height ?? 0), { cssStyles: n } = t, h = ut.svg(o), c = ct(t, {});
  t.look !== "handDrawn" && (c.roughness = 0, c.fillStyle = "solid");
  const l = [
    {
      x: 0,
      y: 0
    },
    {
      x: a,
      y: 0
    },
    {
      x: 0,
      y: s
    },
    {
      x: a,
      y: s
    }
  ], d = qt(l), u = h.path(d, c), g = o.insert(() => u, ":first-child");
  return g.attr("class", "basic label-container outer-path"), n && t.look !== "handDrawn" && g.selectChildren("path").attr("style", n), i && t.look !== "handDrawn" && g.selectChildren("path").attr("style", i), g.attr("transform", `translate(${-a / 2}, ${-s / 2})`), pt(t, g), t.intersect = function(y) {
    return et.info("Pill intersect", t, { points: l }), ht.polygon(t, l, y);
  }, o;
}
p(Jy, "hourglass");
async function tm(e, t, { config: { themeVariables: r, flowchart: i } }) {
  const { labelStyles: o } = dt(t);
  t.labelStyle = o;
  const a = t.assetHeight ?? 48, s = t.assetWidth ?? 48, n = Math.max(a, s), h = i?.wrappingWidth;
  t.width = Math.max(n, h ?? 0);
  const { shapeSvg: c, bbox: l, label: d } = await bt(e, t, "icon-shape default"), u = t.pos === "t", g = n, y = n, { nodeBorder: m } = r, { stylesMap: x } = Gr(t), C = -y / 2, w = -g / 2, T = t.label ? 8 : 0, B = ut.svg(c), $ = ct(t, {
    stroke: "none",
    fill: "none"
  });
  t.look !== "handDrawn" && ($.roughness = 0, $.fillStyle = "solid");
  const F = B.rectangle(C, w, y, g, $), M = Math.max(y, l.width), L = g + l.height + T, W = B.rectangle(-M / 2, -L / 2, M, L, {
    ...$,
    fill: "transparent",
    stroke: "none"
  }), D = c.insert(() => F, ":first-child"), Y = c.insert(() => W);
  if (t.icon) {
    const j = c.append("g");
    j.html(`<g>${await di(t.icon, {
      height: n,
      width: n,
      fallbackPrefix: ""
    })}</g>`);
    const N = j.node().getBBox(), G = N.width, I = N.height, v = N.x, O = N.y;
    j.attr("transform", `translate(${-G / 2 - v},${u ? l.height / 2 + T / 2 - I / 2 - O : -l.height / 2 - T / 2 - I / 2 - O})`), j.attr("style", `color: ${x.get("stroke") ?? m};`);
  }
  return d.attr("transform", `translate(${-l.width / 2 - (l.x - (l.left ?? 0))},${u ? -L / 2 : L / 2 - l.height})`), D.attr("transform", `translate(0,${u ? l.height / 2 + T / 2 : -l.height / 2 - T / 2})`), pt(t, Y), t.intersect = function(j) {
    if (et.info("iconSquare intersect", t, j), !t.label) return ht.rect(t, j);
    const N = t.x ?? 0, G = t.y ?? 0, I = t.height ?? 0;
    let v = [];
    return u ? v = [
      {
        x: N - l.width / 2,
        y: G - I / 2
      },
      {
        x: N + l.width / 2,
        y: G - I / 2
      },
      {
        x: N + l.width / 2,
        y: G - I / 2 + l.height + T
      },
      {
        x: N + y / 2,
        y: G - I / 2 + l.height + T
      },
      {
        x: N + y / 2,
        y: G + I / 2
      },
      {
        x: N - y / 2,
        y: G + I / 2
      },
      {
        x: N - y / 2,
        y: G - I / 2 + l.height + T
      },
      {
        x: N - l.width / 2,
        y: G - I / 2 + l.height + T
      }
    ] : v = [
      {
        x: N - y / 2,
        y: G - I / 2
      },
      {
        x: N + y / 2,
        y: G - I / 2
      },
      {
        x: N + y / 2,
        y: G - I / 2 + g
      },
      {
        x: N + l.width / 2,
        y: G - I / 2 + g
      },
      {
        x: N + l.width / 2 / 2,
        y: G + I / 2
      },
      {
        x: N - l.width / 2,
        y: G + I / 2
      },
      {
        x: N - l.width / 2,
        y: G - I / 2 + g
      },
      {
        x: N - y / 2,
        y: G - I / 2 + g
      }
    ], ht.polygon(t, v, j);
  }, c;
}
p(tm, "icon");
async function em(e, t, { config: { themeVariables: r, flowchart: i } }) {
  const { labelStyles: o } = dt(t);
  t.labelStyle = o;
  const a = t.assetHeight ?? 48, s = t.assetWidth ?? 48, n = Math.max(a, s), h = i?.wrappingWidth;
  t.width = Math.max(n, h ?? 0);
  const { shapeSvg: c, bbox: l, label: d } = await bt(e, t, "icon-shape default"), u = t.label ? 8 : 0, g = t.pos === "t", { nodeBorder: y, mainBkg: m } = r, { stylesMap: x } = Gr(t), C = ut.svg(c), w = ct(t, {});
  t.look !== "handDrawn" && (w.roughness = 0, w.fillStyle = "solid"), w.stroke = x.get("fill") ?? m;
  const T = c.append("g");
  t.icon && T.html(`<g>${await di(t.icon, {
    height: n,
    width: n,
    fallbackPrefix: ""
  })}</g>`);
  const B = T.node().getBBox(), $ = B.width, F = B.height, M = B.x, L = B.y, W = Math.max($, F) * Math.SQRT2 + 40, D = C.circle(0, 0, W, w), Y = Math.max(W, l.width), j = W + l.height + u, N = C.rectangle(-Y / 2, -j / 2, Y, j, {
    ...w,
    fill: "transparent",
    stroke: "none"
  }), G = c.insert(() => D, ":first-child"), I = c.insert(() => N);
  return T.attr("transform", `translate(${-$ / 2 - M},${g ? l.height / 2 + u / 2 - F / 2 - L : -l.height / 2 - u / 2 - F / 2 - L})`), T.attr("style", `color: ${x.get("stroke") ?? y};`), d.attr("transform", `translate(${-l.width / 2 - (l.x - (l.left ?? 0))},${g ? -j / 2 : j / 2 - l.height})`), G.attr("transform", `translate(0,${g ? l.height / 2 + u / 2 : -l.height / 2 - u / 2})`), pt(t, I), t.intersect = function(v) {
    return et.info("iconSquare intersect", t, v), ht.rect(t, v);
  }, c;
}
p(em, "iconCircle");
async function rm(e, t, { config: { themeVariables: r, flowchart: i } }) {
  const { labelStyles: o } = dt(t);
  t.labelStyle = o;
  const a = t.assetHeight ?? 48, s = t.assetWidth ?? 48, n = Math.max(a, s), h = i?.wrappingWidth;
  t.width = Math.max(n, h ?? 0);
  const { shapeSvg: c, bbox: l, halfPadding: d, label: u } = await bt(e, t, "icon-shape default"), g = t.pos === "t", y = n + d * 2, m = n + d * 2, { nodeBorder: x, mainBkg: C } = r, { stylesMap: w } = Gr(t), T = -m / 2, B = -y / 2, $ = t.label ? 8 : 0, F = ut.svg(c), M = ct(t, {});
  t.look !== "handDrawn" && (M.roughness = 0, M.fillStyle = "solid"), M.stroke = w.get("fill") ?? C;
  const L = F.path(Oe(T, B, m, y, 5), M), W = Math.max(m, l.width), D = y + l.height + $, Y = F.rectangle(-W / 2, -D / 2, W, D, {
    ...M,
    fill: "transparent",
    stroke: "none"
  }), j = c.insert(() => L, ":first-child").attr("class", "icon-shape2"), N = c.insert(() => Y);
  if (t.icon) {
    const G = c.append("g");
    G.html(`<g>${await di(t.icon, {
      height: n,
      width: n,
      fallbackPrefix: ""
    })}</g>`);
    const I = G.node().getBBox(), v = I.width, O = I.height, rt = I.x, _ = I.y;
    G.attr("transform", `translate(${-v / 2 - rt},${g ? l.height / 2 + $ / 2 - O / 2 - _ : -l.height / 2 - $ / 2 - O / 2 - _})`), G.attr("style", `color: ${w.get("stroke") ?? x};`);
  }
  return u.attr("transform", `translate(${-l.width / 2 - (l.x - (l.left ?? 0))},${g ? -D / 2 : D / 2 - l.height})`), j.attr("transform", `translate(0,${g ? l.height / 2 + $ / 2 : -l.height / 2 - $ / 2})`), pt(t, N), t.intersect = function(G) {
    if (et.info("iconSquare intersect", t, G), !t.label) return ht.rect(t, G);
    const I = t.x ?? 0, v = t.y ?? 0, O = t.height ?? 0;
    let rt = [];
    return g ? rt = [
      {
        x: I - l.width / 2,
        y: v - O / 2
      },
      {
        x: I + l.width / 2,
        y: v - O / 2
      },
      {
        x: I + l.width / 2,
        y: v - O / 2 + l.height + $
      },
      {
        x: I + m / 2,
        y: v - O / 2 + l.height + $
      },
      {
        x: I + m / 2,
        y: v + O / 2
      },
      {
        x: I - m / 2,
        y: v + O / 2
      },
      {
        x: I - m / 2,
        y: v - O / 2 + l.height + $
      },
      {
        x: I - l.width / 2,
        y: v - O / 2 + l.height + $
      }
    ] : rt = [
      {
        x: I - m / 2,
        y: v - O / 2
      },
      {
        x: I + m / 2,
        y: v - O / 2
      },
      {
        x: I + m / 2,
        y: v - O / 2 + y
      },
      {
        x: I + l.width / 2,
        y: v - O / 2 + y
      },
      {
        x: I + l.width / 2 / 2,
        y: v + O / 2
      },
      {
        x: I - l.width / 2,
        y: v + O / 2
      },
      {
        x: I - l.width / 2,
        y: v - O / 2 + y
      },
      {
        x: I - m / 2,
        y: v - O / 2 + y
      }
    ], ht.polygon(t, rt, G);
  }, c;
}
p(rm, "iconRounded");
async function im(e, t, { config: { themeVariables: r, flowchart: i } }) {
  const { labelStyles: o } = dt(t);
  t.labelStyle = o;
  const a = t.assetHeight ?? 48, s = t.assetWidth ?? 48, n = Math.max(a, s), h = i?.wrappingWidth;
  t.width = Math.max(n, h ?? 0);
  const { shapeSvg: c, bbox: l, halfPadding: d, label: u } = await bt(e, t, "icon-shape default"), g = t.pos === "t", y = n + d * 2, m = n + d * 2, { nodeBorder: x, mainBkg: C } = r, { stylesMap: w } = Gr(t), T = -m / 2, B = -y / 2, $ = t.label ? 8 : 0, F = ut.svg(c), M = ct(t, {});
  t.look !== "handDrawn" && (M.roughness = 0, M.fillStyle = "solid"), M.stroke = w.get("fill") ?? C;
  const L = F.path(Oe(T, B, m, y, 0.1), M), W = Math.max(m, l.width), D = y + l.height + $, Y = F.rectangle(-W / 2, -D / 2, W, D, {
    ...M,
    fill: "transparent",
    stroke: "none"
  }), j = c.insert(() => L, ":first-child"), N = c.insert(() => Y);
  if (t.icon) {
    const G = c.append("g");
    G.html(`<g>${await di(t.icon, {
      height: n,
      width: n,
      fallbackPrefix: ""
    })}</g>`);
    const I = G.node().getBBox(), v = I.width, O = I.height, rt = I.x, _ = I.y;
    G.attr("transform", `translate(${-v / 2 - rt},${g ? l.height / 2 + $ / 2 - O / 2 - _ : -l.height / 2 - $ / 2 - O / 2 - _})`), G.attr("style", `color: ${w.get("stroke") ?? x};`);
  }
  return u.attr("transform", `translate(${-l.width / 2 - (l.x - (l.left ?? 0))},${g ? -D / 2 : D / 2 - l.height})`), j.attr("transform", `translate(0,${g ? l.height / 2 + $ / 2 : -l.height / 2 - $ / 2})`), pt(t, N), t.intersect = function(G) {
    if (et.info("iconSquare intersect", t, G), !t.label) return ht.rect(t, G);
    const I = t.x ?? 0, v = t.y ?? 0, O = t.height ?? 0;
    let rt = [];
    return g ? rt = [
      {
        x: I - l.width / 2,
        y: v - O / 2
      },
      {
        x: I + l.width / 2,
        y: v - O / 2
      },
      {
        x: I + l.width / 2,
        y: v - O / 2 + l.height + $
      },
      {
        x: I + m / 2,
        y: v - O / 2 + l.height + $
      },
      {
        x: I + m / 2,
        y: v + O / 2
      },
      {
        x: I - m / 2,
        y: v + O / 2
      },
      {
        x: I - m / 2,
        y: v - O / 2 + l.height + $
      },
      {
        x: I - l.width / 2,
        y: v - O / 2 + l.height + $
      }
    ] : rt = [
      {
        x: I - m / 2,
        y: v - O / 2
      },
      {
        x: I + m / 2,
        y: v - O / 2
      },
      {
        x: I + m / 2,
        y: v - O / 2 + y
      },
      {
        x: I + l.width / 2,
        y: v - O / 2 + y
      },
      {
        x: I + l.width / 2 / 2,
        y: v + O / 2
      },
      {
        x: I - l.width / 2,
        y: v + O / 2
      },
      {
        x: I - l.width / 2,
        y: v - O / 2 + y
      },
      {
        x: I - m / 2,
        y: v - O / 2 + y
      }
    ], ht.polygon(t, rt, G);
  }, c;
}
p(im, "iconSquare");
async function om(e, t, { config: { flowchart: r } }) {
  const i = new Image();
  i.src = t?.img ?? "", await i.decode();
  const o = Number(i.naturalWidth.toString().replace("px", "")), a = Number(i.naturalHeight.toString().replace("px", ""));
  t.imageAspectRatio = o / a;
  const { labelStyles: s } = dt(t);
  t.labelStyle = s;
  const n = r?.wrappingWidth;
  t.defaultWidth = r?.wrappingWidth;
  const h = Math.max(t.label ? n ?? 0 : 0, t?.assetWidth ?? o), c = t.constraint === "on" && t?.assetHeight ? t.assetHeight * t.imageAspectRatio : h, l = t.constraint === "on" ? c / t.imageAspectRatio : t?.assetHeight ?? a;
  t.width = Math.max(c, n ?? 0);
  const { shapeSvg: d, bbox: u, label: g } = await bt(e, t, "image-shape default"), y = t.pos === "t", m = -c / 2, x = -l / 2, C = t.label ? 8 : 0, w = ut.svg(d), T = ct(t, {});
  t.look !== "handDrawn" && (T.roughness = 0, T.fillStyle = "solid");
  const B = w.rectangle(m, x, c, l, T), $ = Math.max(c, u.width), F = l + u.height + C, M = w.rectangle(-$ / 2, -F / 2, $, F, {
    ...T,
    fill: "none",
    stroke: "none"
  }), L = d.insert(() => B, ":first-child"), W = d.insert(() => M);
  if (t.img) {
    const D = d.append("image");
    D.attr("href", t.img), D.attr("width", c), D.attr("height", l), D.attr("preserveAspectRatio", "none"), D.attr("transform", `translate(${-c / 2},${y ? F / 2 - l : -F / 2})`);
  }
  return g.attr("transform", `translate(${-u.width / 2 - (u.x - (u.left ?? 0))},${y ? -l / 2 - u.height / 2 - C / 2 : l / 2 - u.height / 2 + C / 2})`), L.attr("transform", `translate(0,${y ? u.height / 2 + C / 2 : -u.height / 2 - C / 2})`), pt(t, W), t.intersect = function(D) {
    if (et.info("iconSquare intersect", t, D), !t.label) return ht.rect(t, D);
    const Y = t.x ?? 0, j = t.y ?? 0, N = t.height ?? 0;
    let G = [];
    return y ? G = [
      {
        x: Y - u.width / 2,
        y: j - N / 2
      },
      {
        x: Y + u.width / 2,
        y: j - N / 2
      },
      {
        x: Y + u.width / 2,
        y: j - N / 2 + u.height + C
      },
      {
        x: Y + c / 2,
        y: j - N / 2 + u.height + C
      },
      {
        x: Y + c / 2,
        y: j + N / 2
      },
      {
        x: Y - c / 2,
        y: j + N / 2
      },
      {
        x: Y - c / 2,
        y: j - N / 2 + u.height + C
      },
      {
        x: Y - u.width / 2,
        y: j - N / 2 + u.height + C
      }
    ] : G = [
      {
        x: Y - c / 2,
        y: j - N / 2
      },
      {
        x: Y + c / 2,
        y: j - N / 2
      },
      {
        x: Y + c / 2,
        y: j - N / 2 + l
      },
      {
        x: Y + u.width / 2,
        y: j - N / 2 + l
      },
      {
        x: Y + u.width / 2 / 2,
        y: j + N / 2
      },
      {
        x: Y - u.width / 2,
        y: j + N / 2
      },
      {
        x: Y - u.width / 2,
        y: j - N / 2 + l
      },
      {
        x: Y - c / 2,
        y: j - N / 2 + l
      }
    ], ht.polygon(t, G, D);
  }, d;
}
p(om, "imageSquare");
async function am(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const o = t.padding ?? 0, a = o, s = t.look === "neo" ? o * 2 : o, { shapeSvg: n, bbox: h } = await bt(e, t, xt(t)), c = Math.max(h.height + a * 2, t.height ?? 0), l = Math.max(h.width + s * 2, (t.width ?? 0) - c), d = [
    {
      x: 0,
      y: 0
    },
    {
      x: l,
      y: 0
    },
    {
      x: l + 3 * c / 6,
      y: -c
    },
    {
      x: -3 * c / 6,
      y: -c
    }
  ];
  let u;
  const { cssStyles: g } = t;
  if (t.look === "handDrawn") {
    const y = ut.svg(n), m = ct(t, {}), x = qt(d), C = y.path(x, m);
    u = n.insert(() => C, ":first-child").attr("transform", `translate(${-l / 2}, ${c / 2})`), g && u.attr("style", g);
  } else u = cr(n, l, c, d);
  return i && u.attr("style", i), t.width = l, t.height = c, pt(t, u), t.intersect = function(y) {
    return ht.polygon(t, d, y);
  }, n;
}
p(am, "inv_trapezoid");
async function sm(e, t) {
  const { shapeSvg: r, bbox: i, label: o } = await bt(e, t, "label"), a = r.insert("rect", ":first-child");
  return a.attr("width", 0.1).attr("height", 0.1), r.attr("class", "label edgeLabel"), o.attr("transform", `translate(${-(i.width / 2) - (i.x - (i.left ?? 0))}, ${-(i.height / 2) - (i.y - (i.top ?? 0))})`), pt(t, a), t.intersect = function(s) {
    return ht.rect(t, s);
  }, r;
}
p(sm, "labelRect");
async function nm(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const o = t.padding ?? 0, a = o, s = t.look === "neo" ? o * 2 : o, { shapeSvg: n, bbox: h } = await bt(e, t, xt(t)), c = Math.max(h.height + a, t.height ?? 0), l = Math.max(h.width + s, (t.width ?? 0) - c), d = [
    {
      x: 0,
      y: 0
    },
    {
      x: l + 3 * c / 6,
      y: 0
    },
    {
      x: l,
      y: -c
    },
    {
      x: -(3 * c) / 6,
      y: -c
    }
  ];
  let u;
  const { cssStyles: g } = t;
  if (t.look === "handDrawn") {
    const y = ut.svg(n), m = ct(t, {}), x = qt(d), C = y.path(x, m);
    u = n.insert(() => C, ":first-child").attr("transform", `translate(${-l / 2}, ${c / 2})`), g && u.attr("style", g);
  } else u = cr(n, l, c, d);
  return i && u.attr("style", i), t.width = l, t.height = c, pt(t, u), t.intersect = function(y) {
    return ht.polygon(t, d, y);
  }, n;
}
p(nm, "lean_left");
async function lm(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const o = t.padding ?? 0, a = o, s = t.look === "neo" ? o * 2 : o, { shapeSvg: n, bbox: h } = await bt(e, t, xt(t)), c = Math.max(h.height + a, t.height ?? 0), l = Math.max(h.width + s, (t.width ?? 0) - c), d = [
    {
      x: -3 * c / 6,
      y: 0
    },
    {
      x: l,
      y: 0
    },
    {
      x: l + 3 * c / 6,
      y: -c
    },
    {
      x: 0,
      y: -c
    }
  ];
  let u;
  const { cssStyles: g } = t;
  if (t.look === "handDrawn") {
    const y = ut.svg(n), m = ct(t, {}), x = qt(d), C = y.path(x, m);
    u = n.insert(() => C, ":first-child").attr("transform", `translate(${-l / 2}, ${c / 2})`), g && u.attr("style", g);
  } else u = cr(n, l, c, d);
  return i && u.attr("style", i), t.width = l, t.height = c, pt(t, u), t.intersect = function(y) {
    return ht.polygon(t, d, y);
  }, n;
}
p(lm, "lean_right");
function hm(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.label = "", t.labelStyle = r;
  const o = e.insert("g").attr("class", xt(t)).attr("id", t.domId ?? t.id), { cssStyles: a } = t, s = Math.max(35, t?.width ?? 0), n = Math.max(35, t?.height ?? 0), h = 7, c = [
    {
      x: s,
      y: 0
    },
    {
      x: 0,
      y: n + h / 2
    },
    {
      x: s - 14,
      y: n + h / 2
    },
    {
      x: 0,
      y: 2 * n
    },
    {
      x: s,
      y: n - h / 2
    },
    {
      x: 14,
      y: n - h / 2
    }
  ], l = ut.svg(o), d = ct(t, {});
  t.look !== "handDrawn" && (d.roughness = 0, d.fillStyle = "solid");
  const u = qt(c), g = l.path(u, d), y = o.insert(() => g, ":first-child");
  return y.attr("class", "outer-path"), a && t.look !== "handDrawn" && y.selectAll("path").attr("style", a), i && t.look !== "handDrawn" && y.selectAll("path").attr("style", i), y.attr("transform", `translate(-${s / 2},${-n})`), pt(t, y), t.intersect = function(m) {
    return et.info("lightningBolt intersect", t, m), ht.polygon(t, c, m);
  }, o;
}
p(hm, "lightningBolt");
var SB = /* @__PURE__ */ p((e, t, r, i, o, a, s) => [
  `M${e},${t + a}`,
  `a${o},${a} 0,0,0 ${r},0`,
  `a${o},${a} 0,0,0 ${-r},0`,
  `l0,${i}`,
  `a${o},${a} 0,0,0 ${r},0`,
  `l0,${-i}`,
  `M${e},${t + a + s}`,
  `a${o},${a} 0,0,0 ${r},0`
].join(" "), "createCylinderPathD"), TB = /* @__PURE__ */ p((e, t, r, i, o, a, s) => [
  `M${e},${t + a}`,
  `M${e + r},${t + a}`,
  `a${o},${a} 0,0,0 ${-r},0`,
  `l0,${i}`,
  `a${o},${a} 0,0,0 ${r},0`,
  `l0,${-i}`,
  `M${e},${t + a + s}`,
  `a${o},${a} 0,0,0 ${r},0`
].join(" "), "createOuterCylinderPathD"), BB = /* @__PURE__ */ p((e, t, r, i, o, a) => [`M${e - r / 2},${-i / 2}`, `a${o},${a} 0,0,0 ${r},0`].join(" "), "createInnerCylinderPathD"), Cu = 10, bu = 10;
async function cm(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const o = t.padding ?? 0, a = t.look === "neo" ? 16 : o, s = t.look === "neo" ? 24 : o;
  if (t.width || t.height) {
    const C = t.width ?? 0;
    t.width = (t.width ?? 0) - a, t.width < bu && (t.width = bu);
    const w = C / 2 / (2.5 + C / 50);
    t.height = (t.height ?? 0) - s - w * 3, t.height < Cu && (t.height = Cu);
  }
  const { shapeSvg: n, bbox: h, label: c } = await bt(e, t, xt(t)), l = (t?.width ? t?.width : h.width) + a * 2, d = l / 2, u = d / (2.5 + l / 50), g = (t?.height ? t?.height : h.height) + u + s * 2, y = g * 0.1;
  let m;
  const { cssStyles: x } = t;
  if (t.look === "handDrawn") {
    const C = ut.svg(n), w = TB(0, 0, l, g, d, u, y), T = BB(0, u, l, g, d, u), B = ct(t, {}), $ = C.path(w, B), F = C.path(T, B);
    n.insert(() => F, ":first-child").attr("class", "line"), m = n.insert(() => $, ":first-child"), m.attr("class", "basic label-container"), x && m.attr("style", x);
  } else {
    const C = SB(0, 0, l, g, d, u, y);
    m = n.insert("path", ":first-child").attr("d", C).attr("class", "basic label-container outer-path").attr("style", ae(x)).attr("style", i);
  }
  return m.attr("label-offset-y", u), m.attr("transform", `translate(${-l / 2}, ${-(g / 2 + u)})`), pt(t, m), c.attr("transform", `translate(${-(h.width / 2) - (h.x - (h.left ?? 0))}, ${-(h.height / 2) + u - (h.y - (h.top ?? 0))})`), t.intersect = function(C) {
    const w = ht.rect(t, C), T = w.x - (t.x ?? 0);
    if (d != 0 && (Math.abs(T) < (t.width ?? 0) / 2 || Math.abs(T) == (t.width ?? 0) / 2 && Math.abs(w.y - (t.y ?? 0)) > (t.height ?? 0) / 2 - u)) {
      let B = u * u * (1 - T * T / (d * d));
      B > 0 && (B = Math.sqrt(B)), B = u - B, C.y - (t.y ?? 0) > 0 && (B = -B), w.y += B;
    }
    return w;
  }, n;
}
p(cm, "linedCylinder");
async function dm(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const o = t.padding ?? 0, a = t.look === "neo" ? 16 : o, s = t.look === "neo" ? 12 : o;
  (t.width || t.height) && (t.width = (t.width ?? 0) * 10 / 11 - a * 2, t.width < 10 && (t.width = 10), t.height = (t?.height ?? 0) - s * 2, t.height < 10 && (t.height = 10));
  const { shapeSvg: n, bbox: h, label: c } = await bt(e, t, xt(t)), l = (t?.width ? t?.width : h.width) + (a ?? 0) * 2, d = (t?.height ? t?.height : h.height) + (s ?? 0) * 2, u = t.look === "neo" ? d / 4 : d / 8, g = d + u, { cssStyles: y } = t, m = ut.svg(n), x = ct(t, {});
  t.look !== "handDrawn" && (x.roughness = 0, x.fillStyle = "solid");
  const C = [
    {
      x: -l / 2 - l / 2 * 0.1,
      y: -g / 2
    },
    {
      x: -l / 2 - l / 2 * 0.1,
      y: g / 2
    },
    ...Yr(-l / 2 - l / 2 * 0.1, g / 2, l / 2 + l / 2 * 0.1, g / 2, u, 0.8),
    {
      x: l / 2 + l / 2 * 0.1,
      y: -g / 2
    },
    {
      x: -l / 2 - l / 2 * 0.1,
      y: -g / 2
    },
    {
      x: -l / 2,
      y: -g / 2
    },
    {
      x: -l / 2,
      y: g / 2 * 1.1
    },
    {
      x: -l / 2,
      y: -g / 2
    }
  ], w = m.polygon(C.map((B) => [B.x, B.y]), x), T = n.insert(() => w, ":first-child");
  return T.attr("class", "basic label-container outer-path"), y && t.look !== "handDrawn" && T.selectAll("path").attr("style", y), i && t.look !== "handDrawn" && T.selectAll("path").attr("style", i), T.attr("transform", `translate(0,${-u / 2})`), c.attr("transform", `translate(${-l / 2 + (t.padding ?? 0) + l / 2 * 0.1 / 2 - (h.x - (h.left ?? 0))},${-d / 2 + (t.padding ?? 0) - u - (h.y - (h.top ?? 0))})`), pt(t, T), t.intersect = function(B) {
    return ht.polygon(t, C, B);
  }, n;
}
p(dm, "linedWaveEdgedRect");
var $B = 56, An = 72, ku = 8, wu = 2, vB = 8, _B = {
  normal: "usecase-actor-shape usecase-actor-normal",
  hollow: "usecase-actor-hollow",
  awesome: "usecase-actor-awesome",
  icon: "usecase-actor-icon"
}, Su = Math.PI / 3, Tu = 0.6, En = /* @__PURE__ */ p((e, t) => {
  const r = t * Tu, i = t * Math.sqrt(1 - Tu ** 2), o = Math.cos(Su), a = -Math.sin(Su), s = r * -a, n = e + r * o, h = i * o, c = i * a;
  return `M ${s - h} ${n - c} L ${s + h} ${n + c}`;
}, "businessMarkerPathForCircle"), LB = {
  normal: En(-24, 12),
  hollow: En(-23, 9),
  awesome: En(-21, 13),
  icon: "M 12 -8 L 26 -26"
}, Bu = /* @__PURE__ */ p((e, t, r) => {
  const i = (t.x ?? 0) - (t.left ?? 0), o = (t.y ?? 0) - (t.top ?? 0);
  e.attr("transform", `translate(${-t.width / 2 - i},${r - t.height / 2 - o})`);
}, "positionLabel"), jh = /* @__PURE__ */ p((e, t, r, i, o = !1) => {
  if (t.look === "handDrawn") {
    const s = ut.svg(e).path(r, ct(t, o ? { fill: "none" } : {}));
    return e.insert(() => s, ":first-child").attr("class", i);
  }
  const a = e.append("path").attr("class", i).attr("d", r);
  return o && a.attr("fill", "none"), a;
}, "appendActorPath"), FB = /* @__PURE__ */ p((e, t, r, i, o, a, s = !1) => {
  if (t.look === "handDrawn") {
    const h = ut.svg(e).circle(r, i, o * 2, ct(t, s ? { fill: "none" } : {}));
    return e.insert(() => h, ":first-child").attr("class", a);
  }
  const n = e.append("circle").attr("class", a).attr("cx", r).attr("cy", i).attr("r", o);
  return s && n.attr("fill", "none"), n;
}, "appendActorCircle"), MB = /* @__PURE__ */ p((e, t, r) => {
  t.business && e.append("path").attr("class", "usecase-business-marker usecase-actor-business-marker").attr("d", LB[r]).attr("fill", "none").attr("style", "stroke: inherit !important; stroke-width: inherit !important");
}, "appendBusinessActorMarker");
async function Wo(e, t, r, i) {
  const { labelStyles: o, nodeStyles: a } = dt(t);
  t.labelStyle = o;
  const { shapeSvg: s, bbox: n, label: h } = await bt(e, r === "icon" || t.stereotype !== void 0 ? {
    ...t,
    icon: r === "icon" ? void 0 : t.icon,
    stereotype: void 0
  } : t, xt(t, `usecase-actor-variant usecase-actor-${r}`)), c = t.accessibleName ?? t.label;
  c && s.attr("role", "img").attr("aria-label", c), h.attr("class", "label actor-label usecase-actor-label");
  const { theme: l, themeVariables: d } = It();
  Ne(s, t.colorIndex, l, d.borderColorArray);
  let u, g;
  if (t.stereotype) {
    const F = await ai(s, `«${t.stereotype}»`, {
      labelStyle: o,
      useHtmlLabels: t.useHtmlLabels,
      padding: 0,
      centerLabel: !0,
      width: t.wrappingWidth
    });
    u = F.label.attr("class", "label usecase-stereotype"), g = F.bbox;
  }
  const y = s.append("g").attr("class", `usecase-actor-glyph ${_B[r]}`).attr("style", a || null);
  await i(y, t), MB(y, t, r);
  const m = t.padding ?? vB, x = g?.height ?? 0, C = An + ku + n.height + (g ? x + wu : 0), w = Math.max($B, n.width, g?.width ?? 0) + m * 2, T = C + m * 2, B = -C / 2;
  y.attr("transform", `translate(0,${B + An / 2})`);
  let $ = B + An + ku;
  return u && g && ($ += x / 2, Bu(u, g, $), $ += x / 2 + wu), Bu(h, n, $ + n.height / 2), pt(t, s.insert("rect", ":first-child").attr("class", "usecase-actor-outline").attr("x", -w / 2).attr("y", -T / 2).attr("width", w).attr("height", T).attr("opacity", 0).attr("aria-hidden", "true")), t.intersect = (F) => ht.rect(t, F), s;
}
p(Wo, "renderUsecaseActor");
var AB = [
  "M 0 -12",
  "C 6.627 -12 12 -17.373 12 -24",
  "C 12 -30.627 6.627 -36 0 -36",
  "C -6.627 -36 -12 -30.627 -12 -24",
  "C -12 -17.373 -6.627 -12 0 -12 Z",
  "M 0 -12 V 8",
  "M -17 -5 H 17",
  "M 0 8 L -15 28",
  "M 0 8 L 15 28"
].join(" ");
async function um(e, t) {
  return Wo(e, t, "normal", (r, i) => {
    jh(r, i, AB, "usecase-actor-stick");
  });
}
p(um, "usecaseActor");
var EB = [
  "M 0 -34",
  "C 7.18 -34 13 -28.18 13 -21",
  "C 13 -13.82 7.18 -8 0 -8",
  "C -7.18 -8 -13 -13.82 -13 -21",
  "C -13 -28.18 -7.18 -34 0 -34 Z",
  "M -24 25",
  "C -24 7 -14 -3 0 -3",
  "C 14 -3 24 7 24 25",
  "C 24 28 21 30 18 30",
  "H -18",
  "C -21 30 -24 28 -24 25 Z"
].join(" ");
async function pm(e, t) {
  return Wo(e, t, "awesome", (r, i) => {
    jh(r, i, EB, "usecase-actor-awesome-silhouette");
  });
}
p(pm, "usecaseActorAwesome");
var OB = [
  "M -22 -10",
  "H 22",
  "V 0",
  "H 6",
  "L 22 17",
  "L 13 28",
  "L 0 13",
  "L -13 28",
  "L -22 17",
  "L -6 0",
  "H -22",
  "Z"
].join(" ");
async function gm(e, t) {
  return Wo(e, t, "hollow", (r, i) => {
    FB(r, i, 0, -23, 9, "usecase-actor-hollow-head", !0), jh(r, i, OB, "usecase-actor-hollow-body", !0);
  });
}
p(gm, "usecaseActorHollow");
var Ci = 52, $u = 42, vu = -2, IB = /* @__PURE__ */ p(async (e, t) => {
  const r = -Ci / 2, i = vu - Ci / 2;
  if (t.look === "handDrawn") {
    const c = ut.svg(e).rectangle(r, i, Ci, Ci, ct(t, {}));
    e.insert(() => c, ":first-child").attr("class", "usecase-actor-icon-frame");
  } else e.append("rect").attr("class", "usecase-actor-icon-frame").attr("x", r).attr("y", i).attr("width", Ci).attr("height", Ci).attr("rx", 4).attr("ry", 4);
  const o = t.icon ?? "", a = await ef(o.includes(":") ? o : `fa:${o}`), s = await di(o, {
    height: $u,
    width: $u,
    fallbackPrefix: "fa"
  }), n = e.append("g").attr("class", `usecase-actor-icon-symbol${a ? "" : " usecase-actor-icon-fallback"}`).attr("aria-hidden", "true").html(`<g>${s}</g>`), h = n.node()?.getBBox();
  h && n.attr("transform", `translate(${-h.width / 2 - h.x},${vu - h.height / 2 - h.y})`);
}, "drawIconActor");
async function fm(e, t) {
  return Wo(e, t, "icon", IB);
}
p(fm, "usecaseActorIcon");
var _u = /* @__PURE__ */ p((e, t, r) => {
  const i = (t.x ?? 0) - (t.left ?? 0), o = (t.y ?? 0) - (t.top ?? 0);
  e.attr("transform", `translate(${-t.width / 2 - i},${r - t.height / 2 - o})`);
}, "positionLabel");
async function ym(e, t) {
  const r = t, { labelStyles: i, nodeStyles: o } = dt(t);
  t.labelStyle = i;
  const { shapeSvg: a, bbox: s, halfPadding: n, label: h } = await bt(e, r.stereotype ? {
    ...t,
    stereotype: void 0
  } : t, xt(t, "usecase-business-shape"));
  h.attr("class", "label usecase-label");
  const { theme: c, themeVariables: l } = It();
  Ne(a, t.colorIndex, c, l.borderColorArray);
  let d, u;
  if (r.stereotype) {
    const j = await ai(a, `«${r.stereotype}»`, {
      labelStyle: i,
      useHtmlLabels: t.useHtmlLabels,
      padding: 0,
      centerLabel: !0,
      width: t.wrappingWidth
    });
    d = j.label.attr("class", "label usecase-stereotype"), u = j.bbox;
  }
  const g = u ? 2 : 0, y = s.height + (u?.height ?? 0) + g, m = Math.max(s.width, u?.width ?? 0), x = n ?? 10, C = m / 2 + x * 2, w = y / 2 + x * 2, T = Math.min(Math.max(x / 5, 1), x / 2), B = m / 2 + T, $ = C - T, F = B / C, M = $ / C, L = w * Math.sqrt(Math.max(0, 1 - F * F)), W = -w * Math.sqrt(Math.max(0, 1 - M * M));
  d && u && _u(d, u, -y / 2 + u.height / 2), _u(h, s, y / 2 - s.height / 2);
  let D;
  if (t.look === "handDrawn") {
    const j = ut.svg(a).ellipse(0, 0, C * 2, w * 2, ct(t, {}));
    D = a.insert(() => j, ":first-child").attr("class", "basic label-container usecase-business-ellipse");
  } else D = a.insert("ellipse", ":first-child").attr("class", "basic label-container usecase-business-ellipse").attr("style", o).attr("rx", C).attr("ry", w).attr("cx", 0).attr("cy", 0);
  a.append("path").attr("class", "usecase-business-marker").attr("d", `M ${B} ${L} L ${$} ${W}`).attr("fill", "none").attr("style", o || null);
  const Y = r.accessibleName ?? r.label;
  return Y && a.attr("role", "img").attr("aria-label", Y), pt(t, D), t.calcIntersect = (j, N) => ht.ellipse(j, j.width / 2, j.height / 2, N), t.intersect = (j) => ht.ellipse(t, C, w, j), a;
}
p(ym, "usecaseBusiness");
var On = 8, Lu = 4, DB = 1, In = /* @__PURE__ */ p((e, t, r, i) => {
  const o = (t.x ?? 0) - (t.left ?? 0), a = (t.y ?? 0) - (t.top ?? 0);
  e.attr("transform", `translate(${r - t.width / 2 - o},${i - t.height / 2 - a})`);
}, "positionLabel"), qB = /* @__PURE__ */ p((e) => {
  const t = Number.parseFloat(e ?? "");
  return Number.isFinite(t) && t >= 0 ? t : DB;
}, "numericStrokeWidth");
async function mm(e, t) {
  const r = t, { labelStyles: i, nodeStyles: o } = dt(t), { stylesMap: a } = Gr(t);
  t.labelStyle = i;
  const { shapeSvg: s, bbox: n, label: h } = await bt(e, t, xt(t, "usecase-json-table"));
  s.attr("role", "img"), r.accessibleName && s.attr("aria-label", r.accessibleName), h.attr("class", "label usecase-json-title");
  const c = s.append("g").attr("class", "usecase-json-table-grid"), l = [];
  for (const N of r.jsonRows ?? []) {
    const G = await ai(c, N.key, {
      labelStyle: i,
      useHtmlLabels: t.useHtmlLabels,
      padding: 0,
      centerLabel: !0
    }), I = await ai(c, N.value, {
      labelStyle: i,
      useHtmlLabels: t.useHtmlLabels,
      padding: 0,
      centerLabel: !0
    });
    l.push({
      key: {
        label: G.label.attr("class", "label usecase-json-key"),
        bbox: G.bbox
      },
      value: {
        label: I.label.attr("class", "label usecase-json-value"),
        bbox: I.bbox
      }
    });
  }
  const d = Math.max(0, ...l.map(({ key: N }) => N.bbox.width)) + On * 2, u = Math.max(0, ...l.map(({ value: N }) => N.bbox.width)) + On * 2, g = n.width + On * 2, y = Math.max(g, d + u), m = u + Math.max(0, y - d - u), x = n.height + Lu * 2, C = l.map(({ key: N, value: G }) => Math.max(N.bbox.height, G.bbox.height) + Lu * 2), w = x + C.reduce((N, G) => N + G, 0), T = qB(a.get("stroke-width")), B = y + T * 2, $ = w + T * 2, F = -y / 2, M = -w / 2, L = t.look === "handDrawn" ? ut.svg(s) : void 0, W = L ? ct(t, {}) : void 0, D = /* @__PURE__ */ p((N, G, I, v, O, rt) => {
    if (L && W) {
      const _ = L.rectangle(I, v, O, rt, W);
      return N.insert(() => _, ":first-child").attr("class", G);
    }
    return N.insert("rect", ":first-child").attr("class", G).attr("x", I).attr("y", v).attr("width", O).attr("height", rt).attr("style", o);
  }, "insertCell"), Y = D(s, "label-container usecase-json-border", -B / 2, -$ / 2, B, $);
  D(c, "usecase-json-cell usecase-json-title-cell", F, M, y, x), c.node()?.append(h.node()), In(h, n, 0, M + x / 2);
  let j = M + x;
  return l.forEach(({ key: N, value: G }, I) => {
    const v = C[I], O = c.append("g").attr("class", "usecase-json-row").attr("data-row-index", I).attr("transform", `translate(0,${j})`);
    D(O, "usecase-json-cell usecase-json-key-cell", F, 0, d, v), D(O, "usecase-json-cell usecase-json-value-cell", F + d, 0, m, v), O.node()?.append(N.label.node(), G.label.node()), In(N.label, N.bbox, F + d / 2, v / 2), In(G.label, G.bbox, F + d + m / 2, v / 2), j += v;
  }), pt(t, Y), t.intersect = (N) => ht.rect(t, N), s;
}
p(mm, "usecaseJsonTable");
async function xm(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const o = t.padding ?? 0, a = t.look === "neo" ? 16 : o, s = t.look === "neo" ? 12 : o, n = t.look === "neo" ? 10 : 5;
  (t.width || t.height) && (t.width = Math.max((t?.width ?? 0) - a * 2 - 2 * n, 10), t.height = Math.max((t?.height ?? 0) - s * 2 - 2 * n, 10));
  const { shapeSvg: h, bbox: c, label: l } = await bt(e, t, xt(t)), d = (t?.width ? t?.width : c.width) + a * 2 + 2 * n, u = (t?.height ? t?.height : c.height) + s * 2 + 2 * n, g = d - 2 * n, y = u - 2 * n, m = -g / 2, x = -y / 2, { cssStyles: C } = t, w = ut.svg(h), T = ct(t, {}), B = [
    {
      x: m - n,
      y: x + n
    },
    {
      x: m - n,
      y: x + y + n
    },
    {
      x: m + g - n,
      y: x + y + n
    },
    {
      x: m + g - n,
      y: x + y
    },
    {
      x: m + g,
      y: x + y
    },
    {
      x: m + g,
      y: x + y - n
    },
    {
      x: m + g + n,
      y: x + y - n
    },
    {
      x: m + g + n,
      y: x - n
    },
    {
      x: m + n,
      y: x - n
    },
    {
      x: m + n,
      y: x
    },
    {
      x: m,
      y: x
    },
    {
      x: m,
      y: x + n
    }
  ], $ = [
    {
      x: m,
      y: x + n
    },
    {
      x: m + g - n,
      y: x + n
    },
    {
      x: m + g - n,
      y: x + y
    },
    {
      x: m + g,
      y: x + y
    },
    {
      x: m + g,
      y: x
    },
    {
      x: m,
      y: x
    }
  ];
  t.look !== "handDrawn" && (T.roughness = 0, T.fillStyle = "solid");
  const F = qt(B);
  let M = w.path(F, T);
  const L = qt($);
  let W = w.path(L, T);
  t.look !== "handDrawn" && (M = fl(M), W = fl(W));
  const D = h.insert("g", ":first-child");
  return D.insert(() => M), D.insert(() => W), D.attr("class", "basic label-container outer-path"), C && t.look !== "handDrawn" && D.selectAll("path").attr("style", C), i && t.look !== "handDrawn" && D.selectAll("path").attr("style", i), l.attr("transform", `translate(${-(c.width / 2) - n - (c.x - (c.left ?? 0))}, ${-(c.height / 2) + n - (c.y - (c.top ?? 0))})`), pt(t, D), t.intersect = function(Y) {
    return ht.polygon(t, B, Y);
  }, h;
}
p(xm, "multiRect");
async function Cm(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const { shapeSvg: o, bbox: a, label: s } = await bt(e, t, xt(t)), n = t.padding ?? 0, h = t.look === "neo" ? 16 : n, c = t.look === "neo" ? 12 : n;
  let l = !0;
  (t.width || t.height) && (l = !1, t.width = (t?.width ?? 0) - h * 2, t.height = (t?.height ?? 0) - c * 3);
  const d = Math.max(a.width, t?.width ?? 0) + h * 2, u = Math.max(a.height, t?.height ?? 0) + c * 3, g = t.look === "neo" ? u / 4 : u / 8, y = u + (l ? g / 2 : -g / 2), m = -d / 2, x = -y / 2, C = 10, { cssStyles: w } = t, T = Yr(m - C, x + y + C, m + d - C, x + y + C, g, 0.8), B = T?.[T.length - 1], $ = [
    {
      x: m - C,
      y: x + C
    },
    {
      x: m - C,
      y: x + y + C
    },
    ...T,
    {
      x: m + d - C,
      y: B.y - C
    },
    {
      x: m + d,
      y: B.y - C
    },
    {
      x: m + d,
      y: B.y - 20
    },
    {
      x: m + d + C,
      y: B.y - 20
    },
    {
      x: m + d + C,
      y: x - C
    },
    {
      x: m + C,
      y: x - C
    },
    {
      x: m + C,
      y: x
    },
    {
      x: m,
      y: x
    },
    {
      x: m,
      y: x + C
    }
  ], F = [
    {
      x: m,
      y: x + C
    },
    {
      x: m + d - C,
      y: x + C
    },
    {
      x: m + d - C,
      y: B.y - C
    },
    {
      x: m + d,
      y: B.y - C
    },
    {
      x: m + d,
      y: x
    },
    {
      x: m,
      y: x
    }
  ], M = ut.svg(o), L = ct(t, {});
  t.look !== "handDrawn" && (L.roughness = 0, L.fillStyle = "solid");
  const W = qt($), D = M.path(W, L), Y = qt(F), j = M.path(Y, L), N = o.insert(() => D, ":first-child");
  return N.insert(() => j), N.attr("class", "basic label-container outer-path"), w && t.look !== "handDrawn" && N.selectAll("path").attr("style", w), i && t.look !== "handDrawn" && N.selectAll("path").attr("style", i), N.attr("transform", `translate(0,${-g / 2})`), s.attr("transform", `translate(${-(a.width / 2) - C - (a.x - (a.left ?? 0))}, ${-(a.height / 2) + C - g - (a.y - (a.top ?? 0))})`), pt(t, N), t.intersect = function(G) {
    return ht.polygon(t, $, G);
  }, o;
}
p(Cm, "multiWaveEdgedRectangle");
async function bm(e, t, { config: { themeVariables: r } }) {
  const { labelStyles: i, nodeStyles: o } = dt(t);
  t.labelStyle = i, t.useHtmlLabels || le(Xt()) || (t.centerLabel = !0);
  const { shapeSvg: a, bbox: s, label: n } = await bt(e, t, xt(t)), h = Math.max(s.width + (t.padding ?? 0) * 2, t?.width ?? 0), c = Math.max(s.height + (t.padding ?? 0) * 2, t?.height ?? 0), l = -h / 2, d = -c / 2, { cssStyles: u } = t, g = ut.svg(a), y = ct(t, {
    fill: r.noteBkgColor,
    stroke: r.noteBorderColor
  });
  t.look !== "handDrawn" && (y.roughness = 0, y.fillStyle = "solid");
  const m = g.rectangle(l, d, h, c, y), x = a.insert(() => m, ":first-child");
  return x.attr("class", "basic label-container outer-path"), n.attr("class", "label noteLabel"), u && t.look !== "handDrawn" && x.selectAll("path").attr("style", u), o && t.look !== "handDrawn" && x.selectAll("path").attr("style", o), n.attr("transform", `translate(${-s.width / 2 - (s.x - (s.left ?? 0))}, ${-(s.height / 2) - (s.y - (s.top ?? 0))})`), pt(t, x), t.intersect = function(C) {
    return ht.rect(t, C);
  }, a;
}
p(bm, "note");
var PB = /* @__PURE__ */ p((e, t, r) => [
  `M${e + r / 2},${t}`,
  `L${e + r},${t - r / 2}`,
  `L${e + r / 2},${t - r}`,
  `L${e},${t - r / 2}`,
  "Z"
].join(" "), "createDecisionBoxPathD");
async function km(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const { shapeSvg: o, bbox: a } = await bt(e, t, xt(t)), s = a.width + (t.padding ?? 0) + (a.height + (t.padding ?? 0)), n = 0.5, h = [
    {
      x: s / 2,
      y: 0
    },
    {
      x: s,
      y: -s / 2
    },
    {
      x: s / 2,
      y: -s
    },
    {
      x: 0,
      y: -s / 2
    }
  ];
  let c;
  const { cssStyles: l } = t;
  if (t.look === "handDrawn") {
    const d = ut.svg(o), u = ct(t, {}), g = PB(0, 0, s), y = d.path(g, u);
    c = o.insert(() => y, ":first-child").attr("transform", `translate(${-s / 2 + n}, ${s / 2})`), l && c.attr("style", l);
  } else
    c = cr(o, s, s, h), c.attr("transform", `translate(${-s / 2 + n}, ${s / 2})`);
  return i && c.attr("style", i), pt(t, c), t.calcIntersect = function(d, u) {
    const g = d.width, y = [
      {
        x: g / 2,
        y: 0
      },
      {
        x: g,
        y: -g / 2
      },
      {
        x: g / 2,
        y: -g
      },
      {
        x: 0,
        y: -g / 2
      }
    ];
    return ht.polygon(d, y, u);
  }, t.intersect = function(d) {
    return this.calcIntersect(t, d);
  }, o;
}
p(km, "question");
async function wm(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const o = t.padding ?? 0, a = t.look === "neo" ? 21 : o ?? 0, s = t.look === "neo" ? 12 : o ?? 0, { shapeSvg: n, bbox: h, label: c } = await bt(e, t, xt(t)), l = h.width + (t.look === "neo" ? a * 2 : a), d = Math.max(h.height + (t.look === "neo" ? s * 2 : s), t.height ?? 0), u = d / 4, g = -Math.max(l, (t.width ?? 0) - u) / 2, y = -d / 2, m = y / 2, x = [
    {
      x: g + m,
      y
    },
    {
      x: g,
      y: 0
    },
    {
      x: g + m,
      y: -y
    },
    {
      x: -g,
      y: -y
    },
    {
      x: -g,
      y
    }
  ], { cssStyles: C } = t, w = ut.svg(n), T = ct(t, {});
  t.look !== "handDrawn" && (T.roughness = 0, T.fillStyle = "solid");
  const B = qt(x), $ = w.path(B, T), F = n.insert(() => $, ":first-child");
  return F.attr("class", "basic label-container outer-path"), C && t.look !== "handDrawn" && F.selectAll("path").attr("style", C), i && t.look !== "handDrawn" && F.selectAll("path").attr("style", i), F.attr("transform", `translate(${-m / 2},0)`), c.attr("transform", `translate(${-m / 2 - h.width / 2 - (h.x - (h.left ?? 0))}, ${-(h.height / 2) - (h.y - (h.top ?? 0))})`), pt(t, F), t.intersect = function(M) {
    return ht.polygon(t, x, M);
  }, n;
}
p(wm, "rect_left_inv_arrow");
async function Sm(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  let o;
  t.cssClasses ? o = "node " + t.cssClasses : o = "node default";
  const a = e.insert("g").attr("class", o).attr("id", t.domId || t.id), s = a.insert("g"), n = a.insert("g").attr("class", "label").attr("style", i), h = t.description, c = await wr(n, t.label, t.labelStyle, !0, !0);
  let l = {
    width: 0,
    height: 0
  };
  if (le(It())) {
    const M = c.children[0], L = Ot(c);
    l = M.getBoundingClientRect(), L.attr("width", l.width), L.attr("height", l.height);
  }
  et.info("Text 2", h);
  const d = h || [], u = c.getBBox(), g = await wr(n, Array.isArray(d) ? d.join("<br/>") : d, t.labelStyle, !0, !0), y = g.children[0], m = Ot(g);
  l = y.getBoundingClientRect(), m.attr("width", l.width), m.attr("height", l.height);
  const x = (t.padding || 0) / 2;
  Ot(g).attr("transform", "translate( " + (l.width > u.width ? 0 : (u.width - l.width) / 2) + ", " + (u.height + x + 5) + ")"), Ot(c).attr("transform", "translate( " + (l.width < u.width ? 0 : -(u.width - l.width) / 2) + ", 0)"), l = n.node().getBBox(), n.attr("transform", "translate(" + -l.width / 2 + ", " + (-l.height / 2 - x + 3) + ")");
  const C = l.width + (t.padding || 0), w = l.height + (t.padding || 0), T = -l.width / 2 - x, B = -l.height / 2 - x;
  let $, F;
  if (t.look === "handDrawn") {
    const M = ut.svg(a), L = ct(t, {}), W = M.path(Oe(T, B, C, w, t.rx || 0), L), D = M.line(-l.width / 2 - x, -l.height / 2 - x + u.height + x, l.width / 2 + x, -l.height / 2 - x + u.height + x, L);
    F = a.insert(() => (et.debug("Rough node insert CXC", W), D), ":first-child"), $ = a.insert(() => (et.debug("Rough node insert CXC", W), W), ":first-child");
  } else
    $ = s.insert("rect", ":first-child"), F = s.insert("line"), $.attr("class", "outer title-state").attr("style", i).attr("x", -l.width / 2 - x).attr("y", -l.height / 2 - x).attr("width", l.width + (t.padding || 0)).attr("height", l.height + (t.padding || 0)), F.attr("class", "divider").attr("x1", -l.width / 2 - x).attr("x2", l.width / 2 + x).attr("y1", -l.height / 2 - x + u.height + x).attr("y2", -l.height / 2 - x + u.height + x);
  return pt(t, $), t.intersect = function(M) {
    return ht.rect(t, M);
  }, a;
}
p(Sm, "rectWithTitle");
async function Tm(e, t, { config: { themeVariables: r } }) {
  const i = r?.radius ?? 5;
  return Wi(e, t, {
    rx: i,
    ry: i,
    labelPaddingX: (t?.padding ?? 0) * 1,
    labelPaddingY: (t?.padding ?? 0) * 1
  });
}
p(Tm, "roundedRect");
var Kr = 8;
async function Bm(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const o = t.look === "neo" ? 16 : t.padding ?? 0, a = t.look === "neo" ? 12 : t.padding ?? 0, { shapeSvg: s, bbox: n, label: h } = await bt(e, t, xt(t)), c = (t?.width ?? n.width) + o * 2 + (t.look === "neo" ? Kr : Kr * 2), l = (t?.height ?? n.height) + a * 2, d = c - Kr, u = l, g = Kr - c / 2, y = -l / 2, { cssStyles: m } = t, x = ut.svg(s), C = ct(t, {});
  t.look !== "handDrawn" && (C.roughness = 0, C.fillStyle = "solid");
  const w = [
    {
      x: g,
      y
    },
    {
      x: g + d,
      y
    },
    {
      x: g + d,
      y: y + u
    },
    {
      x: g - Kr,
      y: y + u
    },
    {
      x: g - Kr,
      y
    },
    {
      x: g,
      y
    },
    {
      x: g,
      y: y + u
    }
  ], T = x.polygon(w.map(($) => [$.x, $.y]), C), B = s.insert(() => T, ":first-child");
  return B.attr("class", "basic label-container outer-path").attr("style", ae(m)), i && t.look !== "handDrawn" && B.selectAll("path").attr("style", i), m && t.look !== "handDrawn" && B.selectAll("path").attr("style", i), h.attr("transform", `translate(${Kr / 2 - n.width / 2 - (n.x - (n.left ?? 0))}, ${-(n.height / 2) - (n.y - (n.top ?? 0))})`), pt(t, B), t.intersect = function($) {
    return ht.rect(t, $);
  }, s;
}
p(Bm, "shadedProcess");
async function $m(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const o = t.padding ?? 0, a = t.look === "neo" ? 16 : o, s = t.look === "neo" ? 12 : o;
  (t.width || t.height) && (t.width = Math.max((t?.width ?? 0) - a * 2, 10), t.height = Math.max((t?.height ?? 0) / 1.5 - s * 2, 10));
  const { shapeSvg: n, bbox: h, label: c } = await bt(e, t, xt(t)), l = (t?.width ? t?.width : h.width) + a * 2, d = ((t?.height ? t?.height : h.height) + s * 2) * 1.5, u = l, g = d / 1.5, y = -u / 2, m = -g / 2, { cssStyles: x } = t, C = ut.svg(n), w = ct(t, {});
  t.look !== "handDrawn" && (w.roughness = 0, w.fillStyle = "solid");
  const T = [
    {
      x: y,
      y: m
    },
    {
      x: y,
      y: m + g
    },
    {
      x: y + u,
      y: m + g
    },
    {
      x: y + u,
      y: m - g / 2
    }
  ], B = qt(T), $ = C.path(B, w), F = n.insert(() => $, ":first-child");
  return F.attr("class", "basic label-container  outer-path"), x && t.look !== "handDrawn" && F.selectChildren("path").attr("style", x), i && t.look !== "handDrawn" && F.selectChildren("path").attr("style", i), F.attr("transform", `translate(0, ${g / 4})`), c.attr("transform", `translate(${-u / 2 + (t.padding ?? 0) - (h.x - (h.left ?? 0))}, ${-g / 4 + (t.padding ?? 0) - (h.y - (h.top ?? 0))})`), pt(t, F), t.intersect = function(M) {
    return ht.polygon(t, T, M);
  }, n;
}
p($m, "slopedRect");
async function vm(e, t) {
  const r = t.padding ?? 0, i = t.look === "neo" ? 16 : r * 2, o = t.look === "neo" ? 12 : r, a = await Wi(e, t, {
    rx: 0,
    ry: 0,
    labelPaddingX: t.labelPaddingX ?? i,
    labelPaddingY: o
  });
  if (t.colorIndex !== void 0) {
    const { theme: s, themeVariables: n } = It();
    Ne(a, t.colorIndex, s, n.borderColorArray);
  }
  return a;
}
p(vm, "squareRect");
var xl = 50, zB = /* @__PURE__ */ p((e, t, r) => {
  const i = e.height + r, o = i * Math.cos(Math.PI / (2 * (xl - 1))), a = Math.sqrt(Math.max(0, o ** 2 - e.height ** 2));
  return {
    w: Math.max(e.width + i / 4 + t, 1.5 * i + (i - o), e.width + t + i - a),
    h: i
  };
}, "stadiumDimensions");
async function _m(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const o = t.padding ?? 0, a = t.look === "neo" ? 40 : o, s = t.look === "neo" ? 24 : o, { shapeSvg: n, bbox: h } = await bt(e, t, xt(t)), { w: c, h: l } = zB(h, a, s), d = l / 2, { cssStyles: u } = t, g = ut.svg(n), y = ct(t, {});
  t.look !== "handDrawn" && (y.roughness = 0, y.fillStyle = "solid");
  const m = [
    {
      x: -c / 2 + d,
      y: -l / 2
    },
    {
      x: c / 2 - d,
      y: -l / 2
    },
    ...or(-c / 2 + d, 0, d, xl, 90, 270),
    {
      x: c / 2 - d,
      y: l / 2
    },
    ...or(c / 2 - d, 0, d, xl, 270, 450)
  ], x = qt(m), C = g.path(x, y), w = n.insert(() => C, ":first-child");
  return w.attr("class", "basic label-container outer-path"), u && t.look !== "handDrawn" && w.selectChildren("path").attr("style", u), i && t.look !== "handDrawn" && w.selectChildren("path").attr("style", i), pt(t, w), t.intersect = function(T) {
    return ht.polygon(t, m, T);
  }, n;
}
p(_m, "stadium");
async function Lm(e, t) {
  return Wi(e, t, {
    rx: t.look === "neo" ? 3 : 5,
    ry: t.look === "neo" ? 3 : 5
  });
}
p(Lm, "state");
function Fm(e, t, { config: { themeVariables: r } }) {
  const { labelStyles: i, nodeStyles: o } = dt(t);
  t.labelStyle = i;
  const { cssStyles: a } = t, { lineColor: s, stateBorder: n, nodeBorder: h, nodeShadow: c } = r;
  (t.width || t.height) && ((t.width ?? 0) < 14 && (t.width = 14), (t.height ?? 0) < 14 && (t.height = 14)), t.width || (t.width = 14), t.height || (t.height = 14);
  const l = e.insert("g").attr("class", "node default").attr("id", t.domId ?? t.id), d = ut.svg(l), u = ct(t, {});
  t.look !== "handDrawn" && (u.roughness = 0, u.fillStyle = "solid");
  const g = d.circle(0, 0, t.width, {
    ...u,
    stroke: s,
    strokeWidth: 2
  }), y = n ?? h, m = (t.width ?? 0) * 5 / 14, x = d.circle(0, 0, m, {
    ...u,
    fill: y,
    stroke: y,
    strokeWidth: 2,
    fillStyle: "solid"
  }), C = l.insert(() => g, ":first-child");
  if (C.insert(() => x), t.look !== "handDrawn" && C.attr("class", "outer-path"), a && C.selectAll("path").attr("style", a), o && C.selectAll("path").attr("style", o), t.width < 25 && c && t.look !== "handDrawn") {
    const w = e.node()?.ownerSVGElement?.id ?? "", T = w ? `${w}-drop-shadow-small` : "drop-shadow-small";
    C.attr("style", `filter:url(#${T})`);
  }
  return pt(t, C), t.intersect = function(w) {
    return ht.circle(t, (t.width ?? 0) / 2, w);
  }, l;
}
p(Fm, "stateEnd");
function Mm(e, t, { config: { themeVariables: r } }) {
  const { lineColor: i, nodeShadow: o } = r;
  (t.width || t.height) && ((t.width ?? 0) < 14 && (t.width = 14), (t.height ?? 0) < 14 && (t.height = 14)), t.width || (t.width = 14), t.height || (t.height = 14);
  const a = e.insert("g").attr("class", "node default").attr("id", t.domId || t.id);
  let s;
  if (t.look === "handDrawn") {
    const n = ut.svg(a).circle(0, 0, t.width, Tw(i));
    s = a.insert(() => n), s.attr("class", "state-start").attr("r", (t.width ?? 7) / 2).attr("width", t.width ?? 14).attr("height", t.height ?? 14);
  } else
    s = a.insert("circle", ":first-child"), s.attr("class", "state-start").attr("r", (t.width ?? 7) / 2).attr("width", t.width ?? 14).attr("height", t.height ?? 14);
  if (t.width < 25 && o && t.look !== "handDrawn") {
    const n = e.node()?.ownerSVGElement?.id ?? "", h = n ? `${n}-drop-shadow-small` : "drop-shadow-small";
    s.attr("style", `filter:url(#${h})`);
  }
  return pt(t, s), t.intersect = function(n) {
    return ht.circle(t, (t.width ?? 7) / 2, n);
  }, a;
}
p(Mm, "stateStart");
var bi = 8;
async function Am(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const o = t?.padding ?? 8, a = t.look === "neo" ? 28 : o, s = t.look === "neo" ? 12 : o, { shapeSvg: n, bbox: h } = await bt(e, t, xt(t)), c = Math.max(h.width + 2 * bi + a, t.width ?? 0), l = Math.max(h.height + s, t.height ?? 0), d = c - 2 * bi, u = l, g = -c / 2, y = -l / 2, m = [
    {
      x: 0,
      y: 0
    },
    {
      x: d,
      y: 0
    },
    {
      x: d,
      y: -u
    },
    {
      x: 0,
      y: -u
    },
    {
      x: 0,
      y: 0
    },
    {
      x: -8,
      y: 0
    },
    {
      x: d + 8,
      y: 0
    },
    {
      x: d + 8,
      y: -u
    },
    {
      x: -8,
      y: -u
    },
    {
      x: -8,
      y: 0
    }
  ];
  if (t.look === "handDrawn") {
    const x = ut.svg(n), C = ct(t, {}), w = x.rectangle(g, y, d + 16, u, C), T = x.line(g + bi, y, g + bi, y + u, C), B = x.line(g + bi + d, y, g + bi + d, y + u, C);
    n.insert(() => T, ":first-child"), n.insert(() => B, ":first-child");
    const $ = n.insert(() => w, ":first-child"), { cssStyles: F } = t;
    $.attr("class", "basic label-container").attr("style", ae(F)), pt(t, $);
  } else {
    const x = cr(n, d, u, m);
    i && x.attr("style", i), pt(t, x);
  }
  return t.intersect = function(x) {
    return ht.polygon(t, m, x);
  }, n;
}
p(Am, "subroutine");
var Dn = 0.2;
async function Em(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const o = t.padding ?? 0, a = t.look === "neo" ? 16 : o, s = t.look === "neo" ? 12 : o;
  (t.width || t.height) && (t.height = Math.max((t?.height ?? 0) - s * 2, 10), t.width = Math.max((t?.width ?? 0) - a * 2 - Dn * (t.height + s * 2), 10));
  const { shapeSvg: n, bbox: h } = await bt(e, t, xt(t)), c = (t?.height ? t?.height : h.height) + s * 2, l = Dn * c, d = Dn * c, u = (t?.width ? t?.width : h.width) + a * 2 + l - l, g = c, y = -u / 2, m = -g / 2, { cssStyles: x } = t, C = ut.svg(n), w = ct(t, {}), T = [
    {
      x: y - l / 2,
      y: m
    },
    {
      x: y + u + l / 2,
      y: m
    },
    {
      x: y + u + l / 2,
      y: m + g
    },
    {
      x: y - l / 2,
      y: m + g
    }
  ], B = [
    {
      x: y + u - l / 2,
      y: m + g
    },
    {
      x: y + u + l / 2,
      y: m + g
    },
    {
      x: y + u + l / 2,
      y: m + g - d
    }
  ];
  t.look !== "handDrawn" && (w.roughness = 0, w.fillStyle = "solid");
  const $ = qt(T), F = C.path($, w), M = qt(B), L = C.path(M, {
    ...w,
    fillStyle: "solid"
  }), W = n.insert(() => L, ":first-child");
  return W.insert(() => F, ":first-child"), W.attr("class", "basic label-container outer-path"), x && t.look !== "handDrawn" && W.selectAll("path").attr("style", x), i && t.look !== "handDrawn" && W.selectAll("path").attr("style", i), pt(t, W), t.intersect = function(D) {
    return ht.polygon(t, T, D);
  }, n;
}
p(Em, "taggedRect");
async function Om(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const { shapeSvg: o, bbox: a, label: s } = await bt(e, t, xt(t)), n = Math.max(a.width + (t.padding ?? 0) * 2, t?.width ?? 0), h = Math.max(a.height + (t.padding ?? 0) * 2, t?.height ?? 0), c = h / 8, l = 0.2 * n, d = 0.2 * h, u = h + c, { cssStyles: g } = t, y = ut.svg(o), m = ct(t, {});
  t.look !== "handDrawn" && (m.roughness = 0, m.fillStyle = "solid");
  const x = [
    {
      x: -n / 2 - n / 2 * 0.1,
      y: u / 2
    },
    ...Yr(-n / 2 - n / 2 * 0.1, u / 2, n / 2 + n / 2 * 0.1, u / 2, c, 0.8),
    {
      x: n / 2 + n / 2 * 0.1,
      y: -u / 2
    },
    {
      x: -n / 2 - n / 2 * 0.1,
      y: -u / 2
    }
  ], C = -n / 2 + n / 2 * 0.1, w = -u / 2 - d * 0.4, T = [
    {
      x: C + n - l,
      y: (w + h) * 1.3
    },
    {
      x: C + n,
      y: w + h - d
    },
    {
      x: C + n,
      y: (w + h) * 0.9
    },
    ...Yr(C + n, (w + h) * 1.25, C + n - l, (w + h) * 1.3, -h * 0.02, 0.5)
  ], B = qt(x), $ = y.path(B, m), F = qt(T), M = y.path(F, {
    ...m,
    fillStyle: "solid"
  }), L = o.insert(() => M, ":first-child");
  return L.insert(() => $, ":first-child"), L.attr("class", "basic label-container outer-path"), g && t.look !== "handDrawn" && L.selectAll("path").attr("style", g), i && t.look !== "handDrawn" && L.selectAll("path").attr("style", i), L.attr("transform", `translate(0,${-c / 2})`), s.attr("transform", `translate(${-n / 2 + (t.padding ?? 0) - (a.x - (a.left ?? 0))},${-h / 2 + (t.padding ?? 0) - c / 2 - (a.y - (a.top ?? 0))})`), pt(t, L), t.intersect = function(W) {
    return ht.polygon(t, x, W);
  }, o;
}
p(Om, "taggedWaveEdgedRectangle");
async function Im(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const { shapeSvg: o, bbox: a } = await bt(e, t, xt(t)), s = Math.max(a.width + (t.padding ?? 0), t?.width || 0), n = Math.max(a.height + (t.padding ?? 0), t?.height || 0), h = -s / 2, c = -n / 2, l = o.insert("rect", ":first-child");
  return l.attr("class", "text").attr("style", i).attr("rx", 0).attr("ry", 0).attr("x", h).attr("y", c).attr("width", s).attr("height", n), pt(t, l), t.intersect = function(d) {
    return ht.rect(t, d);
  }, o;
}
p(Im, "text");
var NB = /* @__PURE__ */ p((e, t, r, i, o, a) => `M${e},${t}
    a${o},${a} 0,0,1 0,${-i}
    l${r},0
    a${o},${a} 0,0,1 0,${i}
    M${r},${-i}
    a${o},${a} 0,0,0 0,${i}
    l${-r},0`, "createCylinderPathD"), RB = /* @__PURE__ */ p((e, t, r, i, o, a) => [
  `M${e},${t}`,
  `M${e + r},${t}`,
  `a${o},${a} 0,0,0 0,${-i}`,
  `l${-r},0`,
  `a${o},${a} 0,0,0 0,${i}`,
  `l${r},0`
].join(" "), "createOuterCylinderPathD"), WB = /* @__PURE__ */ p((e, t, r, i, o, a) => [`M${e + r / 2},${-i / 2}`, `a${o},${a} 0,0,0 0,${i}`].join(" "), "createInnerCylinderPathD"), Fu = 5, Mu = 10;
async function Dm(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const o = t.padding ?? 0, a = t.look === "neo" ? 12 : o / 2, s = t.height ?? 0;
  if (t.height && (t.height = t.height - a, t.height < Fu && (t.height = Fu)), t.width) {
    const x = s / 2 / (2.5 + s / 50);
    t.width = t.width - a - x * 3, t.width < Mu && (t.width = Mu);
  }
  const { shapeSvg: n, bbox: h, label: c } = await bt(e, t, xt(t)), l = Math.max(t.height ?? 0, h.height) + a, d = l / 2, u = d / (2.5 + l / 50), g = Math.max(t.width ?? 0, h.width) + u + a, { cssStyles: y } = t;
  let m;
  if (t.look === "handDrawn") {
    const x = ut.svg(n), C = RB(0, 0, g, l, u, d), w = WB(0, 0, g, l, u, d), T = x.path(C, ct(t, {})), B = x.path(w, ct(t, { fill: "none" }));
    m = n.insert(() => B, ":first-child"), m = n.insert(() => T, ":first-child"), m.attr("class", "basic label-container"), y && m.attr("style", y);
  } else {
    const x = NB(0, 0, g, l, u, d);
    m = n.insert("path", ":first-child").attr("d", x).attr("class", "basic label-container").attr("style", ae(y)).attr("style", i), m.attr("class", "basic label-container outer-path"), y && m.selectAll("path").attr("style", y), i && m.selectAll("path").attr("style", i);
  }
  return m.attr("label-offset-x", u), m.attr("transform", `translate(${-g / 2}, ${l / 2} )`), c.attr("transform", `translate(${-(h.width / 2) - u - (h.x - (h.left ?? 0))}, ${-(h.height / 2) - (h.y - (h.top ?? 0))})`), pt(t, m), t.intersect = function(x) {
    const C = ht.rect(t, x), w = C.y - (t.y ?? 0);
    if (d != 0 && (Math.abs(w) < (t.height ?? 0) / 2 || Math.abs(w) == (t.height ?? 0) / 2 && Math.abs(C.x - (t.x ?? 0)) > (t.width ?? 0) / 2 - u)) {
      let T = u * u * (1 - w * w / (d * d));
      T != 0 && (T = Math.sqrt(Math.abs(T))), T = u - T, x.x - (t.x ?? 0) > 0 && (T = -T), C.x += T;
    }
    return C;
  }, n;
}
p(Dm, "tiltedCylinder");
async function qm(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const o = t.padding ?? 0, a = (t.look, o), s = t.look === "neo" ? o * 2 : o, { shapeSvg: n, bbox: h } = await bt(e, t, xt(t)), c = Math.max(h.height + a, t.height ?? 0), l = Math.max(h.width + s, (t.width ?? 0) - c), d = [
    {
      x: -3 * c / 6,
      y: 0
    },
    {
      x: l + 3 * c / 6,
      y: 0
    },
    {
      x: l,
      y: -c
    },
    {
      x: 0,
      y: -c
    }
  ];
  let u;
  const { cssStyles: g } = t;
  if (t.look === "handDrawn") {
    const y = ut.svg(n), m = ct(t, {}), x = qt(d), C = y.path(x, m);
    u = n.insert(() => C, ":first-child").attr("transform", `translate(${-l / 2}, ${c / 2})`), g && u.attr("style", g);
  } else u = cr(n, l, c, d);
  return i && u.attr("style", i), t.width = l, t.height = c, pt(t, u), t.intersect = function(y) {
    return ht.polygon(t, d, y);
  }, n;
}
p(qm, "trapezoid");
async function Pm(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const o = t.padding ?? 0, a = t.look === "neo" ? 16 : o, s = t.look === "neo" ? 12 : o, n = 15, h = 5;
  (t.width || t.height) && (t.height = (t.height ?? 0) - s * 2, t.height < h && (t.height = h), t.width = (t.width ?? 0) - a * 2, t.width < n && (t.width = n));
  const { shapeSvg: c, bbox: l } = await bt(e, t, xt(t)), d = (t?.width ? t?.width : l.width) + a * 2, u = (t?.height ? t?.height : l.height) + s * 2, { cssStyles: g } = t, y = ut.svg(c), m = ct(t, {});
  t.look !== "handDrawn" && (m.roughness = 0, m.fillStyle = "solid");
  const x = [
    {
      x: -d / 2 * 0.8,
      y: -u / 2
    },
    {
      x: d / 2 * 0.8,
      y: -u / 2
    },
    {
      x: d / 2,
      y: -u / 2 * 0.6
    },
    {
      x: d / 2,
      y: u / 2
    },
    {
      x: -d / 2,
      y: u / 2
    },
    {
      x: -d / 2,
      y: -u / 2 * 0.6
    }
  ], C = qt(x), w = y.path(C, m), T = c.insert(() => w, ":first-child");
  return T.attr("class", "basic label-container outer-path"), g && t.look !== "handDrawn" && T.selectChildren("path").attr("style", g), i && t.look !== "handDrawn" && T.selectChildren("path").attr("style", i), pt(t, T), t.intersect = function(B) {
    return ht.polygon(t, x, B);
  }, c;
}
p(Pm, "trapezoidalPentagon");
var Au = 10, Eu = 10;
async function zm(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const o = t.padding ?? 0, a = t.look === "neo" ? o * 2 : o;
  (t.width || t.height) && (t.width = ((t?.width ?? 0) - a) / 2, t.width < Eu && (t.width = Eu), t.height = t?.height ?? 0, t.height < Au && (t.height = Au));
  const { shapeSvg: s, bbox: n, label: h } = await bt(e, t, xt(t)), c = hr(It().flowchart?.htmlLabels), l = (t?.width ? t?.width : n.width) + a, d = t?.height ? t?.height : l + n.height, u = d, g = [
    {
      x: 0,
      y: 0
    },
    {
      x: u,
      y: 0
    },
    {
      x: u / 2,
      y: -d
    }
  ], { cssStyles: y } = t, m = ut.svg(s), x = ct(t, {});
  t.look !== "handDrawn" && (x.roughness = 0, x.fillStyle = "solid");
  const C = qt(g), w = m.path(C, x), T = s.insert(() => w, ":first-child").attr("transform", `translate(${-d / 2}, ${d / 2})`).attr("class", "outer-path");
  return y && t.look !== "handDrawn" && T.selectChildren("path").attr("style", y), i && t.look !== "handDrawn" && T.selectChildren("path").attr("style", i), t.width = l, t.height = d, pt(t, T), h.attr("transform", `translate(${-n.width / 2 - (n.x - (n.left ?? 0))}, ${d / 2 - (n.height + (t.padding ?? 0) / (c ? 2 : 1) - (n.y - (n.top ?? 0)))})`), t.intersect = function(B) {
    return et.info("Triangle intersect", t, g, B), ht.polygon(t, g, B);
  }, s;
}
p(zm, "triangle");
async function Nm(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const o = t.padding ?? 0, a = t.look === "neo" ? 16 : o, s = t.look === "neo" ? 12 : o;
  let n = !0;
  (t.width || t.height) && (n = !1, t.width = (t?.width ?? 0) - a * 2, t.width < 10 && (t.width = 10), t.height = (t?.height ?? 0) - s * 2, t.height < 10 && (t.height = 10));
  const { shapeSvg: h, bbox: c, label: l } = await bt(e, t, xt(t)), d = (t?.width ? t?.width : c.width) + (a ?? 0) * 2, u = (t?.height ? t?.height : c.height) + (s ?? 0) * 2, g = t.look === "neo" ? u / 4 : u / 8, y = u + (n ? g : -g), { cssStyles: m } = t, x = 14 - d, C = x > 0 ? x / 2 : 0, w = ut.svg(h), T = ct(t, {});
  t.look !== "handDrawn" && (T.roughness = 0, T.fillStyle = "solid");
  const B = [
    {
      x: -d / 2 - C,
      y: y / 2
    },
    ...Yr(-d / 2 - C, y / 2, d / 2 + C, y / 2, g, 0.8),
    {
      x: d / 2 + C,
      y: -y / 2
    },
    {
      x: -d / 2 - C,
      y: -y / 2
    }
  ], $ = qt(B), F = w.path($, T), M = h.insert(() => F, ":first-child");
  return M.attr("class", "basic label-container outer-path"), m && t.look !== "handDrawn" && M.selectAll("path").attr("style", m), i && t.look !== "handDrawn" && M.selectAll("path").attr("style", i), M.attr("transform", `translate(0,${-g / 2})`), l.attr("transform", `translate(${-d / 2 + (t.padding ?? 0) - (c.x - (c.left ?? 0))},${-u / 2 + (t.padding ?? 0) - g - (c.y - (c.top ?? 0))})`), pt(t, M), t.intersect = function(L) {
    return ht.polygon(t, B, L);
  }, h;
}
p(Nm, "waveEdgedRectangle");
async function Rm(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const o = t.padding ?? 0, a = t.look === "neo" ? 16 : o, s = t.look === "neo" ? 20 : o;
  if (t.width || t.height) {
    t.width = t?.width ?? 0, t.width < 20 && (t.width = 20), t.height = t?.height ?? 0, t.height < 10 && (t.height = 10);
    const B = Math.min(t.height * 0.2, t.height / 4);
    t.height = Math.ceil(t.height - s - B * (20 / 9)), t.width = t.width - a * 2;
  }
  const { shapeSvg: n, bbox: h } = await bt(e, t, xt(t)), c = (t?.width ? t?.width : h.width) + a * 2, l = (t?.height ? t?.height : h.height) + s, d = l / 8, u = l + d * 2, { cssStyles: g } = t, y = ut.svg(n), m = ct(t, {});
  t.look !== "handDrawn" && (m.roughness = 0, m.fillStyle = "solid");
  const x = [
    {
      x: -c / 2,
      y: u / 2
    },
    ...Yr(-c / 2, u / 2, c / 2, u / 2, d, 1),
    {
      x: c / 2,
      y: -u / 2
    },
    ...Yr(c / 2, -u / 2, -c / 2, -u / 2, d, -1)
  ], C = qt(x), w = y.path(C, m), T = n.insert(() => w, ":first-child");
  return T.attr("class", "basic label-container"), g && t.look !== "handDrawn" && T.selectAll("path").attr("style", g), i && t.look !== "handDrawn" && T.selectAll("path").attr("style", i), pt(t, T), t.intersect = function(B) {
    return ht.polygon(t, x, B);
  }, n;
}
p(Rm, "waveRectangle");
var Kt = 10;
async function Wm(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const o = t.look === "neo" ? 16 : t.padding ?? 0, a = t.look === "neo" ? 12 : t.padding ?? 0;
  (t.width || t.height) && (t.width = Math.max((t?.width ?? 0) - o * 2 - Kt, 10), t.height = Math.max((t?.height ?? 0) - a * 2 - Kt, 10));
  const { shapeSvg: s, bbox: n, label: h } = await bt(e, t, xt(t)), c = (t?.width ? t?.width : n.width) + o * 2 + Kt, l = (t?.height ? t?.height : n.height) + a * 2 + Kt, d = c - Kt, u = l - Kt, g = -d / 2, y = -u / 2, { cssStyles: m } = t, x = ut.svg(s), C = ct(t, {}), w = [
    {
      x: g - Kt,
      y: y - Kt
    },
    {
      x: g - Kt,
      y: y + u
    },
    {
      x: g + d,
      y: y + u
    },
    {
      x: g + d,
      y: y - Kt
    }
  ], T = `M${g - Kt},${y - Kt} L${g + d},${y - Kt} L${g + d},${y + u} L${g - Kt},${y + u} L${g - Kt},${y - Kt}
                M${g - Kt},${y} L${g + d},${y}
                M${g},${y - Kt} L${g},${y + u}`;
  t.look !== "handDrawn" && (C.roughness = 0, C.fillStyle = "solid");
  const B = x.path(T, C), $ = s.insert(() => B, ":first-child");
  return $.attr("transform", `translate(${Kt / 2}, ${Kt / 2})`), $.attr("class", "basic label-container outer-path"), m && t.look !== "handDrawn" && $.selectAll("path").attr("style", m), i && t.look !== "handDrawn" && $.selectAll("path").attr("style", i), h.attr("transform", `translate(${-(n.width / 2) + Kt / 2 - (n.x - (n.left ?? 0))}, ${-(n.height / 2) + Kt / 2 - (n.y - (n.top ?? 0))})`), pt(t, $), t.intersect = function(F) {
    return ht.polygon(t, w, F);
  }, s;
}
p(Wm, "windowPane");
var Ou = /* @__PURE__ */ new Set(["redux-color", "redux-dark-color"]), jB = /* @__PURE__ */ new Set([
  "redux",
  "redux-dark",
  "redux-color",
  "redux-dark-color"
]);
async function Hh(e, t) {
  const r = t;
  r.alias && (t.label = r.alias);
  const { theme: i, themeVariables: o } = Xt(), { rowEven: a, rowOdd: s, nodeBorder: n, borderColorArray: h } = o;
  if (t.look === "handDrawn") {
    const { themeVariables: nt } = Xt(), { background: ft } = nt;
    await Hh(e, {
      ...t,
      id: t.id + "-background",
      domId: (t.domId || t.id) + "-background",
      look: "default",
      cssStyles: ["stroke: none", `fill: ${ft}`]
    });
  }
  const c = Xt();
  t.useHtmlLabels = c.htmlLabels;
  let l = c.er?.diagramPadding ?? 10, d = c.er?.entityPadding ?? 6;
  const { cssStyles: u } = t, { labelStyles: g, nodeStyles: y } = dt(t);
  if (r.attributes.length === 0 && t.label) {
    const nt = {
      rx: 0,
      ry: 0,
      labelPaddingX: l,
      labelPaddingY: l * 1.5
    };
    _r(t.label, c) + nt.labelPaddingX * 2 < c.er.minEntityWidth && (t.width = c.er.minEntityWidth);
    const ft = await Wi(e, t, nt);
    if (i != null && Ou.has(i)) {
      const St = r.colorIndex ?? 0;
      ft.attr("data-color-id", `color-${St % h.length}`);
    }
    if (!hr(c.htmlLabels)) {
      const St = ft.select("text"), wt = St.node()?.getBBox();
      St.attr("transform", `translate(${-wt.width / 2}, 0)`);
    }
    return ft;
  }
  c.htmlLabels || (l *= 1.25, d *= 1.25);
  let m = xt(t);
  m || (m = "node default");
  const x = e.insert("g").attr("class", m).attr("id", t.domId || t.id), C = await Ti(x, t.label ?? "", c, 0, 0, ["name"], g);
  C.height += d;
  let w = 0;
  const T = [], B = [];
  let $ = 0, F = 0, M = 0, L = 0, W = !0, D = !0;
  for (const nt of r.attributes) {
    const ft = await Ti(x, nt.type, c, 0, w, ["attribute-type"], g);
    $ = Math.max($, ft.width + l);
    const St = await Ti(x, nt.name, c, 0, w, ["attribute-name"], g);
    F = Math.max(F, St.width + l);
    const wt = await Ti(x, nt.keys.join(), c, 0, w, ["attribute-keys"], g);
    M = Math.max(M, wt.width + l);
    const Et = await Ti(x, nt.comment, c, 0, w, ["attribute-comment"], g);
    L = Math.max(L, Et.width + l);
    const Dt = Math.max(ft.height, St.height, wt.height, Et.height) + d;
    B.push({
      yOffset: w,
      rowHeight: Dt
    }), w += Dt;
  }
  let Y = 4;
  M <= l && (W = !1, M = 0, Y--), L <= l && (D = !1, L = 0, Y--);
  const j = x.node().getBBox();
  if (C.width + l * 2 - ($ + F + M + L) > 0) {
    const nt = C.width + l * 2 - ($ + F + M + L);
    $ += nt / Y, F += nt / Y, M > 0 && (M += nt / Y), L > 0 && (L += nt / Y);
  }
  const N = $ + F + M + L, G = ut.svg(x), I = ct(t, {});
  t.look !== "handDrawn" && (I.roughness = 0, I.fillStyle = "solid");
  let v = 0;
  B.length > 0 && (v = B.reduce((nt, ft) => nt + (ft?.rowHeight ?? 0), 0));
  const O = Math.max(j.width + l * 2, t?.width || 0, N), rt = Math.max((v ?? 0) + C.height, t?.height || 0), _ = -O / 2, J = -rt / 2;
  if (x.selectAll("g:not(:first-child)").each((nt, ft, St) => {
    const wt = Ot(St[ft]), Et = wt.attr("transform");
    let Dt = 0, jt = 0;
    if (Et) {
      const he = RegExp(/translate\(([^,]+),([^)]+)\)/).exec(Et);
      he && (Dt = parseFloat(he[1]), jt = parseFloat(he[2]), wt.attr("class").includes("attribute-name") ? Dt += $ : wt.attr("class").includes("attribute-keys") ? Dt += $ + F : wt.attr("class").includes("attribute-comment") && (Dt += $ + F + M));
    }
    wt.attr("transform", `translate(${_ + l / 2 + Dt}, ${jt + J + C.height + d / 2})`);
  }), x.select(".name").attr("transform", "translate(" + -C.width / 2 + ", " + (J + d / 2) + ")"), i != null && Ou.has(i)) {
    const nt = r.colorIndex ?? 0;
    x.attr("data-color-id", `color-${nt % h.length}`);
  }
  const K = G.rectangle(_, J, O, rt, I), st = x.insert(() => K, ":first-child").attr("class", "outer-path").attr("style", u.join(""));
  T.push(0);
  for (const [nt, ft] of B.entries()) {
    const St = (nt + 1) % 2 === 0 && ft.yOffset !== 0, wt = G.rectangle(_, C.height + J + ft?.yOffset, O, ft?.rowHeight, {
      ...I,
      fill: St ? a : s,
      stroke: n
    });
    x.insert(() => wt, "g.label").attr("style", u.join("")).attr("class", `row-rect-${St ? "even" : "odd"}`);
  }
  const gt = 1e-4;
  let yt = Bi(_, C.height + J, O + _, C.height + J, gt), Ct = G.polygon(yt.map((nt) => [nt.x, nt.y]), I);
  if (x.insert(() => Ct).attr("class", "divider"), yt = Bi($ + _, C.height + J, $ + _, rt + J, gt), Ct = G.polygon(yt.map((nt) => [nt.x, nt.y]), I), x.insert(() => Ct).attr("class", "divider"), W) {
    const nt = $ + F + _;
    yt = Bi(nt, C.height + J, nt, rt + J, gt), Ct = G.polygon(yt.map((ft) => [ft.x, ft.y]), I), x.insert(() => Ct).attr("class", "divider");
  }
  if (D) {
    const nt = $ + F + M + _;
    yt = Bi(nt, C.height + J, nt, rt + J, gt), Ct = G.polygon(yt.map((ft) => [ft.x, ft.y]), I), x.insert(() => Ct).attr("class", "divider");
  }
  for (const nt of T) {
    const ft = C.height + J + nt;
    yt = Bi(_, ft, O + _, ft, gt), Ct = G.polygon(yt.map((St) => [St.x, St.y]), I), x.insert(() => Ct).attr("class", "divider");
  }
  if (pt(t, st), y && t.look !== "handDrawn")
    if (i != null && jB.has(i)) x.selectAll("path").attr("style", y);
    else {
      const nt = y.split(";")?.filter((ft) => ft.includes("stroke"))?.map((ft) => `${ft}`).join("; ");
      x.selectAll("path").attr("style", nt ?? ""), x.selectAll(".row-rect-even path").attr("style", y);
    }
  return t.intersect = function(nt) {
    return ht.rect(t, nt);
  }, x;
}
p(Hh, "erBox");
async function Ti(e, t, r, i = 0, o = 0, a = [], s = "") {
  const n = e.insert("g").attr("class", `label ${a.join(" ")}`).attr("transform", `translate(${i}, ${o})`).attr("style", s);
  t !== Qc(t) && (t = Qc(t), t = t.replaceAll("<", "&lt;").replaceAll(">", "&gt;"));
  const h = n.node().appendChild(await Ee(n, t, {
    width: _r(t, r) + 100,
    style: s,
    useHtmlLabels: r.htmlLabels
  }, r));
  if (t.includes("&lt;") || t.includes("&gt;")) {
    let l = h.children[0];
    for (l.textContent = l.textContent.replaceAll("&lt;", "<").replaceAll("&gt;", ">"); l.childNodes[0]; )
      l = l.childNodes[0], l.textContent = l.textContent.replaceAll("&lt;", "<").replaceAll("&gt;", ">");
  }
  let c = h.getBBox();
  if (hr(r.htmlLabels)) {
    const l = h.children[0];
    l.style.textAlign = "start";
    const d = Ot(h);
    c = l.getBoundingClientRect(), d.attr("width", c.width), d.attr("height", c.height);
  }
  return c;
}
p(Ti, "addText");
function Bi(e, t, r, i, o) {
  return e === r ? [
    {
      x: e - o / 2,
      y: t
    },
    {
      x: e + o / 2,
      y: t
    },
    {
      x: r + o / 2,
      y: i
    },
    {
      x: r - o / 2,
      y: i
    }
  ] : [
    {
      x: e,
      y: t - o / 2
    },
    {
      x: e,
      y: t + o / 2
    },
    {
      x: r,
      y: i + o / 2
    },
    {
      x: r,
      y: i - o / 2
    }
  ];
}
p(Bi, "lineToPolygon");
async function jm(e, t, r, i, o = r.class.padding ?? 12) {
  const a = i ? 0 : 3, s = e.insert("g").attr("class", xt(t)).attr("id", t.domId || t.id);
  let n = null, h = null, c = null, l = null, d = 0, u = 0, g = 0;
  if (n = s.insert("g").attr("class", "annotation-group text"), t.annotations.length > 0) {
    const w = t.annotations[0];
    await fo(n, { text: `«${w}»` }, 0), d = n.node().getBBox().height;
  }
  h = s.insert("g").attr("class", "label-group text"), await fo(h, t, 0, ["font-weight: bolder"]);
  const y = h.node().getBBox();
  u = y.height, c = s.insert("g").attr("class", "members-group text");
  let m = 0;
  for (const w of t.members) {
    const T = await fo(c, w, m, [w.parseClassifier()]);
    m += T + a;
  }
  g = c.node().getBBox().height, g <= 0 && (g = o / 2), l = s.insert("g").attr("class", "methods-group text");
  let x = 0;
  for (const w of t.methods) {
    const T = await fo(l, w, x, [w.parseClassifier()]);
    x += T + a;
  }
  let C = s.node().getBBox();
  if (n !== null) {
    const w = n.node().getBBox();
    n.attr("transform", `translate(${-w.width / 2})`);
  }
  return h.attr("transform", `translate(${-y.width / 2}, ${d})`), C = s.node().getBBox(), c.attr("transform", `translate(0, ${d + u + o * 2})`), C = s.node().getBBox(), l.attr("transform", `translate(0, ${d + u + (g ? g + o * 4 : o * 2)})`), C = s.node().getBBox(), {
    shapeSvg: s,
    bbox: C
  };
}
p(jm, "textHelper");
async function fo(e, t, r, i = []) {
  const o = e.insert("g").attr("class", "label").attr("style", i.join("; ")), a = Xt();
  let s = "useHtmlLabels" in t ? t.useHtmlLabels : hr(a.htmlLabels) ?? !0, n = "";
  "text" in t ? n = t.text : n = t.label, !s && n.startsWith("\\") && (n = n.substring(1)), Mo(n) && (s = !0);
  const h = await Ee(o, Yl(jr(n)), {
    width: _r(n, a) + 50,
    classes: "markdown-node-label",
    useHtmlLabels: s
  }, a);
  let c, l = 1;
  if (s) {
    const d = h.children[0], u = Ot(h);
    l = d.innerHTML.split("<br>").length, d.innerHTML.includes("</math>") && (l += d.innerHTML.split("<mrow>").length - 1), await Ph(d), c = d.getBoundingClientRect(), u.attr("width", c.width), u.attr("height", c.height);
  } else {
    i.includes("font-weight: bolder") && Ot(h).selectAll("tspan").attr("font-weight", ""), l = h.children.length;
    const d = h.children[0];
    (h.textContent === "" || h.textContent.includes("&gt")) && (d.textContent = n[0] + n.substring(1).replaceAll("&gt;", ">").replaceAll("&lt;", "<").trim(), n[1] === " " && (d.textContent = d.textContent[0] + " " + d.textContent.substring(1))), d.textContent === "undefined" && (d.textContent = ""), c = h.getBBox();
  }
  return o.attr("transform", "translate(0," + (-c.height / (2 * l) + r) + ")"), c.height;
}
p(fo, "addText");
async function Hm(e, t) {
  const r = It(), { theme: i, themeVariables: o } = r, { useGradient: a, borderColorArray: s } = o, n = r.class.padding ?? 12, h = n, c = t.useHtmlLabels ?? hr(r.htmlLabels) ?? !0, l = t;
  l.annotations = l.annotations ?? [], l.members = l.members ?? [], l.methods = l.methods ?? [];
  const { shapeSvg: d, bbox: u } = await jm(e, t, r, c, h);
  Ne(d, t.colorIndex, i, s);
  const { labelStyles: g, nodeStyles: y } = dt(t);
  t.labelStyle = g, t.cssStyles = l.styles || "";
  const m = l.styles?.join(";") || y || "";
  t.cssStyles || (t.cssStyles = m.replaceAll("!important", "").split(";"));
  const x = l.members.length === 0 && l.methods.length === 0 && !r.class?.hideEmptyMembersBox, C = ut.svg(d), w = ct(t, {});
  t.look !== "handDrawn" && (w.roughness = 0, w.fillStyle = "solid");
  const T = Math.max(t.width ?? 0, u.width);
  let B = Math.max(t.height ?? 0, u.height);
  const $ = (t.height ?? 0) > u.height;
  l.members.length === 0 && l.methods.length === 0 ? B += h : l.members.length > 0 && l.methods.length === 0 && (B += h * 2);
  const F = -T / 2, M = -B / 2;
  let L = x ? n * 2 : l.members.length === 0 && l.methods.length === 0 ? -n : 0;
  $ && (L = n * 2);
  const W = C.rectangle(F - n, M - n - (x ? n : l.members.length === 0 && l.methods.length === 0 ? -n / 2 : 0), T + 2 * n, B + 2 * n + L, w), D = d.insert(() => W, ":first-child");
  D.attr("class", "basic label-container outer-path");
  const Y = D.node().getBBox(), j = d.select(".annotation-group").node().getBBox().height - (x ? n / 2 : 0) || 0, N = d.select(".label-group").node().getBBox().height - (x ? n / 2 : 0) || 0, G = d.select(".members-group").node().getBBox().height - (x ? n / 2 : 0) || 0, I = (j + N + M + n - (M - n - (x ? n : l.members.length === 0 && l.methods.length === 0 ? -n / 2 : 0))) / 2;
  if (d.selectAll(".text").each((v, O, rt) => {
    const _ = Ot(rt[O]), J = _.attr("transform");
    let K = 0;
    if (J) {
      const yt = RegExp(/translate\(([^,]+),([^)]+)\)/).exec(J);
      yt && (K = parseFloat(yt[2]));
    }
    let st = K + M + n - (x ? n : l.members.length === 0 && l.methods.length === 0 ? -n / 2 : 0);
    if (_.attr("class").includes("methods-group")) {
      const yt = Math.max(G, h / 2);
      $ ? st = Math.max(I, j + N + yt + M + h * 2 + n) + h * 2 : st = j + N + yt + M + h * 4 + n;
    }
    l.members.length === 0 && l.methods.length === 0 && r.class?.hideEmptyMembersBox && (l.annotations.length > 0 ? st = K - h : st = K), c || (st -= 4);
    let gt = F;
    (_.attr("class").includes("label-group") || _.attr("class").includes("annotation-group")) && (gt = -_.node()?.getBBox().width / 2 || 0, d.selectAll("text").each(function(yt, Ct, nt) {
      window.getComputedStyle(nt[Ct]).textAnchor === "middle" && (gt = 0);
    })), _.attr("transform", `translate(${gt}, ${st})`);
  }), l.members.length > 0 || l.methods.length > 0 || x) {
    const v = j + N + M + n, O = C.line(Y.x, v, Y.x + Y.width, v + 1e-3, w);
    d.insert(() => O).attr("class", `divider${t.look === "neo" && !a ? " neo-line" : ""}`).attr("style", m);
  }
  if (x || l.members.length > 0 || l.methods.length > 0) {
    const v = j + N + G + M + h * 2 + n, O = C.line(Y.x, $ ? Math.max(I, v) : v, Y.x + Y.width, ($ ? Math.max(I, v) : v) + 1e-3, w);
    d.insert(() => O).attr("class", `divider${t.look === "neo" && !a ? " neo-line" : ""}`).attr("style", m);
  }
  if (l.look !== "handDrawn" && d.selectAll("path").attr("style", m), D.select(":nth-child(2)").attr("style", m), d.selectAll(".divider").select("path").attr("style", m), t.labelStyle ? d.selectAll("span").attr("style", t.labelStyle) : d.selectAll("span").attr("style", m), !c) {
    const v = RegExp(/color\s*:\s*([^;]*)/), O = v.exec(m);
    if (O) {
      const rt = O[0].replace("color", "fill");
      d.selectAll("tspan").attr("style", rt);
    } else if (g) {
      const rt = v.exec(g);
      if (rt) {
        const _ = rt[0].replace("color", "fill");
        d.selectAll("tspan").attr("style", _);
      }
    }
  }
  return pt(t, D), t.intersect = function(v) {
    return ht.rect(t, v);
  }, d;
}
p(Hm, "classBox");
async function Ym(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const o = t, a = t, s = 20, n = 20, h = "verifyMethod" in t, c = xt(t), l = It(), { themeVariables: d } = l, { borderColorArray: u, requirementEdgeLabelBackground: g } = d, y = l.layout === "elk" ? "start" : "center", m = e.insert("g").attr("class", c).attr("id", t.domId ?? t.id);
  let x;
  h ? x = await rr(m, `&lt;&lt;${o.type}&gt;&gt;`, 0, t.labelStyle) : x = await rr(m, "&lt;&lt;Element&gt;&gt;", 0, t.labelStyle);
  let C = x;
  const w = await rr(m, o.name, C, t.labelStyle + "; font-weight: bold;");
  if (C += w + n, h) {
    const Y = await rr(m, `${o.requirementId ? `ID: ${o.requirementId}` : ""}`, C, t.labelStyle, y);
    C += Y;
    const j = await rr(m, `${o.text ? `Text: ${o.text}` : ""}`, C, t.labelStyle, y);
    C += j;
    const N = await rr(m, `${o.risk ? `Risk: ${o.risk}` : ""}`, C, t.labelStyle, y);
    C += N, await rr(m, `${o.verifyMethod ? `Verification: ${o.verifyMethod}` : ""}`, C, t.labelStyle, y);
  } else {
    const Y = await rr(m, `${a.type ? `Type: ${a.type}` : ""}`, C, t.labelStyle, y);
    C += Y, await rr(m, `${a.docRef ? `Doc Ref: ${a.docRef}` : ""}`, C, t.labelStyle, y);
  }
  const T = (m.node()?.getBBox().width ?? 200) + s, B = (m.node()?.getBBox().height ?? 200) + s, $ = -T / 2, F = -B / 2, M = ut.svg(m), L = ct(t, {});
  t.look !== "handDrawn" && (L.roughness = 0, L.fillStyle = "solid");
  const W = M.rectangle($, F, T, B, L), D = m.insert(() => W, ":first-child");
  if (D.attr("class", "basic label-container outer-path").attr("style", i), u?.length) {
    const Y = t.colorIndex ?? 0;
    m.attr("data-color-id", `color-${Y % u.length}`);
  }
  if (m.selectAll(".label").each((Y, j, N) => {
    const G = Ot(N[j]), I = G.attr("transform");
    let v = 0, O = 0;
    if (I) {
      const J = RegExp(/translate\(([^,]+),([^)]+)\)/).exec(I);
      J && (v = parseFloat(J[1]), O = parseFloat(J[2]));
    }
    const rt = O - B / 2;
    let _ = $ + s / 2;
    (j === 0 || j === 1) && (_ = v), G.attr("transform", `translate(${_}, ${rt + s})`);
  }), C > x + w + n) {
    const Y = F + x + w + n;
    let j;
    if (t.look === "neo") {
      const N = [
        [$, Y],
        [$ + T, Y],
        [$ + T, Y + 1e-3],
        [$, Y + 1e-3]
      ];
      j = M.polygon(N, L);
    } else j = M.line($, Y, $ + T, Y, L);
    m.insert(() => j).attr("class", "divider");
  }
  return pt(t, D), t.intersect = function(Y) {
    return ht.rect(t, Y);
  }, i && t.look !== "handDrawn" && (g || u?.length) && m.selectAll("path").attr("style", i), m;
}
p(Ym, "requirementBox");
async function rr(e, t, r, i = "", o = "center") {
  if (t === "") return 0;
  const a = e.insert("g").attr("class", "label").attr("style", i), s = It(), n = s.htmlLabels ?? !0, h = await Ee(a, Yl(jr(t)), {
    width: _r(t, s) + 50,
    classes: "markdown-node-label",
    useHtmlLabels: n,
    style: i
  }, s);
  let c;
  if (n) {
    const l = h.children[0], d = Ot(h);
    o === "start" && Ot(l).style("text-align", "left"), c = l.getBoundingClientRect(), d.attr("width", c.width), d.attr("height", c.height);
  } else {
    const l = h.children[0];
    for (const d of l.children) i && d.setAttribute("style", i);
    if (o === "start") {
      l.setAttribute("text-anchor", "start");
      for (const d of l.children) d.setAttribute("text-anchor", "start");
    }
    c = h.getBBox(), c.height += 6;
  }
  return a.attr("transform", `translate(${-c.width / 2},${-c.height / 2 + r})`), c.height;
}
p(rr, "addText");
var HB = /* @__PURE__ */ p((e) => {
  switch (e) {
    case "Very High":
      return "red";
    case "High":
      return "orange";
    case "Medium":
      return null;
    case "Low":
      return "blue";
    case "Very Low":
      return "lightblue";
  }
}, "colorFromPriority");
async function Um(e, t, { config: r }) {
  const { labelStyles: i, nodeStyles: o } = dt(t);
  t.labelStyle = i || "";
  const a = t.width;
  t.width = (t.width ?? 200) - 10;
  const { shapeSvg: s, bbox: n, label: h } = await bt(e, t, xt(t)), c = t.padding || 10;
  let l = "", d;
  "ticket" in t && t.ticket && r?.kanban?.ticketBaseUrl && (l = r?.kanban?.ticketBaseUrl.replace("#TICKET#", t.ticket), d = s.insert("svg:a", ":first-child").attr("class", "kanban-ticket-link").attr("xlink:href", l).attr("target", "_blank"));
  const u = {
    useHtmlLabels: t.useHtmlLabels,
    labelStyle: t.labelStyle || "",
    width: t.width,
    img: t.img,
    padding: t.padding || 8,
    centerLabel: !1
  };
  let g, y;
  d ? { label: g, bbox: y } = await ai(d, "ticket" in t && t.ticket || "", u) : { label: g, bbox: y } = await ai(s, "ticket" in t && t.ticket || "", u);
  const { label: m, bbox: x } = await ai(s, "assigned" in t && t.assigned || "", u);
  t.width = a;
  const C = t?.width || 0, w = Math.max(y.height, x.height) / 2, T = Math.max(n.height + 20, t?.height || 0) + w, B = -C / 2, $ = -T / 2;
  h.attr("transform", "translate(" + (c - C / 2) + ", " + (-w - n.height / 2) + ")"), g.attr("transform", "translate(" + (c - C / 2) + ", " + (-w + n.height / 2) + ")"), m.attr("transform", "translate(" + (c + C / 2 - x.width - 20) + ", " + (-w + n.height / 2) + ")");
  let F;
  const { rx: M, ry: L } = t, { cssStyles: W } = t;
  if (t.look === "handDrawn") {
    const D = ut.svg(s), Y = ct(t, {}), j = M || L ? D.path(Oe(B, $, C, T, M || 0), Y) : D.rectangle(B, $, C, T, Y);
    F = s.insert(() => j, ":first-child"), F.attr("class", "basic label-container").attr("style", W || null);
  } else {
    F = s.insert("rect", ":first-child"), F.attr("class", "basic label-container __APA__").attr("style", o).attr("rx", M ?? 5).attr("ry", L ?? 5).attr("x", B).attr("y", $).attr("width", C).attr("height", T);
    const D = "priority" in t && t.priority;
    if (D) {
      const Y = s.append("line"), j = B + 2, N = $ + Math.floor((M ?? 0) / 2), G = $ + T - Math.floor((M ?? 0) / 2);
      Y.attr("x1", j).attr("y1", N).attr("x2", j).attr("y2", G).attr("stroke-width", "4").attr("stroke", HB(D));
    }
  }
  return pt(t, F), t.height = T, t.intersect = function(D) {
    return ht.rect(t, D);
  }, s;
}
p(Um, "kanbanItem");
async function Gm(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const { shapeSvg: o, bbox: a, halfPadding: s, label: n } = await bt(e, t, xt(t)), h = a.width + 10 * s, c = a.height + 8 * s, l = 0.15 * h, { cssStyles: d } = t, u = a.width + 20, g = a.height + 20, y = Math.max(h, u), m = Math.max(c, g);
  n.attr("transform", `translate(${-a.width / 2}, ${-a.height / 2})`);
  let x;
  const C = `M0 0 
    a${l},${l} 1 0,0 ${y * 0.25},${-1 * m * 0.1}
    a${l},${l} 1 0,0 ${y * 0.25},0
    a${l},${l} 1 0,0 ${y * 0.25},0
    a${l},${l} 1 0,0 ${y * 0.25},${m * 0.1}

    a${l},${l} 1 0,0 ${y * 0.15},${m * 0.33}
    a${l * 0.8},${l * 0.8} 1 0,0 0,${m * 0.34}
    a${l},${l} 1 0,0 ${-1 * y * 0.15},${m * 0.33}

    a${l},${l} 1 0,0 ${-1 * y * 0.25},${m * 0.15}
    a${l},${l} 1 0,0 ${-1 * y * 0.25},0
    a${l},${l} 1 0,0 ${-1 * y * 0.25},0
    a${l},${l} 1 0,0 ${-1 * y * 0.25},${-1 * m * 0.15}

    a${l},${l} 1 0,0 ${-1 * y * 0.1},${-1 * m * 0.33}
    a${l * 0.8},${l * 0.8} 1 0,0 0,${-1 * m * 0.34}
    a${l},${l} 1 0,0 ${y * 0.1},${-1 * m * 0.33}
  H0 V0 Z`;
  if (t.look === "handDrawn") {
    const w = ut.svg(o), T = ct(t, {}), B = w.path(C, T);
    x = o.insert(() => B, ":first-child"), x.attr("class", "basic label-container").attr("style", ae(d));
  } else x = o.insert("path", ":first-child").attr("class", "basic label-container").attr("style", i).attr("d", C);
  return x.attr("transform", `translate(${-y / 2}, ${-m / 2})`), pt(t, x), t.calcIntersect = function(w, T) {
    return ht.rect(w, T);
  }, t.intersect = function(w) {
    return et.info("Bang intersect", t, w), ht.rect(t, w);
  }, o;
}
p(Gm, "bang");
async function Vm(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const { shapeSvg: o, bbox: a, halfPadding: s, label: n } = await bt(e, t, xt(t)), h = a.width + 2 * s, c = a.height + 2 * s, l = 0.15 * h, d = 0.25 * h, u = 0.35 * h, g = 0.2 * h, { cssStyles: y } = t;
  let m;
  const x = `M0 0 
    a${l},${l} 0 0,1 ${h * 0.25},${-1 * h * 0.1}
    a${u},${u} 1 0,1 ${h * 0.4},${-1 * h * 0.1}
    a${d},${d} 1 0,1 ${h * 0.35},${h * 0.2}

    a${l},${l} 1 0,1 ${h * 0.15},${c * 0.35}
    a${g},${g} 1 0,1 ${-1 * h * 0.15},${c * 0.65}

    a${d},${l} 1 0,1 ${-1 * h * 0.25},${h * 0.15}
    a${u},${u} 1 0,1 ${-1 * h * 0.5},0
    a${l},${l} 1 0,1 ${-1 * h * 0.25},${-1 * h * 0.15}

    a${l},${l} 1 0,1 ${-1 * h * 0.1},${-1 * c * 0.35}
    a${g},${g} 1 0,1 ${h * 0.1},${-1 * c * 0.65}
  H0 V0 Z`;
  if (t.look === "handDrawn") {
    const C = ut.svg(o), w = ct(t, {}), T = C.path(x, w);
    m = o.insert(() => T, ":first-child"), m.attr("class", "basic label-container").attr("style", ae(y));
  } else m = o.insert("path", ":first-child").attr("class", "basic label-container").attr("style", i).attr("d", x);
  return n.attr("transform", `translate(${-a.width / 2}, ${-a.height / 2})`), m.attr("transform", `translate(${-h / 2}, ${-c / 2})`), pt(t, m), t.calcIntersect = function(C, w) {
    return ht.rect(C, w);
  }, t.intersect = function(C) {
    return et.info("Cloud intersect", t, C), ht.rect(t, C);
  }, o;
}
p(Vm, "cloud");
async function Xm(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const { shapeSvg: o, bbox: a, halfPadding: s, label: n } = await bt(e, t, xt(t)), h = a.width + 8 * s, c = a.height + 2 * s, l = 5, d = t.look === "neo" ? `
    M${-h / 2} ${c / 2 - l}
    v${-c + 10}
    q0,-${l} ${l},-${l}
    h${h - 10}
    q${l},0 ${l},${l}
    v${c - l}
    H${-h / 2}
    Z
  ` : `
    M${-h / 2} ${c / 2 - l}
    v${-c + 10}
    q0,-${l} ${l},-${l}
    h${h - 10}
    q${l},0 ${l},${l}
    v${c - 10}
    q0,${l} -5,${l}
    h${-(h - 10)}
    q-5,0 -5,-5
    Z
  `;
  if (!t.domId) throw new Error(`defaultMindmapNode: node "${t.id}" is missing a domId — was render.ts domId prefixing skipped?`);
  const u = o.append("path").attr("id", t.domId).attr("class", "node-bkg node-" + t.type).attr("style", i).attr("d", d);
  return o.append("line").attr("class", "node-line-").attr("x1", -h / 2).attr("y1", c / 2).attr("x2", h / 2).attr("y2", c / 2), n.attr("transform", `translate(${-a.width / 2}, ${-a.height / 2})`), o.append(() => n.node()), pt(t, u), t.calcIntersect = function(g, y) {
    return ht.rect(g, y);
  }, t.intersect = function(g) {
    return ht.rect(t, g);
  }, o;
}
p(Xm, "defaultMindmapNode");
async function Zm(e, t) {
  return Wh(e, t, { padding: t.padding ?? 0 });
}
p(Zm, "mindmapCircle");
var ki = 36, Jr = 50, YB = 100, UB = 80, Ur = 6, _i = 16, GB = "bpmn", VB = {
  start: {
    rings: 1,
    strokeWidth: 1.6
  },
  intermediate: {
    rings: 2,
    strokeWidth: 1.4
  },
  boundary: {
    rings: 2,
    strokeWidth: 1.4
  },
  end: {
    rings: 1,
    strokeWidth: 3.4
  }
}, qn;
async function Qm() {
  return qn ?? (qn = import("./bpmnIcons-APHXDYXF-IL4nVK1p-dlW9VrN4.js").then(({ bpmnIcons: e }) => {
    Jw(e.prefix) || Jg([{
      name: e.prefix,
      icons: e
    }]);
  })), qn;
}
p(Qm, "ensureBpmnIcons");
function Km(e) {
  const t = e.metadata?.dataDirection;
  return t === "input" || t === "output" ? t : void 0;
}
p(Km, "dataDirectionOf");
function Jm(e) {
  return e.metadata?.isCollection === !0;
}
p(Jm, "isCollectionData");
async function Ka(e, t) {
  return await Qm(), di(e, {
    height: t,
    width: t,
    fallbackPrefix: GB
  });
}
p(Ka, "glyphSvg");
var jo = /* @__PURE__ */ p((e, t, r) => {
  const i = (t.x ?? 0) - (t.left ?? 0), o = (t.y ?? 0) - (t.top ?? 0);
  e.attr("transform", `translate(${-t.width / 2 - i},${r - t.height / 2 - o})`);
}, "positionLabelBelow"), t0 = /* @__PURE__ */ p(async (e, t, r) => {
  if (!t) return;
  const i = e.append("g").attr("class", "bpmn-glyph");
  i.html(`<g>${await Ka(t, r)}</g>`), i.attr("transform", `translate(${-r / 2}, ${-r / 2})`);
}, "appendGlyph"), Ho = /* @__PURE__ */ p((e, t, r, i, o) => {
  o && (t.metadata = {
    ...t.metadata ?? {},
    drawnExtent: o
  });
  const a = e.insert("rect", ":first-child").attr("class", "bpmn-bounds").attr("x", -r / 2).attr("y", -i / 2).attr("width", r).attr("height", i).attr("opacity", 0).attr("aria-hidden", "true");
  return pt(t, a), a;
}, "reserveBounds"), XB = 8, Ja = /* @__PURE__ */ p((e, t, r) => Math.min(Math.max(e, t), r), "clamp"), xs = /* @__PURE__ */ p((e, t, r, i, o) => {
  const a = e.x ?? 0, s = e.y ?? 0, n = t / 2, h = r / 2, c = i.x - a, l = i.y - s, d = o ?? (Math.abs(c) * h > Math.abs(l) * n ? c >= 0 ? "right" : "left" : l >= 0 ? "bottom" : "top"), u = /* @__PURE__ */ p((g) => Math.max(0, g - Math.min(XB, g / 2)), "reach");
  return d === "left" || d === "right" ? {
    x: a + (d === "right" ? n : -n),
    y: Ja(i.y, s - u(h), s + u(h))
  } : {
    x: Ja(i.x, a - u(n), a + u(n)),
    y: s + (d === "bottom" ? h : -h)
  };
}, "faceProjectIntersect"), ZB = /* @__PURE__ */ p((e, t, r) => {
  const i = e.x ?? 0, o = e.y ?? 0, a = t / 2, s = r.x - i, n = r.y - o, h = a * 0.85;
  if (Math.abs(n) >= Math.abs(s)) {
    const l = Ja(s, -h, h);
    return {
      x: i + l,
      y: o + Math.sign(n || 1) * Math.sqrt(a * a - l * l)
    };
  }
  const c = Ja(n, -h, h);
  return {
    x: i + Math.sign(s || 1) * Math.sqrt(a * a - c * c),
    y: o + c
  };
}, "ringIntersect"), QB = /* @__PURE__ */ p((e, t, r, i) => {
  const o = e.x ?? 0, a = e.y ?? 0, s = t / 2, n = r / 2, h = i.x - o, c = i.y - a;
  return Math.abs(h) * n > Math.abs(c) * s ? {
    x: o + Math.sign(h) * s,
    y: a
  } : {
    x: o,
    y: a + Math.sign(c || 1) * n
  };
}, "faceCentreIntersect");
async function Yo(e, t, r) {
  const i = t, { labelStyles: o, nodeStyles: a } = dt(t);
  t.labelStyle = o;
  const { rings: s, strokeWidth: n } = VB[r], h = ki / 2, { shapeSvg: c, bbox: l, label: d } = await bt(e, t, xt(t, `bpmn-event bpmn-event-${r}`)), u = c.insert("g", ":first-child").attr("class", "bpmn-event-body");
  u.attr("style", a);
  for (let x = 0; x < s; x++) u.append("circle").attr("class", x === 0 ? "bpmn-event-ring" : "bpmn-event-ring bpmn-event-ring-inner").attr("r", h - x * 3).style("stroke-width", `${n}px`);
  await t0(u, i.icon, _i);
  const g = l.height > 0 && !!t.label, y = ki + 2 * (g ? Ur + l.height : 0), m = Math.max(ki, g ? l.width : 0);
  return g && jo(d, l, h + Ur + l.height / 2), Ho(c, t, m, y, {
    width: ki,
    height: ki
  }), t.intersect = function(x) {
    return ZB(t, ki, x);
  }, c;
}
p(Yo, "renderBpmnEvent");
async function e0(e, t) {
  return Yo(e, t, "start");
}
p(e0, "bpmnStart");
async function r0(e, t) {
  return Yo(e, t, "intermediate");
}
p(r0, "bpmnIntermediate");
async function i0(e, t) {
  return Yo(e, t, "boundary");
}
p(i0, "bpmnBoundary");
async function o0(e, t) {
  return Yo(e, t, "end");
}
p(o0, "bpmnEnd");
async function a0(e, t) {
  const r = t, { labelStyles: i, nodeStyles: o } = dt(t);
  t.labelStyle = i;
  const a = Jr / 2, { shapeSvg: s, bbox: n, label: h } = await bt(e, t, xt(t, "bpmn-gateway")), c = s.insert("g", ":first-child").attr("class", "bpmn-gateway-body");
  c.append("polygon").attr("class", "bpmn-gateway-diamond").attr("points", `0,${-a} ${a},0 0,${a} ${-a},0`).attr("style", o), await t0(c, r.icon, _i + 2);
  const l = n.height > 0 && !!t.label, d = Jr + 2 * (l ? Ur + n.height : 0), u = Math.max(Jr, l ? n.width : 0);
  return l && jo(h, n, a + Ur + n.height / 2), Ho(s, t, u, d, {
    width: Jr,
    height: Jr
  }), t.intersect = function(g) {
    return QB(t, Jr, Jr, g);
  }, s;
}
p(a0, "bpmnGateway");
async function s0(e, t) {
  const r = t, { labelStyles: i, nodeStyles: o } = dt(t);
  t.labelStyle = i;
  const { shapeSvg: a, bbox: s, label: n } = await bt(e, t, xt(t, "bpmn-activity")), h = r.markers ?? [], c = r.icon, l = c ? _i + 6 : 10, d = h.length > 0 ? _i + 4 : 10, u = Math.max(YB, s.width + 16), g = Math.max(UB, s.height + l + d), y = a.insert("g", ":first-child").attr("class", "bpmn-activity-body");
  if (y.append("rect").attr("class", "bpmn-activity-rect").attr("x", -u / 2).attr("y", -g / 2).attr("width", u).attr("height", g).attr("rx", 10).attr("ry", 10).attr("style", o), c) {
    const m = y.append("g").attr("class", "bpmn-activity-icon");
    m.html(`<g>${await Ka(c, _i)}</g>`), m.attr("transform", `translate(${-u / 2 + 6}, ${-g / 2 + 6})`);
  }
  if (h.length > 0) {
    const m = y.append("g").attr("class", "bpmn-activity-markers"), x = _i - 2, C = h.length * x;
    for (const [w, T] of h.entries()) {
      const B = m.append("g");
      B.html(`<g>${await Ka(T, x)}</g>`), B.attr("transform", `translate(${-C / 2 + w * x}, 0)`);
    }
    m.attr("transform", `translate(0, ${g / 2 - x - 3})`);
  }
  return s.height > 0 && jo(n, s, (-g / 2 + l + (g / 2 - d)) / 2), pt(t, y), t.intersect = function(m) {
    return xs(t, u, g, m);
  }, a;
}
p(s0, "bpmnActivity");
var oo = 36, wi = 50, pa = 10;
async function n0(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const { shapeSvg: o, bbox: a, label: s } = await bt(e, t, xt(t, "bpmn-data-object")), n = o.insert("g", ":first-child").attr("class", "bpmn-data-body"), h = -oo / 2, c = -wi / 2, l = oo / 2, d = wi / 2;
  n.append("path").attr("class", "bpmn-data-page").attr("d", `M${h},${c} H${l - pa} L${l},${c + pa} V${d} H${h} Z`).attr("style", i), n.append("path").attr("class", "bpmn-data-fold").attr("d", `M${l - pa},${c} V${c + pa} H${l}`);
  const u = Km(t);
  u && n.append("path").attr("class", `bpmn-data-arrow bpmn-data-arrow-${u}`).attr("d", `M${h + 4},${c + 9} h7 v-3 l5,4.5 -5,4.5 v-3 h-7 Z`), Jm(t) && n.append("path").attr("class", "bpmn-data-collection").attr("d", `M-4,${d - 11} v9 M0,${d - 11} v9 M4,${d - 11} v9`);
  const g = a.height > 0 && !!t.label, y = wi + 2 * (g ? Ur + a.height : 0), m = Math.max(oo, g ? a.width : 0);
  return g && jo(s, a, wi / 2 + Ur + a.height / 2), Ho(o, t, m, y, {
    width: oo,
    height: wi
  }), t.intersect = function(x) {
    return xs(t, oo, wi, x);
  }, o;
}
p(n0, "bpmnDataObject");
var tr = 50;
async function l0(e, t) {
  const { labelStyles: r, nodeStyles: i } = dt(t);
  t.labelStyle = r;
  const { shapeSvg: o, bbox: a, label: s } = await bt(e, t, xt(t, "bpmn-data-store")), n = o.insert("g", ":first-child").attr("class", "bpmn-data-body"), h = tr / 2, c = 6;
  n.append("path").attr("class", "bpmn-store-body").attr("d", `M${-h},${-h + c} a${h},${c} 0 0 1 ${tr},0 V${h - c} a${h},${c} 0 0 1 ${-tr},0 Z`).attr("style", i);
  for (const g of [
    0,
    5,
    10
  ]) n.append("path").attr("class", "bpmn-store-rings").attr("d", `M${-h},${-h + c + g} a${h},${c} 0 0 0 ${tr},0`);
  const l = a.height > 0 && !!t.label, d = tr + 2 * (l ? Ur + a.height : 0), u = Math.max(tr, l ? a.width : 0);
  return l && jo(s, a, h + Ur + a.height / 2), Ho(o, t, u, d, {
    width: tr,
    height: tr
  }), t.intersect = function(g) {
    return xs(t, tr, tr, g);
  }, o;
}
p(l0, "bpmnDataStore");
async function h0(e, t) {
  const { labelStyles: r } = dt(t);
  t.labelStyle = r, t.wrappingWidth = 160;
  const { shapeSvg: i, bbox: o, label: a } = await bt(e, t, xt(t, "bpmn-annotation")), s = 8, n = Math.max(28, o.height + 16), h = o.width + 16 + 6, c = t.metadata?.attachFace === "right" ? "right" : "left";
  i.insert("g", ":first-child").attr("class", "bpmn-annotation-body").append("path").attr("class", "bpmn-annotation-bracket").attr("d", c === "right" ? `M${h / 2 - 6},${-n / 2} h6 V${n / 2} h-6` : `M${-h / 2 + 6},${-n / 2} h-6 V${n / 2} h6`);
  const l = c === "right" ? -h / 2 + s : -h / 2 + s + 6;
  return a.attr("transform", `translate(${l - (o.x ?? 0) + (o.left ?? 0)},${-o.height / 2 - ((o.y ?? 0) - (o.top ?? 0))})`), Ho(i, t, h, n), t.intersect = function(d) {
    return xs(t, h, n, d, c);
  }, i;
}
p(h0, "bpmnAnnotation");
var KB = [
  {
    semanticName: "Process",
    name: "Rectangle",
    shortName: "rect",
    description: "Standard process shape",
    aliases: [
      "proc",
      "process",
      "rectangle"
    ],
    internalAliases: ["squareRect"],
    handler: vm
  },
  {
    semanticName: "Event",
    name: "Rounded Rectangle",
    shortName: "rounded",
    description: "Represents an event",
    aliases: ["event"],
    internalAliases: ["roundedRect"],
    handler: Tm
  },
  {
    semanticName: "Terminal Point",
    name: "Stadium",
    shortName: "stadium",
    description: "Terminal point",
    aliases: ["terminal", "pill"],
    handler: _m
  },
  {
    semanticName: "Subprocess",
    name: "Framed Rectangle",
    shortName: "fr-rect",
    description: "Subprocess",
    aliases: [
      "subprocess",
      "subproc",
      "framed-rectangle",
      "subroutine"
    ],
    handler: Am
  },
  {
    semanticName: "Database",
    name: "Cylinder",
    shortName: "cyl",
    description: "Database storage",
    aliases: [
      "db",
      "database",
      "cylinder"
    ],
    handler: Wy
  },
  {
    semanticName: "Data Store",
    name: "Data Store",
    shortName: "datastore",
    description: "Data flow diagram data store",
    aliases: ["data-store"],
    handler: jy
  },
  {
    semanticName: "Folder",
    name: "Folder",
    shortName: "folder",
    description: "Folder or directory",
    aliases: ["directory"],
    handler: Xy
  },
  {
    semanticName: "Bucket",
    name: "Bucket",
    shortName: "bucket",
    description: "Object storage bucket",
    handler: $y
  },
  {
    semanticName: "Console",
    name: "Console (terminal window)",
    shortName: "console",
    description: "Terminal or console window",
    handler: Oy
  },
  {
    semanticName: "Browser",
    name: "Browser",
    shortName: "browser",
    description: "Browser window",
    handler: Fy
  },
  {
    semanticName: "Person",
    name: "Person",
    shortName: "person",
    description: "Person (circular head above a rounded body)",
    handler: Ry
  },
  {
    semanticName: "Start",
    name: "Circle",
    shortName: "circle",
    description: "Starting point",
    aliases: ["circ"],
    handler: Wh
  },
  {
    semanticName: "Bang",
    name: "Bang",
    shortName: "bang",
    description: "Bang",
    aliases: ["bang"],
    handler: Gm
  },
  {
    semanticName: "Cloud",
    name: "Cloud",
    shortName: "cloud",
    description: "cloud",
    aliases: ["cloud"],
    handler: Vm
  },
  {
    semanticName: "Decision",
    name: "Diamond",
    shortName: "diam",
    description: "Decision-making step",
    aliases: [
      "decision",
      "diamond",
      "question"
    ],
    handler: km
  },
  {
    semanticName: "Prepare Conditional",
    name: "Hexagon",
    shortName: "hex",
    description: "Preparation or condition step",
    aliases: ["hexagon", "prepare"],
    handler: Ky
  },
  {
    semanticName: "Data Input/Output",
    name: "Lean Right",
    shortName: "lean-r",
    description: "Represents input or output",
    aliases: ["lean-right", "in-out"],
    internalAliases: ["lean_right"],
    handler: lm
  },
  {
    semanticName: "Data Input/Output",
    name: "Lean Left",
    shortName: "lean-l",
    description: "Represents output or input",
    aliases: ["lean-left", "out-in"],
    internalAliases: ["lean_left"],
    handler: nm
  },
  {
    semanticName: "Priority Action",
    name: "Trapezoid Base Bottom",
    shortName: "trap-b",
    description: "Priority action",
    aliases: [
      "priority",
      "trapezoid-bottom",
      "trapezoid"
    ],
    handler: qm
  },
  {
    semanticName: "Manual Operation",
    name: "Trapezoid Base Top",
    shortName: "trap-t",
    description: "Represents a manual task",
    aliases: [
      "manual",
      "trapezoid-top",
      "inv-trapezoid"
    ],
    internalAliases: ["inv_trapezoid"],
    handler: am
  },
  {
    semanticName: "Stop",
    name: "Double Circle",
    shortName: "dbl-circ",
    description: "Represents a stop point",
    aliases: ["double-circle"],
    internalAliases: ["doublecircle"],
    handler: Yy
  },
  {
    semanticName: "Text Block",
    name: "Text Block",
    shortName: "text",
    description: "Text block",
    handler: Im
  },
  {
    semanticName: "Card",
    name: "Notched Rectangle",
    shortName: "notch-rect",
    description: "Represents a card",
    aliases: ["card", "notched-rectangle"],
    handler: My
  },
  {
    semanticName: "Lined/Shaded Process",
    name: "Lined Rectangle",
    shortName: "lin-rect",
    description: "Lined process shape",
    aliases: [
      "lined-rectangle",
      "lined-process",
      "lin-proc",
      "shaded-process"
    ],
    handler: Bm
  },
  {
    semanticName: "Start",
    name: "Small Circle",
    shortName: "sm-circ",
    description: "Small starting point",
    aliases: ["start", "small-circle"],
    internalAliases: ["stateStart"],
    handler: Mm
  },
  {
    semanticName: "Stop",
    name: "Framed Circle",
    shortName: "fr-circ",
    description: "Stop point",
    aliases: ["stop", "framed-circle"],
    internalAliases: ["stateEnd"],
    handler: Fm
  },
  {
    semanticName: "Fork/Join",
    name: "Filled Rectangle",
    shortName: "fork",
    description: "Fork or join in process flow",
    aliases: ["join"],
    internalAliases: ["forkJoin"],
    handler: Zy
  },
  {
    semanticName: "Collate",
    name: "Hourglass",
    shortName: "hourglass",
    description: "Represents a collate operation",
    aliases: ["hourglass", "collate"],
    handler: Jy
  },
  {
    semanticName: "Comment",
    name: "Curly Brace",
    shortName: "brace",
    description: "Adds a comment",
    aliases: ["comment", "brace-l"],
    handler: qy
  },
  {
    semanticName: "Comment Right",
    name: "Curly Brace",
    shortName: "brace-r",
    description: "Adds a comment",
    handler: Py
  },
  {
    semanticName: "Comment with braces on both sides",
    name: "Curly Braces",
    shortName: "braces",
    description: "Adds a comment",
    handler: zy
  },
  {
    semanticName: "Com Link",
    name: "Lightning Bolt",
    shortName: "bolt",
    description: "Communication link",
    aliases: ["com-link", "lightning-bolt"],
    handler: hm
  },
  {
    semanticName: "Document",
    name: "Document",
    shortName: "doc",
    description: "Represents a document",
    aliases: ["doc", "document"],
    handler: Nm
  },
  {
    semanticName: "Delay",
    name: "Half-Rounded Rectangle",
    shortName: "delay",
    description: "Represents a delay",
    aliases: ["half-rounded-rectangle"],
    handler: Qy
  },
  {
    semanticName: "Direct Access Storage",
    name: "Horizontal Cylinder",
    shortName: "h-cyl",
    description: "Direct access storage",
    aliases: ["das", "horizontal-cylinder"],
    handler: Dm
  },
  {
    semanticName: "Disk Storage",
    name: "Lined Cylinder",
    shortName: "lin-cyl",
    description: "Disk storage",
    aliases: ["disk", "lined-cylinder"],
    handler: cm
  },
  {
    semanticName: "Display",
    name: "Curved Trapezoid",
    shortName: "curv-trap",
    description: "Represents a display",
    aliases: ["curved-trapezoid", "display"],
    handler: Ny
  },
  {
    semanticName: "Divided Process",
    name: "Divided Rectangle",
    shortName: "div-rect",
    description: "Divided process shape",
    aliases: [
      "div-proc",
      "divided-rectangle",
      "divided-process"
    ],
    handler: Hy
  },
  {
    semanticName: "Extract",
    name: "Triangle",
    shortName: "tri",
    description: "Extraction process",
    aliases: ["extract", "triangle"],
    handler: zm
  },
  {
    semanticName: "Internal Storage",
    name: "Window Pane",
    shortName: "win-pane",
    description: "Internal storage",
    aliases: ["internal-storage", "window-pane"],
    handler: Wm
  },
  {
    semanticName: "Junction",
    name: "Filled Circle",
    shortName: "f-circ",
    description: "Junction point",
    aliases: ["junction", "filled-circle"],
    handler: Gy
  },
  {
    semanticName: "Loop Limit",
    name: "Trapezoidal Pentagon",
    shortName: "notch-pent",
    description: "Loop limit step",
    aliases: ["loop-limit", "notched-pentagon"],
    handler: Pm
  },
  {
    semanticName: "Manual File",
    name: "Flipped Triangle",
    shortName: "flip-tri",
    description: "Manual file operation",
    aliases: ["manual-file", "flipped-triangle"],
    handler: Vy
  },
  {
    semanticName: "Manual Input",
    name: "Sloped Rectangle",
    shortName: "sl-rect",
    description: "Manual input step",
    aliases: ["manual-input", "sloped-rectangle"],
    handler: $m
  },
  {
    semanticName: "Multi-Document",
    name: "Stacked Document",
    shortName: "docs",
    description: "Multiple documents",
    aliases: [
      "documents",
      "st-doc",
      "stacked-document"
    ],
    handler: Cm
  },
  {
    semanticName: "Multi-Process",
    name: "Stacked Rectangle",
    shortName: "st-rect",
    description: "Multiple processes",
    aliases: [
      "procs",
      "processes",
      "stacked-rectangle"
    ],
    handler: xm
  },
  {
    semanticName: "Stored Data",
    name: "Bow Tie Rectangle",
    shortName: "bow-rect",
    description: "Stored data",
    aliases: ["stored-data", "bow-tie-rectangle"],
    handler: By
  },
  {
    semanticName: "Summary",
    name: "Crossed Circle",
    shortName: "cross-circ",
    description: "Summary",
    aliases: ["summary", "crossed-circle"],
    handler: Dy
  },
  {
    semanticName: "Tagged Document",
    name: "Tagged Document",
    shortName: "tag-doc",
    description: "Tagged document",
    aliases: ["tag-doc", "tagged-document"],
    handler: Om
  },
  {
    semanticName: "Tagged Process",
    name: "Tagged Rectangle",
    shortName: "tag-rect",
    description: "Tagged process",
    aliases: [
      "tagged-rectangle",
      "tag-proc",
      "tagged-process"
    ],
    handler: Em
  },
  {
    semanticName: "Paper Tape",
    name: "Flag",
    shortName: "flag",
    description: "Paper tape",
    aliases: ["paper-tape"],
    handler: Rm
  },
  {
    semanticName: "Odd",
    name: "Odd",
    shortName: "odd",
    description: "Odd shape",
    internalAliases: ["rect_left_inv_arrow"],
    handler: wm
  },
  {
    semanticName: "Lined Document",
    name: "Lined Document",
    shortName: "lin-doc",
    description: "Lined document",
    aliases: ["lined-document"],
    handler: dm
  }
], c0 = (/* @__PURE__ */ p(() => {
  const e = [...Object.entries({
    state: Lm,
    choice: Ay,
    note: bm,
    composite: Ey,
    rectWithTitle: Sm,
    labelRect: sm,
    block_arrow: Ly,
    collapsedGroup: _y,
    iconSquare: im,
    iconCircle: em,
    icon: tm,
    iconRounded: rm,
    imageSquare: om,
    anchor: Sy,
    kanbanItem: Um,
    mindmapCircle: Zm,
    defaultMindmapNode: Xm,
    classBox: Hm,
    erBox: Hh,
    requirementBox: Ym,
    usecaseActor: um,
    usecaseActorHollow: gm,
    usecaseActorAwesome: pm,
    usecaseActorIcon: fm,
    usecaseBusiness: ym,
    usecaseEllipse: Uy,
    usecaseJsonTable: mm,
    "bpmn-start": e0,
    "bpmn-intermediate": r0,
    "bpmn-boundary": i0,
    "bpmn-end": o0,
    "bpmn-gateway": a0,
    "bpmn-activity": s0,
    "bpmn-data": n0,
    "bpmn-data-store": l0,
    "bpmn-annotation": h0
  }), ...KB.flatMap((t) => [
    t.shortName,
    ..."aliases" in t ? t.aliases : [],
    ..."internalAliases" in t ? t.internalAliases : []
  ].map((r) => [r, t.handler]))];
  return Object.fromEntries(e);
}, "generateShapeMap"))();
function JB(e) {
  return e in c0;
}
p(JB, "isValidShape");
var Uo = /* @__PURE__ */ p(({ flowchart: e }) => {
  const t = e?.subGraphTitleMargin?.top ?? 0, r = e?.subGraphTitleMargin?.bottom ?? 0;
  return {
    subGraphTitleTopMargin: t,
    subGraphTitleBottomMargin: r,
    subGraphTitleTotalMargin: t + r
  };
}, "getSubGraphTitleMargins"), Cs = /* @__PURE__ */ new Map();
async function d0(e, t, r) {
  let i, o;
  t.shape === "rect" && (t.rx && t.ry ? t.shape = "roundedRect" : t.shape = "squareRect");
  const a = t.shape ? c0[t.shape] : void 0;
  if (!a) throw new Error(`No such shape: ${t.shape}. Please check your syntax.`);
  if (t.link) {
    let s;
    r.config.securityLevel === "sandbox" ? s = "_top" : t.linkTarget && (s = t.linkTarget || "_blank"), i = e.insert("svg:a").attr("xlink:href", t.link).attr("target", s ?? null), o = await a(i, t, r);
  } else
    o = await a(e, t, r), i = o;
  return i.attr("data-look", ae(t.look)), t.tooltip && o.attr("title", t.tooltip), Cs.set(t.id, i), t.haveCallback && i.attr("class", i.attr("class") + " clickable"), i;
}
p(d0, "insertNode");
var dF = /* @__PURE__ */ p((e, t) => {
  Cs.set(t.id, e);
}, "setNodeElem"), uF = /* @__PURE__ */ p(() => {
  Cs.clear();
}, "clear"), pF = /* @__PURE__ */ p((e) => {
  const t = Cs.get(e.id);
  et.trace("Transforming node", e.diff, e, "translate(" + (e.x - e.width / 2 - 5) + ", " + e.width / 2 + ")");
  const r = 8, i = e.diff || 0;
  return e.clusterNode ? t.attr("transform", "translate(" + (e.x + i - e.width / 2) + ", " + (e.y - e.height / 2 - r) + ")") : t.attr("transform", "translate(" + e.x + ", " + e.y + ")"), i;
}, "positionNode"), Iu = /* @__PURE__ */ p(async (e, t, { variant: r = "swimlane" } = {}) => {
  const i = r === "pool", o = i ? "pool swimlane" : "swimlane", a = i ? "pool-label swimlane-label" : "swimlane-label", s = i ? "pool-title swimlane-title" : "swimlane-title", n = i ? "pool-body swimlane-body" : "swimlane-body", h = It(), { theme: c, themeVariables: l, handDrawnSeed: d } = h, { clusterBkg: u, clusterBorder: g, borderColorArray: y } = l, m = g, { labelStyles: x, nodeStyles: C, borderStyles: w, backgroundStyles: T } = dt(t), B = e.insert("g").attr("class", "cluster " + o + " " + (t.cssClasses || "")).attr("id", t.domId ?? t.id).attr("data-id", t.id).attr("data-et", "cluster").attr("data-look", t.look);
  Ne(B, t.colorIndex, c, y);
  const $ = hr(h.flowchart.htmlLabels), F = t.direction === "LR", M = B.insert("g").attr("class", "cluster-label " + a), L = await Ee(M, t.label, {
    style: t.labelStyle,
    useHtmlLabels: $,
    isNode: !0,
    width: t.width
  });
  let W = L.getBBox();
  if ($) {
    const K = L.children[0], st = Ot(L);
    W = K.getBoundingClientRect(), st.attr("width", W.width), st.attr("height", W.height);
  }
  const D = t.padding ?? 0, Y = t.width <= W.width + D ? W.width + D : t.width;
  t.width <= W.width + D ? t.diff = (Y - t.width) / 2 - D : t.diff = -D;
  const j = t.height, N = t.y - j / 2, G = t.y + j / 2, I = t.x - Y / 2, v = t.swimlaneContentTop !== void 0 ? t.swimlaneContentTop : N + j / 3, O = F ? 4 : 0, rt = W.height + 2 * O;
  let _, J;
  if (F) {
    const K = Math.max(rt, W.height + 2 * O), st = I + K, gt = Math.max(0, Y - K);
    if (t.look === "handDrawn") {
      const nt = ut.svg(B), ft = ct(t, {
        roughness: 0.7,
        fill: u,
        stroke: m,
        seed: d
      }), St = ct(t, {
        roughness: 0.7,
        fill: "none",
        stroke: m,
        seed: d
      }), wt = nt.rectangle(I, N, K, j, ft);
      _ = B.insert(() => wt, ":first-child").attr("class", s);
      const Et = nt.rectangle(st, N, gt, j, St);
      J = B.insert(() => Et, ":first-child").attr("class", n), _.select("path:nth-child(2)").attr("style", w.join(";")), _.select("path").attr("style", T.join(";").replace("fill", "stroke"));
    } else
      _ = B.insert("rect", ":first-child"), J = B.insert("rect", ":first-child"), _.attr("class", s).attr("style", C).attr("x", I).attr("y", N).attr("width", K).attr("height", j).attr("fill", u).attr("stroke", m), J.attr("class", n).attr("style", C).attr("x", st).attr("y", N).attr("width", gt).attr("height", j).attr("fill", "none").attr("stroke", m);
    const yt = I + K / 2, Ct = t.y;
    M.attr("transform", `translate(${yt}, ${Ct}) rotate(-90) translate(${-W.width / 2}, ${-W.height / 2})`);
  } else {
    const K = Math.max(0, v - N), st = Math.min(rt, K), gt = N + st, yt = Math.max(0, G - gt), Ct = t.x - Y / 2;
    if (t.look === "handDrawn") {
      const St = ut.svg(B), wt = ct(t, {
        roughness: 0.7,
        fill: u,
        stroke: m,
        fillWeight: 3,
        seed: d
      }), Et = ct(t, {
        roughness: 0.7,
        fill: "none",
        stroke: m,
        seed: d
      }), Dt = St.rectangle(Ct, N, Y, st, wt);
      _ = B.insert(() => Dt, ":first-child").attr("class", s);
      const jt = St.rectangle(Ct, gt, Y, yt, Et);
      J = B.insert(() => jt, ":first-child").attr("class", n), _.select("path:nth-child(2)").attr("style", w.join(";")), _.select("path").attr("style", T.join(";").replace("fill", "stroke"));
    } else
      _ = B.insert("rect", ":first-child"), J = B.insert("rect", ":first-child"), _.attr("class", s).attr("style", C).attr("x", Ct).attr("y", N).attr("width", Y).attr("height", st).attr("fill", u).attr("stroke", m), J.attr("class", n).attr("style", C).attr("x", Ct).attr("y", gt).attr("width", Y).attr("height", yt).attr("fill", "none").attr("stroke", m);
    const nt = t.x - W.width / 2, ft = N + (st - W.height) / 2;
    M.attr("transform", `translate(${nt}, ${ft})`);
  }
  if (et.trace("Swimlane data ", t, JSON.stringify(t)), x) {
    const K = M.select("span");
    K && K.attr("style", x);
  }
  return t.offsetX = 0, t.width = Y, t.height = j, t.offsetY = W.height - D / 2, t.intersect = function(K) {
    return Fr(t, K);
  }, {
    cluster: B,
    labelBBox: W
  };
}, "swimlane"), Du = /* @__PURE__ */ p(async (e, t) => {
  et.info("Creating subgraph rect for ", t.id, t);
  const r = It(), { theme: i, themeVariables: o, handDrawnSeed: a } = r, { clusterBkg: s, clusterBorder: n, borderColorArray: h } = o, { labelStyles: c, nodeStyles: l, borderStyles: d, backgroundStyles: u } = dt(t), g = e.insert("g").attr("class", "cluster " + t.cssClasses).attr("id", t.domId).attr("data-look", t.look);
  Ne(g, t.colorIndex, i, h);
  const y = le(r), m = g.insert("g").attr("class", "cluster-label ");
  let x;
  t.labelType === "markdown" ? x = await Ee(m, t.label, {
    style: t.labelStyle,
    useHtmlLabels: y,
    isNode: !0,
    width: t.width
  }) : x = await wr(m, t.label, t.labelStyle || "", !1, !0);
  let C = x.getBBox();
  if (le(r)) {
    const W = x.children[0], D = Ot(x);
    C = W.getBoundingClientRect(), D.attr("width", C.width), D.attr("height", C.height);
  }
  const w = t.width <= C.width + t.padding ? C.width + t.padding : t.width;
  t.width <= C.width + t.padding ? t.diff = (w - t.width) / 2 - t.padding : t.diff = -t.padding;
  const T = t.height, B = t.x - w / 2, $ = t.y - T / 2;
  et.trace("Data ", t, JSON.stringify(t));
  let F;
  if (t.look === "handDrawn") {
    const W = ut.svg(g), D = ct(t, {
      roughness: 0.7,
      fill: s,
      stroke: n,
      fillWeight: 3,
      seed: a
    }), Y = W.path(Oe(B, $, w, T, 0), D);
    F = g.insert(() => (et.debug("Rough node insert CXC", Y), Y), ":first-child"), F.select("path:nth-child(2)").attr("style", d.join(";")), F.select("path").attr("style", u.join(";").replace("fill", "stroke"));
  } else
    F = g.insert("rect", ":first-child"), F.attr("style", l).attr("rx", t.rx).attr("ry", t.ry).attr("x", B).attr("y", $).attr("width", w).attr("height", T);
  const { subGraphTitleTopMargin: M } = Uo(r);
  if (m.attr("transform", `translate(${t.x - C.width / 2}, ${t.y - t.height / 2 + M})`), c) {
    const W = m.select("span");
    W && W.attr("style", c);
  }
  const L = F.node().getBBox();
  return t.offsetX = 0, t.width = L.width, t.height = L.height, t.offsetY = C.height - t.padding / 2, t.intersect = function(W) {
    return Fr(t, W);
  }, {
    cluster: g,
    labelBBox: C
  };
}, "rect"), t$ = /* @__PURE__ */ p((e, t) => {
  const r = e.insert("g").attr("class", "note-cluster").attr("id", t.domId), i = r.insert("rect", ":first-child"), o = 0 * t.padding, a = o / 2;
  i.attr("rx", t.rx).attr("ry", t.ry).attr("x", t.x - t.width / 2 - a).attr("y", t.y - t.height / 2 - a).attr("width", t.width + o).attr("height", t.height + o).attr("fill", "none");
  const s = i.node().getBBox();
  return t.width = s.width, t.height = s.height, t.intersect = function(n) {
    return Fr(t, n);
  }, {
    cluster: r,
    labelBBox: {
      width: 0,
      height: 0
    }
  };
}, "noteGroup"), e$ = /* @__PURE__ */ p(async (e, t) => {
  const r = It(), { theme: i, themeVariables: o, handDrawnSeed: a } = r, { altBackground: s, borderColorArray: n, compositeBackground: h, compositeTitleBackground: c, nodeBorder: l } = o, d = e.insert("g").attr("class", t.cssClasses).attr("id", t.domId).attr("data-id", t.id).attr("data-look", t.look);
  Ne(d, t.colorIndex, i, n);
  const u = d.insert("g", ":first-child"), g = d.insert("g").attr("class", "cluster-label");
  let y = d.append("rect");
  const m = await wr(g, t.label, t.labelStyle, void 0, !0);
  let x = m.getBBox();
  if (le(r)) {
    const D = m.children[0], Y = Ot(m);
    x = D.getBoundingClientRect(), Y.attr("width", x.width), Y.attr("height", x.height);
  }
  const C = 0 * t.padding, w = C / 2, T = (t.width <= x.width + t.padding ? x.width + t.padding : t.width) + C;
  t.width <= x.width + t.padding ? t.diff = (T - t.width) / 2 - t.padding : t.diff = -t.padding;
  const B = t.height + C, $ = t.height + C - x.height - 6, F = t.x - T / 2, M = t.y - B / 2;
  t.width = T;
  const L = t.y - t.height / 2 - w + x.height + 2;
  let W;
  if (t.look === "handDrawn") {
    const D = t.cssClasses.includes("statediagram-cluster-alt"), Y = ut.svg(d), j = t.rx || t.ry ? Y.path(Oe(F, M, T, B, 10), {
      roughness: 0.7,
      fill: c,
      fillStyle: "solid",
      stroke: l,
      seed: a
    }) : Y.rectangle(F, M, T, B, { seed: a });
    W = d.insert(() => j, ":first-child");
    const N = Y.rectangle(F, L, T, $, {
      fill: D ? s : h,
      fillStyle: D ? "hachure" : "solid",
      stroke: l,
      seed: a
    });
    W = d.insert(() => j, ":first-child"), y = d.insert(() => N), W.attr("class", "outer"), y.attr("class", "inner");
  } else
    W = u.insert("rect", ":first-child"), W.attr("class", "outer").attr("x", F).attr("y", M).attr("width", T).attr("height", B).attr("data-look", t.look), y.attr("class", "inner").attr("x", F).attr("y", L).attr("width", T).attr("height", $);
  return g.attr("transform", `translate(${t.x - x.width / 2}, ${M + 1 - (le(r) ? 0 : 3)})`), t.height = W.node().getBBox().height, t.offsetX = 0, t.offsetY = x.height - t.padding / 2, t.labelBBox = x, t.intersect = function(D) {
    return Fr(t, D);
  }, {
    cluster: d,
    labelBBox: x
  };
}, "roundedWithTitle"), r$ = /* @__PURE__ */ p(async (e, t) => {
  et.info("Creating subgraph rect for ", t.id, t);
  const r = It(), { themeVariables: i, handDrawnSeed: o } = r, { clusterBkg: a, clusterBorder: s } = i, { labelStyles: n, nodeStyles: h, borderStyles: c, backgroundStyles: l } = dt(t), d = e.insert("g").attr("class", "cluster " + t.cssClasses).attr("id", t.domId).attr("data-look", t.look), u = le(r), g = d.insert("g").attr("class", "cluster-label "), y = await Ee(g, t.label, {
    style: t.labelStyle,
    useHtmlLabels: u,
    isNode: !0,
    width: t.width
  });
  let m = y.getBBox();
  if (le(r)) {
    const M = y.children[0], L = Ot(y);
    m = M.getBoundingClientRect(), L.attr("width", m.width), L.attr("height", m.height);
  }
  const x = t.width <= m.width + t.padding ? m.width + t.padding : t.width;
  t.width <= m.width + t.padding ? t.diff = (x - t.width) / 2 - t.padding : t.diff = -t.padding;
  const C = t.height, w = t.x - x / 2, T = t.y - C / 2;
  et.trace("Data ", t, JSON.stringify(t));
  let B;
  if (t.look === "handDrawn") {
    const M = ut.svg(d), L = ct(t, {
      roughness: 0.7,
      fill: a,
      stroke: s,
      fillWeight: 4,
      seed: o
    }), W = M.path(Oe(w, T, x, C, t.rx), L);
    B = d.insert(() => (et.debug("Rough node insert CXC", W), W), ":first-child"), B.select("path:nth-child(2)").attr("style", c.join(";")), B.select("path").attr("style", l.join(";").replace("fill", "stroke"));
  } else
    B = d.insert("rect", ":first-child"), B.attr("style", h).attr("rx", t.rx).attr("ry", t.ry).attr("x", w).attr("y", T).attr("width", x).attr("height", C);
  const { subGraphTitleTopMargin: $ } = Uo(r);
  if (g.attr("transform", `translate(${t.x - m.width / 2}, ${t.y - t.height / 2 + $})`), n) {
    const M = g.select("span");
    M && M.attr("style", n);
  }
  const F = B.node().getBBox();
  return t.offsetX = 0, t.width = F.width, t.height = F.height, t.offsetY = m.height - t.padding / 2, t.intersect = function(M) {
    return Fr(t, M);
  }, {
    cluster: d,
    labelBBox: m
  };
}, "kanbanSection"), i$ = /* @__PURE__ */ p((e, t) => {
  const { theme: r, themeVariables: i, handDrawnSeed: o } = It(), { altBackground: a, nodeBorder: s, borderColorArray: n } = i, h = e.insert("g").attr("class", t.cssClasses).attr("id", t.domId).attr("data-look", t.look);
  Ne(h, t.colorIndex, r, n);
  const c = h.insert("g", ":first-child"), l = 0 * t.padding, d = t.width + l;
  t.diff = -t.padding;
  const u = t.height + l, g = t.x - d / 2, y = t.y - u / 2;
  t.width = d;
  let m;
  if (t.look === "handDrawn") {
    const x = ut.svg(h).rectangle(g, y, d, u, {
      fill: a ?? "#efefef",
      fillStyle: "solid",
      roughness: 0.5,
      strokeLineDash: [5],
      stroke: s,
      seed: o
    });
    m = h.insert(() => x, ":first-child").attr("class", "divider");
  } else {
    m = c.insert("rect", ":first-child");
    let x = "outer";
    t.look, x = "divider", m.attr("class", x).attr("x", g).attr("y", y).attr("width", d).attr("height", u).attr("data-look", t.look);
  }
  return t.height = m.node().getBBox().height, t.offsetX = 0, t.offsetY = 0, t.intersect = function(x) {
    return Fr(t, x);
  }, {
    cluster: h,
    labelBBox: {}
  };
}, "divider"), o$ = /* @__PURE__ */ p(async (e, t, r) => {
  et.info(`Creating ${r.cssClass} for `, t.id, t);
  const i = It(), { theme: o, themeVariables: a, handDrawnSeed: s } = i, { borderColorArray: n } = a, { labelStyles: h, borderStyles: c } = dt(t), l = e.insert("g").attr("class", "cluster " + r.cssClass + " " + t.cssClasses).attr("id", t.domId ?? t.id).attr("data-look", t.look);
  Ne(l, t.colorIndex, o, n);
  const d = le(i), u = l.insert("g").attr("class", "cluster-label");
  let g = {
    width: 0,
    height: 0
  };
  const y = t.label?.trim();
  if (y) {
    let $;
    if (t.labelType === "markdown" ? $ = await Ee(u, t.label, {
      style: t.labelStyle,
      useHtmlLabels: d,
      isNode: !0,
      width: t.width
    }) : $ = await wr(u, t.label, t.labelStyle || "", !1, !0), g = $.getBBox(), d) {
      const F = $.children[0], M = Ot($);
      g = F.getBoundingClientRect(), M.attr("width", g.width), M.attr("height", g.height);
    }
  }
  const m = t.width <= g.width + t.padding ? g.width + t.padding : t.width;
  t.width <= g.width + t.padding ? t.diff = (m - t.width) / 2 - t.padding : t.diff = -t.padding;
  const x = t.height, C = t.x - m / 2, w = t.y - x / 2;
  let T;
  if (t.look === "handDrawn") {
    const $ = ut.svg(l), F = ct(t, {
      roughness: r.roughness,
      fill: r.fill,
      stroke: r.stroke,
      strokeWidth: r.strokeWidth,
      seed: s,
      ...r.fill === "none" ? { fillWeight: 0 } : { fillStyle: "solid" },
      ...r.strokeDash ? { strokeLineDash: r.strokeDash } : {}
    }), M = $.path(Oe(C, w, m, x, r.rx), F);
    T = l.insert(() => M, ":first-child"), T.select("path:nth-child(2)").attr("style", c.join(";"));
  } else
    T = l.insert("rect", ":first-child"), T.attr("rx", r.rx).attr("ry", r.rx).attr("x", C).attr("y", w).attr("width", m).attr("height", x).attr("fill", r.fill).attr("stroke", r.stroke).attr("stroke-width", r.strokeWidth + "px"), r.strokeDash && T.attr("stroke-dasharray", r.strokeDash.join(", "));
  if (y) {
    const { subGraphTitleTopMargin: $ } = Uo(i);
    if (u.attr("transform", `translate(${t.x - g.width / 2}, ${t.y - t.height / 2 + $})`), h) {
      const F = u.select("span");
      F && F.attr("style", h);
    }
  }
  const B = T.node().getBBox();
  return t.offsetX = 0, t.width = B.width, t.height = B.height, t.offsetY = g.height - t.padding / 2, t.intersect = function($) {
    return Fr(t, $);
  }, {
    cluster: l,
    labelBBox: g
  };
}, "createContainerGroup"), a$ = /* @__PURE__ */ p(async (e, t) => {
  const { themeVariables: r } = It();
  return o$(e, t, {
    cssClass: "flow-cluster",
    rx: 10,
    fill: "none",
    stroke: r.flowContainerStroke || r.secondaryBorderColor,
    strokeWidth: 0.75,
    roughness: 0.7
  });
}, "flowGroup"), s$ = /* @__PURE__ */ p((e, t) => {
  const r = e.boundaryType || "rect", i = r === "package" ? 20 : e.padding, o = r === "package" ? t.height + 10 : 0, a = Math.max(e.width, t.width + i), s = r === "package" ? Math.max(e.height, o + e.padding * 2) : e.height, n = e.x - a / 2, h = e.y - s / 2;
  return {
    boundaryType: r,
    width: a,
    height: s,
    x: n,
    y: h,
    bodyY: h + o,
    bodyHeight: s - o,
    tabHeight: o,
    tabWidth: r === "package" ? Math.min(a, Math.max(80, t.width + 20)) : 0
  };
}, "getUsecaseSystemBoundaryGeometry"), n$ = {
  rect: Du,
  squareRect: Du,
  roundedWithTitle: e$,
  noteGroup: t$,
  divider: i$,
  kanbanSection: r$,
  flowGroup: a$,
  usecaseSystemBoundary: /* @__PURE__ */ p(async (e, t) => {
    et.info("Creating usecase system boundary for ", t.id, t);
    const r = It(), { theme: i, themeVariables: o, handDrawnSeed: a } = r, { clusterBkg: s, clusterBorder: n, borderColorArray: h } = o, { labelStyles: c, nodeStyles: l } = dt(t), { stylesMap: d } = Gr(t), u = t.boundaryType || "rect", g = e.insert("g").attr("class", `cluster usecase-system-boundary usecase-system-boundary-${u} ${t.cssClasses}`).attr("id", typeof t.domId == "string" ? t.domId : t.id).attr("data-boundary-type", u).attr("data-look", t.look);
    Ne(g, t.colorIndex, i, h);
    const y = le(r), m = g.insert("g").attr("class", "cluster-label system-boundary-title"), x = await Ee(m, t.label, {
      style: c,
      useHtmlLabels: y,
      isNode: !0
    });
    let C = x.getBBox();
    if (y) {
      const j = x.children[0], N = Ot(x);
      C = j.getBoundingClientRect(), N.attr("width", C.width), N.attr("height", C.height);
    }
    const { width: w, height: T, x: B, y: $, bodyY: F, bodyHeight: M, tabHeight: L, tabWidth: W } = s$(t, C);
    t.diff = t.width <= C.width + t.padding ? (w - t.width) / 2 - t.padding : -t.padding;
    const D = ct(t, {
      fill: d.get("fill") || s,
      stroke: d.get("stroke") || n,
      strokeWidth: d.get("stroke-width")?.replace("px", "") || 1,
      seed: a
    });
    if (t.look === "handDrawn") {
      const j = ut.svg(g), N = j.rectangle(B, F, w, M, D);
      if (g.insert(() => N, ":first-child").attr("class", "boundary-body label-container"), u === "package") {
        const G = j.rectangle(B, $, W, L, D);
        g.insert(() => G, ":first-child").attr("class", "boundary-tab system-boundary-package-tab label-container");
      }
    } else
      g.insert("rect", ":first-child").attr("class", "boundary-body label-container").attr("style", l).attr("x", B).attr("y", F).attr("width", w).attr("height", M), u === "package" && g.insert("rect", ":first-child").attr("class", "boundary-tab system-boundary-package-tab label-container").attr("style", l).attr("x", B).attr("y", $).attr("width", W).attr("height", L);
    const { subGraphTitleTopMargin: Y } = Uo(r);
    return u === "package" ? m.attr("transform", `translate(${B + (W - C.width) / 2}, ${$ + (L - C.height) / 2})`) : m.attr("transform", `translate(${t.x - C.width / 2}, ${$ + Y})`), c && (m.attr("style", c), m.select("span").attr("style", c)), t.offsetX = 0, t.width = w, t.height = T, t.offsetY = C.height - t.padding / 2, t.labelBBox = C, t.intersect = function(j) {
      return Fr(t, j);
    }, {
      cluster: g,
      labelBBox: C
    };
  }, "usecaseSystemBoundary"),
  swimlane: Iu,
  pool: /* @__PURE__ */ p((e, t) => Iu(e, t, { variant: "pool" }), "pool")
}, l$ = /* @__PURE__ */ new Set(["noteGroup", "divider"]), gF = /* @__PURE__ */ p((e) => !l$.has(e ?? "rect"), "clusterPaintsTitle"), u0 = /* @__PURE__ */ new Map(), h$ = /* @__PURE__ */ p(async (e, t) => {
  const r = await n$[t.shape || "rect"](e, t);
  return u0.set(t.id, r), r;
}, "insertCluster"), fF = /* @__PURE__ */ p(() => {
  u0 = /* @__PURE__ */ new Map();
}, "clear");
function c$(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
var Cl = Math.PI, bl = 2 * Cl, ei = 1e-6, d$ = bl - ei;
function p0(e) {
  this._ += e[0];
  for (let t = 1, r = e.length; t < r; ++t) this._ += arguments[t] + e[t];
}
function u$(e) {
  let t = Math.floor(e);
  if (!(t >= 0)) throw new Error(`invalid digits: ${e}`);
  if (t > 15) return p0;
  const r = 10 ** t;
  return function(i) {
    this._ += i[0];
    for (let o = 1, a = i.length; o < a; ++o) this._ += Math.round(arguments[o] * r) / r + i[o];
  };
}
var p$ = class {
  constructor(t) {
    this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = t == null ? p0 : u$(t);
  }
  moveTo(t, r) {
    this._append`M${this._x0 = this._x1 = +t},${this._y0 = this._y1 = +r}`;
  }
  closePath() {
    this._x1 !== null && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`);
  }
  lineTo(t, r) {
    this._append`L${this._x1 = +t},${this._y1 = +r}`;
  }
  quadraticCurveTo(t, r, i, o) {
    this._append`Q${+t},${+r},${this._x1 = +i},${this._y1 = +o}`;
  }
  bezierCurveTo(t, r, i, o, a, s) {
    this._append`C${+t},${+r},${+i},${+o},${this._x1 = +a},${this._y1 = +s}`;
  }
  arcTo(t, r, i, o, a) {
    if (t = +t, r = +r, i = +i, o = +o, a = +a, a < 0) throw new Error(`negative radius: ${a}`);
    let s = this._x1, n = this._y1, h = i - t, c = o - r, l = s - t, d = n - r, u = l * l + d * d;
    if (this._x1 === null) this._append`M${this._x1 = t},${this._y1 = r}`;
    else if (u > ei) if (!(Math.abs(d * h - c * l) > ei) || !a) this._append`L${this._x1 = t},${this._y1 = r}`;
    else {
      let g = i - s, y = o - n, m = h * h + c * c, x = g * g + y * y, C = Math.sqrt(m), w = Math.sqrt(u), T = a * Math.tan((Cl - Math.acos((m + u - x) / (2 * C * w))) / 2), B = T / w, $ = T / C;
      Math.abs(B - 1) > ei && this._append`L${t + B * l},${r + B * d}`, this._append`A${a},${a},0,0,${+(d * g > l * y)},${this._x1 = t + $ * h},${this._y1 = r + $ * c}`;
    }
  }
  arc(t, r, i, o, a, s) {
    if (t = +t, r = +r, i = +i, s = !!s, i < 0) throw new Error(`negative radius: ${i}`);
    let n = i * Math.cos(o), h = i * Math.sin(o), c = t + n, l = r + h, d = 1 ^ s, u = s ? o - a : a - o;
    this._x1 === null ? this._append`M${c},${l}` : (Math.abs(this._x1 - c) > ei || Math.abs(this._y1 - l) > ei) && this._append`L${c},${l}`, i && (u < 0 && (u = u % bl + bl), u > d$ ? this._append`A${i},${i},0,1,${d},${t - n},${r - h}A${i},${i},0,1,${d},${this._x1 = c},${this._y1 = l}` : u > ei && this._append`A${i},${i},0,${+(u >= Cl)},${d},${this._x1 = t + i * Math.cos(a)},${this._y1 = r + i * Math.sin(a)}`);
  }
  rect(t, r, i, o) {
    this._append`M${this._x0 = this._x1 = +t},${this._y0 = this._y1 = +r}h${i = +i}v${+o}h${-i}Z`;
  }
  toString() {
    return this._;
  }
};
function Si(e) {
  return function() {
    return e;
  };
}
function g$(e) {
  let t = 3;
  return e.digits = function(r) {
    if (!arguments.length) return t;
    if (r == null) t = null;
    else {
      const i = Math.floor(r);
      if (!(i >= 0)) throw new RangeError(`invalid digits: ${r}`);
      t = i;
    }
    return e;
  }, () => new p$(t);
}
function f$(e) {
  return e[0];
}
function y$(e) {
  return e[1];
}
function m$(e, t) {
  var r = Si(!0), i = null, o = So, a = null, s = g$(n);
  e = typeof e == "function" ? e : e === void 0 ? f$ : Si(e), t = typeof t == "function" ? t : t === void 0 ? y$ : Si(t);
  function n(h) {
    var c, l = (h = c$(h)).length, d, u = !1, g;
    for (i == null && (a = o(g = s())), c = 0; c <= l; ++c)
      !(c < l && r(d = h[c], c, h)) === u && ((u = !u) ? a.lineStart() : a.lineEnd()), u && a.point(+e(d, c, h), +t(d, c, h));
    if (g) return a = null, g + "" || null;
  }
  return n.x = function(h) {
    return arguments.length ? (e = typeof h == "function" ? h : Si(+h), n) : e;
  }, n.y = function(h) {
    return arguments.length ? (t = typeof h == "function" ? h : Si(+h), n) : t;
  }, n.defined = function(h) {
    return arguments.length ? (r = typeof h == "function" ? h : Si(!!h), n) : r;
  }, n.curve = function(h) {
    return arguments.length ? (o = h, i != null && (a = o(i)), n) : o;
  }, n.context = function(h) {
    return arguments.length ? (h == null ? i = a = null : a = o(i = h), n) : i;
  }, n;
}
var x$ = (e, t) => At.lang.round(Ue.parse(e)[t]), Pn, ao = /* @__PURE__ */ p((e, t) => {
  if (t) return "translate(" + -e.width / 2 + ", " + -e.height / 2 + ")";
  const r = e.x ?? 0, i = e.y ?? 0;
  return "translate(" + -(r + e.width / 2) + ", " + -(i + e.height / 2) + ")";
}, "computeLabelTransform"), se = {
  aggregation: 17.25,
  extension: 17.25,
  composition: 17.25,
  dependency: 6,
  lollipop: 13.5,
  arrow_point: 4,
  arrow_barb: 0,
  arrow_barb_neo: 5.5
}, qu = {
  arrow_point: 4,
  arrow_cross: 12.5,
  arrow_circle: 12.5,
  arrow_open_head: 4,
  arrow_hollow_circle: 8
};
function yo(e, t) {
  if (e === void 0 || t === void 0) return {
    angle: 0,
    deltaX: 0,
    deltaY: 0
  };
  e = Vt(e), t = Vt(t);
  const [r, i] = [e.x, e.y], [o, a] = [t.x, t.y], s = o - r, n = a - i;
  return {
    angle: Math.atan(n / s),
    deltaX: s,
    deltaY: n
  };
}
p(yo, "calculateDeltaAndAngle");
var Vt = /* @__PURE__ */ p((e) => Array.isArray(e) ? {
  x: e[0],
  y: e[1]
} : e, "pointTransformer"), C$ = /* @__PURE__ */ p((e) => ({
  x: /* @__PURE__ */ p(function(t, r, i) {
    let o = 0;
    const a = Vt(i[0]).x < Vt(i[i.length - 1]).x ? "left" : "right";
    if (r === 0 && Object.hasOwn(se, e.arrowTypeStart)) {
      const { angle: g, deltaX: y } = yo(i[0], i[1]);
      o = se[e.arrowTypeStart] * Math.cos(g) * (y >= 0 ? 1 : -1);
    } else if (r === i.length - 1 && Object.hasOwn(se, e.arrowTypeEnd)) {
      const { angle: g, deltaX: y } = yo(i[i.length - 1], i[i.length - 2]);
      o = se[e.arrowTypeEnd] * Math.cos(g) * (y >= 0 ? 1 : -1);
    }
    const s = Math.abs(Vt(t).x - Vt(i[i.length - 1]).x), n = Math.abs(Vt(t).y - Vt(i[i.length - 1]).y), h = Math.abs(Vt(t).x - Vt(i[0]).x), c = Math.abs(Vt(t).y - Vt(i[0]).y), l = se[e.arrowTypeStart], d = se[e.arrowTypeEnd], u = 1;
    if (s < d && s > 0 && n < d) {
      let g = d + u - s;
      g *= a === "right" ? -1 : 1, o -= g;
    }
    if (h < l && h > 0 && c < l) {
      let g = l + u - h;
      g *= a === "right" ? -1 : 1, o += g;
    }
    return Vt(t).x + o;
  }, "x"),
  y: /* @__PURE__ */ p(function(t, r, i) {
    let o = 0;
    const a = Vt(i[0]).y < Vt(i[i.length - 1]).y ? "down" : "up";
    if (r === 0 && Object.hasOwn(se, e.arrowTypeStart)) {
      const { angle: g, deltaY: y } = yo(i[0], i[1]);
      o = se[e.arrowTypeStart] * Math.abs(Math.sin(g)) * (y >= 0 ? 1 : -1);
    } else if (r === i.length - 1 && Object.hasOwn(se, e.arrowTypeEnd)) {
      const { angle: g, deltaY: y } = yo(i[i.length - 1], i[i.length - 2]);
      o = se[e.arrowTypeEnd] * Math.abs(Math.sin(g)) * (y >= 0 ? 1 : -1);
    }
    const s = Math.abs(Vt(t).y - Vt(i[i.length - 1]).y), n = Math.abs(Vt(t).x - Vt(i[i.length - 1]).x), h = Math.abs(Vt(t).y - Vt(i[0]).y), c = Math.abs(Vt(t).x - Vt(i[0]).x), l = se[e.arrowTypeStart], d = se[e.arrowTypeEnd], u = 1;
    if (s < d && s > 0 && n < d) {
      let g = d + u - s;
      g *= a === "up" ? -1 : 1, o -= g;
    }
    if (h < l && h > 0 && c < l) {
      let g = l + u - h;
      g *= a === "up" ? -1 : 1, o += g;
    }
    return Vt(t).y + o;
  }, "y")
}), "getLineFunctionsWithOffset"), g0 = 1, b$ = /* @__PURE__ */ p((e) => typeof e == "number" && Number.isFinite(e) && e > 0 ? e : g0, "getStepDuration"), Yh = /* @__PURE__ */ p((e) => typeof e.step == "number" && Number.isInteger(e.step) && e.step > 0, "isStepEdge"), Pu = [
  0.25,
  0.35,
  0.15,
  0.65,
  0.75,
  0.5,
  0.85,
  0.1,
  0.9
], kl = 9, k$ = 11, w$ = 2, S$ = "#333333", zu = 12, Nu = 6, Ru = 14, Wu = 0.01, T$ = 4.5, f0 = /translate\(\s*(-?[\d.e]+)[\s,]+(-?[\d.e]+)/i, B$ = 4, $$ = 0.6, v$ = 4, _$ = /* @__PURE__ */ p((e, t, r = g0) => {
  const i = Math.max(t, e);
  return {
    begin: (e - 1) * r,
    dur: r,
    gap: (i - 1) * r
  };
}, "getEdgeStepTiming"), L$ = /* @__PURE__ */ p((e) => `step_${Array.from(e, (t) => /[\dA-Za-z]/.test(t) ? t : `_${(t.codePointAt(0) ?? 0).toString(16)}_`).join("")}`, "toAnimationId"), F$ = /* @__PURE__ */ p((e) => {
  const t = /^m\s*(-?[\d.e]+)[\s,]+(-?[\d.e]+)/i.exec(e.trim());
  return t ? `translate(${t[1]},${t[2]}) ` : "";
}, "pathStartTranslate"), M$ = /* @__PURE__ */ p((e) => Array.from(e, (t, r) => {
  const i = t.codePointAt(0) ?? 0;
  if (i === 0) return "�";
  const o = i <= 31 || i === 127, a = /\d/.test(t) && (r === 0 || r === 1 && e.startsWith("-"));
  return o || a ? `\\${i.toString(16)} ` : e === "-" ? "\\-" : i >= 128 || /[\w-]/.test(t) ? t : `\\${t}`;
}).join(""), "escapeCssIdentifierFallback"), y0 = /* @__PURE__ */ p((e) => typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(e) : M$(e), "escapeCssIdentifier"), A$ = /* @__PURE__ */ p((e, t) => {
  const r = e.node(), i = r?.ownerSVGElement ?? r?.closest?.("svg") ?? r, o = t || i?.getAttribute("id");
  if (!i || !o || i.querySelector("style.edge-step-style")) return;
  const a = `#${y0(o)} `, s = i.ownerDocument.createElementNS("http://www.w3.org/2000/svg", "style");
  s.setAttribute("class", "edge-step-style"), s.textContent = `@media (prefers-reduced-motion: reduce) { ${a}.edge-step-dot, ${a}.edge-step-highlight { display: none; } }`, i.appendChild(s);
}, "ensureReducedMotionStyle"), E$ = /* @__PURE__ */ p((e, t) => {
  const r = e.filter((a) => Number.isFinite(a.x) && Number.isFinite(a.y));
  if (r.length === 0) return;
  const i = r.slice(1).map((a, s) => Math.hypot(a.x - r[s].x, a.y - r[s].y));
  let o = i.reduce((a, s) => a + s, 0) * t;
  for (const [a, s] of i.entries()) {
    if (o <= s && s > 0) {
      const n = o / s, h = r[a], c = r[a + 1];
      return {
        x: h.x + (c.x - h.x) * n,
        y: h.y + (c.y - h.y) * n
      };
    }
    o -= s;
  }
  return r[r.length - 1];
}, "pointAlongPolyline"), O$ = /* @__PURE__ */ p((e, t) => {
  const r = typeof t?.getTotalLength == "function" ? t.getTotalLength() : 0, i = t?.getPointAtLength?.bind(t);
  return r > 0 && i ? (o) => {
    const { x: a, y: s } = i(r * o);
    return {
      x: a,
      y: s
    };
  } : (o) => E$(e, o);
}, "createPathSampler"), I$ = /* @__PURE__ */ p((e, t) => Math.min(Number.POSITIVE_INFINITY, ...t.map((r) => {
  const i = Math.max(Math.abs(e.x - r.x) - r.halfWidth, 0), o = Math.max(Math.abs(e.y - r.y) - r.halfHeight, 0);
  return Math.hypot(i, o) - kl;
})), "roomAround"), D$ = /* @__PURE__ */ p((e, t) => {
  const r = e(t), i = e(Math.max(t - Wu, 0)), o = e(Math.min(t + Wu, 1));
  if (!r || !i || !o) return [];
  const a = Math.hypot(o.x - i.x, o.y - i.y);
  if (a === 0) return [];
  const s = {
    x: -(o.y - i.y) / a,
    y: (o.x - i.x) / a
  };
  return [1, -1].map((n) => ({
    x: r.x + s.x * Ru * n,
    y: r.y + s.y * Ru * n
  }));
}, "besideThePath"), q$ = /* @__PURE__ */ p((e, t) => {
  const r = [...Pu.map(e), ...Pu.flatMap((a) => D$(e, a))];
  let i, o = Number.NEGATIVE_INFINITY;
  for (const a of r) {
    if (!a || !Number.isFinite(a.x) || !Number.isFinite(a.y)) continue;
    const s = I$(a, t);
    if (s >= w$) return a;
    s > o && (i = a, o = s);
  }
  return i;
}, "chooseBadgePosition"), m0 = /* @__PURE__ */ p((e, t) => ({
  ...e,
  halfWidth: t,
  halfHeight: t
}), "square"), P$ = /* @__PURE__ */ p((e) => {
  const t = f0.exec(e.getAttribute("transform") ?? "");
  return t ? {
    x: Number(t[1]),
    y: Number(t[2])
  } : {
    x: 0,
    y: 0
  };
}, "translationOf"), Uh = /* @__PURE__ */ p((e) => {
  const t = {
    x: 0,
    y: 0
  };
  for (let r = e; r && r.localName !== "svg"; r = r.parentElement) {
    const { x: i, y: o } = P$(r);
    t.x += i, t.y += o;
  }
  return t;
}, "offsetInSvg"), z$ = /* @__PURE__ */ p((e, t) => {
  if (!f0.test(e.getAttribute("transform") ?? "")) return;
  const r = Uh(e), i = r.x - t.x, o = r.y - t.y, a = e.getBBox?.();
  if (a)
    return {
      x: i + a.x + a.width / 2,
      y: o + a.y + a.height / 2,
      halfWidth: a.width / 2,
      halfHeight: a.height / 2
    };
}, "boxedObstacle"), N$ = /* @__PURE__ */ p((e) => {
  try {
    const t = JSON.parse(atob(e.getAttribute("data-points") ?? ""));
    return Array.isArray(t) ? t : [];
  } catch {
    return [];
  }
}, "readPoints"), ju = /* @__PURE__ */ p((e, t) => {
  const r = Math.hypot(e.x - t.x, e.y - t.y);
  if (r === 0) return m0(e, zu);
  const i = {
    x: (e.x - t.x) / r,
    y: (e.y - t.y) / r
  }, o = zu / 2;
  return {
    x: e.x - i.x * o,
    y: e.y - i.y * o,
    halfWidth: Math.abs(i.x) * o + Math.abs(i.y) * Nu,
    halfHeight: Math.abs(i.y) * o + Math.abs(i.x) * Nu
  };
}, "arrowheadObstacle"), Hu = /* @__PURE__ */ p((e, t) => {
  const r = e.getAttribute(t);
  return !!r && r !== "none";
}, "hasMarker"), R$ = /* @__PURE__ */ p((e, t) => {
  const r = N$(e).filter((n) => Number.isFinite(n?.x) && Number.isFinite(n?.y));
  if (r.length === 0) return [];
  const i = Uh(e), o = /* @__PURE__ */ p((n) => ({
    x: n.x + i.x - t.x,
    y: n.y + i.y - t.y
  }), "toSvg"), a = r.length - 1, s = [];
  return Hu(e, "marker-start") && s.push(ju(o(r[0]), o(r[Math.min(1, a)]))), Hu(e, "marker-end") && s.push(ju(o(r[a]), o(r[Math.max(a - 1, 0)]))), s;
}, "arrowheadObstacles"), x0 = /* @__PURE__ */ p((e) => {
  const t = {
    x: 0,
    y: 0
  }, r = [...e?.querySelectorAll(".edgeLabel, .node") ?? []].map((o) => z$(o, t)).filter((o) => o !== void 0), i = [...e?.querySelectorAll('path[data-edge="true"]') ?? []].flatMap((o) => R$(o, t));
  return [...r, ...i];
}, "collectBadgeObstacles"), W$ = /* @__PURE__ */ p((e, t) => {
  if (!e.label || t.length === 0) return [];
  const { x: r, y: i } = Me.calcLabelPosition(t);
  return [{
    x: r,
    y: i,
    halfWidth: (e.width ?? 0) / 2,
    halfHeight: (e.height ?? 0) / 2
  }];
}, "edgeLabelObstacles"), j$ = /* @__PURE__ */ p((e) => {
  const t = e / 255;
  return t <= 0.03928 ? t / 12.92 : ((t + 0.055) / 1.055) ** 2.4;
}, "linearChannel"), Yu = /* @__PURE__ */ p((e) => {
  try {
    const [t, r, i] = [
      "r",
      "g",
      "b"
    ].map((o) => j$(x$(e, o)));
    return 0.2126 * t + 0.7152 * r + 0.0722 * i;
  } catch {
    return;
  }
}, "relativeLuminance"), H$ = /* @__PURE__ */ p((e, t) => {
  const r = Yu(e), i = Yu(t);
  return r === void 0 || i === void 0 ? 0 : (Math.max(r, i) + 0.05) / (Math.min(r, i) + 0.05);
}, "contrastRatio"), Y$ = /* @__PURE__ */ p((e, t) => {
  const r = [
    ...t.filter((i) => !!i),
    "#ffffff",
    "#000000"
  ].map((i) => ({
    color: i,
    ratio: H$(e, i)
  }));
  return (r.find(({ ratio: i }) => i >= T$) ?? r.reduce((i, o) => o.ratio > i.ratio ? o : i)).color;
}, "pickBadgeTextColor"), U$ = /* @__PURE__ */ p((e) => {
  const t = e?.replace(/^stroke:\s*/, "").trim();
  return t === "" ? void 0 : t;
}, "bareColor"), G$ = /* @__PURE__ */ p((e, t, r, i = x0(e.node()?.closest("svg"))) => {
  if (!Yh(t) || !t.showStepNumber) return;
  const o = Uh(e.node()), a = i.map((c) => ({
    ...c,
    x: c.x - o.x,
    y: c.y - o.y
  })), s = q$(O$(r.points, r.pathNode), [...a, ...W$(t, r.points)]);
  if (!s) return;
  const n = U$(r.color) ?? S$, h = e.append("g").attr("class", "edge-step-badge").attr("transform", `translate(${s.x},${s.y})`).attr("pointer-events", "none").attr("data-step", t.step);
  return h.append("circle").attr("r", kl).attr("fill", n), h.append("text").attr("text-anchor", "middle").attr("dominant-baseline", "central").attr("font-size", k$).attr("fill", Y$(n, r.textColors ?? [])).text(String(t.step)), m0({
    x: s.x + o.x,
    y: s.y + o.y
  }, kl);
}, "insertEdgeStepBadge"), Uu = /* @__PURE__ */ p((e, t, r) => {
  e.append("animateTransform").attr("attributeName", "transform").attr("type", "scale").attr("values", "1;1").attr("dur", `${r}s`).attr("begin", `${t}.begin`).attr("fill", "remove");
}, "showWhileStepPlays"), V$ = /* @__PURE__ */ p((e, t, r, i, o) => {
  if (!Yh(t) || !r) return;
  const { begin: a, dur: s, gap: n } = _$(t.step, t.stepCount ?? t.step, b$(t.stepDuration)), h = L$(`${i}-${t.id}-step`), c = `${F$(r)}scale(0)`, l = o?.replace(/^stroke:\s*/, "");
  Uu(e.append("path").attr("class", "edge-step-highlight").attr("aria-hidden", "true").attr("d", r).attr("fill", "none").attr("stroke", l ?? "currentColor").attr("stroke-width", B$).attr("stroke-linecap", "round").attr("stroke-opacity", $$).attr("pointer-events", "none").attr("transform", c).attr("data-step", t.step), h, s);
  const d = e.append("circle").attr("class", "edge-step-dot").attr("r", v$).attr("aria-hidden", "true").attr("transform", c).attr("data-step", t.step);
  l && d.attr("fill", l).attr("stroke", "none"), d.append("animateMotion").attr("id", h).attr("path", r).attr("dur", `${s}s`).attr("begin", `${a}s;${h}.end+${n}s`).attr("fill", "remove"), Uu(d, h, s), A$(e, i);
}, "insertEdgeStepDot"), ts = /* @__PURE__ */ new WeakMap(), X$ = /* @__PURE__ */ p((e) => {
  const t = e.querySelector(":scope > g.edge-step-badges");
  if (t) return t;
  const r = e.ownerDocument.createElementNS("http://www.w3.org/2000/svg", "g");
  return r.setAttribute("class", "edge-step-badges"), e.appendChild(r);
}, "badgeLayer"), Z$ = /* @__PURE__ */ p((e) => {
  const t = e ? ts.get(e) : void 0;
  if (!e || !t) return;
  ts.delete(e);
  const r = x0(e);
  for (const { elem: i, edge: o, options: a } of t) {
    const s = i.node()?.parentElement;
    if (!s) continue;
    const n = G$(Ot(X$(s)), o, a, r);
    n && r.push(n);
  }
}, "placeQueuedStepBadges"), Q$ = /* @__PURE__ */ p((e, t, r, i, o) => {
  V$(e, t, r, i, o.color);
  const a = e.node(), s = a?.ownerSVGElement ?? a;
  !s || !Yh(t) || !t.showStepNumber || ts.set(s, [...ts.get(s) ?? [], {
    elem: e,
    edge: t,
    options: o
  }]);
}, "insertEdgeStepMarks");
function C0(e) {
  return typeof e == "number" && Number.isFinite(e) && e >= 0 ? e : 5;
}
p(C0, "resolveEdgeCornerRadius");
var b0 = /* @__PURE__ */ p(({ cssCompiledStyles: e }) => Object.entries(e ?? {}).filter(([t]) => !Zg(t)).map(([, t]) => t), "edgeClassStyles"), k0 = /* @__PURE__ */ p((e) => e.animate === !0 || !!e.animation || b0(e).join(";").includes("animation"), "isAnimatedEdge"), K$ = /* @__PURE__ */ p((e) => e.look === "neo" && !k0(e), "drawsMarginMarkers"), J$ = /* @__PURE__ */ p((e, t, r, i, o, a = !1, s) => {
  t.arrowTypeStart && Gu(e, "start", t.arrowTypeStart, r, i, o, a, s), t.arrowTypeEnd && Gu(e, "end", t.arrowTypeEnd, r, i, o, a, s);
}, "addEdgeMarkers"), tv = {
  arrow_cross: {
    type: "cross",
    fill: !1
  },
  arrow_point: {
    type: "point",
    fill: !0
  },
  arrow_barb: {
    type: "barb",
    fill: !0
  },
  arrow_barb_neo: {
    type: "barb",
    fill: !0
  },
  arrow_circle: {
    type: "circle",
    fill: !1
  },
  arrow_open_head: {
    type: "openArrow",
    fill: !1
  },
  arrow_hollow_circle: {
    type: "hollowCircle",
    fill: !1
  },
  arrow_hierarchy: {
    type: "hierarchy",
    fill: !1
  },
  aggregation: {
    type: "aggregation",
    fill: !1
  },
  extension: {
    type: "extension",
    fill: !1
  },
  composition: {
    type: "composition",
    fill: !0
  },
  dependency: {
    type: "dependency",
    fill: !0
  },
  lollipop: {
    type: "lollipop",
    fill: !1
  },
  only_one: {
    type: "onlyOne",
    fill: !1
  },
  zero_or_one: {
    type: "zeroOrOne",
    fill: !1
  },
  one_or_more: {
    type: "oneOrMore",
    fill: !1
  },
  zero_or_more: {
    type: "zeroOrMore",
    fill: !1
  },
  requirement_arrow: {
    type: "requirement_arrow",
    fill: !1
  },
  requirement_contains: {
    type: "requirement_contains",
    fill: !1
  }
}, ev = [
  "cross",
  "point",
  "circle",
  "lollipop",
  "aggregation",
  "extension",
  "composition",
  "dependency",
  "barb"
], Gu = /* @__PURE__ */ p((e, t, r, i, o, a, s = !1, n) => {
  if (!r || r === "none") return;
  const h = tv[r], c = h && ev.includes(h.type);
  if (!h) {
    et.warn(`Unknown arrow type: ${r}`);
    return;
  }
  const l = `${o}_${a}-${h.type}${t === "start" ? "Start" : "End"}${s && c ? "-margin" : ""}`;
  if (n && n.trim() !== "") {
    const d = `${l}_${n.replace(/[^\dA-Za-z]/g, "_")}`;
    if (!document.getElementById(d)) {
      const u = document.getElementById(l);
      if (u) {
        const g = u.cloneNode(!0);
        g.id = d, g.querySelectorAll("path, circle, line").forEach((y) => {
          y.setAttribute("stroke", n), h.fill && y.setAttribute("fill", n);
        }), u.parentNode?.appendChild(g);
      }
    }
    e.attr(`marker-${t}`, `url(${i}#${d})`);
  } else e.attr(`marker-${t}`, `url(${i}#${l})`);
}, "addEdgeMarker"), Cr = 1e-6, rv = /* @__PURE__ */ p((e) => e && Number.isFinite(e.x) && Number.isFinite(e.y), "isFinitePoint"), w0 = /* @__PURE__ */ p((e, t) => Math.abs(e.x - t.x) <= Cr && Math.abs(e.y - t.y) <= Cr, "samePoint"), Fe = /* @__PURE__ */ p((e, t) => {
  (!e.length || !w0(e.at(-1), t)) && e.push(t);
}, "appendDistinctPoint"), Vu = /* @__PURE__ */ p((e, t, r) => {
  if (!e?.intersect) return;
  const i = Math.abs(t.x - r.x) <= Cr, o = Math.abs(t.y - r.y) <= Cr;
  if (!i && !o) return;
  const a = Math.sign(i ? t.y - r.y : t.x - r.x);
  if (!a) return;
  const s = i ? e.height : e.width, n = Math.abs(i ? t.y - r.y : t.x - r.x), h = Number.isFinite(e.width) && e.width > 0 && Number.isFinite(e.height) && e.height > 0 && Number.isFinite(s) && Number.isFinite(n), c = i ? {
    x: t.x,
    y: t.y + a * (s + n + 1)
  } : {
    x: t.x + a * (s + n + 1),
    y: t.y
  }, l = e.intersect(h ? cB(r, c) : r);
  if (!(!rv(l) || Number.isFinite(e.x) && Number.isFinite(e.y) && w0(l, {
    x: e.x,
    y: e.y
  })) && !(i && Math.abs(l.x - t.x) > Cr || o && Math.abs(l.y - t.y) > Cr) && !((i ? (l.y - t.y) * a : (l.x - t.x) * a) <= Cr))
    return {
      outline: l,
      elbow: i ? {
        x: l.x,
        y: r.y
      } : {
        x: r.x,
        y: l.y
      }
    };
}, "outlineEndpoint"), iv = /* @__PURE__ */ p((e, t, r) => {
  if (!Array.isArray(e) || e.length < 2) return e;
  const i = e[0], o = e[1], a = e[e.length - 2], s = e[e.length - 1], n = Vu(t, i, o), h = Vu(r, s, a);
  if (!n && !h) return e;
  const c = [];
  if (e.length === 2) {
    const l = n?.outline ?? i, d = h?.outline ?? s, u = Math.abs(i.x - s.x) <= Cr, g = Math.abs(i.y - s.y) <= Cr;
    if (!u && !g) return e;
    if (Fe(c, l), u) {
      const y = (l.y + d.y) / 2;
      Fe(c, {
        x: l.x,
        y
      }), Fe(c, {
        x: d.x,
        y
      });
    } else {
      const y = (l.x + d.x) / 2;
      Fe(c, {
        x: y,
        y: l.y
      }), Fe(c, {
        x: y,
        y: d.y
      });
    }
    return Fe(c, d), c;
  }
  n ? (Fe(c, n.outline), Fe(c, n.elbow)) : Fe(c, i);
  for (const l of e.slice(1, -1)) Fe(c, l);
  return h ? (Fe(c, h.elbow), Fe(c, h.outline)) : Fe(c, s), c;
}, "clipOrthogonalEndpointsToNodeOutlines");
function S0(e) {
  return Array.isArray(e) && e.length >= 2 && e.every((t) => t !== null && typeof t == "object" && (t.axis === "v" || t.axis === "h"));
}
p(S0, "isAxisTaggedRoute");
function T0(e, t) {
  return Math.max(0.25, Math.min(0.5, 4 * Math.abs(t) / (Math.abs(e) || 1)));
}
p(T0, "ease");
var ov = 6, av = 12, sv = 5, ga = 0.62;
function B0(e) {
  return e === "linear" || e === "step" || e === "stepBefore" || e === "stepAfter" || e === "rounded" ? e : "curved";
}
p(B0, "curveKind");
function wl(e) {
  return e ? se[e] ?? 0 : 0;
}
p(wl, "markerTrim");
function ee(e) {
  if (!Number.isFinite(e)) throw new RangeError(`Cannot write the number ${e} into SVG`);
  const t = Math.round(e * 100) / 100;
  return t === 0 ? "0" : String(t);
}
p(ee, "num");
var nv = (Pn = class {
  constructor() {
    this.d = "";
  }
  moveTo(e, t) {
    return this.d += "M" + ee(e) + "," + ee(t), this;
  }
  lineTo(e, t) {
    return this.d += "L" + ee(e) + "," + ee(t), this;
  }
  curveTo(e, t, r, i, o, a) {
    return this.d += "C" + ee(e) + "," + ee(t) + " " + ee(r) + "," + ee(i) + " " + ee(o) + "," + ee(a), this;
  }
  quadTo(e, t, r, i) {
    return this.d += "Q" + ee(e) + "," + ee(t) + " " + ee(r) + "," + ee(i), this;
  }
  arcTo(e, t, r, i, o, a, s) {
    return this.d += "A" + ee(e) + "," + ee(t) + " " + ee(r) + " " + (i ? "1" : "0") + "," + (o ? "1" : "0") + " " + ee(a) + "," + ee(s), this;
  }
  done() {
    return this.d;
  }
}, p(Pn, "PathBuilder"), Pn);
function Sl(e, t, r) {
  return e === "stepBefore" ? t : e === "stepAfter" ? r : (t + r) / 2;
}
p(Sl, "stepCorner");
function $0(e, t, r, i) {
  const o = t === "linear", a = t === "step" || t === "stepBefore" || t === "stepAfter", s = a || t === "rounded", n = [], h = [], c = [], l = /* @__PURE__ */ p((_, J, K, st) => Math.abs(_ - K) < 0.01 && Math.abs(J - st) < 0.01, "near");
  for (const _ of e) {
    const J = _.axis === "h" ? 1 : 0, K = n.length - 1;
    if (a && K >= 0 && Math.abs(_.x - n[K]) >= 0.01 && Math.abs(_.y - h[K]) >= 0.01) {
      const st = n[K], gt = h[K], yt = Sl(t, gt, _.y), Ct = Sl(t, st, _.x), nt = J === 0 ? [
        st,
        yt,
        _.x,
        yt
      ] : [
        Ct,
        gt,
        Ct,
        _.y
      ];
      for (let ft = 0; ft < 4; ft += 2)
        l(nt[ft], nt[ft + 1], st, gt) || l(nt[ft], nt[ft + 1], _.x, _.y) || (n.push(nt[ft]), h.push(nt[ft + 1]), c.push(J));
    }
    n.push(_.x), h.push(_.y), c.push(J);
  }
  let d = n.length - 1;
  const u = /* @__PURE__ */ p((_) => n[_], "X"), g = /* @__PURE__ */ p((_) => h[_], "Y"), y = /* @__PURE__ */ p((_) => Math.abs(u(_) - u(_ - 1)) < 0.01 || Math.abs(g(_) - g(_ - 1)) < 0.01, "aligned"), m = /* @__PURE__ */ p((_) => o || t === "rounded" || y(_), "straight"), x = /* @__PURE__ */ p((_, J, K) => {
    if (!m(Math.max(_, J))) return K === 0 ? [0, Math.sign(g(J) - g(_)) || 1] : [Math.sign(u(J) - u(_)) || 1, 0];
    const st = u(J) - u(_), gt = g(J) - g(_), yt = Math.hypot(st, gt) || 1;
    return [st / yt, gt / yt];
  }, "unit"), [C, w] = x(0, 1, c[1] ?? 0), [T, B] = x(d - 1, d, c[d] ?? 0), $ = u(0), F = g(0), M = u(d), L = g(d);
  n[0] = $ + C * r, h[0] = F + w * r, n[d] = M - T * i, h[d] = L - B * i;
  const W = /* @__PURE__ */ p((_) => Math.abs(u(_) - u(_ - 1)) + Math.abs(g(_) - g(_ - 1)), "length"), D = /* @__PURE__ */ p((_) => !o && _ > 0 && _ < d && y(_) && y(_ + 1) && W(_) >= 0.01 && W(_ + 1) >= 0.01 && Math.abs(u(_) - u(_ - 1)) < 0.01 != Math.abs(u(_ + 1) - u(_)) < 0.01, "turns"), Y = /* @__PURE__ */ p((_, J, K) => Math.abs(u(_) - u(_ - 1)) * Math.abs(J) + Math.abs(g(_) - g(_ - 1)) * Math.abs(K), "along"), j = /* @__PURE__ */ p((_) => Math.min(ov, _ / 4), "lead"), N = i > 0 && (!m(d) || D(d - 1)) ? j(Y(d, T, B)) : 0, G = r > 0 && (!m(1) || D(1)) ? j(Y(1, C, w)) : 0;
  N >= 1 && (n.splice(d, 0, u(d) - T * N), h.splice(d, 0, g(d) - B * N), c.splice(d, 0, c[d]), d++), G >= 1 && (n.splice(1, 0, u(0) + C * G), h.splice(1, 0, g(0) + w * G), c.splice(1, 0, c[1]), d++);
  const I = new nv().moveTo(u(0), g(0));
  let v = u(0), O = g(0);
  const rt = /* @__PURE__ */ p((_, J) => {
    l(_, J, v, O) || (I.lineTo(_, J), v = _, O = J);
  }, "lineTo");
  for (let _ = 1; _ <= d; _++) {
    const J = u(_), K = g(_);
    if (!m(_)) {
      const St = c[_] === 0, wt = St ? K - O : J - v, Et = Math.abs(wt) * T0(St ? J - v : K - O, wt), Dt = St ? 0 : Math.sign(wt) * Et, jt = St ? Math.sign(wt) * Et : 0;
      I.curveTo(v + Dt, O + jt, J - Dt, K - jt, J, K), v = J, O = K;
      continue;
    }
    if (!D(_)) {
      if (_ < d && y(_) && y(_ + 1) && (J - u(_ - 1)) * (u(_ + 1) - J) + (K - g(_ - 1)) * (g(_ + 1) - K) > 0) continue;
      rt(J, K);
      continue;
    }
    let st = D(_ - 1) ? W(_) / 2 : W(_), gt = D(_ + 1) ? W(_ + 1) / 2 : W(_ + 1);
    s && (st = gt = Math.min(t === "rounded" ? sv : av, st, gt));
    const [yt, Ct] = x(_ - 1, _, c[_]), [nt, ft] = x(_, _ + 1, c[_ + 1]);
    rt(J - yt * st, K - Ct * st), v = J + nt * gt, O = K + ft * gt, t === "rounded" ? I.arcTo(st, st, 0, !1, yt * ft - Ct * nt > 0, v, O) : s ? I.quadTo(J, K, v, O) : I.curveTo(J - yt * st * (1 - ga), K - Ct * st * (1 - ga), J + nt * gt * (1 - ga), K + ft * gt * (1 - ga), v, O);
  }
  return {
    d: I.done(),
    sx: $,
    sy: F,
    sdx: -C,
    sdy: -w,
    ex: M,
    ey: L,
    edx: T,
    edy: B
  };
}
p($0, "routePath");
var lv = /* @__PURE__ */ p((e) => typeof e == "string" ? e : It()?.flowchart?.curve, "resolveEdgeCurveType"), es = /* @__PURE__ */ new Map(), ue = /* @__PURE__ */ new Map(), mF = /* @__PURE__ */ p(() => {
  es.clear(), ue.clear();
}, "clear"), xF = /* @__PURE__ */ p((e) => !!(e.label || e.startLabelLeft || e.startLabelRight || e.endLabelLeft || e.endLabelRight), "hasEdgeLabel"), so = /* @__PURE__ */ p((e) => e ? typeof e == "string" ? e : e.reduce((t, r) => t + ";" + r, "") : "", "getLabelStyles"), hv = /* @__PURE__ */ p(async (e, t) => {
  const r = It();
  let i = le(r);
  const { labelStyles: o } = dt(t);
  t.labelStyle = o;
  const a = e.insert("g").attr("class", "edgeLabel"), s = a.insert("g").attr("class", "label").attr("data-id", t.id), n = t.labelType === "markdown", h = await Ee(e, t.label, {
    style: so(t.labelStyle),
    useHtmlLabels: i,
    addSvgBackground: !0,
    isNode: !1,
    markdown: n,
    width: void 0
  }, r);
  s.node().appendChild(h), et.info("abc82", t, t.labelType);
  let c, l;
  if (i) {
    const u = h.children[0], g = Ot(h);
    c = await hi.measure(() => u.getBoundingClientRect()), l = c, g.attr("width", c.width), g.attr("height", c.height);
  } else {
    const u = Ot(h).select("text").node();
    await hi.measure(() => {
      c = h.getBBox(), u && typeof u.getBBox == "function" ? l = u.getBBox() : l = c;
    });
  }
  s.attr("transform", ao(l, i)), es.set(t.id, a), t.width = c.width, t.height = c.height;
  let d;
  if (t.startLabelLeft) {
    const u = e.insert("g").attr("class", "edgeTerminals"), g = u.insert("g").attr("class", "inner"), y = await wr(g, t.startLabelLeft, so(t.labelStyle) || "", !1, !1);
    d = y;
    let m = y.getBBox();
    if (i) {
      const x = y.children[0], C = Ot(y);
      m = x.getBoundingClientRect(), C.attr("width", m.width), C.attr("height", m.height);
    }
    g.attr("transform", ao(m, i)), ue.get(t.id) || ue.set(t.id, {}), ue.get(t.id).startLeft = u, xo(d, t.startLabelLeft, m), mo(t, "startLeft", m);
  }
  if (t.startLabelRight) {
    const u = e.insert("g").attr("class", "edgeTerminals"), g = u.insert("g").attr("class", "inner"), y = await wr(g, t.startLabelRight, so(t.labelStyle) || "", !1, !1);
    d = y;
    let m = y.getBBox();
    if (i) {
      const x = y.children[0], C = Ot(y);
      m = x.getBoundingClientRect(), C.attr("width", m.width), C.attr("height", m.height);
    }
    g.attr("transform", ao(m, i)), ue.get(t.id) || ue.set(t.id, {}), ue.get(t.id).startRight = u, xo(d, t.startLabelRight, m), mo(t, "startRight", m);
  }
  if (t.endLabelLeft) {
    const u = e.insert("g").attr("class", "edgeTerminals"), g = u.insert("g").attr("class", "inner"), y = await wr(g, t.endLabelLeft, so(t.labelStyle) || "", !1, !1);
    d = y;
    let m = y.getBBox();
    if (i) {
      const x = y.children[0], C = Ot(y);
      m = x.getBoundingClientRect(), C.attr("width", m.width), C.attr("height", m.height);
    }
    g.attr("transform", ao(m, i)), ue.get(t.id) || ue.set(t.id, {}), ue.get(t.id).endLeft = u, xo(d, t.endLabelLeft, m), mo(t, "endLeft", m);
  }
  if (t.endLabelRight) {
    const u = e.insert("g").attr("class", "edgeTerminals"), g = u.insert("g").attr("class", "inner"), y = await wr(g, t.endLabelRight, so(t.labelStyle) || "", !1, !1);
    d = y;
    let m = y.getBBox();
    if (i) {
      const x = y.children[0], C = Ot(y);
      m = x.getBoundingClientRect(), C.attr("width", m.width), C.attr("height", m.height);
    }
    g.attr("transform", ao(m, i)), ue.get(t.id) || ue.set(t.id, {}), ue.get(t.id).endRight = u, xo(d, t.endLabelRight, m), mo(t, "endRight", m);
  }
  return h;
}, "insertEdgeLabel");
function mo(e, t, r) {
  e.terminalLabelSizes ?? (e.terminalLabelSizes = {}), e.terminalLabelSizes[t] = {
    width: r.width,
    height: r.height
  };
}
p(mo, "recordTerminalLabelSize");
function xo(e, t, r) {
  le(It()) && e && (e.style.width = Math.max(t.length * 9, r.width) + "px", e.style.height = r.height + "px");
}
p(xo, "setTerminalWidth");
var cv = /* @__PURE__ */ p((e, t) => {
  let r = e.x, i = e.y;
  if (t?.updatedPath) {
    const o = Me.calcLabelPosition(t.updatedPath);
    if (t.originalPath) {
      const a = Me.calcLabelPosition(t.originalPath);
      r = e.x + (o.x - a.x), i = e.y + (o.y - a.y);
    } else
      r = o.x, i = o.y;
  }
  return {
    x: r,
    y: i
  };
}, "resolveEdgeLabelPosition"), dv = /* @__PURE__ */ p((e, t) => {
  et.debug("Moving label abc88 ", e.id, e.label, es.get(e.id), t);
  const r = It(), { subGraphTitleTotalMargin: i } = Uo(r);
  if (e.label) {
    const a = es.get(e.id), { x: s, y: n } = cv(e, t);
    et.debug("Moving label " + e.label + " from (", e.x, ",", e.y, ") to (", s, ",", n, ") abc88"), a.attr("transform", `translate(${s}, ${n + i / 2})`);
  }
  const o = t.updatedPath ? t.updatedPath : t.originalPath;
  if (e.startLabelLeft) {
    const a = ue.get(e.id).startLeft;
    let s = e.x, n = e.y;
    if (o) {
      const h = Me.calcTerminalLabelPosition(e.arrowTypeStart ? 10 : 0, "start_left", o);
      s = h.x, n = h.y;
    }
    a.attr("transform", `translate(${s}, ${n})`);
  }
  if (e.startLabelRight) {
    const a = ue.get(e.id).startRight;
    let s = e.x, n = e.y;
    if (o) {
      const h = Me.calcTerminalLabelPosition(e.arrowTypeStart ? 10 : 0, "start_right", o);
      s = h.x, n = h.y;
    }
    a.attr("transform", `translate(${s}, ${n})`);
  }
  if (e.endLabelLeft) {
    const a = ue.get(e.id).endLeft;
    let s = e.x, n = e.y;
    if (o) {
      const h = Me.calcTerminalLabelPosition(e.arrowTypeEnd ? 10 : 0, "end_left", o);
      s = h.x, n = h.y;
    }
    a.attr("transform", `translate(${s}, ${n})`);
  }
  if (e.endLabelRight) {
    const a = ue.get(e.id).endRight;
    let s = e.x, n = e.y;
    if (o) {
      const h = Me.calcTerminalLabelPosition(e.arrowTypeEnd ? 10 : 0, "end_right", o);
      s = h.x, n = h.y;
    }
    a.attr("transform", `translate(${s}, ${n})`);
  }
}, "positionEdgeLabel"), Di = 0.5, Sr = /* @__PURE__ */ p((e, t) => Math.abs(e.x - t.x) < Di, "sharesColumn"), Tr = /* @__PURE__ */ p((e, t) => Math.abs(e.y - t.y) < Di, "sharesRow"), v0 = /* @__PURE__ */ p((e, t) => Sr(e, t) && Tr(e, t), "coincides");
function _0(e, t, r) {
  return Sr(e, t) && !Tr(e, t) ? Sr(r, t) : Tr(e, t) && !Sr(e, t) ? Tr(r, t) : Sr(r, t) || Tr(r, t);
}
p(_0, "keepsArrivalAxis");
function L0(e, t, r) {
  return v0(e, t) ? {
    heading: t,
    from: r
  } : {
    heading: e,
    from: t
  };
}
p(L0, "arrivalSegment");
function F0({ heading: e, from: t }, r, i) {
  return (e.x - t.x) * (i.x - r.x) + (e.y - t.y) * (i.y - r.y) < 0;
}
p(F0, "runsAgainstHeading");
function M0({ heading: e, from: t }, r, i) {
  return Tr(e, t) && !Sr(e, t) ? {
    x: i.x,
    y: r.y
  } : Sr(e, t) && !Tr(e, t) ? {
    x: r.x,
    y: i.y
  } : i;
}
p(M0, "snapToArrivalAxis");
function A0(e, t, r, i) {
  if ((Sr(e, t) || Tr(e, t)) && !_0(e, t, i)) return e;
  const o = L0(e, t, r);
  return F0(o, t, i) ? t : M0(o, t, i);
}
p(A0, "dockFinalPoint");
function E0(e) {
  const t = Object.hasOwn(se, e) ? se[e] : 0;
  return Number.isFinite(t) ? t : 0;
}
p(E0, "markerPullBack");
function O0({ originalLast: e, lastInner: t, newLast: r, minLength: i }) {
  const o = !v0(e, t), a = Math.hypot(r.x - t.x, r.y - t.y);
  return a >= Math.max(Di, i) ? r : o && a >= Di ? e : void 0;
}
p(O0, "finalDockPoint");
var uv = /* @__PURE__ */ p((e, t) => {
  if (!e?.isLabelEdge || !e?.id?.endsWith("-to-label") || !Array.isArray(t) || t.length !== 2) return t;
  const [r, i] = t, o = Math.abs(i.x - r.x), a = Math.abs(i.y - r.y);
  return o < 1e-3 || a < 1e-3 ? t : a >= o ? [
    r,
    {
      x: r.x,
      y: i.y
    },
    i
  ] : [
    r,
    {
      x: i.x,
      y: r.y
    },
    i
  ];
}, "orthogonalizeToLabelClippedPoints"), pv = /* @__PURE__ */ p((e, t) => {
  const r = e.x, i = e.y, o = Math.abs(t.x - r), a = Math.abs(t.y - i), s = e.width / 2, n = e.height / 2;
  return o >= s || a >= n;
}, "outsideNode"), gv = /* @__PURE__ */ p((e, t, r) => {
  et.debug(`intersection calc abc89:
  outsidePoint: ${JSON.stringify(t)}
  insidePoint : ${JSON.stringify(r)}
  node        : x:${e.x} y:${e.y} w:${e.width} h:${e.height}`);
  const i = e.x, o = e.y, a = Math.abs(i - r.x), s = e.width / 2;
  let n = r.x < t.x ? s - a : s + a;
  const h = e.height / 2, c = Math.abs(t.y - r.y), l = Math.abs(t.x - r.x);
  if (Math.abs(o - t.y) * s > Math.abs(i - t.x) * h) {
    let d = r.y < t.y ? t.y - h - o : o - h - t.y;
    n = l * d / c;
    const u = {
      x: r.x < t.x ? r.x + n : r.x - l + n,
      y: r.y < t.y ? r.y + c - d : r.y - c + d
    };
    return n === 0 && (u.x = t.x, u.y = t.y), l === 0 && (u.x = t.x), c === 0 && (u.y = t.y), et.debug(`abc89 top/bottom calc, Q ${c}, q ${d}, R ${l}, r ${n}`, u), u;
  } else {
    r.x < t.x ? n = t.x - s - i : n = i - s - t.x;
    let d = c * n / l, u = r.x < t.x ? r.x + l - n : r.x - l + n, g = r.y < t.y ? r.y + d : r.y - d;
    return et.debug(`sides calc abc89, Q ${c}, q ${d}, R ${l}, r ${n}`, {
      _x: u,
      _y: g
    }), n === 0 && (u = t.x, g = t.y), l === 0 && (u = t.x), c === 0 && (g = t.y), {
      x: u,
      y: g
    };
  }
}, "intersection"), Xu = /* @__PURE__ */ p((e, t) => {
  et.warn("abc88 cutPathAtIntersect", e, t);
  let r = [], i = e[0], o = !1;
  return e.forEach((a) => {
    if (et.info("abc88 checking point", a, t), !pv(t, a) && !o) {
      const s = gv(t, i, a);
      et.debug("abc88 inside", a, i, s), et.debug("abc88 intersection", s, t);
      let n = !1;
      r.forEach((h) => {
        n = n || h.x === s.x && h.y === s.y;
      }), r.some((h) => h.x === s.x && h.y === s.y) ? et.warn("abc88 no intersect", s, r) : r.push(s), o = !0;
    } else
      et.warn("abc88 outside", a, i), i = a, o || r.push(a);
  }), et.debug("returning points", r), r;
}, "cutPathAtIntersect");
function I0(e) {
  const t = [], r = [];
  for (let i = 1; i < e.length - 1; i++) {
    const o = e[i - 1], a = e[i], s = e[i + 1];
    (o.x === a.x && a.y === s.y && Math.abs(a.x - s.x) > 5 && Math.abs(a.y - o.y) > 5 || o.y === a.y && a.x === s.x && Math.abs(a.x - o.x) > 5 && Math.abs(a.y - s.y) > 5) && (t.push(a), r.push(i));
  }
  return {
    cornerPoints: t,
    cornerPointPositions: r
  };
}
p(I0, "extractCornerPoints");
var Zu = /* @__PURE__ */ p(function(e, t, r) {
  const i = t.x - e.x, o = t.y - e.y, a = r / Math.sqrt(i * i + o * o);
  return {
    x: t.x - a * i,
    y: t.y - a * o
  };
}, "findAdjacentPoint"), fv = /* @__PURE__ */ p(function(e) {
  const { cornerPointPositions: t } = I0(e), r = [];
  for (let i = 0; i < e.length; i++) if (t.includes(i)) {
    const o = e[i - 1], a = e[i + 1], s = e[i], n = Zu(o, s, 5), h = Zu(a, s, 5), c = h.x - n.x, l = h.y - n.y;
    r.push(n);
    const d = Math.sqrt(2) * 2;
    let u = {
      x: s.x,
      y: s.y
    };
    if (Math.abs(a.x - o.x) > 10 && Math.abs(a.y - o.y) >= 10) {
      et.debug("Corner point fixing", Math.abs(a.x - o.x), Math.abs(a.y - o.y));
      const g = 5;
      s.x === n.x ? u = {
        x: c < 0 ? n.x - g + d : n.x + g - d,
        y: l < 0 ? n.y - d : n.y + d
      } : u = {
        x: c < 0 ? n.x - d : n.x + d,
        y: l < 0 ? n.y - g + d : n.y + g - d
      };
    } else et.debug("Corner point skipping fixing", Math.abs(a.x - o.x), Math.abs(a.y - o.y));
    r.push(u, h);
  } else r.push(e[i]);
  return r;
}, "fixCorners"), yv = /* @__PURE__ */ p((e, t, r) => {
  const i = e - t - r, o = 2, a = 2, s = Math.floor(i / 4);
  return `0 ${t} ${Array(Number.isFinite(s) ? Math.max(0, s) : 0).fill(`${o} ${a}`).join(" ")} ${r}`;
}, "generateDashArray"), mv = /* @__PURE__ */ p(function(e, t, r, i, o, a, s, n = !1, h = void 0) {
  if (!s) throw new Error(`insertEdge: missing diagramId for edge "${t.id}" — edge IDs require a diagram prefix for uniqueness`);
  const { handDrawnSeed: c, layout: l } = It(), d = h ?? l;
  let u = t.points, g = !1;
  const y = o;
  var m = a;
  const x = b0(t), C = S0(u);
  if (!C && t.portClipping === "outline-orthogonal" && !n) u = iv(u, y, m);
  else if (!C && d === "swimlane") {
    if (!n && m.intersect && y.intersect && Array.isArray(u) && u.length >= 2)
      if (u.length === 2) {
        const [K, st] = u;
        u = Sr(K, st) || Tr(K, st) ? [y.intersect(K), m.intersect(st)] : [y.intersect(st), m.intersect(K)];
      } else {
        const K = u.slice(1, -1), st = K[0], gt = K[K.length - 1], yt = y.intersect(st), Ct = u[u.length - 1], nt = m.intersect(gt), ft = O0({
          originalLast: Ct,
          lastInner: gt,
          newLast: A0(Ct, gt, K.at(-2) ?? u[0], nt),
          minLength: E0(t.arrowTypeEnd)
        }), St = Math.abs(yt.x - st.x) < Di && Math.abs(yt.y - st.y) < Di ? [] : [yt], wt = ft ? [ft] : [];
        u = [
          ...St,
          ...K,
          ...wt
        ];
      }
    u = uv(t, u);
  } else !C && m.intersect && y.intersect && !n && (u = u.slice(1, t.points.length - 1), u.unshift(y.intersect(u[0])), u.push(m.intersect(u[u.length - 1])));
  const w = btoa(JSON.stringify(u));
  t.toCluster && !C && (et.info("to cluster abc88", r.get(t.toCluster)), u = Xu(t.points, r.get(t.toCluster).node), g = !0), t.fromCluster && !C && (et.debug("from cluster abc88", r.get(t.fromCluster), JSON.stringify(u, null, 2)), u = Xu(u.reverse(), r.get(t.fromCluster).node).reverse(), g = !0);
  let T = u.filter((K) => !Number.isNaN(K.y));
  const B = lv(t.curve);
  B !== "rounded" && !C && !t.skipCornerFix && (T = fv(T));
  let $ = So;
  switch (B) {
    case "linear":
      $ = So;
      break;
    case "basis":
      $ = el;
      break;
    case "cardinal":
      $ = cf;
      break;
    case "bumpX":
      $ = af;
      break;
    case "bumpY":
      $ = sf;
      break;
    case "catmullRom":
      $ = uf;
      break;
    case "monotoneX":
      $ = xf;
      break;
    case "monotoneY":
      $ = Cf;
      break;
    case "natural":
      $ = kf;
      break;
    case "step":
      $ = wf;
      break;
    case "stepAfter":
      $ = Tf;
      break;
    case "stepBefore":
      $ = Sf;
      break;
    case "rounded":
      $ = So;
      break;
    default:
      $ = el;
  }
  const { x: F, y: M } = C$(t), L = m$().x(F).y(M).curve($);
  let W;
  switch (t.thickness) {
    case "normal":
      W = "edge-thickness-normal";
      break;
    case "thick":
      W = "edge-thickness-thick";
      break;
    case "invisible":
      W = "edge-thickness-invisible";
      break;
    default:
      W = "edge-thickness-normal";
  }
  switch (t.pattern) {
    case "solid":
      W += " edge-pattern-solid";
      break;
    case "dotted":
      W += " edge-pattern-dotted";
      break;
    case "dashed":
      W += " edge-pattern-dashed";
      break;
    default:
      W += " edge-pattern-solid";
  }
  let D, Y = C ? $0(T, B0(B), wl(t.arrowTypeStart), wl(t.arrowTypeEnd)).d : B === "rounded" ? D0(q0(T, t), C0(t.cornerRadius)) : L(T);
  const j = Array.isArray(t.style) ? t.style : [t.style];
  let N = j.find((K) => K?.startsWith("stroke:")), G = "";
  t.animate && (G = "edge-animation-fast"), t.animation && (G = "edge-animation-" + t.animation);
  let I = !1;
  if (t.look === "handDrawn") {
    const K = ut.svg(e);
    Object.assign([], T);
    const st = K.path(Y, {
      roughness: 0.3,
      seed: c
    });
    W += " transition", D = Ot(st).select("path").attr("id", `${s}-${t.id}`).attr("class", " " + W + (t.classes ? " " + t.classes : "") + (G ? " " + G : "")).attr("style", j ? j.reduce((yt, Ct) => yt + ";" + Ct, "") : "");
    let gt = D.attr("d");
    D.attr("d", gt), e.node().appendChild(D.node());
  } else {
    const K = x.join(";"), st = j ? j.reduce((St, wt) => St + wt + ";", "") : "", gt = (K ? K + ";" + st + ";" : st) + ";" + (j ? j.reduce((St, wt) => St + ";" + wt, "") : "");
    D = e.append("path").attr("d", Y).attr("id", `${s}-${t.id}`).attr("class", " " + W + (t.classes ? " " + t.classes : "") + (G ? " " + G : "")).attr("style", gt), N = gt.match(/stroke:([^;]+)/)?.[1], I = k0(t);
    const yt = D.node(), Ct = typeof yt.getTotalLength == "function" ? yt.getTotalLength() : 0, nt = qu[t.arrowTypeStart] || 0, ft = qu[t.arrowTypeEnd] || 0;
    if (t.look === "neo" && !I) {
      const St = `stroke-dasharray: ${t.pattern === "dotted" || t.pattern === "dashed" ? yv(Ct, nt, ft) : `0 ${nt} ${Ct - nt - ft} ${ft}`}; stroke-dashoffset: 0;`;
      D.attr("style", St + D.attr("style"));
    }
  }
  if (D.attr("data-edge", !0), D.attr("data-et", "edge"), D.attr("data-id", t.id), D.attr("data-points", w), D.attr("data-look", ae(t.look)), t.step !== void 0) {
    const { themeVariables: K } = It(), st = N ?? K?.lineColor;
    Q$(e, t, Y, s, {
      points: T,
      pathNode: D.node(),
      color: st,
      textColors: [K?.background, K?.primaryTextColor]
    });
  }
  t.showPoints && T.forEach((K) => {
    e.append("circle").style("stroke", "red").style("fill", "red").attr("r", 1).attr("cx", K.x).attr("cy", K.y);
  });
  let v = "";
  (It().flowchart.arrowMarkerAbsolute || It().state.arrowMarkerAbsolute) && (v = window.location.protocol + "//" + window.location.host + window.location.pathname + window.location.search, v = v.replace(/\(/g, "\\(").replace(/\)/g, "\\)")), et.info("arrowTypeStart", t.arrowTypeStart), et.info("arrowTypeEnd", t.arrowTypeEnd);
  const O = K$(t);
  J$(D, t, v, s, i, O, N);
  const rt = Math.floor(u.length / 2), _ = u[rt];
  Me.isLabelCoordinateInPath(_, D.attr("d")) || (g = !0);
  let J = {};
  return g && (J.updatedPath = u), J.originalPath = t.points, J;
}, "insertEdge");
function D0(e, t) {
  if (e.length < 2) return "";
  let r = "";
  const i = e.length, o = 1e-5;
  for (let a = 0; a < i; a++) {
    const s = e[a], n = e[a - 1], h = e[a + 1];
    if (a === 0) r += `M${s.x},${s.y}`;
    else if (a === i - 1) r += `L${s.x},${s.y}`;
    else {
      const c = s.x - n.x, l = s.y - n.y, d = h.x - s.x, u = h.y - s.y, g = Math.hypot(c, l), y = Math.hypot(d, u);
      if (g < o || y < o) {
        r += `L${s.x},${s.y}`;
        continue;
      }
      const m = c / g, x = l / g, C = d / y, w = u / y, T = m * C + x * w, B = Math.acos(Math.max(-1, Math.min(1, T)));
      if (B < o || Math.abs(Math.PI - B) < o) {
        r += `L${s.x},${s.y}`;
        continue;
      }
      const $ = Math.min(t / Math.sin(B / 2), g / 2, y / 2), F = s.x - m * $, M = s.y - x * $, L = s.x + C * $, W = s.y + w * $;
      r += `L${F},${M}`, r += `Q${s.x},${s.y} ${L},${W}`;
    }
  }
  return r;
}
p(D0, "generateRoundedPath");
function Tl(e, t) {
  if (!e || !t) return {
    angle: 0,
    deltaX: 0,
    deltaY: 0
  };
  const r = t.x - e.x, i = t.y - e.y;
  return {
    angle: Math.atan2(i, r),
    deltaX: r,
    deltaY: i
  };
}
p(Tl, "calculateDeltaAndAngle");
function q0(e, t) {
  const r = e.map((o) => ({ ...o }));
  if (e.length >= 2 && se[t.arrowTypeStart]) {
    const o = se[t.arrowTypeStart], a = e[0], { angle: s } = Tl(a, e[1]), n = o * Math.cos(s), h = o * Math.sin(s);
    r[0].x = a.x + n, r[0].y = a.y + h;
  }
  const i = e.length;
  if (i >= 2 && se[t.arrowTypeEnd]) {
    const o = se[t.arrowTypeEnd], a = e[i - 1], { angle: s } = Tl(e[i - 2], a), n = o * Math.cos(s), h = o * Math.sin(s);
    r[i - 1].x = a.x - n, r[i - 1].y = a.y - h;
  }
  return r;
}
p(q0, "applyMarkerOffsetsToPoints");
var xv = /* @__PURE__ */ p((e, t, r, i) => {
  t.forEach((o) => {
    Cv[o](e, r, i);
  });
}, "insertMarkers"), Cv = {
  extension: /* @__PURE__ */ p((e, t, r) => {
    et.trace("Making markers for ", r), e.append("defs").append("marker").attr("id", r + "_" + t + "-extensionStart").attr("class", "marker extension " + t).attr("refX", 18).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 1,7 L18,13 V 1 Z"), e.append("defs").append("marker").attr("id", r + "_" + t + "-extensionEnd").attr("class", "marker extension " + t).attr("refX", 1).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 1,1 V 13 L18,7 Z"), e.append("marker").attr("id", r + "_" + t + "-extensionStart-margin").attr("class", "marker extension " + t).attr("refX", 18).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").attr("viewBox", "0 0 20 14").append("polygon").attr("points", "10,7 18,13 18,1").style("stroke-width", 2).style("stroke-dasharray", "0"), e.append("defs").append("marker").attr("id", r + "_" + t + "-extensionEnd-margin").attr("class", "marker extension " + t).attr("refX", 9).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").attr("viewBox", "0 0 20 14").append("polygon").attr("points", "10,1 10,13 18,7").style("stroke-width", 2).style("stroke-dasharray", "0");
  }, "extension"),
  composition: /* @__PURE__ */ p((e, t, r) => {
    e.append("defs").append("marker").attr("id", r + "_" + t + "-compositionStart").attr("class", "marker composition " + t).attr("refX", 18).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 18,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", r + "_" + t + "-compositionEnd").attr("class", "marker composition " + t).attr("refX", 1).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 18,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", r + "_" + t + "-compositionStart-margin").attr("class", "marker composition " + t).attr("refX", 15).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").style("stroke-width", 0).attr("viewBox", "0 0 15 15").attr("d", "M 18,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", r + "_" + t + "-compositionEnd-margin").attr("class", "marker composition " + t).attr("refX", 3.5).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").style("stroke-width", 0).attr("d", "M 18,7 L9,13 L1,7 L9,1 Z");
  }, "composition"),
  aggregation: /* @__PURE__ */ p((e, t, r) => {
    e.append("defs").append("marker").attr("id", r + "_" + t + "-aggregationStart").attr("class", "marker aggregation " + t).attr("refX", 18).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 18,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", r + "_" + t + "-aggregationEnd").attr("class", "marker aggregation " + t).attr("refX", 1).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 18,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", r + "_" + t + "-aggregationStart-margin").attr("class", "marker aggregation " + t).attr("refX", 15).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").style("stroke-width", 2).attr("d", "M 18,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", r + "_" + t + "-aggregationEnd-margin").attr("class", "marker aggregation " + t).attr("refX", 1).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").style("stroke-width", 2).attr("d", "M 18,7 L9,13 L1,7 L9,1 Z");
  }, "aggregation"),
  dependency: /* @__PURE__ */ p((e, t, r) => {
    e.append("defs").append("marker").attr("id", r + "_" + t + "-dependencyStart").attr("class", "marker dependency " + t).attr("refX", 6).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 5,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", r + "_" + t + "-dependencyEnd").attr("class", "marker dependency " + t).attr("refX", 13).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 18,7 L9,13 L14,7 L9,1 Z"), e.append("defs").append("marker").attr("id", r + "_" + t + "-dependencyStart-margin").attr("class", "marker dependency " + t).attr("refX", 4).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").style("stroke-width", 0).attr("d", "M 5,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", r + "_" + t + "-dependencyEnd-margin").attr("class", "marker dependency " + t).attr("refX", 16).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").style("stroke-width", 0).attr("d", "M 18,7 L9,13 L14,7 L9,1 Z");
  }, "dependency"),
  lollipop: /* @__PURE__ */ p((e, t, r) => {
    e.append("defs").append("marker").attr("id", r + "_" + t + "-lollipopStart").attr("class", "marker lollipop " + t).attr("refX", 13).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("circle").attr("fill", "transparent").attr("cx", 7).attr("cy", 7).attr("r", 6), e.append("defs").append("marker").attr("id", r + "_" + t + "-lollipopEnd").attr("class", "marker lollipop " + t).attr("refX", 1).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("circle").attr("fill", "transparent").attr("cx", 7).attr("cy", 7).attr("r", 6), e.append("defs").append("marker").attr("id", r + "_" + t + "-lollipopStart-margin").attr("class", "marker lollipop " + t).attr("refX", 13).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("circle").attr("fill", "transparent").attr("cx", 7).attr("cy", 7).attr("r", 6).attr("stroke-width", 2), e.append("defs").append("marker").attr("id", r + "_" + t + "-lollipopEnd-margin").attr("class", "marker lollipop " + t).attr("refX", 1).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("circle").attr("fill", "transparent").attr("cx", 7).attr("cy", 7).attr("r", 6).attr("stroke-width", 2);
  }, "lollipop"),
  point: /* @__PURE__ */ p((e, t, r) => {
    e.append("marker").attr("id", r + "_" + t + "-pointEnd").attr("class", "marker " + t).attr("viewBox", "0 0 10 10").attr("refX", 5).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 8).attr("markerHeight", 8).attr("orient", "auto").append("path").attr("d", "M 0 0 L 10 5 L 0 10 z").attr("class", "arrowMarkerPath").style("stroke-width", 1).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", r + "_" + t + "-pointStart").attr("class", "marker " + t).attr("viewBox", "0 0 10 10").attr("refX", 4.5).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 8).attr("markerHeight", 8).attr("orient", "auto").append("path").attr("d", "M 0 5 L 10 10 L 10 0 z").attr("class", "arrowMarkerPath").style("stroke-width", 1).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", r + "_" + t + "-pointEnd-margin").attr("class", "marker " + t).attr("viewBox", "0 0 11.5 14").attr("refX", 11.5).attr("refY", 7).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 10.5).attr("markerHeight", 14).attr("orient", "auto").append("path").attr("d", "M 0 0 L 11.5 7 L 0 14 z").attr("class", "arrowMarkerPath").style("stroke-width", 0).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", r + "_" + t + "-pointStart-margin").attr("class", "marker " + t).attr("viewBox", "0 0 11.5 14").attr("refX", 1).attr("refY", 7).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 11.5).attr("markerHeight", 14).attr("orient", "auto").append("polygon").attr("points", "0,7 11.5,14 11.5,0").attr("class", "arrowMarkerPath").style("stroke-width", 0).style("stroke-dasharray", "1,0");
  }, "point"),
  circle: /* @__PURE__ */ p((e, t, r) => {
    e.append("marker").attr("id", r + "_" + t + "-circleEnd").attr("class", "marker " + t).attr("viewBox", "0 0 10 10").attr("refX", 11).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 11).attr("markerHeight", 11).attr("orient", "auto").append("circle").attr("cx", "5").attr("cy", "5").attr("r", "5").attr("class", "arrowMarkerPath").style("stroke-width", 1).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", r + "_" + t + "-circleStart").attr("class", "marker " + t).attr("viewBox", "0 0 10 10").attr("refX", -1).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 11).attr("markerHeight", 11).attr("orient", "auto").append("circle").attr("cx", "5").attr("cy", "5").attr("r", "5").attr("class", "arrowMarkerPath").style("stroke-width", 1).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", r + "_" + t + "-circleEnd-margin").attr("class", "marker " + t).attr("viewBox", "0 0 10 10").attr("refY", 5).attr("refX", 12.25).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 14).attr("markerHeight", 14).attr("orient", "auto").append("circle").attr("cx", "5").attr("cy", "5").attr("r", "5").attr("class", "arrowMarkerPath").style("stroke-width", 0).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", r + "_" + t + "-circleStart-margin").attr("class", "marker " + t).attr("viewBox", "0 0 10 10").attr("refX", -2).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 14).attr("markerHeight", 14).attr("orient", "auto").append("circle").attr("cx", "5").attr("cy", "5").attr("r", "5").attr("class", "arrowMarkerPath").style("stroke-width", 0).style("stroke-dasharray", "1,0");
  }, "circle"),
  cross: /* @__PURE__ */ p((e, t, r) => {
    e.append("marker").attr("id", r + "_" + t + "-crossEnd").attr("class", "marker cross " + t).attr("viewBox", "0 0 11 11").attr("refX", 12).attr("refY", 5.2).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 11).attr("markerHeight", 11).attr("orient", "auto").append("path").attr("d", "M 1,1 l 9,9 M 10,1 l -9,9").attr("class", "arrowMarkerPath").style("stroke-width", 2).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", r + "_" + t + "-crossStart").attr("class", "marker cross " + t).attr("viewBox", "0 0 11 11").attr("refX", -1).attr("refY", 5.2).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 11).attr("markerHeight", 11).attr("orient", "auto").append("path").attr("d", "M 1,1 l 9,9 M 10,1 l -9,9").attr("class", "arrowMarkerPath").style("stroke-width", 2).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", r + "_" + t + "-crossEnd-margin").attr("class", "marker cross " + t).attr("viewBox", "0 0 15 15").attr("refX", 17.7).attr("refY", 7.5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 12).attr("markerHeight", 12).attr("orient", "auto").append("path").attr("d", "M 1,1 L 14,14 M 1,14 L 14,1").attr("class", "arrowMarkerPath").style("stroke-width", 2.5), e.append("marker").attr("id", r + "_" + t + "-crossStart-margin").attr("class", "marker cross " + t).attr("viewBox", "0 0 15 15").attr("refX", -3.5).attr("refY", 7.5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 12).attr("markerHeight", 12).attr("orient", "auto").append("path").attr("d", "M 1,1 L 14,14 M 1,14 L 14,1").attr("class", "arrowMarkerPath").style("stroke-width", 2.5).style("stroke-dasharray", "1,0");
  }, "cross"),
  barb: /* @__PURE__ */ p((e, t, r) => {
    e.append("defs").append("marker").attr("id", r + "_" + t + "-barbEnd").attr("refX", 19).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 14).attr("markerUnits", "userSpaceOnUse").attr("orient", "auto").append("path").attr("d", "M 19,7 L9,13 L14,7 L9,1 Z");
  }, "barb"),
  barbNeo: /* @__PURE__ */ p((e, t, r) => {
    const { themeVariables: i } = Xt(), { transitionColor: o } = i;
    e.append("defs").append("marker").attr("id", r + "_" + t + "-barbEnd").attr("refX", 19).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 14).attr("markerUnits", "strokeWidth").attr("orient", "auto").append("path").attr("d", "M 19,7 L11,14 L13,7 L11,0 Z"), e.append("defs").append("marker").attr("id", r + "_" + t + "-barbEnd-margin").attr("refX", 17).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 14).attr("markerUnits", "userSpaceOnUse").attr("orient", "auto").append("path").attr("d", "M 19,7 L11,14 L13,7 L11,0 Z").attr("fill", `${o}`);
  }, "barbNeo"),
  hierarchy: /* @__PURE__ */ p((e, t, r) => {
    e.append("marker").attr("id", r + "_" + t + "-hierarchyEnd").attr("class", "marker hierarchy " + t).attr("viewBox", "0 0 12 10").attr("refX", 10).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 12).attr("markerHeight", 10).attr("orient", "auto").append("path").attr("d", "M 0 0 L 6 5 L 0 10 M 4 0 L 10 5 L 4 10").attr("class", "arrowMarkerPath").style("stroke-width", 1).style("stroke-dasharray", "1,0").style("fill", "none"), e.append("marker").attr("id", r + "_" + t + "-hierarchyStart").attr("class", "marker hierarchy " + t).attr("viewBox", "0 0 12 10").attr("refX", 2).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 12).attr("markerHeight", 10).attr("orient", "auto").append("path").attr("d", "M 12 0 L 6 5 L 12 10 M 8 0 L 2 5 L 8 10").attr("class", "arrowMarkerPath").style("stroke-width", 1).style("stroke-dasharray", "1,0").style("fill", "none");
  }, "hierarchy"),
  only_one: /* @__PURE__ */ p((e, t, r) => {
    e.append("defs").append("marker").attr("id", r + "_" + t + "-onlyOneStart").attr("class", "marker onlyOne " + t).attr("refX", 0).attr("refY", 9).attr("markerWidth", 18).attr("markerHeight", 18).attr("orient", "auto").append("path").attr("d", "M9,0 L9,18 M15,0 L15,18"), e.append("defs").append("marker").attr("id", r + "_" + t + "-onlyOneEnd").attr("class", "marker onlyOne " + t).attr("refX", 18).attr("refY", 9).attr("markerWidth", 18).attr("markerHeight", 18).attr("orient", "auto").append("path").attr("d", "M3,0 L3,18 M9,0 L9,18");
  }, "only_one"),
  zero_or_one: /* @__PURE__ */ p((e, t, r) => {
    const i = e.append("defs").append("marker").attr("id", r + "_" + t + "-zeroOrOneStart").attr("class", "marker zeroOrOne " + t).attr("refX", 0).attr("refY", 9).attr("markerWidth", 30).attr("markerHeight", 18).attr("orient", "auto");
    i.append("circle").attr("fill", "white").attr("cx", 21).attr("cy", 9).attr("r", 6), i.append("path").attr("d", "M9,0 L9,18");
    const o = e.append("defs").append("marker").attr("id", r + "_" + t + "-zeroOrOneEnd").attr("class", "marker zeroOrOne " + t).attr("refX", 30).attr("refY", 9).attr("markerWidth", 30).attr("markerHeight", 18).attr("orient", "auto");
    o.append("circle").attr("fill", "white").attr("cx", 9).attr("cy", 9).attr("r", 6), o.append("path").attr("d", "M21,0 L21,18");
  }, "zero_or_one"),
  one_or_more: /* @__PURE__ */ p((e, t, r) => {
    e.append("defs").append("marker").attr("id", r + "_" + t + "-oneOrMoreStart").attr("class", "marker oneOrMore " + t).attr("refX", 18).attr("refY", 18).attr("markerWidth", 45).attr("markerHeight", 36).attr("orient", "auto").append("path").attr("d", "M0,18 Q 18,0 36,18 Q 18,36 0,18 M42,9 L42,27"), e.append("defs").append("marker").attr("id", r + "_" + t + "-oneOrMoreEnd").attr("class", "marker oneOrMore " + t).attr("refX", 27).attr("refY", 18).attr("markerWidth", 45).attr("markerHeight", 36).attr("orient", "auto").append("path").attr("d", "M3,9 L3,27 M9,18 Q27,0 45,18 Q27,36 9,18");
  }, "one_or_more"),
  zero_or_more: /* @__PURE__ */ p((e, t, r) => {
    const i = e.append("defs").append("marker").attr("id", r + "_" + t + "-zeroOrMoreStart").attr("class", "marker zeroOrMore " + t).attr("refX", 18).attr("refY", 18).attr("markerWidth", 57).attr("markerHeight", 36).attr("orient", "auto");
    i.append("circle").attr("fill", "white").attr("cx", 48).attr("cy", 18).attr("r", 6), i.append("path").attr("d", "M0,18 Q18,0 36,18 Q18,36 0,18");
    const o = e.append("defs").append("marker").attr("id", r + "_" + t + "-zeroOrMoreEnd").attr("class", "marker zeroOrMore " + t).attr("refX", 39).attr("refY", 18).attr("markerWidth", 57).attr("markerHeight", 36).attr("orient", "auto");
    o.append("circle").attr("fill", "white").attr("cx", 9).attr("cy", 18).attr("r", 6), o.append("path").attr("d", "M21,18 Q39,0 57,18 Q39,36 21,18");
  }, "zero_or_more"),
  only_one_neo: /* @__PURE__ */ p((e, t, r) => {
    const { themeVariables: i } = Xt(), { strokeWidth: o } = i;
    e.append("defs").append("marker").attr("id", r + "_" + t + "-onlyOneStart").attr("class", "marker onlyOne " + t).attr("refX", 0).attr("refY", 9).attr("markerWidth", 18).attr("markerHeight", 18).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M9,0 L9,18 M15,0 L15,18").attr("stroke-width", `${o}`), e.append("defs").append("marker").attr("id", r + "_" + t + "-onlyOneEnd").attr("class", "marker onlyOne " + t).attr("refX", 18).attr("refY", 9).attr("markerWidth", 18).attr("markerHeight", 18).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M3,0 L3,18 M9,0 L9,18").attr("stroke-width", `${o}`);
  }, "only_one_neo"),
  zero_or_one_neo: /* @__PURE__ */ p((e, t, r) => {
    const { themeVariables: i } = Xt(), { strokeWidth: o, mainBkg: a } = i, s = e.append("defs").append("marker").attr("id", r + "_" + t + "-zeroOrOneStart").attr("class", "marker zeroOrOne " + t).attr("refX", 0).attr("refY", 9).attr("markerWidth", 30).attr("markerHeight", 18).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse");
    s.append("circle").attr("fill", a ?? "white").attr("cx", 21).attr("cy", 9).attr("stroke-width", `${o}`).attr("r", 6), s.append("path").attr("d", "M9,0 L9,18").attr("stroke-width", `${o}`);
    const n = e.append("defs").append("marker").attr("id", r + "_" + t + "-zeroOrOneEnd").attr("class", "marker zeroOrOne " + t).attr("refX", 30).attr("refY", 9).attr("markerWidth", 30).attr("markerHeight", 18).attr("markerUnits", "userSpaceOnUse").attr("orient", "auto");
    n.append("circle").attr("fill", a ?? "white").attr("cx", 9).attr("cy", 9).attr("stroke-width", `${o}`).attr("r", 6), n.append("path").attr("d", "M21,0 L21,18").attr("stroke-width", `${o}`);
  }, "zero_or_one_neo"),
  one_or_more_neo: /* @__PURE__ */ p((e, t, r) => {
    const { themeVariables: i } = Xt(), { strokeWidth: o } = i;
    e.append("defs").append("marker").attr("id", r + "_" + t + "-oneOrMoreStart").attr("class", "marker oneOrMore " + t).attr("refX", 18).attr("refY", 18).attr("markerWidth", 45).attr("markerHeight", 36).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M0,18 Q 18,0 36,18 Q 18,36 0,18 M42,9 L42,27").attr("stroke-width", `${o}`), e.append("defs").append("marker").attr("id", r + "_" + t + "-oneOrMoreEnd").attr("class", "marker oneOrMore " + t).attr("refX", 27).attr("refY", 18).attr("markerWidth", 45).attr("markerHeight", 36).attr("markerUnits", "userSpaceOnUse").attr("orient", "auto").append("path").attr("d", "M3,9 L3,27 M9,18 Q27,0 45,18 Q27,36 9,18").attr("stroke-width", `${o}`);
  }, "one_or_more_neo"),
  zero_or_more_neo: /* @__PURE__ */ p((e, t, r) => {
    const { themeVariables: i } = Xt(), { strokeWidth: o, mainBkg: a } = i, s = e.append("defs").append("marker").attr("id", r + "_" + t + "-zeroOrMoreStart").attr("class", "marker zeroOrMore " + t).attr("refX", 18).attr("refY", 18).attr("markerWidth", 57).attr("markerHeight", 36).attr("markerUnits", "userSpaceOnUse").attr("orient", "auto");
    s.append("circle").attr("fill", a ?? "white").attr("cx", 45.5).attr("cy", 18).attr("r", 6).attr("stroke-width", `${o}`), s.append("path").attr("d", "M0,18 Q18,0 36,18 Q18,36 0,18").attr("stroke-width", `${o}`);
    const n = e.append("defs").append("marker").attr("id", r + "_" + t + "-zeroOrMoreEnd").attr("class", "marker zeroOrMore " + t).attr("refX", 39).attr("refY", 18).attr("markerWidth", 57).attr("markerHeight", 36).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse");
    n.append("circle").attr("fill", a ?? "white").attr("cx", 11).attr("cy", 18).attr("r", 6).attr("stroke-width", `${o}`), n.append("path").attr("d", "M21,18 Q39,0 57,18 Q39,36 21,18").attr("stroke-width", `${o}`);
  }, "zero_or_more_neo"),
  requirement_arrow: /* @__PURE__ */ p((e, t, r) => {
    e.append("defs").append("marker").attr("id", r + "_" + t + "-requirement_arrowEnd").attr("refX", 20).attr("refY", 10).attr("markerWidth", 20).attr("markerHeight", 20).attr("orient", "auto").append("path").attr("d", `M0,0
      L20,10
      M20,10
      L0,20`);
  }, "requirement_arrow"),
  requirement_contains: /* @__PURE__ */ p((e, t, r) => {
    const i = e.append("defs").append("marker").attr("id", r + "_" + t + "-requirement_containsStart").attr("refX", 0).attr("refY", 10).attr("markerWidth", 20).attr("markerHeight", 20).attr("orient", "auto").append("g");
    i.append("circle").attr("cx", 10).attr("cy", 10).attr("r", 9).attr("fill", "none"), i.append("line").attr("x1", 1).attr("x2", 19).attr("y1", 10).attr("y2", 10), i.append("line").attr("y1", 1).attr("y2", 19).attr("x1", 10).attr("x2", 10);
  }, "requirement_contains"),
  requirement_arrow_neo: /* @__PURE__ */ p((e, t, r) => {
    const { themeVariables: i } = Xt(), { strokeWidth: o } = i;
    e.append("defs").append("marker").attr("id", r + "_" + t + "-requirement_arrowEnd").attr("refX", 20).attr("refY", 10).attr("markerWidth", 20).attr("markerHeight", 20).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").attr("stroke-width", `${o}`).attr("viewBox", "0 0 25 20").append("path").attr("d", `M0,0
      L20,10
      M20,10
      L0,20`).attr("stroke-linejoin", "miter");
  }, "requirement_arrow_neo"),
  requirement_contains_neo: /* @__PURE__ */ p((e, t, r) => {
    const { themeVariables: i } = Xt(), { strokeWidth: o } = i, a = e.append("defs").append("marker").attr("id", r + "_" + t + "-requirement_containsStart").attr("refX", 0).attr("refY", 10).attr("markerWidth", 20).attr("markerHeight", 20).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("g");
    a.append("circle").attr("cx", 10).attr("cy", 10).attr("r", 9).attr("fill", "none"), a.append("line").attr("x1", 1).attr("x2", 19).attr("y1", 10).attr("y2", 10), a.append("line").attr("y1", 1).attr("y2", 19).attr("x1", 10).attr("x2", 10), a.selectAll("*").attr("stroke-width", `${o}`);
  }, "requirement_contains_neo"),
  openArrow: /* @__PURE__ */ p((e, t, r) => {
    e.append("marker").attr("id", r + "_" + t + "-openArrowEnd").attr("class", "marker openArrow " + t).attr("viewBox", "0 0 12 12").attr("refX", 11).attr("refY", 6).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 12).attr("markerHeight", 12).attr("orient", "auto").append("path").attr("d", "M 1 1 L 11 6 L 1 11").attr("class", "arrowMarkerPath").style("stroke-width", 1.4).style("stroke-linecap", "round").style("stroke-linejoin", "round").style("stroke-dasharray", "1,0").style("fill", "none"), e.append("marker").attr("id", r + "_" + t + "-openArrowStart").attr("class", "marker openArrow " + t).attr("viewBox", "0 0 12 12").attr("refX", 1).attr("refY", 6).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 12).attr("markerHeight", 12).attr("orient", "auto").append("path").attr("d", "M 11 1 L 1 6 L 11 11").attr("class", "arrowMarkerPath").style("stroke-width", 1.4).style("stroke-linecap", "round").style("stroke-linejoin", "round").style("stroke-dasharray", "1,0").style("fill", "none");
  }, "openArrow"),
  hollowCircle: /* @__PURE__ */ p((e, t, r) => {
    e.append("marker").attr("id", r + "_" + t + "-hollowCircleStart").attr("class", "marker hollowCircle " + t).attr("viewBox", "0 0 10 10").attr("refX", 0).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 10).attr("markerHeight", 10).attr("orient", "auto").append("circle").attr("cx", 5).attr("cy", 5).attr("r", 3.6).attr("class", "arrowMarkerPath").style("stroke-width", 1.4).style("stroke-dasharray", "1,0").style("fill", "none"), e.append("marker").attr("id", r + "_" + t + "-hollowCircleEnd").attr("class", "marker hollowCircle " + t).attr("viewBox", "0 0 10 10").attr("refX", 10).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 10).attr("markerHeight", 10).attr("orient", "auto").append("circle").attr("cx", 5).attr("cy", 5).attr("r", 3.6).attr("class", "arrowMarkerPath").style("stroke-width", 1.4).style("stroke-dasharray", "1,0").style("fill", "none");
  }, "hollowCircle")
}, bv = xv, kv = {
  common: Po,
  getConfig: Xt,
  insertCluster: h$,
  insertEdge: mv,
  insertEdgeLabel: hv,
  insertMarkers: bv,
  insertNode: d0,
  interpolateToCurve: bh,
  labelHelper: bt,
  log: et,
  positionEdgeLabel: dv
}, wv = [
  "elk.stress",
  "elk.force",
  "elk.mrtree",
  "elk.sporeOverlap",
  "elk.box",
  "elk.rectpacking"
], Eo = /* @__PURE__ */ Object.create(null), P0 = /* @__PURE__ */ p((e) => {
  for (const t of e) Eo[t.name] = t;
}, "registerLayoutLoaders"), Sv = /* @__PURE__ */ p(() => {
  const e = /* @__PURE__ */ p(async () => await import("./elk-O5DQBFGD-CbMeuDHO-bU3kRf-Z.js"), "loader");
  return [{
    name: "elk",
    loader: e,
    algorithm: "elk.layered"
  }, ...wv.map((t) => ({
    name: t,
    loader: e,
    algorithm: t
  }))];
}, "elkLayoutLoaders");
(/* @__PURE__ */ p(() => {
  P0([
    {
      name: "dagre",
      loader: /* @__PURE__ */ p(async () => await import("./dagre-KIHZ2IZ3-2fBNCJg0-qe9HPOiO.js"), "loader")
    },
    {
      name: "swimlane",
      loader: /* @__PURE__ */ p(async () => await import("./swimlanes-YQL5WMAO-YGTTS5KE-CZa_0tQF.js"), "loader")
    },
    {
      name: "grid",
      loader: /* @__PURE__ */ p(async () => await import("./grid-E2QIVN74-DmYdVTU--C7vYEksH.js"), "loader")
    },
    {
      name: "layered",
      loader: /* @__PURE__ */ p(async () => await import("./render-VIF2ZAQL-DmlbGvWD-DXT45Pbo.js"), "loader")
    },
    {
      name: "cose-bilkent",
      loader: /* @__PURE__ */ p(async () => await import("./cose-bilkent-JH36ORCC-DumdmATR-BiWOLJwb.js"), "loader")
    },
    ...Sv()
  ]);
}, "registerDefaultLayoutLoaders"))();
var CF = /* @__PURE__ */ p(async (e, t) => {
  if (!Object.hasOwn(Eo, e.layoutAlgorithm)) throw new Error(`Unknown layout algorithm: ${e.layoutAlgorithm}`);
  if (e.diagramId) for (const a of e.nodes) {
    const s = a.domId || a.id;
    a.domId = `${e.diagramId}-${s}`;
  }
  const r = Eo[e.layoutAlgorithm], i = await r.loader();
  Sw(t, e.config);
  const o = await i.render(e, t, kv, { algorithm: r.algorithm });
  return Z$(t.node()), o;
}, "render"), zn = "dagre", bF = /* @__PURE__ */ p((e = "", { fallback: t = zn } = {}) => {
  if (Object.hasOwn(Eo, e)) return e;
  for (const r of [t, zn]) if (Object.hasOwn(Eo, r))
    return et.warn(`Layout algorithm ${e} is not registered. Using ${r} as fallback.`), r;
  throw new Error(`Neither layout algorithm ${e}, ${t}, nor ${zn} is registered.`);
}, "getRegisteredLayoutAlgorithm");
function Tv(e) {
  const t = e?.constructor;
  return e === (typeof t == "function" ? t.prototype : Object.prototype);
}
function Qu(e) {
  if (e == null) return !0;
  if (Bf(e))
    return typeof e.splice != "function" && typeof e != "string" && !xh(e) && !ka(e) && !rl(e) ? !1 : e.length === 0;
  if (typeof e == "object") {
    if (e instanceof Map || e instanceof Set) return e.size === 0;
    const t = Object.keys(e);
    return Tv(e) ? t.filter((r) => r !== "constructor").length === 0 : t.length === 0;
  }
  return !0;
}
var Gh = "comm", z0 = "rule", N0 = "decl", Bv = "@import", $v = "@namespace", vv = "@keyframes", _v = "@layer", Lv = Math.abs, Bo = String.fromCharCode;
function R0(e) {
  return e.trim();
}
function Bl(e, t, r) {
  return e.replace(t, r);
}
function Ai(e, t) {
  return e.charCodeAt(t) | 0;
}
function qi(e, t, r) {
  return e.slice(t, r);
}
function ir(e) {
  return e.length;
}
function W0(e) {
  return e.length;
}
function fa(e, t) {
  return t.push(e), e;
}
var bs = 1, Pi = 1, j0 = 0, ze = 0, re = 0, ji = "";
function Vh(e, t, r, i, o, a, s, n) {
  return {
    value: e,
    root: t,
    parent: r,
    type: i,
    props: o,
    children: a,
    line: bs,
    column: Pi,
    length: s,
    return: "",
    siblings: n
  };
}
function Fv() {
  return re;
}
function Mv() {
  return re = ze > 0 ? Ai(ji, --ze) : 0, Pi--, re === 10 && (Pi = 1, bs--), re;
}
function Ye() {
  return re = ze < j0 ? Ai(ji, ze++) : 0, Pi++, re === 10 && (Pi = 1, bs++), re;
}
function zr() {
  return Ai(ji, ze);
}
function Ta() {
  return ze;
}
function ks(e, t) {
  return qi(ji, e, t);
}
function Oo(e) {
  switch (e) {
    case 0:
    case 9:
    case 10:
    case 13:
    case 32:
      return 5;
    case 33:
    case 43:
    case 44:
    case 47:
    case 62:
    case 64:
    case 126:
    case 59:
    case 123:
    case 125:
      return 4;
    case 58:
      return 3;
    case 34:
    case 39:
    case 40:
    case 91:
      return 2;
    case 41:
    case 93:
      return 1;
  }
  return 0;
}
function Av(e) {
  return bs = Pi = 1, j0 = ir(ji = e), ze = 0, [];
}
function Ev(e) {
  return ji = "", e;
}
function Nn(e) {
  return R0(ks(ze - 1, $l(e === 91 ? e + 2 : e === 40 ? e + 1 : e)));
}
function Ov(e) {
  for (; (re = zr()) && re < 33; ) Ye();
  return Oo(e) > 2 || Oo(re) > 3 ? "" : " ";
}
function Iv(e, t) {
  for (; --t && Ye() && !(re < 48 || re > 102 || re > 57 && re < 65 || re > 70 && re < 97); ) ;
  return ks(e, Ta() + (t < 6 && zr() == 32 && Ye() == 32));
}
function $l(e) {
  for (; Ye(); ) switch (re) {
    case e:
      return ze;
    case 34:
    case 39:
      e !== 34 && e !== 39 && $l(re);
      break;
    case 40:
      e === 41 && $l(e);
      break;
    case 92:
      Ye();
  }
  return ze;
}
function Dv(e, t) {
  for (; Ye() && e + re !== 57 && !(e + re === 84 && zr() === 47); ) ;
  return "/*" + ks(t, ze - 1) + "*" + Bo(e === 47 ? e : Ye());
}
function qv(e) {
  for (; !Oo(zr()); ) Ye();
  return ks(e, ze);
}
function Pv(e) {
  return Ev(Ba("", null, null, null, [""], e = Av(e), 0, [0], e));
}
function Ba(e, t, r, i, o, a, s, n, h) {
  for (var c = 0, l = 0, d = s, u = 0, g = 0, y = 0, m = 1, x = 1, C = 1, w = 0, T = 0, B = "", $ = o, F = a, M = i, L = B; x; ) switch (y = T, T = Ye()) {
    case 40:
      y != 108 && Ai(L, d - 1) == 58 ? (w++, L += "(") : L += Nn(T);
      break;
    case 41:
      w--, L += ")";
      break;
    case 34:
    case 39:
    case 91:
      L += Nn(T);
      break;
    case 9:
    case 10:
    case 13:
    case 32:
      if (w > 0) {
        L += Bo(T);
        break;
      }
      L += Ov(y);
      break;
    case 92:
      L += Iv(Ta() - 1, 7);
      continue;
    case 47:
      switch (zr()) {
        case 42:
        case 47:
          fa(zv(Dv(Ye(), Ta()), t, r, h), h), (Oo(y || 1) == 5 || Oo(zr() || 1) == 5) && ir(L) && qi(L, -1, void 0) !== " " && (L += " ");
          break;
        default:
          L += "/";
      }
      break;
    case 123 * m:
      n[c++] = ir(L) * C;
    case 125 * m:
    case 59:
    case 0:
      if (w > 0 && T) {
        L += Bo(T);
        break;
      }
      switch (T) {
        case 0:
        case 125:
          x = 0;
        case 59 + l:
          C == -1 && (L = Bl(L, /\f/g, "")), g > 0 && (ir(L) - d || m === 0) && fa(g > 32 ? Ju(L + ";", i, r, d - 1, h) : Ju(Bl(L, " ", "") + ";", i, r, d - 2, h), h);
          break;
        case 59:
          L += ";";
        default:
          if (fa(M = Ku(L, t, r, c, l, o, n, B, $ = [], F = [], d, a), a), T === 123) if (l === 0) Ba(L, t, M, M, $, a, d, n, F);
          else {
            switch (u) {
              case 99:
                if (Ai(L, 3) === 110) break;
              case 108:
                if (Ai(L, 2) === 97) break;
              default:
                l = 0;
              case 100:
              case 109:
              case 115:
            }
            l ? Ba(e, M, M, i && fa(Ku(e, M, M, 0, 0, o, n, B, o, $ = [], d, F), F), o, F, d, n, i ? $ : F) : Ba(L, M, M, M, [""], F, 0, n, F);
          }
      }
      c = l = g = 0, m = C = 1, B = L = "", d = s;
      break;
    case 58:
      d = 1 + ir(L), g = y;
    default:
      if (m < 1) {
        if (T == 123) --m;
        else if (T == 125 && m++ == 0 && Mv() == 125) continue;
      }
      switch (L += Bo(T), T * m) {
        case 38:
          C = l > 0 ? 1 : (L += "\f", -1);
          break;
        case 44:
          if (w > 0) break;
          n[c++] = (ir(L) - 1) * C, C = 1;
          break;
        case 64:
          zr() === 45 && (L += Nn(Ye())), u = zr(), l = d = ir(B = L += qv(Ta())), T++;
          break;
        case 45:
          y === 45 && ir(L) == 2 && (m = 0);
      }
  }
  return a;
}
function Ku(e, t, r, i, o, a, s, n, h, c, l, d) {
  for (var u = o - 1, g = o === 0 ? a : [""], y = W0(g), m = 0, x = 0, C = 0; m < i; ++m) for (var w = 0, T = qi(e, u + 1, u = Lv(x = s[m])), B = e; w < y; ++w) (B = R0(x > 0 ? g[w] + " " + T : Bl(T, /&\f/g, g[w]))) && (h[C++] = B);
  return Vh(e, t, r, o === 0 ? z0 : n, h, c, l, d);
}
function zv(e, t, r, i) {
  return Vh(e, t, r, Gh, Bo(Fv()), qi(e, 2, -2), 0, i);
}
function Ju(e, t, r, i, o) {
  return Vh(e, t, r, N0, qi(e, 0, i), qi(e, i + 1, -1), i, o);
}
function vl(e, t) {
  for (var r = "", i = 0; i < e.length; i++) r += t(e[i], i, e, t) || "";
  return r;
}
function Nv(e, t, r, i) {
  switch (e.type) {
    case _v:
      if (e.children.length) break;
    case Bv:
    case $v:
    case N0:
      return e.return = e.return || e.value;
    case Gh:
      return "";
    case vv:
      return e.return = e.value + "{" + vl(e.children, i) + "}";
    case z0:
      if (!ir(e.value = e.props.join(","))) return "";
  }
  return ir(r = vl(e.children, i)) ? e.return = e.value + "{" + r + "}" : "";
}
function Rv(e) {
  var t = W0(e);
  return function(r, i, o, a) {
    for (var s = "", n = 0; n < t; n++) s += e[n](r, i, o, a) || "";
    return s;
  };
}
var Rn, tp = "c4", Wv = {
  id: tp,
  detector: /* @__PURE__ */ p((e) => /^\s*C4Context|C4Container|C4Component|C4Dynamic|C4Deployment/.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./c4Diagram-M2UUVUY5-B8VV36eh-COK5IC7e.js");
    return {
      id: tp,
      diagram: e
    };
  }, "loader")
}, ep = "flowchart-v2", jv = {
  id: ep,
  detector: /* @__PURE__ */ p((e) => /^\s*(graph|flowchart)/.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./flowDiagram-JAYNFW54-DhNJpYUS-B0AwwJYm.js").then((t) => t.f);
    return {
      id: ep,
      diagram: e
    };
  }, "loader")
}, rp = "agentflow", Hv = {
  id: rp,
  detector: /* @__PURE__ */ p((e) => /^\s*agentflow(?:-beta)?(?=\s|;|$)/.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./diagram-QBROCOUO-BUDSNglb-7sNXG1Tj.js");
    return {
      id: rp,
      diagram: e
    };
  }, "loader")
}, ip = "swimlane", Yv = {
  id: ip,
  detector: /* @__PURE__ */ p((e) => /^\s*swimlane-beta\b/.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./swimlanesDiagram-BA3ZWDFA-DdrcyAy3-BUAo4qAM.js");
    return {
      id: ip,
      diagram: e
    };
  }, "loader")
}, op = "er", Uv = {
  id: op,
  detector: /* @__PURE__ */ p((e) => /^\s*erDiagram/.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./erDiagram-GT5GOJPG-DJQfYwCt-gFsxJrRm.js");
    return {
      id: op,
      diagram: e
    };
  }, "loader")
}, ap = "gitGraph", Gv = {
  id: ap,
  detector: /* @__PURE__ */ p((e) => /^\s*gitGraph/.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./gitGraphDiagram-VXDFKS5L-wVJ5VXtC-h39-0J9Z.js");
    return {
      id: ap,
      diagram: e
    };
  }, "loader")
}, sp = "gantt", Vv = {
  id: sp,
  detector: /* @__PURE__ */ p((e) => /^\s*gantt/.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./ganttDiagram-3PRQTZWP-LFdS51BK-CoU_8Stw.js");
    return {
      id: sp,
      diagram: e
    };
  }, "loader")
}, np = "info", Xv = {
  id: np,
  detector: /* @__PURE__ */ p((e) => /^\s*info/.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./infoDiagram-ATMJ4U3S-DVcu36VL-BFD2S9O-.js");
    return {
      id: np,
      diagram: e
    };
  }, "loader")
}, lp = "pie", Zv = {
  id: lp,
  detector: /* @__PURE__ */ p((e) => /^\s*pie/.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./pieDiagram-36ENHN4W-BNcmnyus-DXh61CKZ.js");
    return {
      id: lp,
      diagram: e
    };
  }, "loader")
}, hp = "quadrantChart", Qv = {
  id: hp,
  detector: /* @__PURE__ */ p((e) => /^\s*quadrantChart/.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./quadrantDiagram-ZQUDMS73-CfjEoTYN-MeKu_T5X.js");
    return {
      id: hp,
      diagram: e
    };
  }, "loader")
}, cp = "xychart", Kv = {
  id: cp,
  detector: /* @__PURE__ */ p((e) => /^\s*xychart(-beta)?/.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./xychartDiagram-GDYJKCDI-DpJsDNGs-BWc4o7Jn.js");
    return {
      id: cp,
      diagram: e
    };
  }, "loader")
}, dp = "requirement", Jv = {
  id: dp,
  detector: /* @__PURE__ */ p((e) => /^\s*requirement(Diagram)?/.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./requirementDiagram-AXW2TVFA-PyqS0Rnt-DE6buurq.js");
    return {
      id: dp,
      diagram: e
    };
  }, "loader")
}, up = "sequence", t_ = {
  id: up,
  detector: /* @__PURE__ */ p((e) => /^\s*sequenceDiagram/.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./sequenceDiagram-3LA2ROMG-DyDI82PS-DE29TKES.js");
    return {
      id: up,
      diagram: e
    };
  }, "loader")
}, pp = "classDiagram", e_ = {
  id: pp,
  detector: /* @__PURE__ */ p((e) => /^\s*classDiagram/.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./classDiagram-v2-IZLYA2OM-pK9SD4d0-Bbahq4Wh.js");
    return {
      id: pp,
      diagram: e
    };
  }, "loader")
}, gp = "stateDiagram", r_ = {
  id: gp,
  detector: /* @__PURE__ */ p((e) => /^\s*stateDiagram/.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./stateDiagram-v2-XZFR63ZJ-DTEp6orb-DC_MVo_H.js");
    return {
      id: gp,
      diagram: e
    };
  }, "loader")
}, fp = "journey", i_ = {
  id: fp,
  detector: /* @__PURE__ */ p((e) => /^\s*journey/.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./journeyDiagram-POQNLL5X-B3noA4lN-0wRov9y5.js");
    return {
      id: fp,
      diagram: e
    };
  }, "loader")
}, ya = 4, no = 75, o_ = /* @__PURE__ */ p((e) => {
  const t = [];
  for (const o of e.split(/\s+/)) {
    let a = [...o];
    for (; a.length > no; )
      t.push(a.slice(0, no).join("")), a = a.slice(no);
    a.length > 0 && t.push(a.join(""));
  }
  const r = [];
  let i = "";
  for (const o of t) {
    const a = i ? `${i} ${o}` : o;
    [...a].length > no ? (r.push(i), i = o) : i = a;
  }
  if (i && r.push(i), r.length > ya) {
    r.length = ya;
    const o = r[ya - 1] ?? "";
    r[ya - 1] = `${[...o].slice(0, no - 3).join("")}...`;
  }
  return r;
}, "wrapErrorMessage"), H0 = { draw: /* @__PURE__ */ p((e, t, r, i) => {
  et.debug(`rendering svg for syntax error
`);
  const o = bw(t), a = o.append("g"), s = o_(i?.db.getErrorMessage?.() ?? ""), n = s.length > 0 ? 500 + s.length * 56 : 512;
  o.attr("viewBox", `0 0 2412 ${n}`), jg(o, 100, n, !0), a.append("path").attr("class", "error-icon").attr("d", "m411.313,123.313c6.25-6.25 6.25-16.375 0-22.625s-16.375-6.25-22.625,0l-32,32-9.375,9.375-20.688-20.688c-12.484-12.5-32.766-12.5-45.25,0l-16,16c-1.261,1.261-2.304,2.648-3.31,4.051-21.739-8.561-45.324-13.426-70.065-13.426-105.867,0-192,86.133-192,192s86.133,192 192,192 192-86.133 192-192c0-24.741-4.864-48.327-13.426-70.065 1.402-1.007 2.79-2.049 4.051-3.31l16-16c12.5-12.492 12.5-32.758 0-45.25l-20.688-20.688 9.375-9.375 32.001-31.999zm-219.313,100.687c-52.938,0-96,43.063-96,96 0,8.836-7.164,16-16,16s-16-7.164-16-16c0-70.578 57.422-128 128-128 8.836,0 16,7.164 16,16s-7.164,16-16,16z"), a.append("path").attr("class", "error-icon").attr("d", "m459.02,148.98c-6.25-6.25-16.375-6.25-22.625,0s-6.25,16.375 0,22.625l16,16c3.125,3.125 7.219,4.688 11.313,4.688 4.094,0 8.188-1.563 11.313-4.688 6.25-6.25 6.25-16.375 0-22.625l-16.001-16z"), a.append("path").attr("class", "error-icon").attr("d", "m340.395,75.605c3.125,3.125 7.219,4.688 11.313,4.688 4.094,0 8.188-1.563 11.313-4.688 6.25-6.25 6.25-16.375 0-22.625l-16-16c-6.25-6.25-16.375-6.25-22.625,0s-6.25,16.375 0,22.625l15.999,16z"), a.append("path").attr("class", "error-icon").attr("d", "m400,64c8.844,0 16-7.164 16-16v-32c0-8.836-7.156-16-16-16-8.844,0-16,7.164-16,16v32c0,8.836 7.156,16 16,16z"), a.append("path").attr("class", "error-icon").attr("d", "m496,96.586h-32c-8.844,0-16,7.164-16,16 0,8.836 7.156,16 16,16h32c8.844,0 16-7.164 16-16 0-8.836-7.156-16-16-16z"), a.append("path").attr("class", "error-icon").attr("d", "m436.98,75.605c3.125,3.125 7.219,4.688 11.313,4.688 4.094,0 8.188-1.563 11.313-4.688l32-32c6.25-6.25 6.25-16.375 0-22.625s-16.375-6.25-22.625,0l-32,32c-6.251,6.25-6.251,16.375-0.001,22.625z"), a.append("text").attr("class", "error-text").attr("x", 1440).attr("y", 250).attr("font-size", "150px").style("text-anchor", "middle").text("Syntax error in text"), a.append("text").attr("class", "error-text").attr("x", 1250).attr("y", 400).attr("font-size", "100px").style("text-anchor", "middle").text(`mermaid version ${r}`), s.forEach((h, c) => {
    a.append("text").attr("class", "error-text").attr("x", 1440).attr("y", 510 + c * 56).attr("font-size", "42px").style("text-anchor", "middle").text(h);
  });
}, "draw") }, a_ = H0, Wn, s_ = {
  db: {
    clear() {
      Wn = void 0;
    },
    setErrorMessage(e) {
      Wn = e;
    },
    getErrorMessage() {
      return Wn;
    }
  },
  renderer: H0,
  parser: { parse: /* @__PURE__ */ p(() => {
  }, "parse") }
}, yp = "flowchart-elk", n_ = {
  id: yp,
  detector: /* @__PURE__ */ p((e, t = {}) => /^\s*flowchart-elk/.test(e) ? (t.layout = "elk", !0) : !1, "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./flowDiagram-JAYNFW54-DhNJpYUS-B0AwwJYm.js").then((t) => t.f);
    return {
      id: yp,
      diagram: e
    };
  }, "loader")
}, mp = "timeline", l_ = {
  id: mp,
  detector: /* @__PURE__ */ p((e) => /^\s*timeline/.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./timeline-definition-7Z437IG3-BkESz9m_-BbAjHmKk.js");
    return {
      id: mp,
      diagram: e
    };
  }, "loader")
}, xp = "mindmap", h_ = {
  id: xp,
  detector: /* @__PURE__ */ p((e) => /^\s*mindmap/.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./mindmap-definition-WVAN44T4-DIU50HPn-CGONn-Nt.js");
    return {
      id: xp,
      diagram: e
    };
  }, "loader")
}, Cp = "kanban", c_ = {
  id: Cp,
  detector: /* @__PURE__ */ p((e) => /^\s*kanban/.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./kanban-definition-BH5XI6FM-eV1pgg9L-BABZB2Fd.js");
    return {
      id: Cp,
      diagram: e
    };
  }, "loader")
}, bp = "sankey", d_ = {
  id: bp,
  detector: /* @__PURE__ */ p((e) => /^\s*sankey(-beta)?/.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./sankeyDiagram-FBCJTAIF-CeNFiH84-DDvCKe8G.js");
    return {
      id: bp,
      diagram: e
    };
  }, "loader")
}, kp = "packet", u_ = {
  id: kp,
  detector: /* @__PURE__ */ p((e) => /^\s*packet(-beta)?/.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./diagram-WERXNKYE-DbwDUaoF-7Yu7k5BB.js");
    return {
      id: kp,
      diagram: e
    };
  }, "loader")
}, wp = "radar", p_ = {
  id: wp,
  detector: /* @__PURE__ */ p((e) => /^\s*radar-beta/.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./diagram-7YQZDPLS-BsmtOigm-fqfiOnJq.js");
    return {
      id: wp,
      diagram: e
    };
  }, "loader")
}, Sp = "block", g_ = {
  id: Sp,
  detector: /* @__PURE__ */ p((e) => /^\s*block(-beta)?/.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./blockDiagram-BEDRHYPZ-Bpe1N1Pf-wuHJZ-KY.js");
    return {
      id: Sp,
      diagram: e
    };
  }, "loader")
}, Tp = "treeView", f_ = {
  id: Tp,
  detector: /* @__PURE__ */ p((e) => /^\s*treeView-beta/.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./diagram-RJJCUUZO-CnpuUvog-C9VDCQDP.js");
    return {
      id: Tp,
      diagram: e
    };
  }, "loader")
}, Bp = "architecture", y_ = {
  id: Bp,
  detector: /* @__PURE__ */ p((e) => /^\s*architecture/.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./architectureDiagram-CSQXQB3N-DcVp3AjM-CfM42qPW.js");
    return {
      id: Bp,
      diagram: e
    };
  }, "loader")
}, $p = "eventmodeling", m_ = {
  id: $p,
  detector: /* @__PURE__ */ p((e) => /^\s*eventmodeling/.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./diagram-YHHI257C-Bc7XEKae-SRGDcK_3.js");
    return {
      id: $p,
      diagram: e
    };
  }, "loader")
}, vp = "ishikawa", x_ = {
  id: vp,
  detector: /* @__PURE__ */ p((e) => /^\s*ishikawa(-beta)?\b/i.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./ishikawaDiagram-S3EKX5GW--SAPPoj2-CyKXVP8s.js");
    return {
      id: vp,
      diagram: e
    };
  }, "loader")
}, _p = "venn", C_ = {
  id: _p,
  detector: /* @__PURE__ */ p((e) => /^\s*venn-beta/.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./vennDiagram-SHRQU5PJ-DJIFhq6B-Ch5d2t3_.js");
    return {
      id: _p,
      diagram: e
    };
  }, "loader")
}, Lp = "treemap", b_ = {
  id: Lp,
  detector: /* @__PURE__ */ p((e) => /^\s*treemap/.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./diagram-YR4HJLHV-Cg4dMzuZ-BjzNi8PC.js");
    return {
      id: Lp,
      diagram: e
    };
  }, "loader")
}, Fp = "usecase", k_ = {
  id: Fp,
  detector: /* @__PURE__ */ p((e) => /^\s*usecase-beta(?:\s|$)/.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./usecaseDiagram-RDK6N6HP-BlG8rOeU-V5fApb5u.js");
    return {
      id: Fp,
      diagram: e
    };
  }, "loader")
}, Mp = "wardley", w_ = {
  id: Mp,
  detector: /* @__PURE__ */ p((e) => /^\s*wardley-beta/i.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./wardleyDiagram-F3OXNVQS-PXKM9MsJ-CQsODeeo.js");
    return {
      id: Mp,
      diagram: e
    };
  }, "loader")
}, Ap = "cynefin", S_ = {
  id: Ap,
  detector: /* @__PURE__ */ p((e) => /^\s*cynefin-beta(?:[\s:]|$)/.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./cynefinDiagram-NJNITYFG-Cfw9ScHl-feDWoSHn.js");
    return {
      id: Ap,
      diagram: e
    };
  }, "loader")
}, Ep = "railroad", T_ = {
  id: Ep,
  detector: /* @__PURE__ */ p((e) => /^\s*railroad-beta/i.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./railroadDiagram-JIZHGYPL-CxRvfMuq-CZII7jt6.js");
    return {
      id: Ep,
      diagram: e
    };
  }, "loader")
}, Op = "railroadEbnf", B_ = {
  id: Op,
  detector: /* @__PURE__ */ p((e) => /^\s*railroad-ebnf-beta/i.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./ebnfDiagram-N527522P-TgYQMWvi-FmKEPlgI.js");
    return {
      id: Op,
      diagram: e
    };
  }, "loader")
}, Ip = "railroadAbnf", $_ = {
  id: Ip,
  detector: /* @__PURE__ */ p((e) => /^\s*railroad-abnf-beta/i.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./abnfDiagram-XWFEHMT6-T-qOOiWz-CA5pxLSD.js");
    return {
      id: Ip,
      diagram: e
    };
  }, "loader")
}, Dp = "railroadPeg", v_ = {
  id: Dp,
  detector: /* @__PURE__ */ p((e) => /^\s*railroad-peg-beta/i.test(e), "detector"),
  loader: /* @__PURE__ */ p(async () => {
    const { diagram: e } = await import("./pegDiagram-D4NLKWP3-BlQNYdqf-C1z5db-T.js");
    return {
      id: Dp,
      diagram: e
    };
  }, "loader")
}, qp = !1, ws = /* @__PURE__ */ p(() => {
  qp || (qp = !0, Pa("error", s_, (e) => e.toLowerCase().trim() === "error"), Pa("---", {
    db: { clear: /* @__PURE__ */ p(() => {
    }, "clear") },
    styles: {},
    renderer: { draw: /* @__PURE__ */ p(() => {
    }, "draw") },
    parser: { parse: /* @__PURE__ */ p(() => {
      throw new Error("Diagrams beginning with --- are not valid. If you were trying to use a YAML front-matter, please ensure that you've correctly opened and closed the YAML front-matter with un-indented `---` blocks");
    }, "parse") },
    init: /* @__PURE__ */ p(() => null, "init")
  }, (e) => e.toLowerCase().trimStart().startsWith("---")), Vn(n_, h_, y_), Vn(Hv, Wv, c_, e_, Uv, Vv, Xv, Zv, Jv, t_, Yv, jv, l_, Gv, r_, i_, Qv, d_, u_, Kv, g_, m_, f_, p_, x_, b_, T_, B_, $_, v_, C_, w_, S_, k_));
}, "addDiagrams"), __ = /* @__PURE__ */ p(async () => {
  et.debug("Loading registered diagrams");
  const e = (await Promise.allSettled(Object.entries(ni).map(async ([t, { detector: r, loader: i }]) => {
    if (i)
      try {
        tl(t);
      } catch {
        try {
          const { diagram: o, id: a } = await i();
          Pa(a, o, r);
        } catch (o) {
          throw et.error(`Failed to load external diagram with key ${t}. Removing from detectors.`), delete ni[t], o;
        }
      }
  }))).filter((t) => t.status === "rejected");
  if (e.length > 0) {
    et.error(`Failed to load ${e.length} external diagrams`);
    for (const t of e) et.error(t);
    throw new Error(`Failed to load ${e.length} external diagrams`);
  }
}, "loadRegisteredDiagrams"), L_ = "graphics-document document";
function Y0(e, t) {
  e.attr("role", L_), t !== "" && e.attr("aria-roledescription", t);
}
p(Y0, "setA11yDiagramInfo");
function U0(e, t, r, i) {
  if (e.insert !== void 0) {
    if (r) {
      const o = `chart-desc-${i}`;
      e.attr("aria-describedby", o), e.insert("desc", ":first-child").attr("id", o).text(r);
    }
    if (t) {
      const o = `chart-title-${i}`;
      e.attr("aria-labelledby", o), e.insert("title", ":first-child").attr("id", o).text(t);
    }
  }
}
p(U0, "addSVGa11yTitleDescription");
var rs = (Rn = class G0 {
  constructor(t, r, i, o, a) {
    this.type = t, this.text = r, this.db = i, this.parser = o, this.renderer = a;
  }
  static async fromText(t, r = {}) {
    const i = typeof t == "string" ? {
      cleaned: t
    } : t, o = Xt(), a = ls(i.cleaned, o);
    try {
      tl(a);
    } catch {
      const u = i2(a);
      if (!u) throw new Sg(`Diagram ${a} not found.`);
      const { id: g, diagram: y } = await u();
      Pa(g, y);
    }
    const { db: s, parser: n, renderer: h, init: c } = tl(a);
    n.parser && (n.parser.yy = s), s.clear?.(), c?.(o), r.title && s.setDiagramTitle?.(r.title);
    let l = i.cleaned;
    if (s.preserveCommentsWhenParsing && i.withComments) {
      const u = o.maxTextSize ?? zl.maxTextSize;
      i.withComments.length > u ? et.warn(`Comment-preserving source exceeds maxTextSize (${i.withComments.length} > ${u}); parsing the comment-stripped text instead. Reported source positions will not account for comment lines.`) : l = i.withComments;
    }
    const d = eT(l) + `
`;
    return i.frontmatterLineOffset && s.setFrontmatterLineOffset?.(i.frontmatterLineOffset), await n.parse(d), o.layout === "grid" && Fg(o.grid?.placements, []), s.validate?.(), new G0(a, d, s, n, h);
  }
  async render(t, r) {
    await this.renderer.draw(this.text, t, r, this);
  }
  getParser() {
    return this.parser;
  }
  getType() {
    return this.type;
  }
}, p(Rn, "Diagram"), Rn), Pp = [], F_ = /* @__PURE__ */ p(() => {
  Pp.forEach((e) => {
    e();
  }), Pp = [];
}, "attachFunctions"), M_ = /* @__PURE__ */ p((e) => e.replace(/^\s*%%(?!{)[^\n]+\n?/gm, "").trimStart(), "cleanupComments");
function V0(e) {
  const t = wg(e);
  if (!t) return {
    text: e,
    metadata: {}
  };
  const r = t.indent, i = r ? t.body.split(`
`).map((s) => s.startsWith(r) ? s.slice(r.length) : s).join(`
`) : t.body;
  let o = ww(i, { schema: kw }) ?? {};
  o = typeof o == "object" && !Array.isArray(o) ? o : {};
  const a = {};
  return o.displayMode && (a.displayMode = o.displayMode.toString()), o.title && (a.title = o.title.toString()), o.config && (a.config = o.config), {
    text: e.slice(t.length),
    metadata: a
  };
}
p(V0, "extractFrontMatter");
var A_ = /* @__PURE__ */ p((e) => e.replace(/\r\n?/g, `
`).replace(/<(\w+)([^>]*)>/g, (t, r, i) => "<" + r + i.replace(/="([^"]*)"/g, "='$1'") + ">"), "cleanupText"), E_ = /* @__PURE__ */ p((e) => {
  const { text: t, metadata: r } = V0(e), { displayMode: i, title: o, config: a = {} } = r;
  return i && (a.gantt || (a.gantt = {}), a.gantt.displayMode = i), {
    title: o,
    config: a,
    text: t
  };
}, "processFrontmatter"), O_ = /* @__PURE__ */ p((e) => {
  const t = Me.detectInit(e) ?? {}, r = Me.detectDirective(e, "wrap");
  return Array.isArray(r) ? t.wrap = r.some(({ type: i }) => i === "wrap") : r?.type === "wrap" && (t.wrap = !0), {
    text: WS(e),
    directive: t
  };
}, "processDirectives");
function Xh(e) {
  const t = e, r = A_(e), i = E_(r), o = O_(i.text), a = Bh(i.config, o.directive), s = o.text;
  return {
    code: {
      raw: t,
      cleaned: M_(s),
      withComments: s,
      frontmatterLineOffset: r.length > i.text.length ? (r.substring(0, r.length - i.text.length).match(/\n/g) ?? []).length : 0
    },
    title: i.title,
    config: a
  };
}
p(Xh, "preprocessDiagram");
function X0(e) {
  const t = new TextEncoder().encode(e), r = Array.from(t, (i) => String.fromCodePoint(i)).join("");
  return btoa(r);
}
p(X0, "toBase64");
var I_ = 5e4, D_ = "graph TB;a[Maximum text size in diagram exceeded];style a fill:#faa", q_ = "sandbox", P_ = "loose", z_ = "http://www.w3.org/2000/svg", N_ = "http://www.w3.org/1999/xlink", R_ = "http://www.w3.org/1999/xhtml", W_ = "100%", j_ = "100%", H_ = "border:0;margin:0;", Y_ = "margin:0", U_ = "allow-top-navigation-by-user-activation allow-popups", G_ = 'The "iframe" tag is not supported by your browser.', V_ = ["foreignobject"], X_ = ["dominant-baseline"];
function Zh(e) {
  const t = Xh(e);
  Fo();
  let r;
  try {
    r = ls(t.code.cleaned, Xt());
  } catch {
    r = void 0;
  }
  return Nl(r), R2(t.config ?? {}), t;
}
p(Zh, "processAndSetConfigs");
async function Z0(e, t) {
  ws();
  try {
    const { code: r, config: i } = Zh(e);
    return {
      diagramType: (await rs.fromText(r)).type,
      config: i
    };
  } catch (r) {
    if (t?.suppressErrors) return !1;
    throw r;
  } finally {
    Nl(void 0);
  }
}
p(Z0, "parse");
var zp = /* @__PURE__ */ p((e, t, r = []) => `.${e} ${t} ${Og(`{ ${r.join(" !important; ")} !important; }`)}`, "cssImportantStyles"), Z_ = /* @__PURE__ */ p((e, t = /* @__PURE__ */ new Map()) => {
  const r = new CSSStyleSheet();
  if (e.fontFamily !== void 0 && r.insertRule(`:root { --mermaid-font-family: ${e.fontFamily}}`, r.cssRules.length), e.altFontFamily !== void 0 && r.insertRule(`:root { --mermaid-alt-font-family: ${e.altFontFamily}}`, r.cssRules.length), t instanceof Map) {
    const o = le(e) ? ["> *", "span"] : [
      "rect",
      "polygon",
      "ellipse",
      "circle",
      "path"
    ];
    t.forEach((a) => {
      Qu(a.styles) || o.forEach((s) => {
        r.insertRule(zp(a.id, s, a.styles), r.cssRules.length);
      }), Qu(a.textStyles) || r.insertRule(zp(a.id, "tspan", (a?.textStyles || []).map((s) => s.replace("color", "fill"))), r.cssRules.length);
    });
  }
  let i = "";
  if (e.themeCSS !== void 0)
    if (typeof r.replaceSync == "function") {
      const o = new CSSStyleSheet();
      o.replaceSync(e.themeCSS), i = Jn(o) + `
`;
    } else i += `${e.themeCSS}
`;
  return i + Jn(r);
}, "createCssStyles"), Q_ = /* @__PURE__ */ p((e, t) => vl(Pv(`${e}{${t}}`), Rv([/* @__PURE__ */ p(function(r, i, o, a) {
  if (r.type === "rule" && Array.isArray(r.props)) {
    if (r.parent && r.parent.type === "@keyframes") return;
    r.props = r.props.map((s) => s === e && Array.isArray(r.children) && r.children.every((n) => n.type !== "decl" ? !1 : (/* @__PURE__ */ new Set([
      "font-family",
      "font-size",
      "fill"
    ])).has(n.props)) || (s.startsWith(`${e} `) || s.startsWith(`${e}>`)) && !s.startsWith(`${e} ||`) ? s : `${e} ${s}`);
  } else r.type.startsWith("@") && (["@media", "@supports", "@layer", "@scope", "@container", "@starting-style", "@keyframes"].includes(r.type) || (et.warn(`Removing unsupported at-rule ${r.type} from CSS`), r.type = Gh));
}, "addNamespace"), Nv])), "compileCSS"), K_ = /* @__PURE__ */ p((e, t, r, i) => {
  const o = Z_(e, r);
  return Q_(i, lw(t, o, {
    ...e.themeVariables,
    theme: e.theme,
    look: e.look
  }, i));
}, "createUserStyles"), J_ = /* @__PURE__ */ p((e = "", t, r) => {
  let i = e;
  return !r && !t && (i = i.replace(/marker-end="url\([\d+./:=?A-Za-z-]*?#/g, 'marker-end="url(#')), i = jr(i), i = i.replace(/<br>/g, "<br/>"), i;
}, "cleanUpSvgCode"), tL = /* @__PURE__ */ p((e = "", t) => `<iframe style="width:${W_};height:${t?.viewBox?.baseVal?.height ? t.viewBox.baseVal.height + "px" : j_};${H_}" src="data:text/html;charset=UTF-8;base64,${X0(`<body style="${Y_}">${e}</body>`)}" sandbox="${U_}">
  ${G_}
</iframe>`, "putIntoIFrame"), Np = /* @__PURE__ */ p((e, t, r, i, o) => {
  const a = e.append("div");
  a.attr("id", r), i && a.attr("style", i);
  const s = a.append("svg").attr("id", t).attr("width", "100%").attr("xmlns", z_);
  return o && s.attr("xmlns:xlink", o), s.append("g"), e;
}, "appendDivSvgG");
function _l(e, t) {
  return e.append("iframe").attr("id", t).attr("style", "width: 100%; height: 100%;").attr("sandbox", "");
}
p(_l, "sandboxedIframe");
var eL = /* @__PURE__ */ p((e, t, r, i) => {
  e.getElementById(t)?.remove(), e.getElementById(r)?.remove(), e.getElementById(i)?.remove();
}, "removeExistingElements"), rL = /* @__PURE__ */ p(async function(e, t, r) {
  ws();
  let i, o;
  try {
    i = Zh(t);
  } catch (D) {
    o = D, Fo();
  }
  let a = i?.code;
  t = a?.cleaned ?? t;
  const s = Xt();
  et.debug(s), t.length > (s?.maxTextSize ?? I_) && (t = D_, a = {
    raw: t,
    cleaned: t
  });
  const n = `#${y0(e)}`, h = "i" + e, c = "#" + h, l = "d" + e, d = "#" + l, u = /* @__PURE__ */ p(() => {
    const D = Ot(y ? c : d).node();
    D && "remove" in D && D.remove();
  }, "removeTempElements");
  let g = Ot(document.body);
  const y = s.securityLevel === q_, m = s.securityLevel === P_, x = s.fontFamily;
  if (r !== void 0) {
    if (r && (r.innerHTML = ""), y) {
      const D = _l(Ot(r), h);
      g = Ot(D.nodes()[0].contentDocument.body), g.node().style.margin = "0";
    } else g = Ot(r);
    Np(g, e, l, `font-family: ${x}`, N_);
  } else {
    if (eL(document, e, l, h), y) {
      const D = _l(Ot(document.body), h);
      g = Ot(D.nodes()[0].contentDocument.body), g.node().style.margin = "0";
    } else g = Ot("body");
    Np(g, e, l);
  }
  let C, w;
  try {
    if (!i || !a) throw o;
    C = await rs.fromText(a, { title: i.title });
  } catch (D) {
    if (s.suppressErrorRendering)
      throw u(), D;
    C = await rs.fromText("error"), w = D, C.db.setErrorMessage?.(zf(D));
  }
  const T = g.select(d).node(), B = C.type, $ = T.firstChild, F = $.firstChild, M = K_(s, B, C.renderer.getClasses?.(t, C), n), L = document.createElement("style");
  L.innerHTML = M, $.insertBefore(L, F);
  try {
    await C.renderer.draw(t, e, "12.4.1", C);
  } catch (D) {
    throw s.suppressErrorRendering ? u() : a_.draw(t, e, "12.4.1"), D;
  }
  K0(B, g.select(`${d} svg`), C.db.getAccTitle?.(), C.db.getAccDescription?.());
  const W = (/* @__PURE__ */ p(() => {
    g.select(`[id="${e}"]`).selectAll("foreignobject > *").attr("xmlns", R_);
    let D = g.select(d).node().innerHTML;
    if (et.debug("config.arrowMarkerAbsolute", s.arrowMarkerAbsolute), D = J_(D, y, hr(s.arrowMarkerAbsolute)), y) {
      const Y = g.select(d + " svg").node();
      D = tL(D, Y);
    } else m || (D = Ii.sanitize(D, {
      ADD_TAGS: V_,
      ADD_ATTR: X_,
      HTML_INTEGRATION_POINTS: { foreignobject: !0 }
    }));
    return F_(), D;
  }, "serializeSvg"))();
  if (w) throw w;
  return u(), {
    diagramType: B,
    svg: W,
    bindFunctions: C.db.bindFunctions
  };
}, "renderDiagram"), iL = /* @__PURE__ */ p(async function(e, t, r) {
  try {
    return await rL(e, t, r);
  } finally {
    Nl(void 0);
  }
}, "render");
function Q0(e = {}) {
  const t = ie({}, e);
  t?.fontFamily && !t.themeVariables?.fontFamily && (t.themeVariables || (t.themeVariables = {}), t.themeVariables.fontFamily = t.fontFamily), z2(t);
  const r = Rr.theme;
  t?.theme && Object.hasOwn(Br, t.theme) ? t.themeVariables = Br[t.theme].getThemeVariables(t.themeVariables) : t && (t.theme != null && t.theme !== "null" && (t.theme = r), t.themeVariables = Br[r].getThemeVariables(t.themeVariables));
  const i = typeof t == "object" ? P2(t) : Ig();
  Fl(i.logLevel), ws();
}
p(Q0, "initialize");
var oL = /* @__PURE__ */ p((e, t = {}) => {
  const { code: r } = Xh(e);
  return rs.fromText(r, t);
}, "getDiagramFromText");
function K0(e, t, r, i) {
  Y0(t, e), U0(t, r, i, t.attr("id"));
}
p(K0, "addA11yInfo");
var ci = Object.freeze({
  render: iL,
  parse: Z0,
  getDiagramFromText: oL,
  initialize: Q0,
  getConfig: Xt,
  setConfig: Dg,
  getSiteConfig: Ig,
  updateSiteConfig: N2,
  reset: /* @__PURE__ */ p(() => {
    Fo();
  }, "reset"),
  globalReset: /* @__PURE__ */ p(() => {
    Fo(Rr);
  }, "globalReset"),
  defaultConfig: Rr
});
Fl(Xt().logLevel);
Fo(Xt());
var aL = /* @__PURE__ */ p((e, t, r) => {
  et.warn(e), Th(e) ? (r && r(e.str, e.hash), t.push({
    ...e,
    message: e.str,
    error: e
  })) : (r && r(e), e instanceof Error && t.push({
    str: e.message,
    message: e.message,
    hash: e.name,
    error: e
  }));
}, "handleError"), J0 = /* @__PURE__ */ p(async function(e = { querySelector: ".mermaid" }) {
  try {
    await sL(e);
  } catch (t) {
    if (Th(t) && et.error(t.str), Lr.parseError && Lr.parseError(t), !e.suppressErrors)
      throw et.error("Use the suppressErrors option to suppress these errors"), t;
  }
}, "run"), sL = /* @__PURE__ */ p(async function({ postRenderCallback: e, querySelector: t, nodes: r } = { querySelector: ".mermaid" }) {
  const i = ci.getConfig();
  et.debug(`${e ? "" : "No "}Callback function found`);
  let o;
  if (r) o = r;
  else if (t) o = document.querySelectorAll(t);
  else throw new Error("Nodes and querySelector are both undefined");
  et.debug(`Found ${o.length} diagrams`), i?.startOnLoad !== void 0 && (et.debug("Start On Load: " + i?.startOnLoad), ci.updateSiteConfig({ startOnLoad: i?.startOnLoad }));
  const a = new Me.InitIDGenerator(i.deterministicIds, i.deterministicIDSeed);
  let s;
  const n = [];
  for (const h of Array.from(o)) {
    if (et.info("Rendering diagram: " + h.id), h.getAttribute("data-processed")) continue;
    h.setAttribute("data-processed", "true");
    const c = `mermaid-${a.next()}`;
    s = h.innerHTML, s = Xf(Me.entityDecode(s)).trim().replace(/<br\s*\/?>/gi, "<br/>");
    const l = Me.detectInit(s);
    l && et.debug("Detected early reinit: ", l);
    try {
      const { svg: d, bindFunctions: u } = await ix(c, s, h);
      h.innerHTML = d, e && await e(c), u && u(h);
    } catch (d) {
      aL(d, n, Lr.parseError);
    }
  }
  if (n.length > 0) throw n[0];
}, "runThrowsErrors"), tx = /* @__PURE__ */ p(function(e) {
  ci.initialize(e);
}, "initialize"), nL = /* @__PURE__ */ p(async function(e, t, r) {
  et.warn("mermaid.init is deprecated. Please use run instead."), e && tx(e);
  const i = {
    postRenderCallback: r,
    querySelector: ".mermaid"
  };
  typeof t == "string" ? i.querySelector = t : t && (t instanceof HTMLElement ? i.nodes = [t] : i.nodes = t), await J0(i);
}, "init"), lL = /* @__PURE__ */ p(async (e, { lazyLoad: t = !0 } = {}) => {
  ws(), Vn(...e), t === !1 && await __();
}, "registerExternalDiagrams"), ex = /* @__PURE__ */ p(function() {
  if (Lr.startOnLoad) {
    const { startOnLoad: e } = ci.getConfig();
    e && Lr.run().catch((t) => et.error("Mermaid failed to initialize", t));
  }
}, "contentLoaded");
typeof document < "u" && window.addEventListener("load", ex, !1);
var hL = /* @__PURE__ */ p(function(e) {
  Lr.parseError = e;
}, "setParseErrorHandler"), is = [], jn = !1, rx = /* @__PURE__ */ p(async () => {
  if (!jn) {
    for (jn = !0; is.length > 0; ) {
      const e = is.shift();
      if (e) try {
        await e();
      } catch (t) {
        et.error("Error executing queue", t);
      }
    }
    jn = !1;
  }
}, "executeQueue"), cL = /* @__PURE__ */ p(async (e, t) => new Promise((r, i) => {
  const o = /* @__PURE__ */ p(() => new Promise((a, s) => {
    ci.parse(e, t).then((n) => {
      a(n), r(n);
    }, (n) => {
      et.error("Error parsing", n), Lr.parseError?.(n), s(n), i(n);
    });
  }), "performCall");
  is.push(o), rx().catch(i);
}), "parse"), ix = /* @__PURE__ */ p((e, t, r) => new Promise((i, o) => {
  const a = /* @__PURE__ */ p(() => new Promise((s, n) => {
    ci.render(e, t, r).then((h) => {
      s(h), i(h);
    }, (h) => {
      et.error("Error parsing", h), Lr.parseError?.(h), n(h), o(h);
    });
  }), "performCall");
  is.push(a), rx().catch(o);
}), "render"), Lr = {
  startOnLoad: !0,
  mermaidAPI: ci,
  parse: cL,
  render: ix,
  init: nL,
  run: J0,
  registerExternalDiagrams: lL,
  registerLayoutLoaders: P0,
  initialize: tx,
  parseError: void 0,
  contentLoaded: ex,
  setParseErrorHandler: hL,
  detectType: ls,
  registerIconPacks: Jg,
  getRegisteredDiagramsMetadata: /* @__PURE__ */ p(() => Object.keys(ni).map((e) => ({ id: e })), "getRegisteredDiagramsMetadata")
}, dL = Lr, uL = dL;
const kF = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: uL
}, Symbol.toStringTag, { value: "Module" }));
export {
  Pf as $,
  eS as A,
  pw as B,
  ht as C,
  jx as D,
  Xt as E,
  fw as F,
  mw as G,
  Pe as H,
  Bh as I,
  zl as J,
  GS as K,
  Wx as L,
  ag as M,
  Be as N,
  Mw as O,
  x$ as P,
  qb as Q,
  et as R,
  gw as S,
  cw as T,
  CF as U,
  Hx as V,
  Fg as W,
  El as X,
  ZS as Y,
  rg as Z,
  c0 as _,
  jg as a,
  $S as a$,
  Do as a0,
  gL as a1,
  Ll as a2,
  qr as a3,
  Ol as a4,
  _o as a5,
  vc as a6,
  Hb as a7,
  bw as a8,
  us as a9,
  H as aA,
  aw as aB,
  Hg as aC,
  mL as aD,
  h$ as aE,
  d0 as aF,
  pF as aG,
  Sw as aH,
  bv as aI,
  mv as aJ,
  hv as aK,
  dv as aL,
  yh as aM,
  mh as aN,
  ka as aO,
  TS as aP,
  SS as aQ,
  wS as aR,
  kS as aS,
  pS as aT,
  vf as aU,
  yS as aV,
  uS as aW,
  CS as aX,
  _f as aY,
  fS as aZ,
  vS as a_,
  Si as aa,
  c$ as ab,
  WL as ac,
  g$ as ad,
  dh as ae,
  qL as af,
  NL as ag,
  Dd as ah,
  RL as ai,
  zL as aj,
  IL as ak,
  DL as al,
  PL as am,
  HL as an,
  jL as ao,
  h2 as ap,
  jT as aq,
  m$ as ar,
  Mo as as,
  xL as at,
  Q2 as au,
  Wg as av,
  Qc as aw,
  US as ax,
  $e as ay,
  R as az,
  uw as b,
  BS as b0,
  LS as b1,
  _S as b2,
  gS as b3,
  Lf as b4,
  bS as b5,
  xS as b6,
  mS as b7,
  Ff as b8,
  Df as b9,
  bt as bA,
  pt as bB,
  dF as bC,
  Lg as bD,
  _g as bE,
  $i as bF,
  S0 as bG,
  cB as bH,
  T0 as bI,
  Yh as bJ,
  b$ as bK,
  Ht as bL,
  kF as bM,
  Ne as ba,
  di as bb,
  Jg as bc,
  Ee as bd,
  Kw as be,
  Sh as bf,
  ut as bg,
  yg as bh,
  dt as bi,
  Zg as bj,
  Kf as bk,
  So as bl,
  pL as bm,
  gF as bn,
  se as bo,
  qu as bp,
  K$ as bq,
  C0 as br,
  uF as bs,
  mF as bt,
  fF as bu,
  xF as bv,
  es as bw,
  Uo as bx,
  cv as by,
  ue as bz,
  ie as c,
  qo as d,
  CL as e,
  EL as f,
  Ot as g,
  Me as h,
  OL as i,
  Nr as j,
  dw as k,
  ww as l,
  _r as m,
  p as n,
  Po as o,
  JB as p,
  UL as q,
  Ii as r,
  hh as s,
  kw as t,
  It as u,
  hw as v,
  bL as w,
  bF as x,
  _w as y,
  Qg as z
};
