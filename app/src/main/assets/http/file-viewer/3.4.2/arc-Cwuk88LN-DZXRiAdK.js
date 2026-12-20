import { ad as rn, ae as tn, af as _, ag as C, aa as z, ah as an, ac as en, ai as O, aj as D, ak as un, al as o, am as sn, an as cn, ao as on } from "./engine-Cqwba5Lg.js";
function yn(i) {
  return i.innerRadius;
}
function fn(i) {
  return i.outerRadius;
}
function ln(i) {
  return i.startAngle;
}
function gn(i) {
  return i.endAngle;
}
function xn(i) {
  return i && i.padAngle;
}
function pn(i, h, B, q, v, T, G, a) {
  var E = B - i, r = q - h, n = G - v, g = a - T, u = g * E - n * r;
  if (!(u * u < 1e-12))
    return u = (n * (h - T) - g * (i - v)) / u, [i + u * E, h + u * r];
}
function Z(i, h, B, q, v, T, G) {
  var a = i - B, E = h - q, r = (G ? T : -T) / O(a * a + E * E), n = r * E, g = -r * a, u = i + n, e = h + g, y = B + n, f = q + g, K = (u + y) / 2, s = (e + f) / 2, x = y - u, l = f - e, d = x * x + l * l, R = v - T, A = u * f - y * e, V = (l < 0 ? -1 : 1) * O(sn(0, R * R * d - A * A)), b = (A * l - x * V) / d, j = (-A * x - l * V) / d, I = (A * l + x * V) / d, p = (-A * x + l * V) / d, m = b - K, t = j - s, c = I - K, S = p - s;
  return m * m + t * t > c * c + S * S && (b = I, j = p), {
    cx: b,
    cy: j,
    x01: -n,
    y01: -g,
    x11: b * (v / R - 1),
    y11: j * (v / R - 1)
  };
}
function hn() {
  var i = yn, h = fn, B = z(0), q = null, v = ln, T = gn, G = xn, a = null, E = rn(r);
  function r() {
    var n, g, u = +i.apply(this, arguments), e = +h.apply(this, arguments), y = v.apply(this, arguments) - an, f = T.apply(this, arguments) - an, K = un(f - y), s = f > y;
    if (a || (a = n = E()), e < u && (g = e, e = u, u = g), !(e > 1e-12)) a.moveTo(0, 0);
    else if (K > en - 1e-12)
      a.moveTo(e * _(y), e * C(y)), a.arc(0, 0, e, y, f, !s), u > 1e-12 && (a.moveTo(u * _(f), u * C(f)), a.arc(0, 0, u, f, y, s));
    else {
      var x = y, l = f, d = y, R = f, A = K, V = K, b = G.apply(this, arguments) / 2, j = b > 1e-12 && (q ? +q.apply(this, arguments) : O(u * u + e * e)), I = D(un(e - u) / 2, +B.apply(this, arguments)), p = I, m = I, t, c;
      if (j > 1e-12) {
        var S = cn(j / u * C(b)), M = cn(j / e * C(b));
        (A -= S * 2) > 1e-12 ? (S *= s ? 1 : -1, d += S, R -= S) : (A = 0, d = R = (y + f) / 2), (V -= M * 2) > 1e-12 ? (M *= s ? 1 : -1, x += M, l -= M) : (V = 0, x = l = (y + f) / 2);
      }
      var k = e * _(x), F = e * C(x), P = u * _(R), W = u * C(R);
      if (I > 1e-12) {
        var X = e * _(l), Y = e * C(l), L = u * _(d), N = u * C(d), w;
        if (K < tn)
          if (w = pn(k, F, L, N, X, Y, P, W)) {
            var Q = k - w[0], U = F - w[1], H = X - w[0], J = Y - w[1], $ = 1 / C(on((Q * H + U * J) / (O(Q * Q + U * U) * O(H * H + J * J))) / 2), nn = O(w[0] * w[0] + w[1] * w[1]);
            p = D(I, (u - nn) / ($ - 1)), m = D(I, (e - nn) / ($ + 1));
          } else p = m = 0;
      }
      V > 1e-12 ? m > 1e-12 ? (t = Z(L, N, k, F, e, m, s), c = Z(X, Y, P, W, e, m, s), a.moveTo(t.cx + t.x01, t.cy + t.y01), m < I ? a.arc(t.cx, t.cy, m, o(t.y01, t.x01), o(c.y01, c.x01), !s) : (a.arc(t.cx, t.cy, m, o(t.y01, t.x01), o(t.y11, t.x11), !s), a.arc(0, 0, e, o(t.cy + t.y11, t.cx + t.x11), o(c.cy + c.y11, c.cx + c.x11), !s), a.arc(c.cx, c.cy, m, o(c.y11, c.x11), o(c.y01, c.x01), !s))) : (a.moveTo(k, F), a.arc(0, 0, e, x, l, !s)) : a.moveTo(k, F), !(u > 1e-12) || !(A > 1e-12) ? a.lineTo(P, W) : p > 1e-12 ? (t = Z(P, W, X, Y, u, -p, s), c = Z(k, F, L, N, u, -p, s), a.lineTo(t.cx + t.x01, t.cy + t.y01), p < I ? a.arc(t.cx, t.cy, p, o(t.y01, t.x01), o(c.y01, c.x01), !s) : (a.arc(t.cx, t.cy, p, o(t.y01, t.x01), o(t.y11, t.x11), !s), a.arc(0, 0, u, o(t.cy + t.y11, t.cx + t.x11), o(c.cy + c.y11, c.cx + c.x11), s), a.arc(c.cx, c.cy, p, o(c.y11, c.x11), o(c.y01, c.x01), !s))) : a.arc(0, 0, u, R, d, s);
    }
    if (a.closePath(), n) return a = null, n + "" || null;
  }
  return r.centroid = function() {
    var n = (+i.apply(this, arguments) + +h.apply(this, arguments)) / 2, g = (+v.apply(this, arguments) + +T.apply(this, arguments)) / 2 - tn / 2;
    return [_(g) * n, C(g) * n];
  }, r.innerRadius = function(n) {
    return arguments.length ? (i = typeof n == "function" ? n : z(+n), r) : i;
  }, r.outerRadius = function(n) {
    return arguments.length ? (h = typeof n == "function" ? n : z(+n), r) : h;
  }, r.cornerRadius = function(n) {
    return arguments.length ? (B = typeof n == "function" ? n : z(+n), r) : B;
  }, r.padRadius = function(n) {
    return arguments.length ? (q = n == null ? null : typeof n == "function" ? n : z(+n), r) : q;
  }, r.startAngle = function(n) {
    return arguments.length ? (v = typeof n == "function" ? n : z(+n), r) : v;
  }, r.endAngle = function(n) {
    return arguments.length ? (T = typeof n == "function" ? n : z(+n), r) : T;
  }, r.padAngle = function(n) {
    return arguments.length ? (G = typeof n == "function" ? n : z(+n), r) : G;
  }, r.context = function(n) {
    return arguments.length ? (a = n ?? null, r) : a;
  }, r;
}
export {
  hn as v
};
