import { r as o0, g as h0 } from "./vendor-commonjs-D_vHQ8I4.js";
import { c as l0 } from "./_commonjs-dynamic-modules-BpilXLfW.js";
function c0(U, I) {
  for (var q = 0; q < I.length; q++) {
    const $ = I[q];
    if (typeof $ != "string" && !Array.isArray($)) {
      for (const E in $)
        if (E !== "default" && !(E in U)) {
          const m = Object.getOwnPropertyDescriptor($, E);
          m && Object.defineProperty(U, E, m.get ? m : {
            enumerable: !0,
            get: () => $[E]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(U, Symbol.toStringTag, { value: "Module" }));
}
var e0 = { exports: {} }, s0;
function u0() {
  return s0 || (s0 = 1, (function(U) {
    (function() {
      var I = {};
      U.exports = I;
      var q;
      typeof l0 == "function" ? q = o0() : q = self.pako;
      function $() {
        (typeof process > "u" || process.env.NODE_ENV == "development") && console.log.apply(console, arguments);
      }
      (function(E, m) {
        (function() {
          var i = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(f) {
            return typeof f;
          } : function(f) {
            return f && typeof Symbol == "function" && f.constructor === Symbol && f !== Symbol.prototype ? "symbol" : typeof f;
          }, r = (function() {
            function f(c) {
              this.message = "JPEG error: " + c;
            }
            return f.prototype = Error(), f.prototype.name = "JpegError", f.constructor = f;
          })(), a = (function() {
            function f(c, o) {
              this.message = c, this.g = o;
            }
            return f.prototype = Error(), f.prototype.name = "DNLMarkerError", f.constructor = f;
          })();
          (function() {
            function f() {
              this.M = null, this.B = -1;
            }
            function c(n, v) {
              for (var h = 0, t = [], e, l, d = 16; 0 < d && !n[d - 1]; ) d--;
              t.push({ children: [], index: 0 });
              var _ = t[0], A;
              for (e = 0; e < d; e++) {
                for (l = 0; l < n[e]; l++) {
                  for (_ = t.pop(), _.children[_.index] = v[h]; 0 < _.index; ) _ = t.pop();
                  for (_.index++, t.push(_); t.length <= e; ) t.push(A = { children: [], index: 0 }), _.children[_.index] = A.children, _ = A;
                  h++;
                }
                e + 1 < d && (t.push(A = { children: [], index: 0 }), _.children[_.index] = A.children, _ = A);
              }
              return t[0].children;
            }
            function o(n, v, h, t, e, l, d, _, A) {
              function p() {
                if (0 < b) return b--, g >> b & 1;
                if (g = n[v++], g === 255) {
                  var j = n[v++];
                  if (j) {
                    if (j === 220 && J) {
                      v += 2;
                      var Q = n[v++] << 8 | n[v++];
                      if (0 < Q && Q !== h.g) throw new a("Found DNL marker (0xFFDC) while parsing scan data", Q);
                    }
                    throw new r("unexpected marker " + (g << 8 | j).toString(16));
                  }
                }
                return b = 7, g >>> 7;
              }
              function B(j) {
                for (; ; ) {
                  if (j = j[p()], typeof j == "number") return j;
                  if ((typeof j > "u" ? "undefined" : i(j)) !== "object") throw new r("invalid huffman sequence");
                }
              }
              function D(j) {
                for (var Q = 0; 0 < j; ) Q = Q << 1 | p(), j--;
                return Q;
              }
              function x(j) {
                if (j === 1) return p() === 1 ? 1 : -1;
                var Q = D(j);
                return Q >= 1 << j - 1 ? Q : Q + (-1 << j) + 1;
              }
              function G(j, Q) {
                var W = B(j.D);
                for (W = W === 0 ? 0 : x(W), j.a[Q] = j.m += W, W = 1; 64 > W; ) {
                  var H = B(j.o), Y = H & 15;
                  if (H >>= 4, Y === 0) {
                    if (15 > H) break;
                    W += 16;
                  } else W += H, j.a[Q + w[W]] = x(Y), W++;
                }
              }
              function S(j, Q) {
                var W = B(j.D);
                W = W === 0 ? 0 : x(W) << A, j.a[Q] = j.m += W;
              }
              function N(j, Q) {
                j.a[Q] |= p() << A;
              }
              function y(j, Q) {
                if (0 < L) L--;
                else for (var W = l; W <= d; ) {
                  var H = B(j.o), Y = H & 15;
                  if (H >>= 4, Y === 0) {
                    if (15 > H) {
                      L = D(H) + (1 << H) - 1;
                      break;
                    }
                    W += 16;
                  } else W += H, j.a[Q + w[W]] = x(Y) * (1 << A), W++;
                }
              }
              function P(j, Q) {
                for (var W = l, H = 0, Y; W <= d; ) {
                  Y = Q + w[W];
                  var r0 = 0 > j.a[Y] ? -1 : 1;
                  switch (O) {
                    case 0:
                      if (H = B(j.o), Y = H & 15, H >>= 4, Y === 0) 15 > H ? (L = D(H) + (1 << H), O = 4) : (H = 16, O = 1);
                      else {
                        if (Y !== 1) throw new r("invalid ACn encoding");
                        K = x(Y), O = H ? 2 : 3;
                      }
                      continue;
                    case 1:
                    case 2:
                      j.a[Y] ? j.a[Y] += r0 * (p() << A) : (H--, H === 0 && (O = O === 2 ? 3 : 0));
                      break;
                    case 3:
                      j.a[Y] ? j.a[Y] += r0 * (p() << A) : (j.a[Y] = K << A, O = 0);
                      break;
                    case 4:
                      j.a[Y] && (j.a[Y] += r0 * (p() << A));
                  }
                  W++;
                }
                O === 4 && (L--, L === 0 && (O = 0));
              }
              for (var J = 9 < arguments.length && arguments[9] !== void 0 ? arguments[9] : !1, M = h.P, k = v, g = 0, b = 0, L = 0, O = 0, K, C = t.length, V, z, F, Z, i0 = h.S ? l === 0 ? _ === 0 ? S : N : _ === 0 ? y : P : G, X = 0, T = C === 1 ? t[0].c * t[0].l : M * h.O, n0, t0; X < T; ) {
                var a0 = e ? Math.min(T - X, e) : T;
                for (V = 0; V < C; V++) t[V].m = 0;
                if (L = 0, C === 1) {
                  var R = t[0];
                  for (Z = 0; Z < a0; Z++) i0(R, 64 * ((R.c + 1) * (X / R.c | 0) + X % R.c)), X++;
                } else for (Z = 0; Z < a0; Z++) {
                  for (V = 0; V < C; V++) for (R = t[V], n0 = R.h, t0 = R.j, z = 0; z < t0; z++) for (F = 0; F < n0; F++) i0(R, 64 * ((R.c + 1) * ((X / M | 0) * R.j + z) + (X % M * R.h + F)));
                  X++;
                }
                if (b = 0, (R = u(n, v)) && R.f && ((0, _util.warn)("decodeScan - unexpected MCU data, current marker is: " + R.f), v = R.offset), R = R && R.F, !R || 65280 >= R) throw new r("marker was not found");
                if (65488 <= R && 65495 >= R) v += 2;
                else break;
              }
              return (R = u(n, v)) && R.f && ((0, _util.warn)("decodeScan - unexpected Scan data, current marker is: " + R.f), v = R.offset), v - k;
            }
            function s(n, v) {
              for (var h = v.c, t = v.l, e = new Int16Array(64), l = 0; l < t; l++) for (var d = 0; d < h; d++) {
                var _ = 64 * ((v.c + 1) * l + d), A = e, p = v.G, B = v.a;
                if (!p) throw new r("missing required Quantization Table.");
                for (var D = 0; 64 > D; D += 8) {
                  var x = B[_ + D], G = B[_ + D + 1], S = B[_ + D + 2], N = B[_ + D + 3], y = B[_ + D + 4], P = B[_ + D + 5], J = B[_ + D + 6], M = B[_ + D + 7];
                  if (x *= p[D], (G | S | N | y | P | J | M) === 0) x = 5793 * x + 512 >> 10, A[D] = x, A[D + 1] = x, A[D + 2] = x, A[D + 3] = x, A[D + 4] = x, A[D + 5] = x, A[D + 6] = x, A[D + 7] = x;
                  else {
                    G *= p[D + 1], S *= p[D + 2], N *= p[D + 3], y *= p[D + 4], P *= p[D + 5], J *= p[D + 6], M *= p[D + 7];
                    var k = 5793 * x + 128 >> 8, g = 5793 * y + 128 >> 8, b = S, L = J;
                    y = 2896 * (G - M) + 128 >> 8, M = 2896 * (G + M) + 128 >> 8, N <<= 4, P <<= 4, k = k + g + 1 >> 1, g = k - g, x = 3784 * b + 1567 * L + 128 >> 8, b = 1567 * b - 3784 * L + 128 >> 8, L = x, y = y + P + 1 >> 1, P = y - P, M = M + N + 1 >> 1, N = M - N, k = k + L + 1 >> 1, L = k - L, g = g + b + 1 >> 1, b = g - b, x = 2276 * y + 3406 * M + 2048 >> 12, y = 3406 * y - 2276 * M + 2048 >> 12, M = x, x = 799 * N + 4017 * P + 2048 >> 12, N = 4017 * N - 799 * P + 2048 >> 12, P = x, A[D] = k + M, A[D + 7] = k - M, A[D + 1] = g + P, A[D + 6] = g - P, A[D + 2] = b + N, A[D + 5] = b - N, A[D + 3] = L + y, A[D + 4] = L - y;
                  }
                }
                for (p = 0; 8 > p; ++p) x = A[p], G = A[p + 8], S = A[p + 16], N = A[p + 24], y = A[p + 32], P = A[p + 40], J = A[p + 48], M = A[p + 56], (G | S | N | y | P | J | M) === 0 ? (x = 5793 * x + 8192 >> 14, x = -2040 > x ? 0 : 2024 <= x ? 255 : x + 2056 >> 4, B[_ + p] = x, B[_ + p + 8] = x, B[_ + p + 16] = x, B[_ + p + 24] = x, B[_ + p + 32] = x, B[_ + p + 40] = x, B[_ + p + 48] = x, B[_ + p + 56] = x) : (k = 5793 * x + 2048 >> 12, g = 5793 * y + 2048 >> 12, b = S, L = J, y = 2896 * (G - M) + 2048 >> 12, M = 2896 * (G + M) + 2048 >> 12, k = (k + g + 1 >> 1) + 4112, g = k - g, x = 3784 * b + 1567 * L + 2048 >> 12, b = 1567 * b - 3784 * L + 2048 >> 12, L = x, y = y + P + 1 >> 1, P = y - P, M = M + N + 1 >> 1, N = M - N, k = k + L + 1 >> 1, L = k - L, g = g + b + 1 >> 1, b = g - b, x = 2276 * y + 3406 * M + 2048 >> 12, y = 3406 * y - 2276 * M + 2048 >> 12, M = x, x = 799 * N + 4017 * P + 2048 >> 12, N = 4017 * N - 799 * P + 2048 >> 12, P = x, x = k + M, M = k - M, G = g + P, J = g - P, S = b + N, P = b - N, N = L + y, y = L - y, x = 16 > x ? 0 : 4080 <= x ? 255 : x >> 4, G = 16 > G ? 0 : 4080 <= G ? 255 : G >> 4, S = 16 > S ? 0 : 4080 <= S ? 255 : S >> 4, N = 16 > N ? 0 : 4080 <= N ? 255 : N >> 4, y = 16 > y ? 0 : 4080 <= y ? 255 : y >> 4, P = 16 > P ? 0 : 4080 <= P ? 255 : P >> 4, J = 16 > J ? 0 : 4080 <= J ? 255 : J >> 4, M = 16 > M ? 0 : 4080 <= M ? 255 : M >> 4, B[_ + p] = x, B[_ + p + 8] = G, B[_ + p + 16] = S, B[_ + p + 24] = N, B[_ + p + 32] = y, B[_ + p + 40] = P, B[_ + p + 48] = J, B[_ + p + 56] = M);
              }
              return v.a;
            }
            function u(n, v) {
              var h = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : v, t = n.length - 1;
              if (h = h < v ? h : v, v >= t) return null;
              var e = n[v] << 8 | n[v + 1];
              if (65472 <= e && 65534 >= e) return { f: null, F: e, offset: v };
              for (var l = n[h] << 8 | n[h + 1]; !(65472 <= l && 65534 >= l); ) {
                if (++h >= t) return null;
                l = n[h] << 8 | n[h + 1];
              }
              return { f: e.toString(16), F: l, offset: h };
            }
            var w = new Uint8Array([
              0,
              1,
              8,
              16,
              9,
              2,
              3,
              10,
              17,
              24,
              32,
              25,
              18,
              11,
              4,
              5,
              12,
              19,
              26,
              33,
              40,
              48,
              41,
              34,
              27,
              20,
              13,
              6,
              7,
              14,
              21,
              28,
              35,
              42,
              49,
              56,
              57,
              50,
              43,
              36,
              29,
              22,
              15,
              23,
              30,
              37,
              44,
              51,
              58,
              59,
              52,
              45,
              38,
              31,
              39,
              46,
              53,
              60,
              61,
              54,
              47,
              55,
              62,
              63
            ]);
            f.prototype = { parse: function(n) {
              function v() {
                var b = n[d] << 8 | n[d + 1];
                return d += 2, b;
              }
              function h() {
                var b = v();
                b = d + b - 2;
                var L = u(n, b, d);
                return L && L.f && ((0, _util.warn)("readDataBlock - incorrect length, current marker is: " + L.f), b = L.offset), b = n.subarray(d, b), d += b.length, b;
              }
              function t(b) {
                for (var L = Math.ceil(b.v / 8 / b.s), O = Math.ceil(b.g / 8 / b.u), K = 0; K < b.b.length; K++) {
                  k = b.b[K];
                  var C = Math.ceil(Math.ceil(b.v / 8) * k.h / b.s), V = Math.ceil(Math.ceil(b.g / 8) * k.j / b.u);
                  k.a = new Int16Array(64 * O * k.j * (L * k.h + 1)), k.c = C, k.l = V;
                }
                b.P = L, b.O = O;
              }
              var e = (1 < arguments.length && arguments[1] !== void 0 ? arguments[1] : {}).N, l = e === void 0 ? null : e, d = 0, _ = null, A = 0;
              e = [];
              var p = [], B = [], D = v();
              if (D !== 65496) throw new r("SOI not found");
              for (D = v(); D !== 65497; ) {
                switch (D) {
                  case 65504:
                  case 65505:
                  case 65506:
                  case 65507:
                  case 65508:
                  case 65509:
                  case 65510:
                  case 65511:
                  case 65512:
                  case 65513:
                  case 65514:
                  case 65515:
                  case 65516:
                  case 65517:
                  case 65518:
                  case 65519:
                  case 65534:
                    var x = h();
                    D === 65518 && x[0] === 65 && x[1] === 100 && x[2] === 111 && x[3] === 98 && x[4] === 101 && (_ = { version: x[5] << 8 | x[6], Y: x[7] << 8 | x[8], Z: x[9] << 8 | x[10], W: x[11] });
                    break;
                  case 65499:
                    D = v() + d - 2;
                    for (var G; d < D; ) {
                      var S = n[d++], N = new Uint16Array(64);
                      if (S >> 4 === 0) for (x = 0; 64 > x; x++) G = w[x], N[G] = n[d++];
                      else if (S >> 4 === 1) for (x = 0; 64 > x; x++) G = w[x], N[G] = v();
                      else throw new r("DQT - invalid table spec");
                      e[S & 15] = N;
                    }
                    break;
                  case 65472:
                  case 65473:
                  case 65474:
                    if (y) throw new r("Only single frame JPEGs supported");
                    v();
                    var y = {};
                    for (y.X = D === 65473, y.S = D === 65474, y.precision = n[d++], D = v(), y.g = l || D, y.v = v(), y.b = [], y.C = {}, x = n[d++], D = N = S = 0; D < x; D++) {
                      G = n[d];
                      var P = n[d + 1] >> 4, J = n[d + 1] & 15;
                      S < P && (S = P), N < J && (N = J), P = y.b.push({ h: P, j: J, T: n[d + 2], G: null }), y.C[G] = P - 1, d += 3;
                    }
                    y.s = S, y.u = N, t(y);
                    break;
                  case 65476:
                    for (G = v(), D = 2; D < G; ) {
                      for (S = n[d++], N = new Uint8Array(16), x = P = 0; 16 > x; x++, d++) P += N[x] = n[d];
                      for (J = new Uint8Array(P), x = 0; x < P; x++, d++) J[x] = n[d];
                      D += 17 + P, (S >> 4 === 0 ? B : p)[S & 15] = c(N, J);
                    }
                    break;
                  case 65501:
                    v();
                    var M = v();
                    break;
                  case 65498:
                    for (x = ++A === 1 && !l, v(), S = n[d++], G = [], D = 0; D < S; D++) {
                      N = y.C[n[d++]];
                      var k = y.b[N];
                      N = n[d++], k.D = B[N >> 4], k.o = p[N & 15], G.push(k);
                    }
                    D = n[d++], S = n[d++], N = n[d++];
                    try {
                      var g = o(n, d, y, G, M, D, S, N >> 4, N & 15, x);
                      d += g;
                    } catch (b) {
                      if (b instanceof a) return (0, _util.warn)('Attempting to re-parse JPEG image using "scanLines" parameter found in DNL marker (0xFFDC) segment.'), this.parse(n, { N: b.g });
                      throw b;
                    }
                    break;
                  case 65500:
                    d += 4;
                    break;
                  case 65535:
                    n[d] !== 255 && d--;
                    break;
                  default:
                    if (n[d - 3] === 255 && 192 <= n[d - 2] && 254 >= n[d - 2]) d -= 3;
                    else if ((x = u(n, d - 2)) && x.f) (0, _util.warn)("JpegImage.parse - unexpected data, current marker is: " + x.f), d = x.offset;
                    else throw new r("unknown marker " + D.toString(16));
                }
                D = v();
              }
              for (this.width = y.v, this.height = y.g, this.A = _, this.b = [], D = 0; D < y.b.length; D++)
                k = y.b[D], (M = e[k.T]) && (k.G = M), this.b.push({ R: s(y, k), U: k.h / y.s, V: k.j / y.u, c: k.c, l: k.l });
              this.i = this.b.length;
            }, L: function(n, v) {
              var h = this.width / n, t = this.height / v, e, l, d = this.b.length, _ = n * v * d, A = new Uint8ClampedArray(_), p = new Uint32Array(n);
              for (l = 0; l < d; l++) {
                var B = this.b[l], D = B.U * h, x = B.V * t, G = l, S = B.R, N = B.c + 1 << 3;
                for (e = 0; e < n; e++) B = 0 | e * D, p[e] = (B & 4294967288) << 3 | B & 7;
                for (D = 0; D < v; D++) for (B = 0 | D * x, B = N * (B & 4294967288) | (B & 7) << 3, e = 0; e < n; e++) A[G] = S[B + p[e]], G += d;
              }
              if (t = this.M) for (l = 0; l < _; ) for (h = B = 0; B < d; B++, l++, h += 2) A[l] = (A[l] * t[h] >> 8) + t[h + 1];
              return A;
            }, w: function() {
              return this.A ? !!this.A.W : this.i === 3 ? this.B !== 0 : this.B === 1;
            }, I: function(n) {
              for (var v, h, t, e = 0, l = n.length; e < l; e += 3) v = n[e], h = n[e + 1], t = n[e + 2], n[e] = v - 179.456 + 1.402 * t, n[e + 1] = v + 135.459 - 0.344 * h - 0.714 * t, n[e + 2] = v - 226.816 + 1.772 * h;
              return n;
            }, K: function(n) {
              for (var v, h, t, e, l = 0, d = 0, _ = n.length; d < _; d += 4) v = n[d], h = n[d + 1], t = n[d + 2], e = n[d + 3], n[l++] = -122.67195406894 + h * (-660635669420364e-19 * h + 437130475926232e-18 * t - 54080610064599e-18 * v + 48449797120281e-17 * e - 0.154362151871126) + t * (-957964378445773e-18 * t + 817076911346625e-18 * v - 0.00477271405408747 * e + 1.53380253221734) + v * (961250184130688e-18 * v - 0.00266257332283933 * e + 0.48357088451265) + e * (-336197177618394e-18 * e + 0.484791561490776), n[l++] = 107.268039397724 + h * (219927104525741e-19 * h - 640992018297945e-18 * t + 659397001245577e-18 * v + 426105652938837e-18 * e - 0.176491792462875) + t * (-778269941513683e-18 * t + 0.00130872261408275 * v + 770482631801132e-18 * e - 0.151051492775562) + v * (0.00126935368114843 * v - 0.00265090189010898 * e + 0.25802910206845) + e * (-318913117588328e-18 * e - 0.213742400323665), n[l++] = -20.810012546947 + h * (-570115196973677e-18 * h - 263409051004589e-19 * t + 0.0020741088115012 * v - 0.00288260236853442 * e + 0.814272968359295) + t * (-153496057440975e-19 * t - 132689043961446e-18 * v + 560833691242812e-18 * e - 0.195152027534049) + v * (0.00174418132927582 * v - 0.00255243321439347 * e + 0.116935020465145) + e * (-343531996510555e-18 * e + 0.24165260232407);
              return n.subarray(
                0,
                l
              );
            }, J: function(n) {
              for (var v, h, t, e = 0, l = n.length; e < l; e += 4) v = n[e], h = n[e + 1], t = n[e + 2], n[e] = 434.456 - v - 1.402 * t, n[e + 1] = 119.541 - v + 0.344 * h + 0.714 * t, n[e + 2] = 481.816 - v - 1.772 * h;
              return n;
            }, H: function(n) {
              for (var v, h, t, e, l = 0, d = 1 / 255, _ = 0, A = n.length; _ < A; _ += 4) v = n[_] * d, h = n[_ + 1] * d, t = n[_ + 2] * d, e = n[_ + 3] * d, n[l++] = 255 + v * (-4.387332384609988 * v + 54.48615194189176 * h + 18.82290502165302 * t + 212.25662451639585 * e - 285.2331026137004) + h * (1.7149763477362134 * h - 5.6096736904047315 * t - 17.873870861415444 * e - 5.497006427196366) + t * (-2.5217340131683033 * t - 21.248923337353073 * e + 17.5119270841813) - e * (21.86122147463605 * e + 189.48180835922747), n[l++] = 255 + v * (8.841041422036149 * v + 60.118027045597366 * h + 6.871425592049007 * t + 31.159100130055922 * e - 79.2970844816548) + h * (-15.310361306967817 * h + 17.575251261109482 * t + 131.35250912493976 * e - 190.9453302588951) + t * (4.444339102852739 * t + 9.8632861493405 * e - 24.86741582555878) - e * (20.737325471181034 * e + 187.80453709719578), n[l++] = 255 + v * (0.8842522430003296 * v + 8.078677503112928 * h + 30.89978309703729 * t - 0.23883238689178934 * e - 14.183576799673286) + h * (10.49593273432072 * h + 63.02378494754052 * t + 50.606957656360734 * e - 112.23884253719248) + t * (0.03296041114873217 * t + 115.60384449646641 * e - 193.58209356861505) - e * (22.33816807309886 * e + 180.12613974708367);
              return n.subarray(0, l);
            }, getData: function(n, v, h) {
              if (4 < this.i) throw new r("Unsupported color mode");
              if (n = this.L(n, v), this.i === 1 && h) {
                h = n.length, v = new Uint8ClampedArray(3 * h);
                for (var t = 0, e = 0; e < h; e++) {
                  var l = n[e];
                  v[t++] = l, v[t++] = l, v[t++] = l;
                }
                return v;
              }
              if (this.i === 3 && this.w()) return this.I(n);
              if (this.i === 4) {
                if (this.w()) return h ? this.K(n) : this.J(n);
                if (h) return this.H(n);
              }
              return n;
            } }, E.JpegDecoder = f;
          })();
        })(), E.encodeImage = function(i, r, a, f) {
          var c = {
            t256: [r],
            t257: [a],
            t258: [8, 8, 8, 8],
            t259: [1],
            t262: [2],
            t273: [1e3],
            // strips offset
            t277: [4],
            t278: [a],
            /* rows per strip */
            t279: [r * a * 4],
            // strip byte counts
            t282: [1],
            t283: [1],
            t284: [1],
            t286: [0],
            t287: [0],
            t296: [1],
            t305: ["Photopea (UTIF.js)"],
            t338: [1]
          };
          if (f) for (var o in f) c[o] = f[o];
          for (var s = new Uint8Array(E.encode([c])), u = new Uint8Array(i), w = new Uint8Array(1e3 + r * a * 4), o = 0; o < s.length; o++) w[o] = s[o];
          for (var o = 0; o < u.length; o++) w[1e3 + o] = u[o];
          return w.buffer;
        }, E.encode = function(i) {
          var r = new Uint8Array(2e4), a = 4, f = E._binBE;
          r[0] = 77, r[1] = 77, r[3] = 42;
          var c = 8;
          f.writeUint(r, a, c), a += 4;
          for (var o = 0; o < i.length; o++) {
            var s = E._writeIFD(f, r, c, i[o]);
            c = s[1], o < i.length - 1 && f.writeUint(r, s[0], c);
          }
          return r.slice(0, c).buffer;
        }, E.decode = function(i) {
          E.decode._decodeG3.allow2D = null;
          var r = new Uint8Array(i), a = 0, f = E._binBE.readASCII(r, a, 2);
          a += 2;
          var c = f == "II" ? E._binLE : E._binBE;
          c.readUshort(r, a), a += 2;
          var o = c.readUint(r, a);
          a += 4;
          for (var s = []; ; ) {
            var u = E._readIFD(c, r, o, s, 0, !1);
            if (o = c.readUint(r, u), o == 0) break;
          }
          return s;
        }, E.decodeImage = function(i, r, a) {
          var f = new Uint8Array(i), c = E._binBE.readASCII(f, 0, 2);
          if (r.t256 != null) {
            r.isLE = c == "II", r.width = r.t256[0], r.height = r.t257[0];
            var o = r.t259 ? r.t259[0] : 1, s = r.t266 ? r.t266[0] : 1;
            r.t284 && r.t284[0] == 2 && $("PlanarConfiguration 2 should not be used!");
            var u;
            r.t258 ? u = Math.min(32, r.t258[0]) * r.t258.length : u = r.t277 ? r.t277[0] : 1, o == 1 && r.t279 != null && r.t278 && r.t262[0] == 32803 && (u = Math.round(r.t279[0] * 8 / (r.width * r.t278[0])));
            var w = Math.ceil(r.width * u / 8) * 8, n = r.t273;
            n == null && (n = r.t324);
            var v = r.t279;
            o == 1 && n.length == 1 && (v = [r.height * (w >>> 3)]), v == null && (v = r.t325);
            var h = new Uint8Array(r.height * (w >>> 3)), t = 0;
            if (r.t322 != null) {
              for (var e = r.t322[0], l = r.t323[0], d = Math.floor((r.width + e - 1) / e), _ = Math.floor((r.height + l - 1) / l), A = new Uint8Array(Math.ceil(e * l * u / 8) | 0), p = 0; p < _; p++)
                for (var B = 0; B < d; B++) {
                  for (var D = p * d + B, x = 0; x < A.length; x++) A[x] = 0;
                  E.decode._decompress(r, a, f, n[D], v[D], o, A, 0, s), o == 6 ? h = A : E._copyTile(A, Math.ceil(e * u / 8) | 0, l, h, Math.ceil(r.width * u / 8) | 0, r.height, Math.ceil(B * e * u / 8) | 0, p * l);
                }
              t = h.length * 8;
            } else {
              var G = r.t278 ? r.t278[0] : r.height;
              G = Math.min(G, r.height);
              for (var D = 0; D < n.length; D++)
                E.decode._decompress(r, a, f, n[D], v[D], o, h, Math.ceil(t / 8) | 0, s), t += w * G;
              t = Math.min(t, h.length * 8);
            }
            r.data = new Uint8Array(h.buffer, 0, Math.ceil(t / 8) | 0);
          }
        }, E.decode._decompress = function(i, r, a, f, c, o, s, u, w) {
          if (o == 1 || c == s.length && o != 32767) for (var n = 0; n < c; n++) s[u + n] = a[f + n];
          else if (o == 3) E.decode._decodeG3(a, f, c, s, u, i.width, w);
          else if (o == 4) E.decode._decodeG4(a, f, c, s, u, i.width, w);
          else if (o == 5) E.decode._decodeLZW(a, f, s, u);
          else if (o == 6) E.decode._decodeOldJPEG(i, a, f, c, s, u);
          else if (o == 7) E.decode._decodeNewJPEG(i, a, f, c, s, u);
          else if (o == 8)
            for (var v = new Uint8Array(a.buffer, f, c), h = m.inflate(v), t = 0; t < h.length; t++) s[u + t] = h[t];
          else o == 32767 ? E.decode._decodeARW(i, a, f, c, s, u) : o == 32773 ? E.decode._decodePackBits(a, f, c, s, u) : o == 32809 ? E.decode._decodeThunder(a, f, c, s, u) : o == 34713 ? E.decode._decodeNikon(i, r, a, f, c, s, u) : $("Unknown compression", o);
          var e = i.t258 ? Math.min(32, i.t258[0]) : 1, l = i.t277 ? i.t277[0] : 1, d = e * l >>> 3, _ = i.t278 ? i.t278[0] : i.height, A = Math.ceil(e * l * i.width / 8);
          if (e == 16 && !i.isLE && i.t33422 == null)
            for (var p = 0; p < _; p++)
              for (var B = u + p * A, D = 1; D < A; D += 2) {
                var x = s[B + D];
                s[B + D] = s[B + D - 1], s[B + D - 1] = x;
              }
          if (i.t317 && i.t317[0] == 2)
            for (var p = 0; p < _; p++) {
              var G = u + p * A;
              if (e == 16) for (var n = d; n < A; n += 2) {
                var S = (s[G + n + 1] << 8 | s[G + n]) + (s[G + n - d + 1] << 8 | s[G + n - d]);
                s[G + n] = S & 255, s[G + n + 1] = S >>> 8 & 255;
              }
              else if (l == 3) for (var n = 3; n < A; n += 3)
                s[G + n] = s[G + n] + s[G + n - 3] & 255, s[G + n + 1] = s[G + n + 1] + s[G + n - 2] & 255, s[G + n + 2] = s[G + n + 2] + s[G + n - 1] & 255;
              else for (var n = d; n < A; n++) s[G + n] = s[G + n] + s[G + n - d] & 255;
            }
        }, E.decode._ljpeg_diff = function(i, r, a) {
          var f = E.decode._getbithuff, c, o;
          return c = f(i, r, a[0], a), o = f(i, r, c, 0), (o & 1 << c - 1) == 0 && (o -= (1 << c) - 1), o;
        }, E.decode._decodeARW = function(i, r, a, f, c, o) {
          var s = i.t256[0], u = i.t257[0], w = i.t258[0], n = i.isLE ? E._binLE : E._binBE, v = s * u == f || s * u * 1.5 == f;
          if (!v) {
            u += 8;
            var h = [a, 0, 0, 0], t = new Uint16Array(32770), e = [
              3857,
              3856,
              3599,
              3342,
              3085,
              2828,
              2571,
              2314,
              2057,
              1800,
              1543,
              1286,
              1029,
              772,
              771,
              768,
              514,
              513
            ], O, l, d, y, N, _ = 0, A = E.decode._ljpeg_diff;
            for (t[0] = 15, d = O = 0; O < 18; O++)
              for (var p = 32768 >>> (e[O] >>> 8), l = 0; l < p; l++) t[++d] = e[O];
            for (y = s; y--; )
              for (N = 0; N < u + 1; N += 2)
                if (N == u && (N = 1), _ += A(r, h, t), N < u) {
                  var B = _ & 4095;
                  E.decode._putsF(c, (N * s + y) * w, B << 16 - w);
                }
            return;
          }
          if (s * u * 1.5 == f) {
            for (var O = 0; O < f; O += 3) {
              var D = r[a + O + 0], x = r[a + O + 1], G = r[a + O + 2];
              c[o + O] = x << 4 | D >>> 4, c[o + O + 1] = D << 4 | G >>> 4, c[o + O + 2] = G << 4 | x >>> 4;
            }
            return;
          }
          var S = new Uint16Array(16), N, y, P, J, M, k, g, b, L, O, K, C = new Uint8Array(s + 1);
          for (N = 0; N < u; N++) {
            for (var V = 0; V < s; V++) C[V] = r[a++];
            for (K = 0, y = 0; y < s - 30; K += 16) {
              for (J = 2047 & (P = n.readUint(C, K)), M = 2047 & P >>> 11, k = 15 & P >>> 22, g = 15 & P >>> 26, b = 0; b < 4 && 128 << b <= J - M; b++) ;
              for (L = 30, O = 0; O < 16; O++)
                O == k ? S[O] = J : O == g ? S[O] = M : (S[O] = ((n.readUshort(C, K + (L >> 3)) >>> (L & 7) & 127) << b) + M, S[O] > 2047 && (S[O] = 2047), L += 7);
              for (O = 0; O < 16; O++, y += 2) {
                var B = S[O] << 1;
                E.decode._putsF(c, (N * s + y) * w, B << 16 - w);
              }
              y -= y & 1 ? 1 : 31;
            }
          }
        }, E.decode._decodeNikon = function(i, r, a, f, c, o, s) {
          var u = [
            [
              0,
              0,
              1,
              5,
              1,
              1,
              1,
              1,
              1,
              1,
              2,
              0,
              0,
              0,
              0,
              0,
              0,
              /* 12-bit lossy */
              5,
              4,
              3,
              6,
              2,
              7,
              1,
              0,
              8,
              9,
              11,
              10,
              12
            ],
            [
              0,
              0,
              1,
              5,
              1,
              1,
              1,
              1,
              1,
              1,
              2,
              0,
              0,
              0,
              0,
              0,
              0,
              /* 12-bit lossy after split */
              57,
              90,
              56,
              39,
              22,
              5,
              4,
              3,
              2,
              1,
              0,
              11,
              12,
              12
            ],
            [
              0,
              0,
              1,
              4,
              2,
              3,
              1,
              2,
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              /* 12-bit lossless */
              5,
              4,
              6,
              3,
              7,
              2,
              8,
              1,
              9,
              0,
              10,
              11,
              12
            ],
            [
              0,
              0,
              1,
              4,
              3,
              1,
              1,
              1,
              1,
              1,
              2,
              0,
              0,
              0,
              0,
              0,
              0,
              /* 14-bit lossy */
              5,
              6,
              4,
              7,
              8,
              3,
              9,
              2,
              1,
              0,
              10,
              11,
              12,
              13,
              14
            ],
            [
              0,
              0,
              1,
              5,
              1,
              1,
              1,
              1,
              1,
              1,
              1,
              2,
              0,
              0,
              0,
              0,
              0,
              /* 14-bit lossy after split */
              8,
              92,
              75,
              58,
              41,
              7,
              6,
              5,
              4,
              3,
              2,
              1,
              0,
              13,
              14
            ],
            [
              0,
              0,
              1,
              4,
              2,
              2,
              3,
              1,
              2,
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              /* 14-bit lossless */
              7,
              6,
              8,
              5,
              9,
              4,
              10,
              3,
              11,
              12,
              2,
              0,
              1,
              13,
              14
            ]
          ], w = i.t256[0], n = i.t257[0], v = i.t258[0], h = 0, t = 0, e = E.decode._make_decoder, l = E.decode._getbithuff, d = r[0].exifIFD.makerNote, _ = d.t150 ? d.t150 : d.t140, A = 0, p = _[A++], B = _[A++];
          (p == 73 || B == 88) && (A += 2110), p == 70 && (h = 2), v == 14 && (h += 3);
          for (var D = [[0, 0], [0, 0]], x = i.isLE ? E._binLE : E._binBE, P = 0; P < 2; P++) for (var G = 0; G < 2; G++)
            D[P][G] = x.readShort(_, A), A += 2;
          var S = 1 << v & 32767, N = 0, y = x.readShort(_, A);
          A += 2, y > 1 && (N = Math.floor(S / (y - 1))), p == 68 && B == 32 && N > 0 && (t = x.readShort(_, 562));
          var P, J, M, k, g, b, L = [0, 0], O = e(u[h]), K = [f, 0, 0, 0];
          for (J = 0; J < n; J++)
            for (t && J == t && (O = e(u[h + 1])), M = 0; M < w; M++) {
              P = l(a, K, O[0], O), k = P & 15, g = P >>> 4, b = (l(a, K, k - g, 0) << 1) + 1 << g >>> 1, (b & 1 << k - 1) == 0 && (b -= (1 << k) - (g == 0 ? 1 : 0)), M < 2 ? L[M] = D[J & 1][M] += b : L[M & 1] += b;
              var C = Math.min(Math.max(L[M & 1], 0), (1 << v) - 1), V = (J * w + M) * v;
              E.decode._putsF(o, V, C << 16 - v);
            }
        }, E.decode._putsF = function(i, r, a) {
          a = a << 8 - (r & 7);
          var f = r >>> 3;
          i[f] |= a >>> 16, i[f + 1] |= a >>> 8, i[f + 2] |= a;
        }, E.decode._getbithuff = function(i, r, a, f) {
          var c = 0;
          E.decode._get_byte;
          var o, s = r[0], u = r[1], w = r[2], n = r[3];
          if (a == 0 || w < 0) return 0;
          for (; !n && w < a && (o = i[s++]) != -1 && !(n = c); )
            u = (u << 8) + o, w += 8;
          if (o = u << 32 - w >>> 32 - a, f ? (w -= f[o + 1] >>> 8, o = f[o + 1] & 255) : w -= a, w < 0) throw "e";
          return r[0] = s, r[1] = u, r[2] = w, r[3] = n, o;
        }, E.decode._make_decoder = function(i) {
          var r, a, f, c, o, s = [];
          for (r = 16; r != 0 && !i[r]; r--) ;
          var u = 17;
          for (s[0] = r, f = a = 1; a <= r; a++)
            for (c = 0; c < i[a]; c++, ++u)
              for (o = 0; o < 1 << r - a; o++)
                f <= 1 << r && (s[f++] = a << 8 | i[u]);
          return s;
        }, E.decode._decodeNewJPEG = function(i, r, a, f, c, o) {
          var s = i.t347, u = s ? s.length : 0, w = new Uint8Array(u + f);
          if (s) {
            for (var n = 216, v = 217, h = 0, t = 0; t < u - 1 && !(s[t] == 255 && s[t + 1] == v); t++)
              w[h++] = s[t];
            var e = r[a], l = r[a + 1];
            (e != 255 || l != n) && (w[h++] = e, w[h++] = l);
            for (var t = 2; t < f; t++) w[h++] = r[a + t];
          } else for (var t = 0; t < f; t++) w[t] = r[a + t];
          if (i.t262[0] == 32803 || i.t262[0] == 34892) {
            var d = i.t258[0], _ = E.LosslessJpegDecode(w), A = _.length;
            if (d == 16)
              if (i.isLE) for (var t = 0; t < A; t++)
                c[o + (t << 1)] = _[t] & 255, c[o + (t << 1) + 1] = _[t] >>> 8;
              else for (var t = 0; t < A; t++)
                c[o + (t << 1)] = _[t] >>> 8, c[o + (t << 1) + 1] = _[t] & 255;
            else if (d == 14 || d == 12)
              for (var p = 16 - d, t = 0; t < A; t++) E.decode._putsF(c, t * d, _[t] << p);
            else throw new Error("unsupported bit depth " + d);
          } else {
            var B = new E.JpegDecoder();
            B.parse(w);
            for (var D = B.getData(B.width, B.height), t = 0; t < D.length; t++) c[o + t] = D[t];
          }
          i.t262[0] == 6 && (i.t262[0] = 2);
        }, E.decode._decodeOldJPEGInit = function(i, r, a, f) {
          var c = 216, o = 219, s = 196, u = 221, w = 192, n = 218, v = 0, h = 0, t, e, l = !1, d, _, A, p = i.t513, B = p ? p[0] : 0, D = i.t514, x = D ? D[0] : 0, G = i.t324 || i.t273 || p, S = i.t530, N = 0, y = 0, P = i.t277 ? i.t277[0] : 1, J = i.t515;
          if (G && (h = G[0], l = G.length > 1), !l) {
            if (r[a] == 255 && r[a + 1] == c) return { jpegOffset: a };
            if (p != null && (r[a + B] == 255 && r[a + B + 1] == c ? v = a + B : $("JPEGInterchangeFormat does not point to SOI"), D == null ? $("JPEGInterchangeFormatLength field is missing") : (B >= h || B + x <= h) && $("JPEGInterchangeFormatLength field value is invalid"), v != null))
              return { jpegOffset: v };
          }
          if (S != null && (N = S[0], y = S[1]), p != null && D != null)
            if (x >= 2 && B + x <= h) {
              for (r[a + B + x - 2] == 255 && r[a + B + x - 1] == c ? t = new Uint8Array(x - 2) : t = new Uint8Array(x), d = 0; d < t.length; d++) t[d] = r[a + B + d];
              $("Incorrect JPEG interchange format: using JPEGInterchangeFormat offset to derive tables");
            } else $("JPEGInterchangeFormat+JPEGInterchangeFormatLength > offset to first strip or tile");
          if (t == null) {
            var M = 0, k = [];
            k[M++] = 255, k[M++] = c;
            var g = i.t519;
            if (g == null) throw new Error("JPEGQTables tag is missing");
            for (d = 0; d < g.length; d++)
              for (k[M++] = 255, k[M++] = o, k[M++] = 0, k[M++] = 67, k[M++] = d, _ = 0; _ < 64; _++) k[M++] = r[a + g[d] + _];
            for (A = 0; A < 2; A++) {
              var b = i[A == 0 ? "t520" : "t521"];
              if (b == null) throw new Error((A == 0 ? "JPEGDCTables" : "JPEGACTables") + " tag is missing");
              for (d = 0; d < b.length; d++) {
                k[M++] = 255, k[M++] = s;
                var L = 19;
                for (_ = 0; _ < 16; _++) L += r[a + b[d] + _];
                for (k[M++] = L >>> 8, k[M++] = L & 255, k[M++] = d | A << 4, _ = 0; _ < 16; _++) k[M++] = r[a + b[d] + _];
                for (_ = 0; _ < L; _++) k[M++] = r[a + b[d] + 16 + _];
              }
            }
            if (k[M++] = 255, k[M++] = w, k[M++] = 0, k[M++] = 8 + 3 * P, k[M++] = 8, k[M++] = i.height >>> 8 & 255, k[M++] = i.height & 255, k[M++] = i.width >>> 8 & 255, k[M++] = i.width & 255, k[M++] = P, P == 1)
              k[M++] = 1, k[M++] = 17, k[M++] = 0;
            else for (d = 0; d < 3; d++)
              k[M++] = d + 1, k[M++] = d != 0 ? 17 : (N & 15) << 4 | y & 15, k[M++] = d;
            J != null && J[0] != 0 && (k[M++] = 255, k[M++] = u, k[M++] = 0, k[M++] = 4, k[M++] = J[0] >>> 8 & 255, k[M++] = J[0] & 255), t = new Uint8Array(k);
          }
          var O = -1;
          for (d = 0; d < t.length - 1; ) {
            if (t[d] == 255 && t[d + 1] == w) {
              O = d;
              break;
            }
            d++;
          }
          if (O == -1) {
            var K = new Uint8Array(t.length + 10 + 3 * P);
            K.set(t);
            var C = t.length;
            if (O = t.length, t = K, t[C++] = 255, t[C++] = w, t[C++] = 0, t[C++] = 8 + 3 * P, t[C++] = 8, t[C++] = i.height >>> 8 & 255, t[C++] = i.height & 255, t[C++] = i.width >>> 8 & 255, t[C++] = i.width & 255, t[C++] = P, P == 1)
              t[C++] = 1, t[C++] = 17, t[C++] = 0;
            else for (d = 0; d < 3; d++)
              t[C++] = d + 1, t[C++] = d != 0 ? 17 : (N & 15) << 4 | y & 15, t[C++] = d;
          }
          if (r[h] == 255 && r[h + 1] == n) {
            var V = r[h + 2] << 8 | r[h + 3];
            for (e = new Uint8Array(V + 2), e[0] = r[h], e[1] = r[h + 1], e[2] = r[h + 2], e[3] = r[h + 3], d = 0; d < V - 2; d++) e[d + 4] = r[h + d + 4];
          } else {
            e = new Uint8Array(8 + 2 * P);
            var z = 0;
            if (e[z++] = 255, e[z++] = n, e[z++] = 0, e[z++] = 6 + 2 * P, e[z++] = P, P == 1)
              e[z++] = 1, e[z++] = 0;
            else for (d = 0; d < 3; d++)
              e[z++] = d + 1, e[z++] = d << 4 | d;
            e[z++] = 0, e[z++] = 63, e[z++] = 0;
          }
          return { jpegOffset: a, tables: t, sosMarker: e, sofPosition: O };
        }, E.decode._decodeOldJPEG = function(i, r, a, f, c, o) {
          var s, u, w, n, v, h = E.decode._decodeOldJPEGInit(i, r, a, f);
          if (h.jpegOffset != null)
            for (u = a + f - h.jpegOffset, n = new Uint8Array(u), s = 0; s < u; s++) n[s] = r[h.jpegOffset + s];
          else {
            for (w = h.tables.length, n = new Uint8Array(w + h.sosMarker.length + f + 2), n.set(h.tables), v = w, n[h.sofPosition + 5] = i.height >>> 8 & 255, n[h.sofPosition + 6] = i.height & 255, n[h.sofPosition + 7] = i.width >>> 8 & 255, n[h.sofPosition + 8] = i.width & 255, (r[a] != 255 || r[a + 1] != SOS) && (n.set(h.sosMarker, v), v += sosMarker.length), s = 0; s < f; s++) n[v++] = r[a + s];
            n[v++] = 255, n[v++] = EOI;
          }
          var t = new E.JpegDecoder();
          t.parse(n);
          for (var e = t.getData(t.width, t.height), s = 0; s < e.length; s++) c[o + s] = e[s];
          i.t262 && i.t262[0] == 6 && (i.t262[0] = 2);
        }, E.decode._decodePackBits = function(i, r, a, f, c) {
          for (var o = new Int8Array(i.buffer), s = new Int8Array(f.buffer), u = r + a; r < u; ) {
            var w = o[r];
            if (r++, w >= 0 && w < 128) for (var n = 0; n < w + 1; n++)
              s[c] = o[r], c++, r++;
            if (w >= -127 && w < 0) {
              for (var n = 0; n < -w + 1; n++)
                s[c] = o[r], c++;
              r++;
            }
          }
        }, E.decode._decodeThunder = function(i, r, a, f, c) {
          for (var o = [0, 1, 0, -1], s = [0, 1, 2, 3, 0, -3, -2, -1], u = r + a, w = c * 2, n = 0; r < u; ) {
            var v = i[r], h = v >>> 6, t = v & 63;
            if (r++, h == 3 && (n = t & 15, f[w >>> 1] |= n << 4 * (1 - w & 1), w++), h == 0) for (var e = 0; e < t; e++)
              f[w >>> 1] |= n << 4 * (1 - w & 1), w++;
            if (h == 2) for (var e = 0; e < 2; e++) {
              var l = t >>> 3 * (1 - e) & 7;
              l != 4 && (n += s[l], f[w >>> 1] |= n << 4 * (1 - w & 1), w++);
            }
            if (h == 1) for (var e = 0; e < 3; e++) {
              var l = t >>> 2 * (2 - e) & 3;
              l != 2 && (n += o[l], f[w >>> 1] |= n << 4 * (1 - w & 1), w++);
            }
          }
        }, E.decode._dmap = { 1: 0, "011": 1, "000011": 2, "0000011": 3, "010": -1, "000010": -2, "0000010": -3 }, E.decode._lens = (function() {
          var i = function(w, n, v, h) {
            for (var t = 0; t < n.length; t++) w[n[t]] = v + t * h;
          }, r = "00110101,000111,0111,1000,1011,1100,1110,1111,10011,10100,00111,01000,001000,000011,110100,110101,101010,101011,0100111,0001100,0001000,0010111,0000011,0000100,0101000,0101011,0010011,0100100,0011000,00000010,00000011,00011010,00011011,00010010,00010011,00010100,00010101,00010110,00010111,00101000,00101001,00101010,00101011,00101100,00101101,00000100,00000101,00001010,00001011,01010010,01010011,01010100,01010101,00100100,00100101,01011000,01011001,01011010,01011011,01001010,01001011,00110010,00110011,00110100", a = "0000110111,010,11,10,011,0011,0010,00011,000101,000100,0000100,0000101,0000111,00000100,00000111,000011000,0000010111,0000011000,0000001000,00001100111,00001101000,00001101100,00000110111,00000101000,00000010111,00000011000,000011001010,000011001011,000011001100,000011001101,000001101000,000001101001,000001101010,000001101011,000011010010,000011010011,000011010100,000011010101,000011010110,000011010111,000001101100,000001101101,000011011010,000011011011,000001010100,000001010101,000001010110,000001010111,000001100100,000001100101,000001010010,000001010011,000000100100,000000110111,000000111000,000000100111,000000101000,000001011000,000001011001,000000101011,000000101100,000001011010,000001100110,000001100111", f = "11011,10010,010111,0110111,00110110,00110111,01100100,01100101,01101000,01100111,011001100,011001101,011010010,011010011,011010100,011010101,011010110,011010111,011011000,011011001,011011010,011011011,010011000,010011001,010011010,011000,010011011", c = "0000001111,000011001000,000011001001,000001011011,000000110011,000000110100,000000110101,0000001101100,0000001101101,0000001001010,0000001001011,0000001001100,0000001001101,0000001110010,0000001110011,0000001110100,0000001110101,0000001110110,0000001110111,0000001010010,0000001010011,0000001010100,0000001010101,0000001011010,0000001011011,0000001100100,0000001100101", o = "00000001000,00000001100,00000001101,000000010010,000000010011,000000010100,000000010101,000000010110,000000010111,000000011100,000000011101,000000011110,000000011111";
          r = r.split(","), a = a.split(","), f = f.split(","), c = c.split(","), o = o.split(",");
          var s = {}, u = {};
          return i(s, r, 0, 1), i(s, f, 64, 64), i(s, o, 1792, 64), i(u, a, 0, 1), i(u, c, 64, 64), i(u, o, 1792, 64), [s, u];
        })(), E.decode._decodeG4 = function(i, r, a, f, c, o, s) {
          for (var u = E.decode, w = r << 3, n = 0, v = "", h = [], t = [], e = 0; e < o; e++) t.push(0);
          t = u._makeDiff(t);
          for (var l = 0, d = 0, _ = 0, A = 0, p = 0, B = 0, D = "", x = 0, G = Math.ceil(o / 8) * 8; w >>> 3 < r + a; ) {
            _ = u._findDiff(t, l + (l == 0 ? 0 : 1), 1 - p), A = u._findDiff(t, _, p);
            var S = 0;
            if (s == 1 && (S = i[w >>> 3] >>> 7 - (w & 7) & 1), s == 2 && (S = i[w >>> 3] >>> (w & 7) & 1), w++, v += S, D == "H") {
              if (u._lens[p][v] != null) {
                var N = u._lens[p][v];
                v = "", n += N, N < 64 && (u._addNtimes(h, n, p), l += n, p = 1 - p, n = 0, x--, x == 0 && (D = ""));
              }
            } else
              v == "0001" && (v = "", u._addNtimes(h, A - l, p), l = A), v == "001" && (v = "", D = "H", x = 2), u._dmap[v] != null && (d = _ + u._dmap[v], u._addNtimes(h, d - l, p), l = d, v = "", p = 1 - p);
            h.length == o && D == "" && (u._writeBits(h, f, c * 8 + B * G), p = 0, B++, l = 0, t = u._makeDiff(h), h = []);
          }
        }, E.decode._findDiff = function(i, r, a) {
          for (var f = 0; f < i.length; f += 2) if (i[f] >= r && i[f + 1] == a) return i[f];
        }, E.decode._makeDiff = function(i) {
          var r = [];
          i[0] == 1 && r.push(0, 1);
          for (var a = 1; a < i.length; a++) i[a - 1] != i[a] && r.push(a, i[a]);
          return r.push(i.length, 0, i.length, 1), r;
        }, E.decode._decodeG3 = function(i, r, a, f, c, o, s) {
          for (var u = E.decode, w = r << 3, n = 0, v = "", h = [], t = [], e = 0; e < o; e++) h.push(0);
          for (var l = 0, d = 0, _ = 0, A = 0, p = 0, B = -1, D = "", x = 0, G = !1, S = Math.ceil(o / 8) * 8; w >>> 3 < r + a; ) {
            _ = u._findDiff(t, l + (l == 0 ? 0 : 1), 1 - p), A = u._findDiff(t, _, p);
            var N = 0;
            if (s == 1 && (N = i[w >>> 3] >>> 7 - (w & 7) & 1), s == 2 && (N = i[w >>> 3] >>> (w & 7) & 1), w++, v += N, G) {
              if (u._lens[p][v] != null) {
                var y = u._lens[p][v];
                v = "", n += y, y < 64 && (u._addNtimes(h, n, p), p = 1 - p, n = 0);
              }
            } else if (D == "H") {
              if (u._lens[p][v] != null) {
                var y = u._lens[p][v];
                v = "", n += y, y < 64 && (u._addNtimes(h, n, p), l += n, p = 1 - p, n = 0, x--, x == 0 && (D = ""));
              }
            } else
              v == "0001" && (v = "", u._addNtimes(h, A - l, p), l = A), v == "001" && (v = "", D = "H", x = 2), u._dmap[v] != null && (d = _ + u._dmap[v], u._addNtimes(h, d - l, p), l = d, v = "", p = 1 - p);
            v.endsWith("000000000001") && (B >= 0 && u._writeBits(h, f, c * 8 + B * S), s == 1 && (G = (i[w >>> 3] >>> 7 - (w & 7) & 1) == 1), s == 2 && (G = (i[w >>> 3] >>> (w & 7) & 1) == 1), w++, u._decodeG3.allow2D == null && (u._decodeG3.allow2D = G), u._decodeG3.allow2D || (G = !0, w--), v = "", p = 0, B++, l = 0, t = u._makeDiff(h), h = []);
          }
          h.length == o && u._writeBits(h, f, c * 8 + B * S);
        }, E.decode._addNtimes = function(i, r, a) {
          for (var f = 0; f < r; f++) i.push(a);
        }, E.decode._writeBits = function(i, r, a) {
          for (var f = 0; f < i.length; f++) r[a + f >>> 3] |= i[f] << 7 - (a + f & 7);
        }, E.decode._decodeLZW = function(i, r, a, f) {
          if (E.decode._lzwTab == null) {
            for (var c = new Uint32Array(65535), o = new Uint16Array(65535), v = new Uint8Array(2e6), s = 0; s < 256; s++)
              v[s << 2] = s, c[s] = s << 2, o[s] = 1;
            E.decode._lzwTab = [c, o, v];
          }
          for (var u = E.decode._copyData, w = E.decode._lzwTab[0], n = E.decode._lzwTab[1], v = E.decode._lzwTab[2], h = 258, t = 1032, e = 9, l = r << 3, d = 256, _ = 257, A = 0, p = 0, B = 0; A = i[l >>> 3] << 16 | i[l + 8 >>> 3] << 8 | i[l + 16 >>> 3], p = A >> 24 - (l & 7) - e & (1 << e) - 1, l += e, p != _; ) {
            if (p == d) {
              if (e = 9, h = 258, t = 1032, A = i[l >>> 3] << 16 | i[l + 8 >>> 3] << 8 | i[l + 16 >>> 3], p = A >> 24 - (l & 7) - e & (1 << e) - 1, l += e, p == _) break;
              a[f] = p, f++;
            } else if (p < h) {
              var D = w[p], x = n[p];
              if (u(v, D, a, f, x), f += x, B >= h)
                w[h] = t, v[w[h]] = D[0], n[h] = 1, t = t + 1 + 3 & -4, h++;
              else {
                w[h] = t;
                var G = w[B], S = n[B];
                u(v, G, v, t, S), v[t + S] = v[D], S++, n[h] = S, h++, t = t + S + 3 & -4;
              }
              h + 1 == 1 << e && e++;
            } else {
              if (B >= h)
                w[h] = t, n[h] = 0, h++;
              else {
                w[h] = t;
                var G = w[B], S = n[B];
                u(v, G, v, t, S), v[t + S] = v[t], S++, n[h] = S, h++, u(v, t, a, f, S), f += S, t = t + S + 3 & -4;
              }
              h + 1 == 1 << e && e++;
            }
            B = p;
          }
        }, E.decode._copyData = function(i, r, a, f, c) {
          for (var o = 0; o < c; o += 4)
            a[f + o] = i[r + o], a[f + o + 1] = i[r + o + 1], a[f + o + 2] = i[r + o + 2], a[f + o + 3] = i[r + o + 3];
        }, E.tags = {}, E.ttypes = { 256: 3, 257: 3, 258: 3, 259: 3, 262: 3, 273: 4, 274: 3, 277: 3, 278: 4, 279: 4, 282: 5, 283: 5, 284: 3, 286: 5, 287: 5, 296: 3, 305: 2, 306: 2, 338: 3, 513: 4, 514: 4, 34665: 4 }, E._readIFD = function(i, r, a, f, c, o) {
          var s = i.readUshort(r, a);
          a += 2;
          var u = {};
          f.push(u), o && $("   ".repeat(c), f.length - 1, ">>>----------------");
          for (var w = 0; w < s; w++) {
            var n = i.readUshort(r, a);
            a += 2;
            var v = i.readUshort(r, a);
            a += 2;
            var h = i.readUint(r, a);
            a += 4;
            var t = i.readUint(r, a);
            a += 4;
            var e = [];
            if ((v == 1 || v == 7) && (e = new Uint8Array(r.buffer, h < 5 ? a - 4 : t, h)), v == 2) {
              var l = h < 5 ? a - 4 : t, d = r[l];
              d < 128 ? e.push(i.readASCII(r, l, h - 1)) : e = new Uint8Array(r.buffer, l, h - 1);
            }
            if (v == 3)
              for (var _ = 0; _ < h; _++) e.push(i.readUshort(r, (h < 3 ? a - 4 : t) + 2 * _));
            if (v == 4)
              for (var _ = 0; _ < h; _++) e.push(i.readUint(r, (h < 2 ? a - 4 : t) + 4 * _));
            if (v == 5)
              for (var _ = 0; _ < h; _++) e.push(i.readUint(r, t + _ * 8) / i.readUint(r, t + _ * 8 + 4));
            if (v == 8)
              for (var _ = 0; _ < h; _++) e.push(i.readShort(r, (h < 3 ? a - 4 : t) + 2 * _));
            if (v == 9)
              for (var _ = 0; _ < h; _++) e.push(i.readInt(r, (h < 2 ? a - 4 : t) + 4 * _));
            if (v == 10)
              for (var _ = 0; _ < h; _++) e.push(i.readInt(r, t + _ * 8) / i.readInt(r, t + _ * 8 + 4));
            if (v == 11)
              for (var _ = 0; _ < h; _++) e.push(i.readFloat(r, t + _ * 4));
            if (v == 12)
              for (var _ = 0; _ < h; _++) e.push(i.readDouble(r, t + _ * 8));
            if (u["t" + n] = e, h != 0 && e.length == 0 && $("unknown TIFF tag type: ", v, "num:", h), o && $("   ".repeat(c), n, v, E.tags[n], e), !(n == 330 && u.t272 && u.t272[0] == "DSLR-A100")) {
              if (n == 330 || n == 34665 || n == 50740 && i.readUshort(r, i.readUint(e, 0)) < 300) {
                for (var A = n == 50740 ? [i.readUint(e, 0)] : e, p = [], _ = 0; _ < A.length; _++) E._readIFD(i, r, A[_], p, c + 1, o);
                n == 330 && (u.subIFD = p), n == 34665 && (u.exifIFD = p[0]), n == 50740 && (u.dngPrvt = p[0]);
              }
            }
            if (n == 37500) {
              var B = e;
              if (i.readASCII(B, 0, 5) == "Nikon") u.makerNote = E.decode(B.slice(10).buffer)[0];
              else if (i.readUshort(r, t) < 300) {
                var D = [];
                E._readIFD(i, r, t, D, c + 1, o), u.makerNote = D[0];
              }
            }
          }
          return o && $("   ".repeat(c), "<<<---------------"), a;
        }, E._writeIFD = function(i, r, a, f) {
          var c = Object.keys(f);
          i.writeUshort(r, a, c.length), a += 2;
          for (var o = a + c.length * 12 + 4, s = 0; s < c.length; s++) {
            var u = c[s], w = parseInt(u.slice(1)), n = E.ttypes[w];
            if (n == null) throw new Error("unknown type of tag: " + w);
            var v = f[u];
            n == 2 && (v = v[0] + "\0");
            var h = v.length;
            i.writeUshort(r, a, w), a += 2, i.writeUshort(r, a, n), a += 2, i.writeUint(r, a, h), a += 4;
            var t = [-1, 1, 1, 2, 4, 8, 0, 0, 0, 0, 0, 0, 8][n] * h, e = a;
            if (t > 4 && (i.writeUint(r, a, o), e = o), n == 2 && i.writeASCII(r, e, v), n == 3)
              for (var l = 0; l < h; l++) i.writeUshort(r, e + 2 * l, v[l]);
            if (n == 4)
              for (var l = 0; l < h; l++) i.writeUint(r, e + 4 * l, v[l]);
            if (n == 5)
              for (var l = 0; l < h; l++)
                i.writeUint(r, e + 8 * l, Math.round(v[l] * 1e4)), i.writeUint(r, e + 8 * l + 4, 1e4);
            if (n == 12)
              for (var l = 0; l < h; l++) i.writeDouble(r, e + 8 * l, v[l]);
            t > 4 && (t += t & 1, o += t), a += 4;
          }
          return [a, o];
        }, E.toRGBA8 = function(i) {
          var r = i.width, a = i.height, f = r * a, c = f * 4, o = i.data, s = new Uint8Array(f * 4), u = i.t262 ? i.t262[0] : 2, w = i.t258 ? Math.min(32, i.t258[0]) : 1;
          if (u == 0)
            for (var n = Math.ceil(w * r / 8), v = 0; v < a; v++) {
              var h = v * n, t = v * r;
              if (w == 1) for (var e = 0; e < r; e++) {
                var l = t + e << 2, d = o[h + (e >> 3)] >> 7 - (e & 7) & 1;
                s[l] = s[l + 1] = s[l + 2] = (1 - d) * 255, s[l + 3] = 255;
              }
              if (w == 4) for (var e = 0; e < r; e++) {
                var l = t + e << 2, d = o[h + (e >> 1)] >> 4 - 4 * (e & 1) & 15;
                s[l] = s[l + 1] = s[l + 2] = (15 - d) * 17, s[l + 3] = 255;
              }
              if (w == 8) for (var e = 0; e < r; e++) {
                var l = t + e << 2, d = o[h + e];
                s[l] = s[l + 1] = s[l + 2] = 255 - d, s[l + 3] = 255;
              }
            }
          else if (u == 1)
            for (var n = Math.ceil(w * r / 8), v = 0; v < a; v++) {
              var h = v * n, t = v * r;
              if (w == 1) for (var e = 0; e < r; e++) {
                var l = t + e << 2, d = o[h + (e >> 3)] >> 7 - (e & 7) & 1;
                s[l] = s[l + 1] = s[l + 2] = d * 255, s[l + 3] = 255;
              }
              if (w == 2) for (var e = 0; e < r; e++) {
                var l = t + e << 2, d = o[h + (e >> 2)] >> 6 - 2 * (e & 3) & 3;
                s[l] = s[l + 1] = s[l + 2] = d * 85, s[l + 3] = 255;
              }
              if (w == 8) for (var e = 0; e < r; e++) {
                var l = t + e << 2, d = o[h + e];
                s[l] = s[l + 1] = s[l + 2] = d, s[l + 3] = 255;
              }
              if (w == 16) for (var e = 0; e < r; e++) {
                var l = t + e << 2, d = o[h + (2 * e + 1)];
                s[l] = s[l + 1] = s[l + 2] = Math.min(255, d), s[l + 3] = 255;
              }
            }
          else if (u == 2) {
            var _ = i.t258 ? i.t258.length : 3;
            if (w == 8) {
              if (_ == 4) for (var e = 0; e < c; e++) s[e] = o[e];
              if (_ == 3) for (var e = 0; e < f; e++) {
                var l = e << 2, A = e * 3;
                s[l] = o[A], s[l + 1] = o[A + 1], s[l + 2] = o[A + 2], s[l + 3] = 255;
              }
            } else {
              if (_ == 4) for (var e = 0; e < f; e++) {
                var l = e << 2, A = e * 8 + 1;
                s[l] = o[A], s[l + 1] = o[A + 2], s[l + 2] = o[A + 4], s[l + 3] = o[A + 6];
              }
              if (_ == 3) for (var e = 0; e < f; e++) {
                var l = e << 2, A = e * 6 + 1;
                s[l] = o[A], s[l + 1] = o[A + 2], s[l + 2] = o[A + 4], s[l + 3] = 255;
              }
            }
          } else if (u == 3)
            for (var p = i.t320, e = 0; e < f; e++) {
              var l = e << 2, B = o[e];
              s[l] = p[B] >> 8, s[l + 1] = p[256 + B] >> 8, s[l + 2] = p[512 + B] >> 8, s[l + 3] = 255;
            }
          else if (u == 5)
            for (var _ = i.t258 ? i.t258.length : 4, D = _ > 4 ? 1 : 0, e = 0; e < f; e++) {
              var l = e << 2, x = e * _, G = 255 - o[x], S = 255 - o[x + 1], N = 255 - o[x + 2], y = (255 - o[x + 3]) * (1 / 255);
              s[l] = ~~(G * y + 0.5), s[l + 1] = ~~(S * y + 0.5), s[l + 2] = ~~(N * y + 0.5), s[l + 3] = 255 * (1 - D) + o[x + 4] * D;
            }
          else $("Unknown Photometric interpretation: " + u);
          return s;
        }, E.replaceIMG = function(i) {
          i == null && (i = document.getElementsByTagName("img"));
          for (var r = ["tif", "tiff", "dng", "cr2", "nef"], a = 0; a < i.length; a++) {
            var f = i[a], c = f.getAttribute("src");
            if (c != null) {
              var o = c.split(".").pop().toLowerCase();
              if (r.indexOf(o) != -1) {
                var s = new XMLHttpRequest();
                E._xhrs.push(s), E._imgs.push(f), s.open("GET", c), s.responseType = "arraybuffer", s.onload = E._imgLoaded, s.send();
              }
            }
          }
        }, E._xhrs = [], E._imgs = [], E._imgLoaded = function(i) {
          var r = i.target.response, a = E.decode(r), f = a, c = 0, o = f[0];
          a[0].subIFD && (f = f.concat(a[0].subIFD));
          for (var s = 0; s < f.length; s++) {
            var t = f[s];
            if (!(t.t258 == null || t.t258.length < 3)) {
              var u = t.t256 * t.t257;
              u > c && (c = u, o = t);
            }
          }
          E.decodeImage(r, o, a);
          var w = E.toRGBA8(o), n = o.width, v = o.height, h = E._xhrs.indexOf(i.target), t = E._imgs[h];
          E._xhrs.splice(h, 1), E._imgs.splice(h, 1);
          var e = document.createElement("canvas");
          e.width = n, e.height = v;
          for (var l = e.getContext("2d"), d = l.createImageData(n, v), s = 0; s < w.length; s++) d.data[s] = w[s];
          l.putImageData(d, 0, 0), t.setAttribute("src", e.toDataURL());
        }, E._binBE = {
          nextZero: function(i, r) {
            for (; i[r] != 0; ) r++;
            return r;
          },
          readUshort: function(i, r) {
            return i[r] << 8 | i[r + 1];
          },
          readShort: function(i, r) {
            var a = E._binBE.ui8;
            return a[0] = i[r + 1], a[1] = i[r + 0], E._binBE.i16[0];
          },
          readInt: function(i, r) {
            var a = E._binBE.ui8;
            return a[0] = i[r + 3], a[1] = i[r + 2], a[2] = i[r + 1], a[3] = i[r + 0], E._binBE.i32[0];
          },
          readUint: function(i, r) {
            var a = E._binBE.ui8;
            return a[0] = i[r + 3], a[1] = i[r + 2], a[2] = i[r + 1], a[3] = i[r + 0], E._binBE.ui32[0];
          },
          readASCII: function(i, r, a) {
            for (var f = "", c = 0; c < a; c++) f += String.fromCharCode(i[r + c]);
            return f;
          },
          readFloat: function(i, r) {
            for (var a = E._binBE.ui8, f = 0; f < 4; f++) a[f] = i[r + 3 - f];
            return E._binBE.fl32[0];
          },
          readDouble: function(i, r) {
            for (var a = E._binBE.ui8, f = 0; f < 8; f++) a[f] = i[r + 7 - f];
            return E._binBE.fl64[0];
          },
          writeUshort: function(i, r, a) {
            i[r] = a >> 8 & 255, i[r + 1] = a & 255;
          },
          writeUint: function(i, r, a) {
            i[r] = a >> 24 & 255, i[r + 1] = a >> 16 & 255, i[r + 2] = a >> 8 & 255, i[r + 3] = a >> 0 & 255;
          },
          writeASCII: function(i, r, a) {
            for (var f = 0; f < a.length; f++) i[r + f] = a.charCodeAt(f);
          },
          writeDouble: function(i, r, a) {
            E._binBE.fl64[0] = a;
            for (var f = 0; f < 8; f++) i[r + f] = E._binBE.ui8[7 - f];
          }
        }, E._binBE.ui8 = new Uint8Array(8), E._binBE.i16 = new Int16Array(E._binBE.ui8.buffer), E._binBE.i32 = new Int32Array(E._binBE.ui8.buffer), E._binBE.ui32 = new Uint32Array(E._binBE.ui8.buffer), E._binBE.fl32 = new Float32Array(E._binBE.ui8.buffer), E._binBE.fl64 = new Float64Array(E._binBE.ui8.buffer), E._binLE = {
          nextZero: E._binBE.nextZero,
          readUshort: function(i, r) {
            return i[r + 1] << 8 | i[r];
          },
          readShort: function(i, r) {
            var a = E._binBE.ui8;
            return a[0] = i[r + 0], a[1] = i[r + 1], E._binBE.i16[0];
          },
          readInt: function(i, r) {
            var a = E._binBE.ui8;
            return a[0] = i[r + 0], a[1] = i[r + 1], a[2] = i[r + 2], a[3] = i[r + 3], E._binBE.i32[0];
          },
          readUint: function(i, r) {
            var a = E._binBE.ui8;
            return a[0] = i[r + 0], a[1] = i[r + 1], a[2] = i[r + 2], a[3] = i[r + 3], E._binBE.ui32[0];
          },
          readASCII: E._binBE.readASCII,
          readFloat: function(i, r) {
            for (var a = E._binBE.ui8, f = 0; f < 4; f++) a[f] = i[r + f];
            return E._binBE.fl32[0];
          },
          readDouble: function(i, r) {
            for (var a = E._binBE.ui8, f = 0; f < 8; f++) a[f] = i[r + f];
            return E._binBE.fl64[0];
          }
        }, E._copyTile = function(i, r, a, f, c, o, s, u) {
          for (var w = Math.min(r, c - s), n = Math.min(a, o - u), v = 0; v < n; v++)
            for (var h = (u + v) * c + s, t = v * r, e = 0; e < w; e++) f[h + e] = i[t + e];
        }, E.LosslessJpegDecode = (function() {
          function i(c) {
            this.w = c, this.N = 0, this._ = 0, this.G = 0;
          }
          i.prototype = { t: function(c) {
            this.N = Math.max(0, Math.min(this.w.length, c));
          }, i: function() {
            return this.w[this.N++];
          }, l: function() {
            var c = this.N;
            return this.N += 2, this.w[c] << 8 | this.w[c + 1];
          }, J: function() {
            return this._ == 0 && (this.G = this.w[this.N], this.N += 1 + (this.G + 1 >>> 8), this._ = 8), this.G >>> --this._ & 1;
          }, Z: function(c) {
            var o = this._, s = this.G, u = Math.min(o, c);
            c -= u, o -= u;
            for (var w = s >>> o & (1 << u) - 1; c > 0; )
              s = this.w[this.N], this.N += 1 + (s + 1 >>> 8), u = Math.min(8, c), c -= u, o = 8 - u, w <<= u, w |= s >>> o & (1 << u) - 1;
            return this._ = o, this.G = s, w;
          } };
          var r = {};
          r.X = function() {
            return [0, 0, -1];
          }, r.s = function(c, o, s) {
            c[r.Y(c, 0, s) + 2] = o;
          }, r.Y = function(c, o, s) {
            if (c[o + 2] != -1) return 0;
            if (s == 0) return o;
            for (var u = 0; u < 2; u++) {
              c[o + u] == 0 && (c[o + u] = c.length, c.push(0), c.push(0), c.push(-1));
              var w = r.Y(c, c[o + u], s - 1);
              if (w != 0) return w;
            }
            return 0;
          }, r.B = function(c, o) {
            for (var s = 0, u = 0, w = 0, n = o._, v = o.G, h = o.N; ; )
              if (n == 0 && (v = o.w[h], h += 1 + (v + 1 >>> 8), n = 8), w = v >>> --n & 1, s = c[s + w], u = c[s + 2], u != -1)
                return o._ = n, o.G = v, o.N = h, u;
            return -1;
          };
          function a(c) {
            this.z = new i(c), this.D(this.z);
          }
          a.prototype = { $: function(c, o) {
            this.Q = c.i(), this.F = c.l(), this.o = c.l();
            var s = this.O = c.i();
            this.L = [];
            for (var u = 0; u < s; u++) {
              var w = c.i();
              c.i(), c.i(), this.L[w] = u;
            }
            c.t(c.N + o - (6 + s * 3));
          }, e: function() {
            var c = 0, o = this.z.i();
            this.H == null && (this.H = {});
            for (var s = this.H[o] = r.X(), u = [], w = 0; w < 16; w++)
              u[w] = this.z.i(), c += u[w];
            for (var w = 0; w < 16; w++) for (var n = 0; n < u[w]; n++) r.s(s, this.z.i(), w + 1);
            return c + 17;
          }, W: function(c) {
            for (; c > 0; ) c -= this.e();
          }, p: function(c, o) {
            var s = c.i();
            this.U || (this.U = []);
            for (var u = 0; u < s; u++) {
              var w = c.i(), n = c.i();
              this.U[this.L[w]] = this.H[n >>> 4];
            }
            this.g = c.i(), c.t(c.N + o - (2 + s * 2));
          }, D: function(c) {
            var o = !1, s = c.l();
            if (s === a.q)
              do {
                var s = c.l(), u = c.l() - 2;
                switch (s) {
                  case a.m:
                    this.$(c, u);
                    break;
                  case a.K:
                    this.W(u);
                    break;
                  case a.V:
                    this.p(c, u), o = !0;
                    break;
                  default:
                    c.t(c.N + u);
                    break;
                }
              } while (!o);
          }, I: function(c, o) {
            var s = r.B(o, c);
            if (s == 16) return -32768;
            var u = c.Z(s);
            return (u & 1 << s - 1) == 0 && (u -= (1 << s) - 1), u;
          }, B: function(c, o) {
            for (var s = this.z, u = this.O, w = this.F, n = this.I, v = this.g, h = this.o * u, t = this.U, e = 0; e < u; e++)
              c[e] = n(s, t[e]) + (1 << this.Q - 1);
            for (var l = u; l < h; l += u)
              for (var e = 0; e < u; e++) c[l + e] = n(s, t[e]) + c[l + e - u];
            for (var d = o, _ = 1; _ < w; _++) {
              for (var e = 0; e < u; e++)
                c[d + e] = n(s, t[e]) + c[d + e - o];
              for (var l = u; l < h; l += u)
                for (var e = 0; e < u; e++) {
                  var A = d + l + e, p = c[A - u];
                  v == 6 && (p = c[A - o] + (p - c[A - u - o] >>> 1)), c[A] = p + n(s, t[e]);
                }
              d += o;
            }
          } }, a.m = 65475, a.K = 65476, a.q = 65496, a.V = 65498;
          function f(c) {
            var o = new a(c), s = o.Q > 8 ? Uint16Array : Uint8Array, u = new s(o.o * o.F * o.O), w = o.o * o.O;
            return o.B(u, w), u;
          }
          return f;
        })();
      })(I, q);
    })();
  })(e0)), e0.exports;
}
var v0 = u0();
const f0 = /* @__PURE__ */ h0(v0), w0 = /* @__PURE__ */ c0({
  __proto__: null,
  default: f0
}, [v0]);
export {
  w0 as U
};
