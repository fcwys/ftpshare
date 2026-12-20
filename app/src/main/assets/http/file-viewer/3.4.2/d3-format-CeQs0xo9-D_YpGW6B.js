function K(i) {
  return Math.abs(i = Math.round(i)) >= 1e21 ? i.toLocaleString("en").replace(/,/g, "") : i.toString(10);
}
function E(i, n) {
  if (!isFinite(i) || i === 0) return null;
  var e = (i = n ? i.toExponential(n - 1) : i.toExponential()).indexOf("e"), r = i.slice(0, e);
  return [r.length > 1 ? r[0] + r.slice(2) : r, +i.slice(e + 1)];
}
function x(i) {
  return i = E(Math.abs(i)), i ? i[1] : NaN;
}
function Q(i, n) {
  return function(e, r) {
    for (var a = e.length, s = [], d = 0, u = i[0], y = 0; a > 0 && u > 0 && (y + u + 1 > r && (u = Math.max(1, r - y)), s.push(e.substring(a -= u, a + u)), !((y += u + 1) > r)); )
      u = i[d = (d + 1) % i.length];
    return s.reverse().join(n);
  };
}
function R(i) {
  return function(n) {
    return n.replace(/[0-9]/g, function(e) {
      return i[+e];
    });
  };
}
var V = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
function C(i) {
  if (!(n = V.exec(i))) throw new Error("invalid format: " + i);
  var n;
  return new F({
    fill: n[1],
    align: n[2],
    sign: n[3],
    symbol: n[4],
    zero: n[5],
    width: n[6],
    comma: n[7],
    precision: n[8] && n[8].slice(1),
    trim: n[9],
    type: n[10]
  });
}
C.prototype = F.prototype;
function F(i) {
  this.fill = i.fill === void 0 ? " " : i.fill + "", this.align = i.align === void 0 ? ">" : i.align + "", this.sign = i.sign === void 0 ? "-" : i.sign + "", this.symbol = i.symbol === void 0 ? "" : i.symbol + "", this.zero = !!i.zero, this.width = i.width === void 0 ? void 0 : +i.width, this.comma = !!i.comma, this.precision = i.precision === void 0 ? void 0 : +i.precision, this.trim = !!i.trim, this.type = i.type === void 0 ? "" : i.type + "";
}
F.prototype.toString = function() {
  return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type;
};
function W(i) {
  i: for (var n = i.length, e = 1, r = -1, a; e < n; ++e) switch (i[e]) {
    case ".":
      r = a = e;
      break;
    case "0":
      r === 0 && (r = e), a = e;
      break;
    default:
      if (!+i[e]) break i;
      r > 0 && (r = 0);
  }
  return r > 0 ? i.slice(0, r) + i.slice(a + 1) : i;
}
var P;
function _(i, n) {
  var e = E(i, n);
  if (!e) return P = void 0, i.toPrecision(n);
  var r = e[0], a = e[1], s = a - (P = Math.max(-8, Math.min(8, Math.floor(a / 3))) * 3) + 1, d = r.length;
  return s === d ? r : s > d ? r + new Array(s - d + 1).join("0") : s > 0 ? r.slice(0, s) + "." + r.slice(s) : "0." + new Array(1 - s).join("0") + E(i, Math.max(0, n + s - 1))[0];
}
function U(i, n) {
  var e = E(i, n);
  if (!e) return i + "";
  var r = e[0], a = e[1];
  return a < 0 ? "0." + new Array(-a).join("0") + r : r.length > a + 1 ? r.slice(0, a + 1) + "." + r.slice(a + 1) : r + new Array(a - r.length + 2).join("0");
}
var Y = {
  "%": (i, n) => (i * 100).toFixed(n),
  b: (i) => Math.round(i).toString(2),
  c: (i) => i + "",
  d: K,
  e: (i, n) => i.toExponential(n),
  f: (i, n) => i.toFixed(n),
  g: (i, n) => i.toPrecision(n),
  o: (i) => Math.round(i).toString(8),
  p: (i, n) => U(i * 100, n),
  r: U,
  s: _,
  X: (i) => Math.round(i).toString(16).toUpperCase(),
  x: (i) => Math.round(i).toString(16)
};
function Z(i) {
  return i;
}
var q = Array.prototype.map, B = [
  "y",
  "z",
  "a",
  "f",
  "p",
  "n",
  "µ",
  "m",
  "",
  "k",
  "M",
  "G",
  "T",
  "P",
  "E",
  "Z",
  "Y"
];
function ii(i) {
  var n = i.grouping === void 0 || i.thousands === void 0 ? Z : Q(q.call(i.grouping, Number), i.thousands + ""), e = i.currency === void 0 ? "" : i.currency[0] + "", r = i.currency === void 0 ? "" : i.currency[1] + "", a = i.decimal === void 0 ? "." : i.decimal + "", s = i.numerals === void 0 ? Z : R(q.call(i.numerals, String)), d = i.percent === void 0 ? "%" : i.percent + "", u = i.minus === void 0 ? "−" : i.minus + "", y = i.nan === void 0 ? "NaN" : i.nan + "";
  function L(o, m) {
    o = C(o);
    var p = o.fill, b = o.align, l = o.sign, w = o.symbol, N = o.zero, $ = o.width, k = o.comma, v = o.precision, X = o.trim, c = o.type;
    c === "n" ? (k = !0, c = "g") : Y[c] || (v === void 0 && (v = 12), X = !0, c = "g"), (N || p === "0" && b === "=") && (N = !0, p = "0", b = "=");
    var H = (m && m.prefix !== void 0 ? m.prefix : "") + (w === "$" ? e : w === "#" && /[boxX]/.test(c) ? "0" + c.toLowerCase() : ""), I = (w === "$" ? r : /[%p]/.test(c) ? d : "") + (m && m.suffix !== void 0 ? m.suffix : ""), G = Y[c], J = /[defgprs%]/.test(c);
    v = v === void 0 ? 6 : /[gprs]/.test(c) ? Math.max(1, Math.min(21, v)) : Math.max(0, Math.min(20, v));
    function O(t) {
      var g = H, h = I, M, T, S;
      if (c === "c")
        h = G(t) + h, t = "";
      else {
        t = +t;
        var z = t < 0 || 1 / t < 0;
        if (t = isNaN(t) ? y : G(Math.abs(t), v), X && (t = W(t)), z && +t == 0 && l !== "+" && (z = !1), g = (z ? l === "(" ? l : u : l === "-" || l === "(" ? "" : l) + g, h = (c === "s" && !isNaN(t) && P !== void 0 ? B[8 + P / 3] : "") + h + (z && l === "(" ? ")" : ""), J) {
          for (M = -1, T = t.length; ++M < T; ) if (S = t.charCodeAt(M), 48 > S || S > 57) {
            h = (S === 46 ? a + t.slice(M + 1) : t.slice(M)) + h, t = t.slice(0, M);
            break;
          }
        }
      }
      k && !N && (t = n(t, 1 / 0));
      var A = g.length + t.length + h.length, f = A < $ ? new Array($ - A + 1).join(p) : "";
      switch (k && N && (t = n(f + t, f.length ? $ - h.length : 1 / 0), f = ""), b) {
        case "<":
          t = g + t + h + f;
          break;
        case "=":
          t = g + f + t + h;
          break;
        case "^":
          t = f.slice(0, A = f.length >> 1) + g + t + h + f.slice(A);
          break;
        default:
          t = f + g + t + h;
      }
      return s(t);
    }
    return O.toString = function() {
      return o + "";
    }, O;
  }
  function D(o, m) {
    var p = Math.max(-8, Math.min(8, Math.floor(x(m) / 3))) * 3, b = Math.pow(10, -p), l = L((o = C(o), o.type = "f", o), { suffix: B[8 + p / 3] });
    return function(w) {
      return l(b * w);
    };
  }
  return {
    format: L,
    formatPrefix: D
  };
}
var j, ni, ti;
ri({
  thousands: ",",
  grouping: [3],
  currency: ["$", ""]
});
function ri(i) {
  return j = ii(i), ni = j.format, ti = j.formatPrefix, j;
}
function ei(i) {
  return Math.max(0, -x(Math.abs(i)));
}
function ai(i, n) {
  return Math.max(0, Math.max(-8, Math.min(8, Math.floor(x(n) / 3))) * 3 - x(Math.abs(i)));
}
function oi(i, n) {
  return i = Math.abs(i), n = Math.abs(n) - i, Math.max(0, x(n) - x(i)) + 1;
}
export {
  C as $,
  ai as a,
  oi as e,
  ni as n,
  ei as o,
  ti as r
};
