import { n as st, a8 as Ve, aB as Be, R as Ie, u as fe, bd as pe, bb as ce, H as Xe, g as We, q as je, T as $e, k as qe, S as Qe, F as Ze, B as Je, b as Ke, v as ti, I as ei, E as ii, J as ri, L as ni, bc as oi, be as ai, a2 as ve } from "./engine-Cqwba5Lg.js";
import { t as si } from "./chunk-JWPE2WC7-CGEmUMMZ-DoW39wIs.js";
import { j as hi } from "./cynefin-EF2NZ3EQ-BAFKjCgt-PW8CTvkX.js";
import { Q as xe } from "./cytoscape.esm-DNVBdDJ1-h5GujgIl.js";
var we = /* @__PURE__ */ ve(((T, P, H) => {
  (function(_, O) {
    typeof T == "object" && typeof P == "object" ? P.exports = O() : typeof T == "object" ? T.layoutBase = O() : _.layoutBase = O();
  })(H, function() {
    return (function(_) {
      var O = {};
      function w(f) {
        if (O[f]) return O[f].exports;
        var n = O[f] = {
          i: f,
          l: !1,
          exports: {}
        };
        return _[f].call(n.exports, n, n.exports, w), n.l = !0, n.exports;
      }
      return w.m = _, w.c = O, w.i = function(f) {
        return f;
      }, w.d = function(f, n, o) {
        w.o(f, n) || Object.defineProperty(f, n, {
          configurable: !1,
          enumerable: !0,
          get: o
        });
      }, w.n = function(f) {
        var n = f && f.__esModule ? function() {
          return f.default;
        } : function() {
          return f;
        };
        return w.d(n, "a", n), n;
      }, w.o = function(f, n) {
        return Object.prototype.hasOwnProperty.call(f, n);
      }, w.p = "", w(w.s = 28);
    })([
      (function(_, O, w) {
        function f() {
        }
        f.QUALITY = 1, f.DEFAULT_CREATE_BENDS_AS_NEEDED = !1, f.DEFAULT_INCREMENTAL = !1, f.DEFAULT_ANIMATION_ON_LAYOUT = !0, f.DEFAULT_ANIMATION_DURING_LAYOUT = !1, f.DEFAULT_ANIMATION_PERIOD = 50, f.DEFAULT_UNIFORM_LEAF_NODE_SIZES = !1, f.DEFAULT_GRAPH_MARGIN = 15, f.NODE_DIMENSIONS_INCLUDE_LABELS = !1, f.SIMPLE_NODE_SIZE = 40, f.SIMPLE_NODE_HALF_SIZE = f.SIMPLE_NODE_SIZE / 2, f.EMPTY_COMPOUND_NODE_SIZE = 40, f.MIN_EDGE_LENGTH = 1, f.WORLD_BOUNDARY = 1e6, f.INITIAL_WORLD_BOUNDARY = f.WORLD_BOUNDARY / 1e3, f.WORLD_CENTER_X = 1200, f.WORLD_CENTER_Y = 900, _.exports = f;
      }),
      (function(_, O, w) {
        var f = w(2), n = w(8), o = w(9);
        function t(s, i, p) {
          f.call(this, p), this.isOverlapingSourceAndTarget = !1, this.vGraphObject = p, this.bendpoints = [], this.source = s, this.target = i;
        }
        t.prototype = Object.create(f.prototype);
        for (var e in f) t[e] = f[e];
        t.prototype.getSource = function() {
          return this.source;
        }, t.prototype.getTarget = function() {
          return this.target;
        }, t.prototype.isInterGraph = function() {
          return this.isInterGraph;
        }, t.prototype.getLength = function() {
          return this.length;
        }, t.prototype.isOverlapingSourceAndTarget = function() {
          return this.isOverlapingSourceAndTarget;
        }, t.prototype.getBendpoints = function() {
          return this.bendpoints;
        }, t.prototype.getLca = function() {
          return this.lca;
        }, t.prototype.getSourceInLca = function() {
          return this.sourceInLca;
        }, t.prototype.getTargetInLca = function() {
          return this.targetInLca;
        }, t.prototype.getOtherEnd = function(s) {
          if (this.source === s) return this.target;
          if (this.target === s) return this.source;
          throw "Node is not incident with this edge";
        }, t.prototype.getOtherEndInGraph = function(s, i) {
          for (var p = this.getOtherEnd(s), a = i.getGraphManager().getRoot(); ; ) {
            if (p.getOwner() == i) return p;
            if (p.getOwner() == a) break;
            p = p.getOwner().getParent();
          }
          return null;
        }, t.prototype.updateLength = function() {
          var s = new Array(4);
          this.isOverlapingSourceAndTarget = n.getIntersection(this.target.getRect(), this.source.getRect(), s), this.isOverlapingSourceAndTarget || (this.lengthX = s[0] - s[2], this.lengthY = s[1] - s[3], Math.abs(this.lengthX) < 1 && (this.lengthX = o.sign(this.lengthX)), Math.abs(this.lengthY) < 1 && (this.lengthY = o.sign(this.lengthY)), this.length = Math.sqrt(this.lengthX * this.lengthX + this.lengthY * this.lengthY));
        }, t.prototype.updateLengthSimple = function() {
          this.lengthX = this.target.getCenterX() - this.source.getCenterX(), this.lengthY = this.target.getCenterY() - this.source.getCenterY(), Math.abs(this.lengthX) < 1 && (this.lengthX = o.sign(this.lengthX)), Math.abs(this.lengthY) < 1 && (this.lengthY = o.sign(this.lengthY)), this.length = Math.sqrt(this.lengthX * this.lengthX + this.lengthY * this.lengthY);
        }, _.exports = t;
      }),
      (function(_, O, w) {
        function f(n) {
          this.vGraphObject = n;
        }
        _.exports = f;
      }),
      (function(_, O, w) {
        var f = w(2), n = w(10), o = w(13), t = w(0), e = w(16), s = w(5);
        function i(a, r, c, h) {
          c == null && h == null && (h = r), f.call(this, h), a.graphManager != null && (a = a.graphManager), this.estimatedSize = n.MIN_VALUE, this.inclusionTreeDepth = n.MAX_VALUE, this.vGraphObject = h, this.edges = [], this.graphManager = a, c != null && r != null ? this.rect = new o(r.x, r.y, c.width, c.height) : this.rect = new o();
        }
        i.prototype = Object.create(f.prototype);
        for (var p in f) i[p] = f[p];
        i.prototype.getEdges = function() {
          return this.edges;
        }, i.prototype.getChild = function() {
          return this.child;
        }, i.prototype.getOwner = function() {
          return this.owner;
        }, i.prototype.getWidth = function() {
          return this.rect.width;
        }, i.prototype.setWidth = function(a) {
          this.rect.width = a;
        }, i.prototype.getHeight = function() {
          return this.rect.height;
        }, i.prototype.setHeight = function(a) {
          this.rect.height = a;
        }, i.prototype.getCenterX = function() {
          return this.rect.x + this.rect.width / 2;
        }, i.prototype.getCenterY = function() {
          return this.rect.y + this.rect.height / 2;
        }, i.prototype.getCenter = function() {
          return new s(this.rect.x + this.rect.width / 2, this.rect.y + this.rect.height / 2);
        }, i.prototype.getLocation = function() {
          return new s(this.rect.x, this.rect.y);
        }, i.prototype.getRect = function() {
          return this.rect;
        }, i.prototype.getDiagonal = function() {
          return Math.sqrt(this.rect.width * this.rect.width + this.rect.height * this.rect.height);
        }, i.prototype.getHalfTheDiagonal = function() {
          return Math.sqrt(this.rect.height * this.rect.height + this.rect.width * this.rect.width) / 2;
        }, i.prototype.setRect = function(a, r) {
          this.rect.x = a.x, this.rect.y = a.y, this.rect.width = r.width, this.rect.height = r.height;
        }, i.prototype.setCenter = function(a, r) {
          this.rect.x = a - this.rect.width / 2, this.rect.y = r - this.rect.height / 2;
        }, i.prototype.setLocation = function(a, r) {
          this.rect.x = a, this.rect.y = r;
        }, i.prototype.moveBy = function(a, r) {
          this.rect.x += a, this.rect.y += r;
        }, i.prototype.getEdgeListToNode = function(a) {
          var r = [], c = this;
          return c.edges.forEach(function(h) {
            if (h.target == a) {
              if (h.source != c) throw "Incorrect edge source!";
              r.push(h);
            }
          }), r;
        }, i.prototype.getEdgesBetween = function(a) {
          var r = [], c = this;
          return c.edges.forEach(function(h) {
            if (!(h.source == c || h.target == c)) throw "Incorrect edge source and/or target";
            (h.target == a || h.source == a) && r.push(h);
          }), r;
        }, i.prototype.getNeighborsList = function() {
          var a = /* @__PURE__ */ new Set(), r = this;
          return r.edges.forEach(function(c) {
            if (c.source == r) a.add(c.target);
            else {
              if (c.target != r) throw "Incorrect incidency!";
              a.add(c.source);
            }
          }), a;
        }, i.prototype.withChildren = function() {
          var a = /* @__PURE__ */ new Set(), r, c;
          if (a.add(this), this.child != null)
            for (var h = this.child.getNodes(), g = 0; g < h.length; g++)
              r = h[g], c = r.withChildren(), c.forEach(function(d) {
                a.add(d);
              });
          return a;
        }, i.prototype.getNoOfChildren = function() {
          var a = 0, r;
          if (this.child == null) a = 1;
          else
            for (var c = this.child.getNodes(), h = 0; h < c.length; h++)
              r = c[h], a += r.getNoOfChildren();
          return a == 0 && (a = 1), a;
        }, i.prototype.getEstimatedSize = function() {
          if (this.estimatedSize == n.MIN_VALUE) throw "assert failed";
          return this.estimatedSize;
        }, i.prototype.calcEstimatedSize = function() {
          return this.child == null ? this.estimatedSize = (this.rect.width + this.rect.height) / 2 : (this.estimatedSize = this.child.calcEstimatedSize(), this.rect.width = this.estimatedSize, this.rect.height = this.estimatedSize, this.estimatedSize);
        }, i.prototype.scatter = function() {
          var a, r, c = -t.INITIAL_WORLD_BOUNDARY, h = t.INITIAL_WORLD_BOUNDARY;
          a = t.WORLD_CENTER_X + e.nextDouble() * (h - c) + c;
          var g = -t.INITIAL_WORLD_BOUNDARY, d = t.INITIAL_WORLD_BOUNDARY;
          r = t.WORLD_CENTER_Y + e.nextDouble() * (d - g) + g, this.rect.x = a, this.rect.y = r;
        }, i.prototype.updateBounds = function() {
          if (this.getChild() == null) throw "assert failed";
          if (this.getChild().getNodes().length != 0) {
            var a = this.getChild();
            if (a.updateBounds(!0), this.rect.x = a.getLeft(), this.rect.y = a.getTop(), this.setWidth(a.getRight() - a.getLeft()), this.setHeight(a.getBottom() - a.getTop()), t.NODE_DIMENSIONS_INCLUDE_LABELS) {
              var r = a.getRight() - a.getLeft(), c = a.getBottom() - a.getTop();
              this.labelWidth && (this.labelPosHorizontal == "left" ? (this.rect.x -= this.labelWidth, this.setWidth(r + this.labelWidth)) : this.labelPosHorizontal == "center" && this.labelWidth > r ? (this.rect.x -= (this.labelWidth - r) / 2, this.setWidth(this.labelWidth)) : this.labelPosHorizontal == "right" && this.setWidth(r + this.labelWidth)), this.labelHeight && (this.labelPosVertical == "top" ? (this.rect.y -= this.labelHeight, this.setHeight(c + this.labelHeight)) : this.labelPosVertical == "center" && this.labelHeight > c ? (this.rect.y -= (this.labelHeight - c) / 2, this.setHeight(this.labelHeight)) : this.labelPosVertical == "bottom" && this.setHeight(c + this.labelHeight));
            }
          }
        }, i.prototype.getInclusionTreeDepth = function() {
          if (this.inclusionTreeDepth == n.MAX_VALUE) throw "assert failed";
          return this.inclusionTreeDepth;
        }, i.prototype.transform = function(a) {
          var r = this.rect.x;
          r > t.WORLD_BOUNDARY ? r = t.WORLD_BOUNDARY : r < -t.WORLD_BOUNDARY && (r = -t.WORLD_BOUNDARY);
          var c = this.rect.y;
          c > t.WORLD_BOUNDARY ? c = t.WORLD_BOUNDARY : c < -t.WORLD_BOUNDARY && (c = -t.WORLD_BOUNDARY);
          var h = new s(r, c), g = a.inverseTransformPoint(h);
          this.setLocation(g.x, g.y);
        }, i.prototype.getLeft = function() {
          return this.rect.x;
        }, i.prototype.getRight = function() {
          return this.rect.x + this.rect.width;
        }, i.prototype.getTop = function() {
          return this.rect.y;
        }, i.prototype.getBottom = function() {
          return this.rect.y + this.rect.height;
        }, i.prototype.getParent = function() {
          return this.owner == null ? null : this.owner.getParent();
        }, _.exports = i;
      }),
      (function(_, O, w) {
        var f = w(0);
        function n() {
        }
        for (var o in f) n[o] = f[o];
        n.MAX_ITERATIONS = 2500, n.DEFAULT_EDGE_LENGTH = 50, n.DEFAULT_SPRING_STRENGTH = 0.45, n.DEFAULT_REPULSION_STRENGTH = 4500, n.DEFAULT_GRAVITY_STRENGTH = 0.4, n.DEFAULT_COMPOUND_GRAVITY_STRENGTH = 1, n.DEFAULT_GRAVITY_RANGE_FACTOR = 3.8, n.DEFAULT_COMPOUND_GRAVITY_RANGE_FACTOR = 1.5, n.DEFAULT_USE_SMART_IDEAL_EDGE_LENGTH_CALCULATION = !0, n.DEFAULT_USE_SMART_REPULSION_RANGE_CALCULATION = !0, n.DEFAULT_COOLING_FACTOR_INCREMENTAL = 0.3, n.COOLING_ADAPTATION_FACTOR = 0.33, n.ADAPTATION_LOWER_NODE_LIMIT = 1e3, n.ADAPTATION_UPPER_NODE_LIMIT = 5e3, n.MAX_NODE_DISPLACEMENT_INCREMENTAL = 100, n.MAX_NODE_DISPLACEMENT = n.MAX_NODE_DISPLACEMENT_INCREMENTAL * 3, n.MIN_REPULSION_DIST = n.DEFAULT_EDGE_LENGTH / 10, n.CONVERGENCE_CHECK_PERIOD = 100, n.PER_LEVEL_IDEAL_EDGE_LENGTH_FACTOR = 0.1, n.MIN_EDGE_LENGTH = 1, n.GRID_CALCULATION_CHECK_PERIOD = 10, _.exports = n;
      }),
      (function(_, O, w) {
        function f(n, o) {
          n == null && o == null ? (this.x = 0, this.y = 0) : (this.x = n, this.y = o);
        }
        f.prototype.getX = function() {
          return this.x;
        }, f.prototype.getY = function() {
          return this.y;
        }, f.prototype.setX = function(n) {
          this.x = n;
        }, f.prototype.setY = function(n) {
          this.y = n;
        }, f.prototype.getDifference = function(n) {
          return new DimensionD(this.x - n.x, this.y - n.y);
        }, f.prototype.getCopy = function() {
          return new f(this.x, this.y);
        }, f.prototype.translate = function(n) {
          return this.x += n.width, this.y += n.height, this;
        }, _.exports = f;
      }),
      (function(_, O, w) {
        var f = w(2), n = w(10), o = w(0), t = w(7), e = w(3), s = w(1), i = w(13), p = w(12), a = w(11);
        function r(h, g, d) {
          f.call(this, d), this.estimatedSize = n.MIN_VALUE, this.margin = o.DEFAULT_GRAPH_MARGIN, this.edges = [], this.nodes = [], this.isConnected = !1, this.parent = h, g != null && g instanceof t ? this.graphManager = g : g != null && g instanceof Layout && (this.graphManager = g.graphManager);
        }
        r.prototype = Object.create(f.prototype);
        for (var c in f) r[c] = f[c];
        r.prototype.getNodes = function() {
          return this.nodes;
        }, r.prototype.getEdges = function() {
          return this.edges;
        }, r.prototype.getGraphManager = function() {
          return this.graphManager;
        }, r.prototype.getParent = function() {
          return this.parent;
        }, r.prototype.getLeft = function() {
          return this.left;
        }, r.prototype.getRight = function() {
          return this.right;
        }, r.prototype.getTop = function() {
          return this.top;
        }, r.prototype.getBottom = function() {
          return this.bottom;
        }, r.prototype.isConnected = function() {
          return this.isConnected;
        }, r.prototype.add = function(h, g, d) {
          if (g == null && d == null) {
            var v = h;
            if (this.graphManager == null) throw "Graph has no graph mgr!";
            if (this.getNodes().indexOf(v) > -1) throw "Node already in graph!";
            return v.owner = this, this.getNodes().push(v), v;
          } else {
            var N = h;
            if (!(this.getNodes().indexOf(g) > -1 && this.getNodes().indexOf(d) > -1)) throw "Source or target not in graph!";
            if (!(g.owner == d.owner && g.owner == this)) throw "Both owners must be this graph!";
            return g.owner != d.owner ? null : (N.source = g, N.target = d, N.isInterGraph = !1, this.getEdges().push(N), g.edges.push(N), d != g && d.edges.push(N), N);
          }
        }, r.prototype.remove = function(h) {
          var g = h;
          if (h instanceof e) {
            if (g == null) throw "Node is null!";
            if (!(g.owner != null && g.owner == this)) throw "Owner graph is invalid!";
            if (this.graphManager == null) throw "Owner graph manager is invalid!";
            for (var d = g.edges.slice(), v, N = d.length, M = 0; M < N; M++)
              v = d[M], v.isInterGraph ? this.graphManager.remove(v) : v.source.owner.remove(v);
            var R = this.nodes.indexOf(g);
            if (R == -1) throw "Node not in owner node list!";
            this.nodes.splice(R, 1);
          } else if (h instanceof s) {
            var v = h;
            if (v == null) throw "Edge is null!";
            if (!(v.source != null && v.target != null)) throw "Source and/or target is null!";
            if (!(v.source.owner != null && v.target.owner != null && v.source.owner == this && v.target.owner == this)) throw "Source and/or target owner is invalid!";
            var S = v.source.edges.indexOf(v), G = v.target.edges.indexOf(v);
            if (!(S > -1 && G > -1)) throw "Source and/or target doesn't know this edge!";
            v.source.edges.splice(S, 1), v.target != v.source && v.target.edges.splice(G, 1);
            var R = v.source.owner.getEdges().indexOf(v);
            if (R == -1) throw "Not in owner's edge list!";
            v.source.owner.getEdges().splice(R, 1);
          }
        }, r.prototype.updateLeftTop = function() {
          for (var h = n.MAX_VALUE, g = n.MAX_VALUE, d, v, N, M = this.getNodes(), R = M.length, S = 0; S < R; S++) {
            var G = M[S];
            d = G.getTop(), v = G.getLeft(), h > d && (h = d), g > v && (g = v);
          }
          return h == n.MAX_VALUE ? null : (M[0].getParent().paddingLeft != null ? N = M[0].getParent().paddingLeft : N = this.margin, this.left = g - N, this.top = h - N, new p(this.left, this.top));
        }, r.prototype.updateBounds = function(h) {
          for (var g = n.MAX_VALUE, d = -n.MAX_VALUE, v = n.MAX_VALUE, N = -n.MAX_VALUE, M, R, S, G, z, X = this.nodes, x = X.length, Q = 0; Q < x; Q++) {
            var l = X[Q];
            h && l.child != null && l.updateBounds(), M = l.getLeft(), R = l.getRight(), S = l.getTop(), G = l.getBottom(), g > M && (g = M), d < R && (d = R), v > S && (v = S), N < G && (N = G);
          }
          var y = new i(g, v, d - g, N - v);
          g == n.MAX_VALUE && (this.left = this.parent.getLeft(), this.right = this.parent.getRight(), this.top = this.parent.getTop(), this.bottom = this.parent.getBottom()), X[0].getParent().paddingLeft != null ? z = X[0].getParent().paddingLeft : z = this.margin, this.left = y.x - z, this.right = y.x + y.width + z, this.top = y.y - z, this.bottom = y.y + y.height + z;
        }, r.calculateBounds = function(h) {
          for (var g = n.MAX_VALUE, d = -n.MAX_VALUE, v = n.MAX_VALUE, N = -n.MAX_VALUE, M, R, S, G, z = h.length, X = 0; X < z; X++) {
            var x = h[X];
            M = x.getLeft(), R = x.getRight(), S = x.getTop(), G = x.getBottom(), g > M && (g = M), d < R && (d = R), v > S && (v = S), N < G && (N = G);
          }
          return new i(g, v, d - g, N - v);
        }, r.prototype.getInclusionTreeDepth = function() {
          return this == this.graphManager.getRoot() ? 1 : this.parent.getInclusionTreeDepth();
        }, r.prototype.getEstimatedSize = function() {
          if (this.estimatedSize == n.MIN_VALUE) throw "assert failed";
          return this.estimatedSize;
        }, r.prototype.calcEstimatedSize = function() {
          for (var h = 0, g = this.nodes, d = g.length, v = 0; v < d; v++) {
            var N = g[v];
            h += N.calcEstimatedSize();
          }
          return h == 0 ? this.estimatedSize = o.EMPTY_COMPOUND_NODE_SIZE : this.estimatedSize = h / Math.sqrt(this.nodes.length), this.estimatedSize;
        }, r.prototype.updateConnected = function() {
          var h = this;
          if (this.nodes.length == 0) {
            this.isConnected = !0;
            return;
          }
          var g = new a(), d = /* @__PURE__ */ new Set(), v = this.nodes[0], N, M;
          for (v.withChildren().forEach(function(z) {
            g.push(z), d.add(z);
          }); g.length !== 0; ) {
            v = g.shift(), N = v.getEdges();
            for (var R = N.length, S = 0; S < R; S++)
              M = N[S].getOtherEndInGraph(v, this), M != null && !d.has(M) && M.withChildren().forEach(function(z) {
                g.push(z), d.add(z);
              });
          }
          if (this.isConnected = !1, d.size >= this.nodes.length) {
            var G = 0;
            d.forEach(function(z) {
              z.owner == h && G++;
            }), G == this.nodes.length && (this.isConnected = !0);
          }
        }, _.exports = r;
      }),
      (function(_, O, w) {
        var f, n = w(1);
        function o(t) {
          f = w(6), this.layout = t, this.graphs = [], this.edges = [];
        }
        o.prototype.addRoot = function() {
          var t = this.layout.newGraph(), e = this.layout.newNode(null), s = this.add(t, e);
          return this.setRootGraph(s), this.rootGraph;
        }, o.prototype.add = function(t, e, s, i, p) {
          if (s == null && i == null && p == null) {
            if (t == null) throw "Graph is null!";
            if (e == null) throw "Parent node is null!";
            if (this.graphs.indexOf(t) > -1) throw "Graph already in this graph mgr!";
            if (this.graphs.push(t), t.parent != null) throw "Already has a parent!";
            if (e.child != null) throw "Already has a child!";
            return t.parent = e, e.child = t, t;
          } else {
            p = s, i = e, s = t;
            var a = i.getOwner(), r = p.getOwner();
            if (!(a != null && a.getGraphManager() == this)) throw "Source not in this graph mgr!";
            if (!(r != null && r.getGraphManager() == this)) throw "Target not in this graph mgr!";
            if (a == r)
              return s.isInterGraph = !1, a.add(s, i, p);
            if (s.isInterGraph = !0, s.source = i, s.target = p, this.edges.indexOf(s) > -1) throw "Edge already in inter-graph edge list!";
            if (this.edges.push(s), !(s.source != null && s.target != null)) throw "Edge source and/or target is null!";
            if (!(s.source.edges.indexOf(s) == -1 && s.target.edges.indexOf(s) == -1)) throw "Edge already in source and/or target incidency list!";
            return s.source.edges.push(s), s.target.edges.push(s), s;
          }
        }, o.prototype.remove = function(t) {
          if (t instanceof f) {
            var e = t;
            if (e.getGraphManager() != this) throw "Graph not in this graph mgr";
            if (!(e == this.rootGraph || e.parent != null && e.parent.graphManager == this)) throw "Invalid parent node!";
            var s = [];
            s = s.concat(e.getEdges());
            for (var i, p = s.length, a = 0; a < p; a++)
              i = s[a], e.remove(i);
            var r = [];
            r = r.concat(e.getNodes());
            var c;
            p = r.length;
            for (var a = 0; a < p; a++)
              c = r[a], e.remove(c);
            e == this.rootGraph && this.setRootGraph(null);
            var h = this.graphs.indexOf(e);
            this.graphs.splice(h, 1), e.parent = null;
          } else if (t instanceof n) {
            if (i = t, i == null) throw "Edge is null!";
            if (!i.isInterGraph) throw "Not an inter-graph edge!";
            if (!(i.source != null && i.target != null)) throw "Source and/or target is null!";
            if (!(i.source.edges.indexOf(i) != -1 && i.target.edges.indexOf(i) != -1)) throw "Source and/or target doesn't know this edge!";
            var h = i.source.edges.indexOf(i);
            if (i.source.edges.splice(h, 1), h = i.target.edges.indexOf(i), i.target.edges.splice(h, 1), !(i.source.owner != null && i.source.owner.getGraphManager() != null)) throw "Edge owner graph or owner graph manager is null!";
            if (i.source.owner.getGraphManager().edges.indexOf(i) == -1) throw "Not in owner graph manager's edge list!";
            var h = i.source.owner.getGraphManager().edges.indexOf(i);
            i.source.owner.getGraphManager().edges.splice(h, 1);
          }
        }, o.prototype.updateBounds = function() {
          this.rootGraph.updateBounds(!0);
        }, o.prototype.getGraphs = function() {
          return this.graphs;
        }, o.prototype.getAllNodes = function() {
          if (this.allNodes == null) {
            for (var t = [], e = this.getGraphs(), s = e.length, i = 0; i < s; i++) t = t.concat(e[i].getNodes());
            this.allNodes = t;
          }
          return this.allNodes;
        }, o.prototype.resetAllNodes = function() {
          this.allNodes = null;
        }, o.prototype.resetAllEdges = function() {
          this.allEdges = null;
        }, o.prototype.resetAllNodesToApplyGravitation = function() {
          this.allNodesToApplyGravitation = null;
        }, o.prototype.getAllEdges = function() {
          if (this.allEdges == null) {
            var t = [], e = this.getGraphs();
            e.length;
            for (var s = 0; s < e.length; s++) t = t.concat(e[s].getEdges());
            t = t.concat(this.edges), this.allEdges = t;
          }
          return this.allEdges;
        }, o.prototype.getAllNodesToApplyGravitation = function() {
          return this.allNodesToApplyGravitation;
        }, o.prototype.setAllNodesToApplyGravitation = function(t) {
          if (this.allNodesToApplyGravitation != null) throw "assert failed";
          this.allNodesToApplyGravitation = t;
        }, o.prototype.getRoot = function() {
          return this.rootGraph;
        }, o.prototype.setRootGraph = function(t) {
          if (t.getGraphManager() != this) throw "Root not in this graph mgr!";
          this.rootGraph = t, t.parent == null && (t.parent = this.layout.newNode("Root node"));
        }, o.prototype.getLayout = function() {
          return this.layout;
        }, o.prototype.isOneAncestorOfOther = function(t, e) {
          if (!(t != null && e != null)) throw "assert failed";
          if (t == e) return !0;
          var s = t.getOwner(), i;
          do {
            if (i = s.getParent(), i == null) break;
            if (i == e) return !0;
            if (s = i.getOwner(), s == null) break;
          } while (!0);
          s = e.getOwner();
          do {
            if (i = s.getParent(), i == null) break;
            if (i == t) return !0;
            if (s = i.getOwner(), s == null) break;
          } while (!0);
          return !1;
        }, o.prototype.calcLowestCommonAncestors = function() {
          for (var t, e, s, i, p, a = this.getAllEdges(), r = a.length, c = 0; c < r; c++) {
            if (t = a[c], e = t.source, s = t.target, t.lca = null, t.sourceInLca = e, t.targetInLca = s, e == s) {
              t.lca = e.getOwner();
              continue;
            }
            for (i = e.getOwner(); t.lca == null; ) {
              for (t.targetInLca = s, p = s.getOwner(); t.lca == null; ) {
                if (p == i) {
                  t.lca = p;
                  break;
                }
                if (p == this.rootGraph) break;
                if (t.lca != null) throw "assert failed";
                t.targetInLca = p.getParent(), p = t.targetInLca.getOwner();
              }
              if (i == this.rootGraph) break;
              t.lca == null && (t.sourceInLca = i.getParent(), i = t.sourceInLca.getOwner());
            }
            if (t.lca == null) throw "assert failed";
          }
        }, o.prototype.calcLowestCommonAncestor = function(t, e) {
          if (t == e) return t.getOwner();
          var s = t.getOwner();
          do {
            if (s == null) break;
            var i = e.getOwner();
            do {
              if (i == null) break;
              if (i == s) return i;
              i = i.getParent().getOwner();
            } while (!0);
            s = s.getParent().getOwner();
          } while (!0);
          return s;
        }, o.prototype.calcInclusionTreeDepths = function(t, e) {
          t == null && e == null && (t = this.rootGraph, e = 1);
          for (var s, i = t.getNodes(), p = i.length, a = 0; a < p; a++)
            s = i[a], s.inclusionTreeDepth = e, s.child != null && this.calcInclusionTreeDepths(s.child, e + 1);
        }, o.prototype.includesInvalidEdge = function() {
          for (var t, e = [], s = this.edges.length, i = 0; i < s; i++)
            t = this.edges[i], this.isOneAncestorOfOther(t.source, t.target) && e.push(t);
          for (var i = 0; i < e.length; i++) this.remove(e[i]);
          return !1;
        }, _.exports = o;
      }),
      (function(_, O, w) {
        var f = w(12);
        function n() {
        }
        n.calcSeparationAmount = function(o, t, e, s) {
          if (!o.intersects(t)) throw "assert failed";
          var i = new Array(2);
          this.decideDirectionsForOverlappingNodes(o, t, i), e[0] = Math.min(o.getRight(), t.getRight()) - Math.max(o.x, t.x), e[1] = Math.min(o.getBottom(), t.getBottom()) - Math.max(o.y, t.y), o.getX() <= t.getX() && o.getRight() >= t.getRight() ? e[0] += Math.min(t.getX() - o.getX(), o.getRight() - t.getRight()) : t.getX() <= o.getX() && t.getRight() >= o.getRight() && (e[0] += Math.min(o.getX() - t.getX(), t.getRight() - o.getRight())), o.getY() <= t.getY() && o.getBottom() >= t.getBottom() ? e[1] += Math.min(t.getY() - o.getY(), o.getBottom() - t.getBottom()) : t.getY() <= o.getY() && t.getBottom() >= o.getBottom() && (e[1] += Math.min(o.getY() - t.getY(), t.getBottom() - o.getBottom()));
          var p = Math.abs((t.getCenterY() - o.getCenterY()) / (t.getCenterX() - o.getCenterX()));
          t.getCenterY() === o.getCenterY() && t.getCenterX() === o.getCenterX() && (p = 1);
          var a = p * e[0], r = e[1] / p;
          e[0] < r ? r = e[0] : a = e[1], e[0] = -1 * i[0] * (r / 2 + s), e[1] = -1 * i[1] * (a / 2 + s);
        }, n.decideDirectionsForOverlappingNodes = function(o, t, e) {
          o.getCenterX() < t.getCenterX() ? e[0] = -1 : e[0] = 1, o.getCenterY() < t.getCenterY() ? e[1] = -1 : e[1] = 1;
        }, n.getIntersection2 = function(o, t, e) {
          var s = o.getCenterX(), i = o.getCenterY(), p = t.getCenterX(), a = t.getCenterY();
          if (o.intersects(t))
            return e[0] = s, e[1] = i, e[2] = p, e[3] = a, !0;
          var r = o.getX(), c = o.getY(), h = o.getRight(), g = o.getX(), d = o.getBottom(), v = o.getRight(), N = o.getWidthHalf(), M = o.getHeightHalf(), R = t.getX(), S = t.getY(), G = t.getRight(), z = t.getX(), X = t.getBottom(), x = t.getRight(), Q = t.getWidthHalf(), l = t.getHeightHalf(), y = !1, u = !1;
          if (s === p) {
            if (i > a)
              return e[0] = s, e[1] = c, e[2] = p, e[3] = X, !1;
            if (i < a)
              return e[0] = s, e[1] = d, e[2] = p, e[3] = S, !1;
          } else if (i === a) {
            if (s > p)
              return e[0] = r, e[1] = i, e[2] = G, e[3] = a, !1;
            if (s < p)
              return e[0] = h, e[1] = i, e[2] = R, e[3] = a, !1;
          } else {
            var E = o.height / o.width, m = t.height / t.width, A = (a - i) / (p - s), L = void 0, D = void 0, b = void 0, F = void 0, j = void 0, $ = void 0;
            if (-E === A ? s > p ? (e[0] = g, e[1] = d, y = !0) : (e[0] = h, e[1] = c, y = !0) : E === A && (s > p ? (e[0] = r, e[1] = c, y = !0) : (e[0] = v, e[1] = d, y = !0)), -m === A ? p > s ? (e[2] = z, e[3] = X, u = !0) : (e[2] = G, e[3] = S, u = !0) : m === A && (p > s ? (e[2] = R, e[3] = S, u = !0) : (e[2] = x, e[3] = X, u = !0)), y && u) return !1;
            if (s > p ? i > a ? (L = this.getCardinalDirection(E, A, 4), D = this.getCardinalDirection(m, A, 2)) : (L = this.getCardinalDirection(-E, A, 3), D = this.getCardinalDirection(-m, A, 1)) : i > a ? (L = this.getCardinalDirection(-E, A, 1), D = this.getCardinalDirection(-m, A, 3)) : (L = this.getCardinalDirection(E, A, 2), D = this.getCardinalDirection(m, A, 4)), !y) switch (L) {
              case 1:
                F = c, b = s + -M / A, e[0] = b, e[1] = F;
                break;
              case 2:
                b = v, F = i + N * A, e[0] = b, e[1] = F;
                break;
              case 3:
                F = d, b = s + M / A, e[0] = b, e[1] = F;
                break;
              case 4:
                b = g, F = i + -N * A, e[0] = b, e[1] = F;
            }
            if (!u) switch (D) {
              case 1:
                $ = S, j = p + -l / A, e[2] = j, e[3] = $;
                break;
              case 2:
                j = x, $ = a + Q * A, e[2] = j, e[3] = $;
                break;
              case 3:
                $ = X, j = p + l / A, e[2] = j, e[3] = $;
                break;
              case 4:
                j = z, $ = a + -Q * A, e[2] = j, e[3] = $;
            }
          }
          return !1;
        }, n.getCardinalDirection = function(o, t, e) {
          return o > t ? e : 1 + e % 4;
        }, n.getIntersection = function(o, t, e, s) {
          if (s == null) return this.getIntersection2(o, t, e);
          var i = o.x, p = o.y, a = t.x, r = t.y, c = e.x, h = e.y, g = s.x, d = s.y, v = void 0, N = void 0, M = void 0, R = void 0, S = void 0, G = void 0, z = void 0, X = void 0, x = void 0;
          return M = r - p, S = i - a, z = a * p - i * r, R = d - h, G = c - g, X = g * h - c * d, x = M * G - R * S, x === 0 ? null : (v = (S * X - G * z) / x, N = (R * z - M * X) / x, new f(v, N));
        }, n.angleOfVector = function(o, t, e, s) {
          var i = void 0;
          return o !== e ? (i = Math.atan((s - t) / (e - o)), e < o ? i += Math.PI : s < t && (i += this.TWO_PI)) : s < t ? i = this.ONE_AND_HALF_PI : i = this.HALF_PI, i;
        }, n.doIntersect = function(o, t, e, s) {
          var i = o.x, p = o.y, a = t.x, r = t.y, c = e.x, h = e.y, g = s.x, d = s.y, v = (a - i) * (d - h) - (g - c) * (r - p);
          if (v === 0) return !1;
          var N = ((d - h) * (g - i) + (c - g) * (d - p)) / v, M = ((p - r) * (g - i) + (a - i) * (d - p)) / v;
          return 0 < N && N < 1 && 0 < M && M < 1;
        }, n.findCircleLineIntersections = function(o, t, e, s, i, p, a) {
          var r = (e - o) * (e - o) + (s - t) * (s - t), c = 2 * ((o - i) * (e - o) + (t - p) * (s - t)), h = (o - i) * (o - i) + (t - p) * (t - p) - a * a;
          if (c * c - 4 * r * h >= 0) {
            var g = (-c + Math.sqrt(c * c - 4 * r * h)) / (2 * r), d = (-c - Math.sqrt(c * c - 4 * r * h)) / (2 * r), v = null;
            return g >= 0 && g <= 1 ? [g] : d >= 0 && d <= 1 ? [d] : v;
          } else return null;
        }, n.HALF_PI = 0.5 * Math.PI, n.ONE_AND_HALF_PI = 1.5 * Math.PI, n.TWO_PI = 2 * Math.PI, n.THREE_PI = 3 * Math.PI, _.exports = n;
      }),
      (function(_, O, w) {
        function f() {
        }
        f.sign = function(n) {
          return n > 0 ? 1 : n < 0 ? -1 : 0;
        }, f.floor = function(n) {
          return n < 0 ? Math.ceil(n) : Math.floor(n);
        }, f.ceil = function(n) {
          return n < 0 ? Math.floor(n) : Math.ceil(n);
        }, _.exports = f;
      }),
      (function(_, O, w) {
        function f() {
        }
        f.MAX_VALUE = 2147483647, f.MIN_VALUE = -2147483648, _.exports = f;
      }),
      (function(_, O, w) {
        var f = /* @__PURE__ */ (function() {
          function s(i, p) {
            for (var a = 0; a < p.length; a++) {
              var r = p[a];
              r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(i, r.key, r);
            }
          }
          return function(i, p, a) {
            return p && s(i.prototype, p), a && s(i, a), i;
          };
        })();
        function n(s, i) {
          if (!(s instanceof i)) throw new TypeError("Cannot call a class as a function");
        }
        var o = function(s) {
          return {
            value: s,
            next: null,
            prev: null
          };
        }, t = function(s, i, p, a) {
          return s !== null ? s.next = i : a.head = i, p !== null ? p.prev = i : a.tail = i, i.prev = s, i.next = p, a.length++, i;
        }, e = function(s, i) {
          var p = s.prev, a = s.next;
          return p !== null ? p.next = a : i.head = a, a !== null ? a.prev = p : i.tail = p, s.prev = s.next = null, i.length--, s;
        };
        _.exports = (function() {
          function s(i) {
            var p = this;
            n(this, s), this.length = 0, this.head = null, this.tail = null, i?.forEach(function(a) {
              return p.push(a);
            });
          }
          return f(s, [
            {
              key: "size",
              value: function() {
                return this.length;
              }
            },
            {
              key: "insertBefore",
              value: function(i, p) {
                return t(p.prev, o(i), p, this);
              }
            },
            {
              key: "insertAfter",
              value: function(i, p) {
                return t(p, o(i), p.next, this);
              }
            },
            {
              key: "insertNodeBefore",
              value: function(i, p) {
                return t(p.prev, i, p, this);
              }
            },
            {
              key: "insertNodeAfter",
              value: function(i, p) {
                return t(p, i, p.next, this);
              }
            },
            {
              key: "push",
              value: function(i) {
                return t(this.tail, o(i), null, this);
              }
            },
            {
              key: "unshift",
              value: function(i) {
                return t(null, o(i), this.head, this);
              }
            },
            {
              key: "remove",
              value: function(i) {
                return e(i, this);
              }
            },
            {
              key: "pop",
              value: function() {
                return e(this.tail, this).value;
              }
            },
            {
              key: "popNode",
              value: function() {
                return e(this.tail, this);
              }
            },
            {
              key: "shift",
              value: function() {
                return e(this.head, this).value;
              }
            },
            {
              key: "shiftNode",
              value: function() {
                return e(this.head, this);
              }
            },
            {
              key: "get_object_at",
              value: function(i) {
                if (i <= this.length()) {
                  for (var p = 1, a = this.head; p < i; )
                    a = a.next, p++;
                  return a.value;
                }
              }
            },
            {
              key: "set_object_at",
              value: function(i, p) {
                if (i <= this.length()) {
                  for (var a = 1, r = this.head; a < i; )
                    r = r.next, a++;
                  r.value = p;
                }
              }
            }
          ]), s;
        })();
      }),
      (function(_, O, w) {
        function f(n, o, t) {
          this.x = null, this.y = null, n == null && o == null && t == null ? (this.x = 0, this.y = 0) : typeof n == "number" && typeof o == "number" && t == null ? (this.x = n, this.y = o) : n.constructor.name == "Point" && o == null && t == null && (t = n, this.x = t.x, this.y = t.y);
        }
        f.prototype.getX = function() {
          return this.x;
        }, f.prototype.getY = function() {
          return this.y;
        }, f.prototype.getLocation = function() {
          return new f(this.x, this.y);
        }, f.prototype.setLocation = function(n, o, t) {
          n.constructor.name == "Point" && o == null && t == null ? (t = n, this.setLocation(t.x, t.y)) : typeof n == "number" && typeof o == "number" && t == null && (parseInt(n) == n && parseInt(o) == o ? this.move(n, o) : (this.x = Math.floor(n + 0.5), this.y = Math.floor(o + 0.5)));
        }, f.prototype.move = function(n, o) {
          this.x = n, this.y = o;
        }, f.prototype.translate = function(n, o) {
          this.x += n, this.y += o;
        }, f.prototype.equals = function(n) {
          if (n.constructor.name == "Point") {
            var o = n;
            return this.x == o.x && this.y == o.y;
          }
          return this == n;
        }, f.prototype.toString = function() {
          return new f().constructor.name + "[x=" + this.x + ",y=" + this.y + "]";
        }, _.exports = f;
      }),
      (function(_, O, w) {
        function f(n, o, t, e) {
          this.x = 0, this.y = 0, this.width = 0, this.height = 0, n != null && o != null && t != null && e != null && (this.x = n, this.y = o, this.width = t, this.height = e);
        }
        f.prototype.getX = function() {
          return this.x;
        }, f.prototype.setX = function(n) {
          this.x = n;
        }, f.prototype.getY = function() {
          return this.y;
        }, f.prototype.setY = function(n) {
          this.y = n;
        }, f.prototype.getWidth = function() {
          return this.width;
        }, f.prototype.setWidth = function(n) {
          this.width = n;
        }, f.prototype.getHeight = function() {
          return this.height;
        }, f.prototype.setHeight = function(n) {
          this.height = n;
        }, f.prototype.getRight = function() {
          return this.x + this.width;
        }, f.prototype.getBottom = function() {
          return this.y + this.height;
        }, f.prototype.intersects = function(n) {
          return !(this.getRight() < n.x || this.getBottom() < n.y || n.getRight() < this.x || n.getBottom() < this.y);
        }, f.prototype.getCenterX = function() {
          return this.x + this.width / 2;
        }, f.prototype.getMinX = function() {
          return this.getX();
        }, f.prototype.getMaxX = function() {
          return this.getX() + this.width;
        }, f.prototype.getCenterY = function() {
          return this.y + this.height / 2;
        }, f.prototype.getMinY = function() {
          return this.getY();
        }, f.prototype.getMaxY = function() {
          return this.getY() + this.height;
        }, f.prototype.getWidthHalf = function() {
          return this.width / 2;
        }, f.prototype.getHeightHalf = function() {
          return this.height / 2;
        }, _.exports = f;
      }),
      (function(_, O, w) {
        var f = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(o) {
          return typeof o;
        } : function(o) {
          return o && typeof Symbol == "function" && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
        };
        function n() {
        }
        n.lastID = 0, n.createID = function(o) {
          return n.isPrimitive(o) ? o : (o.uniqueID != null || (o.uniqueID = n.getString(), n.lastID++), o.uniqueID);
        }, n.getString = function(o) {
          return o == null && (o = n.lastID), "Object#" + o;
        }, n.isPrimitive = function(o) {
          var t = typeof o > "u" ? "undefined" : f(o);
          return o == null || t != "object" && t != "function";
        }, _.exports = n;
      }),
      (function(_, O, w) {
        function f(c) {
          if (Array.isArray(c)) {
            for (var h = 0, g = Array(c.length); h < c.length; h++) g[h] = c[h];
            return g;
          } else return Array.from(c);
        }
        var n = w(0), o = w(7), t = w(3), e = w(1), s = w(6), i = w(5), p = w(17), a = w(29);
        function r(c) {
          a.call(this), this.layoutQuality = n.QUALITY, this.createBendsAsNeeded = n.DEFAULT_CREATE_BENDS_AS_NEEDED, this.incremental = n.DEFAULT_INCREMENTAL, this.animationOnLayout = n.DEFAULT_ANIMATION_ON_LAYOUT, this.animationDuringLayout = n.DEFAULT_ANIMATION_DURING_LAYOUT, this.animationPeriod = n.DEFAULT_ANIMATION_PERIOD, this.uniformLeafNodeSizes = n.DEFAULT_UNIFORM_LEAF_NODE_SIZES, this.edgeToDummyNodes = /* @__PURE__ */ new Map(), this.graphManager = new o(this), this.isLayoutFinished = !1, this.isSubLayout = !1, this.isRemoteUse = !1, c != null && (this.isRemoteUse = c);
        }
        r.RANDOM_SEED = 1, r.prototype = Object.create(a.prototype), r.prototype.getGraphManager = function() {
          return this.graphManager;
        }, r.prototype.getAllNodes = function() {
          return this.graphManager.getAllNodes();
        }, r.prototype.getAllEdges = function() {
          return this.graphManager.getAllEdges();
        }, r.prototype.getAllNodesToApplyGravitation = function() {
          return this.graphManager.getAllNodesToApplyGravitation();
        }, r.prototype.newGraphManager = function() {
          var c = new o(this);
          return this.graphManager = c, c;
        }, r.prototype.newGraph = function(c) {
          return new s(null, this.graphManager, c);
        }, r.prototype.newNode = function(c) {
          return new t(this.graphManager, c);
        }, r.prototype.newEdge = function(c) {
          return new e(null, null, c);
        }, r.prototype.checkLayoutSuccess = function() {
          return this.graphManager.getRoot() == null || this.graphManager.getRoot().getNodes().length == 0 || this.graphManager.includesInvalidEdge();
        }, r.prototype.runLayout = function() {
          this.isLayoutFinished = !1, this.tilingPreLayout && this.tilingPreLayout(), this.initParameters();
          var c;
          return this.checkLayoutSuccess() ? c = !1 : c = this.layout(), n.ANIMATE === "during" ? !1 : (c && (this.isSubLayout || this.doPostLayout()), this.tilingPostLayout && this.tilingPostLayout(), this.isLayoutFinished = !0, c);
        }, r.prototype.doPostLayout = function() {
          this.incremental || this.transform(), this.update();
        }, r.prototype.update2 = function() {
          if (this.createBendsAsNeeded && (this.createBendpointsFromDummyNodes(), this.graphManager.resetAllEdges()), !this.isRemoteUse) {
            for (var c = this.graphManager.getAllEdges(), h = 0; h < c.length; h++) c[h];
            for (var g = this.graphManager.getRoot().getNodes(), h = 0; h < g.length; h++) g[h];
            this.update(this.graphManager.getRoot());
          }
        }, r.prototype.update = function(c) {
          if (c == null) this.update2();
          else if (c instanceof t) {
            var h = c;
            if (h.getChild() != null)
              for (var g = h.getChild().getNodes(), d = 0; d < g.length; d++) update(g[d]);
            h.vGraphObject != null && h.vGraphObject.update(h);
          } else if (c instanceof e) {
            var v = c;
            v.vGraphObject != null && v.vGraphObject.update(v);
          } else if (c instanceof s) {
            var N = c;
            N.vGraphObject != null && N.vGraphObject.update(N);
          }
        }, r.prototype.initParameters = function() {
          this.isSubLayout || (this.layoutQuality = n.QUALITY, this.animationDuringLayout = n.DEFAULT_ANIMATION_DURING_LAYOUT, this.animationPeriod = n.DEFAULT_ANIMATION_PERIOD, this.animationOnLayout = n.DEFAULT_ANIMATION_ON_LAYOUT, this.incremental = n.DEFAULT_INCREMENTAL, this.createBendsAsNeeded = n.DEFAULT_CREATE_BENDS_AS_NEEDED, this.uniformLeafNodeSizes = n.DEFAULT_UNIFORM_LEAF_NODE_SIZES), this.animationDuringLayout && (this.animationOnLayout = !1);
        }, r.prototype.transform = function(c) {
          if (c == null) this.transform(new i(0, 0));
          else {
            var h = new p(), g = this.graphManager.getRoot().updateLeftTop();
            if (g != null) {
              h.setWorldOrgX(c.x), h.setWorldOrgY(c.y), h.setDeviceOrgX(g.x), h.setDeviceOrgY(g.y);
              for (var d = this.getAllNodes(), v, N = 0; N < d.length; N++)
                v = d[N], v.transform(h);
            }
          }
        }, r.prototype.positionNodesRandomly = function(c) {
          if (c == null)
            this.positionNodesRandomly(this.getGraphManager().getRoot()), this.getGraphManager().getRoot().updateBounds(!0);
          else
            for (var h, g, d = c.getNodes(), v = 0; v < d.length; v++)
              h = d[v], g = h.getChild(), g == null || g.getNodes().length == 0 ? h.scatter() : (this.positionNodesRandomly(g), h.updateBounds());
        }, r.prototype.getFlatForest = function() {
          for (var c = [], h = !0, g = this.graphManager.getRoot().getNodes(), d = !0, v = 0; v < g.length; v++) g[v].getChild() != null && (d = !1);
          if (!d) return c;
          var N = /* @__PURE__ */ new Set(), M = [], R = /* @__PURE__ */ new Map(), S = [];
          for (S = S.concat(g); S.length > 0 && h; ) {
            for (M.push(S[0]); M.length > 0 && h; ) {
              var G = M[0];
              M.splice(0, 1), N.add(G);
              for (var z = G.getEdges(), v = 0; v < z.length; v++) {
                var X = z[v].getOtherEnd(G);
                if (R.get(G) != X)
                  if (!N.has(X))
                    M.push(X), R.set(X, G);
                  else {
                    h = !1;
                    break;
                  }
              }
            }
            if (!h) c = [];
            else {
              var x = [].concat(f(N));
              c.push(x);
              for (var v = 0; v < x.length; v++) {
                var Q = x[v], l = S.indexOf(Q);
                l > -1 && S.splice(l, 1);
              }
              N = /* @__PURE__ */ new Set(), R = /* @__PURE__ */ new Map();
            }
          }
          return c;
        }, r.prototype.createDummyNodesForBendpoints = function(c) {
          for (var h = [], g = c.source, d = this.graphManager.calcLowestCommonAncestor(c.source, c.target), v = 0; v < c.bendpoints.length; v++) {
            var N = this.newNode(null);
            N.setRect(new Point(0, 0), new Dimension(1, 1)), d.add(N);
            var M = this.newEdge(null);
            this.graphManager.add(M, g, N), h.add(N), g = N;
          }
          var M = this.newEdge(null);
          return this.graphManager.add(M, g, c.target), this.edgeToDummyNodes.set(c, h), c.isInterGraph() ? this.graphManager.remove(c) : d.remove(c), h;
        }, r.prototype.createBendpointsFromDummyNodes = function() {
          var c = [];
          c = c.concat(this.graphManager.getAllEdges()), c = [].concat(f(this.edgeToDummyNodes.keys())).concat(c);
          for (var h = 0; h < c.length; h++) {
            var g = c[h];
            if (g.bendpoints.length > 0) {
              for (var d = this.edgeToDummyNodes.get(g), v = 0; v < d.length; v++) {
                var N = d[v], M = new i(N.getCenterX(), N.getCenterY()), R = g.bendpoints.get(v);
                R.x = M.x, R.y = M.y, N.getOwner().remove(N);
              }
              this.graphManager.add(g, g.source, g.target);
            }
          }
        }, r.transform = function(c, h, g, d) {
          if (g != null && d != null) {
            var v = h;
            if (c <= 50) {
              var N = h / g;
              v -= (h - N) / 50 * (50 - c);
            } else {
              var M = h * d;
              v += (M - h) / 50 * (c - 50);
            }
            return v;
          } else {
            var R, S;
            return c <= 50 ? (R = 9 * h / 500, S = h / 10) : (R = 9 * h / 50, S = -8 * h), R * c + S;
          }
        }, r.findCenterOfTree = function(c) {
          var h = [];
          h = h.concat(c);
          var g = [], d = /* @__PURE__ */ new Map(), v = !1, N = null;
          (h.length == 1 || h.length == 2) && (v = !0, N = h[0]);
          for (var M = 0; M < h.length; M++) {
            var R = h[M], S = R.getNeighborsList().size;
            d.set(R, R.getNeighborsList().size), S == 1 && g.push(R);
          }
          var G = [];
          for (G = G.concat(g); !v; ) {
            var z = [];
            z = z.concat(G), G = [];
            for (var M = 0; M < h.length; M++) {
              var R = h[M], X = h.indexOf(R);
              X >= 0 && h.splice(X, 1), R.getNeighborsList().forEach(function(l) {
                if (g.indexOf(l) < 0) {
                  var y = d.get(l) - 1;
                  y == 1 && G.push(l), d.set(l, y);
                }
              });
            }
            g = g.concat(G), (h.length == 1 || h.length == 2) && (v = !0, N = h[0]);
          }
          return N;
        }, r.prototype.setGraphManager = function(c) {
          this.graphManager = c;
        }, _.exports = r;
      }),
      (function(_, O, w) {
        function f() {
        }
        f.seed = 1, f.x = 0, f.nextDouble = function() {
          return f.x = Math.sin(f.seed++) * 1e4, f.x - Math.floor(f.x);
        }, _.exports = f;
      }),
      (function(_, O, w) {
        var f = w(5);
        function n(o, t) {
          this.lworldOrgX = 0, this.lworldOrgY = 0, this.ldeviceOrgX = 0, this.ldeviceOrgY = 0, this.lworldExtX = 1, this.lworldExtY = 1, this.ldeviceExtX = 1, this.ldeviceExtY = 1;
        }
        n.prototype.getWorldOrgX = function() {
          return this.lworldOrgX;
        }, n.prototype.setWorldOrgX = function(o) {
          this.lworldOrgX = o;
        }, n.prototype.getWorldOrgY = function() {
          return this.lworldOrgY;
        }, n.prototype.setWorldOrgY = function(o) {
          this.lworldOrgY = o;
        }, n.prototype.getWorldExtX = function() {
          return this.lworldExtX;
        }, n.prototype.setWorldExtX = function(o) {
          this.lworldExtX = o;
        }, n.prototype.getWorldExtY = function() {
          return this.lworldExtY;
        }, n.prototype.setWorldExtY = function(o) {
          this.lworldExtY = o;
        }, n.prototype.getDeviceOrgX = function() {
          return this.ldeviceOrgX;
        }, n.prototype.setDeviceOrgX = function(o) {
          this.ldeviceOrgX = o;
        }, n.prototype.getDeviceOrgY = function() {
          return this.ldeviceOrgY;
        }, n.prototype.setDeviceOrgY = function(o) {
          this.ldeviceOrgY = o;
        }, n.prototype.getDeviceExtX = function() {
          return this.ldeviceExtX;
        }, n.prototype.setDeviceExtX = function(o) {
          this.ldeviceExtX = o;
        }, n.prototype.getDeviceExtY = function() {
          return this.ldeviceExtY;
        }, n.prototype.setDeviceExtY = function(o) {
          this.ldeviceExtY = o;
        }, n.prototype.transformX = function(o) {
          var t = 0, e = this.lworldExtX;
          return e != 0 && (t = this.ldeviceOrgX + (o - this.lworldOrgX) * this.ldeviceExtX / e), t;
        }, n.prototype.transformY = function(o) {
          var t = 0, e = this.lworldExtY;
          return e != 0 && (t = this.ldeviceOrgY + (o - this.lworldOrgY) * this.ldeviceExtY / e), t;
        }, n.prototype.inverseTransformX = function(o) {
          var t = 0, e = this.ldeviceExtX;
          return e != 0 && (t = this.lworldOrgX + (o - this.ldeviceOrgX) * this.lworldExtX / e), t;
        }, n.prototype.inverseTransformY = function(o) {
          var t = 0, e = this.ldeviceExtY;
          return e != 0 && (t = this.lworldOrgY + (o - this.ldeviceOrgY) * this.lworldExtY / e), t;
        }, n.prototype.inverseTransformPoint = function(o) {
          return new f(this.inverseTransformX(o.x), this.inverseTransformY(o.y));
        }, _.exports = n;
      }),
      (function(_, O, w) {
        function f(a) {
          if (Array.isArray(a)) {
            for (var r = 0, c = Array(a.length); r < a.length; r++) c[r] = a[r];
            return c;
          } else return Array.from(a);
        }
        var n = w(15), o = w(4), t = w(0), e = w(8), s = w(9);
        function i() {
          n.call(this), this.useSmartIdealEdgeLengthCalculation = o.DEFAULT_USE_SMART_IDEAL_EDGE_LENGTH_CALCULATION, this.gravityConstant = o.DEFAULT_GRAVITY_STRENGTH, this.compoundGravityConstant = o.DEFAULT_COMPOUND_GRAVITY_STRENGTH, this.gravityRangeFactor = o.DEFAULT_GRAVITY_RANGE_FACTOR, this.compoundGravityRangeFactor = o.DEFAULT_COMPOUND_GRAVITY_RANGE_FACTOR, this.displacementThresholdPerNode = 3 * o.DEFAULT_EDGE_LENGTH / 100, this.coolingFactor = o.DEFAULT_COOLING_FACTOR_INCREMENTAL, this.initialCoolingFactor = o.DEFAULT_COOLING_FACTOR_INCREMENTAL, this.totalDisplacement = 0, this.oldTotalDisplacement = 0, this.maxIterations = o.MAX_ITERATIONS;
        }
        i.prototype = Object.create(n.prototype);
        for (var p in n) i[p] = n[p];
        i.prototype.initParameters = function() {
          n.prototype.initParameters.call(this, arguments), this.totalIterations = 0, this.notAnimatedIterations = 0, this.useFRGridVariant = o.DEFAULT_USE_SMART_REPULSION_RANGE_CALCULATION, this.grid = [];
        }, i.prototype.calcIdealEdgeLengths = function() {
          for (var a, r, c, h, g, d, v, N = this.getGraphManager().getAllEdges(), M = 0; M < N.length; M++)
            a = N[M], r = a.idealLength, a.isInterGraph && (h = a.getSource(), g = a.getTarget(), d = a.getSourceInLca().getEstimatedSize(), v = a.getTargetInLca().getEstimatedSize(), this.useSmartIdealEdgeLengthCalculation && (a.idealLength += d + v - 2 * t.SIMPLE_NODE_SIZE), c = a.getLca().getInclusionTreeDepth(), a.idealLength += r * o.PER_LEVEL_IDEAL_EDGE_LENGTH_FACTOR * (h.getInclusionTreeDepth() + g.getInclusionTreeDepth() - 2 * c));
        }, i.prototype.initSpringEmbedder = function() {
          var a = this.getAllNodes().length;
          this.incremental ? (a > o.ADAPTATION_LOWER_NODE_LIMIT && (this.coolingFactor = Math.max(this.coolingFactor * o.COOLING_ADAPTATION_FACTOR, this.coolingFactor - (a - o.ADAPTATION_LOWER_NODE_LIMIT) / (o.ADAPTATION_UPPER_NODE_LIMIT - o.ADAPTATION_LOWER_NODE_LIMIT) * this.coolingFactor * (1 - o.COOLING_ADAPTATION_FACTOR))), this.maxNodeDisplacement = o.MAX_NODE_DISPLACEMENT_INCREMENTAL) : (a > o.ADAPTATION_LOWER_NODE_LIMIT ? this.coolingFactor = Math.max(o.COOLING_ADAPTATION_FACTOR, 1 - (a - o.ADAPTATION_LOWER_NODE_LIMIT) / (o.ADAPTATION_UPPER_NODE_LIMIT - o.ADAPTATION_LOWER_NODE_LIMIT) * (1 - o.COOLING_ADAPTATION_FACTOR)) : this.coolingFactor = 1, this.initialCoolingFactor = this.coolingFactor, this.maxNodeDisplacement = o.MAX_NODE_DISPLACEMENT), this.maxIterations = Math.max(this.getAllNodes().length * 5, this.maxIterations), this.displacementThresholdPerNode = 3 * o.DEFAULT_EDGE_LENGTH / 100, this.totalDisplacementThreshold = this.displacementThresholdPerNode * this.getAllNodes().length, this.repulsionRange = this.calcRepulsionRange();
        }, i.prototype.calcSpringForces = function() {
          for (var a = this.getAllEdges(), r, c = 0; c < a.length; c++)
            r = a[c], this.calcSpringForce(r, r.idealLength);
        }, i.prototype.calcRepulsionForces = function() {
          var a = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0, r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, c, h, g, d, v = this.getAllNodes(), N;
          if (this.useFRGridVariant)
            for (this.totalIterations % o.GRID_CALCULATION_CHECK_PERIOD == 1 && a && this.updateGrid(), N = /* @__PURE__ */ new Set(), c = 0; c < v.length; c++)
              g = v[c], this.calculateRepulsionForceOfANode(g, N, a, r), N.add(g);
          else for (c = 0; c < v.length; c++)
            for (g = v[c], h = c + 1; h < v.length; h++)
              d = v[h], g.getOwner() == d.getOwner() && this.calcRepulsionForce(g, d);
        }, i.prototype.calcGravitationalForces = function() {
          for (var a, r = this.getAllNodesToApplyGravitation(), c = 0; c < r.length; c++)
            a = r[c], this.calcGravitationalForce(a);
        }, i.prototype.moveNodes = function() {
          for (var a = this.getAllNodes(), r, c = 0; c < a.length; c++)
            r = a[c], r.move();
        }, i.prototype.calcSpringForce = function(a, r) {
          var c = a.getSource(), h = a.getTarget(), g, d, v, N;
          if (this.uniformLeafNodeSizes && c.getChild() == null && h.getChild() == null) a.updateLengthSimple();
          else if (a.updateLength(), a.isOverlapingSourceAndTarget) return;
          g = a.getLength(), g != 0 && (d = a.edgeElasticity * (g - r), v = d * (a.lengthX / g), N = d * (a.lengthY / g), c.springForceX += v, c.springForceY += N, h.springForceX -= v, h.springForceY -= N);
        }, i.prototype.calcRepulsionForce = function(a, r) {
          var c = a.getRect(), h = r.getRect(), g = new Array(2), d = new Array(4), v, N, M, R, S, G, z;
          if (c.intersects(h)) {
            e.calcSeparationAmount(c, h, g, o.DEFAULT_EDGE_LENGTH / 2), G = 2 * g[0], z = 2 * g[1];
            var X = a.noOfChildren * r.noOfChildren / (a.noOfChildren + r.noOfChildren);
            a.repulsionForceX -= X * G, a.repulsionForceY -= X * z, r.repulsionForceX += X * G, r.repulsionForceY += X * z;
          } else
            this.uniformLeafNodeSizes && a.getChild() == null && r.getChild() == null ? (v = h.getCenterX() - c.getCenterX(), N = h.getCenterY() - c.getCenterY()) : (e.getIntersection(c, h, d), v = d[2] - d[0], N = d[3] - d[1]), Math.abs(v) < o.MIN_REPULSION_DIST && (v = s.sign(v) * o.MIN_REPULSION_DIST), Math.abs(N) < o.MIN_REPULSION_DIST && (N = s.sign(N) * o.MIN_REPULSION_DIST), M = v * v + N * N, R = Math.sqrt(M), S = (a.nodeRepulsion / 2 + r.nodeRepulsion / 2) * a.noOfChildren * r.noOfChildren / M, G = S * v / R, z = S * N / R, a.repulsionForceX -= G, a.repulsionForceY -= z, r.repulsionForceX += G, r.repulsionForceY += z;
        }, i.prototype.calcGravitationalForce = function(a) {
          var r, c, h, g, d, v, N, M;
          r = a.getOwner(), c = (r.getRight() + r.getLeft()) / 2, h = (r.getTop() + r.getBottom()) / 2, g = a.getCenterX() - c, d = a.getCenterY() - h, v = Math.abs(g) + a.getWidth() / 2, N = Math.abs(d) + a.getHeight() / 2, a.getOwner() == this.graphManager.getRoot() ? (M = r.getEstimatedSize() * this.gravityRangeFactor, (v > M || N > M) && (a.gravitationForceX = -this.gravityConstant * g, a.gravitationForceY = -this.gravityConstant * d)) : (M = r.getEstimatedSize() * this.compoundGravityRangeFactor, (v > M || N > M) && (a.gravitationForceX = -this.gravityConstant * g * this.compoundGravityConstant, a.gravitationForceY = -this.gravityConstant * d * this.compoundGravityConstant));
        }, i.prototype.isConverged = function() {
          var a, r = !1;
          return this.totalIterations > this.maxIterations / 3 && (r = Math.abs(this.totalDisplacement - this.oldTotalDisplacement) < 2), a = this.totalDisplacement < this.totalDisplacementThreshold, this.oldTotalDisplacement = this.totalDisplacement, a || r;
        }, i.prototype.animate = function() {
          this.animationDuringLayout && !this.isSubLayout && (this.notAnimatedIterations == this.animationPeriod ? (this.update(), this.notAnimatedIterations = 0) : this.notAnimatedIterations++);
        }, i.prototype.calcNoOfChildrenForAllNodes = function() {
          for (var a, r = this.graphManager.getAllNodes(), c = 0; c < r.length; c++)
            a = r[c], a.noOfChildren = a.getNoOfChildren();
        }, i.prototype.calcGrid = function(a) {
          var r = 0, c = 0;
          r = parseInt(Math.ceil((a.getRight() - a.getLeft()) / this.repulsionRange)), c = parseInt(Math.ceil((a.getBottom() - a.getTop()) / this.repulsionRange));
          for (var h = new Array(r), g = 0; g < r; g++) h[g] = new Array(c);
          for (var g = 0; g < r; g++) for (var d = 0; d < c; d++) h[g][d] = new Array();
          return h;
        }, i.prototype.addNodeToGrid = function(a, r, c) {
          var h = 0, g = 0, d = 0, v = 0;
          h = parseInt(Math.floor((a.getRect().x - r) / this.repulsionRange)), g = parseInt(Math.floor((a.getRect().width + a.getRect().x - r) / this.repulsionRange)), d = parseInt(Math.floor((a.getRect().y - c) / this.repulsionRange)), v = parseInt(Math.floor((a.getRect().height + a.getRect().y - c) / this.repulsionRange));
          for (var N = h; N <= g; N++) for (var M = d; M <= v; M++)
            this.grid[N][M].push(a), a.setGridCoordinates(h, g, d, v);
        }, i.prototype.updateGrid = function() {
          var a, r, c = this.getAllNodes();
          for (this.grid = this.calcGrid(this.graphManager.getRoot()), a = 0; a < c.length; a++)
            r = c[a], this.addNodeToGrid(r, this.graphManager.getRoot().getLeft(), this.graphManager.getRoot().getTop());
        }, i.prototype.calculateRepulsionForceOfANode = function(a, r, c, h) {
          if (this.totalIterations % o.GRID_CALCULATION_CHECK_PERIOD == 1 && c || h) {
            var g = /* @__PURE__ */ new Set();
            a.surrounding = new Array();
            for (var d, v = this.grid, N = a.startX - 1; N < a.finishX + 2; N++) for (var M = a.startY - 1; M < a.finishY + 2; M++) if (!(N < 0 || M < 0 || N >= v.length || M >= v[0].length)) {
              for (var R = 0; R < v[N][M].length; R++)
                if (d = v[N][M][R], !(a.getOwner() != d.getOwner() || a == d) && !r.has(d) && !g.has(d)) {
                  var S = Math.abs(a.getCenterX() - d.getCenterX()) - (a.getWidth() / 2 + d.getWidth() / 2), G = Math.abs(a.getCenterY() - d.getCenterY()) - (a.getHeight() / 2 + d.getHeight() / 2);
                  S <= this.repulsionRange && G <= this.repulsionRange && g.add(d);
                }
            }
            a.surrounding = [].concat(f(g));
          }
          for (N = 0; N < a.surrounding.length; N++) this.calcRepulsionForce(a, a.surrounding[N]);
        }, i.prototype.calcRepulsionRange = function() {
          return 0;
        }, _.exports = i;
      }),
      (function(_, O, w) {
        var f = w(1), n = w(4);
        function o(e, s, i) {
          f.call(this, e, s, i), this.idealLength = n.DEFAULT_EDGE_LENGTH, this.edgeElasticity = n.DEFAULT_SPRING_STRENGTH;
        }
        o.prototype = Object.create(f.prototype);
        for (var t in f) o[t] = f[t];
        _.exports = o;
      }),
      (function(_, O, w) {
        var f = w(3), n = w(4);
        function o(e, s, i, p) {
          f.call(this, e, s, i, p), this.nodeRepulsion = n.DEFAULT_REPULSION_STRENGTH, this.springForceX = 0, this.springForceY = 0, this.repulsionForceX = 0, this.repulsionForceY = 0, this.gravitationForceX = 0, this.gravitationForceY = 0, this.displacementX = 0, this.displacementY = 0, this.startX = 0, this.finishX = 0, this.startY = 0, this.finishY = 0, this.surrounding = [];
        }
        o.prototype = Object.create(f.prototype);
        for (var t in f) o[t] = f[t];
        o.prototype.setGridCoordinates = function(e, s, i, p) {
          this.startX = e, this.finishX = s, this.startY = i, this.finishY = p;
        }, _.exports = o;
      }),
      (function(_, O, w) {
        function f(n, o) {
          this.width = 0, this.height = 0, n !== null && o !== null && (this.height = o, this.width = n);
        }
        f.prototype.getWidth = function() {
          return this.width;
        }, f.prototype.setWidth = function(n) {
          this.width = n;
        }, f.prototype.getHeight = function() {
          return this.height;
        }, f.prototype.setHeight = function(n) {
          this.height = n;
        }, _.exports = f;
      }),
      (function(_, O, w) {
        var f = w(14);
        function n() {
          this.map = {}, this.keys = [];
        }
        n.prototype.put = function(o, t) {
          var e = f.createID(o);
          this.contains(e) || (this.map[e] = t, this.keys.push(o));
        }, n.prototype.contains = function(o) {
          return f.createID(o), this.map[o] != null;
        }, n.prototype.get = function(o) {
          var t = f.createID(o);
          return this.map[t];
        }, n.prototype.keySet = function() {
          return this.keys;
        }, _.exports = n;
      }),
      (function(_, O, w) {
        var f = w(14);
        function n() {
          this.set = {};
        }
        n.prototype.add = function(o) {
          var t = f.createID(o);
          this.contains(t) || (this.set[t] = o);
        }, n.prototype.remove = function(o) {
          delete this.set[f.createID(o)];
        }, n.prototype.clear = function() {
          this.set = {};
        }, n.prototype.contains = function(o) {
          return this.set[f.createID(o)] == o;
        }, n.prototype.isEmpty = function() {
          return this.size() === 0;
        }, n.prototype.size = function() {
          return Object.keys(this.set).length;
        }, n.prototype.addAllTo = function(o) {
          for (var t = Object.keys(this.set), e = t.length, s = 0; s < e; s++) o.push(this.set[t[s]]);
        }, n.prototype.size = function() {
          return Object.keys(this.set).length;
        }, n.prototype.addAll = function(o) {
          for (var t = o.length, e = 0; e < t; e++) {
            var s = o[e];
            this.add(s);
          }
        }, _.exports = n;
      }),
      (function(_, O, w) {
        function f() {
        }
        f.multMat = function(n, o) {
          for (var t = [], e = 0; e < n.length; e++) {
            t[e] = [];
            for (var s = 0; s < o[0].length; s++) {
              t[e][s] = 0;
              for (var i = 0; i < n[0].length; i++) t[e][s] += n[e][i] * o[i][s];
            }
          }
          return t;
        }, f.transpose = function(n) {
          for (var o = [], t = 0; t < n[0].length; t++) {
            o[t] = [];
            for (var e = 0; e < n.length; e++) o[t][e] = n[e][t];
          }
          return o;
        }, f.multCons = function(n, o) {
          for (var t = [], e = 0; e < n.length; e++) t[e] = n[e] * o;
          return t;
        }, f.minusOp = function(n, o) {
          for (var t = [], e = 0; e < n.length; e++) t[e] = n[e] - o[e];
          return t;
        }, f.dotProduct = function(n, o) {
          for (var t = 0, e = 0; e < n.length; e++) t += n[e] * o[e];
          return t;
        }, f.mag = function(n) {
          return Math.sqrt(this.dotProduct(n, n));
        }, f.normalize = function(n) {
          for (var o = [], t = this.mag(n), e = 0; e < n.length; e++) o[e] = n[e] / t;
          return o;
        }, f.multGamma = function(n) {
          for (var o = [], t = 0, e = 0; e < n.length; e++) t += n[e];
          t *= -1 / n.length;
          for (var s = 0; s < n.length; s++) o[s] = t + n[s];
          return o;
        }, f.multL = function(n, o, t) {
          for (var e = [], s = [], i = [], p = 0; p < o[0].length; p++) {
            for (var a = 0, r = 0; r < o.length; r++) a += -0.5 * o[r][p] * n[r];
            s[p] = a;
          }
          for (var c = 0; c < t.length; c++) {
            for (var h = 0, g = 0; g < t.length; g++) h += t[c][g] * s[g];
            i[c] = h;
          }
          for (var d = 0; d < o.length; d++) {
            for (var v = 0, N = 0; N < o[0].length; N++) v += o[d][N] * i[N];
            e[d] = v;
          }
          return e;
        }, _.exports = f;
      }),
      (function(_, O, w) {
        var f = /* @__PURE__ */ (function() {
          function t(e, s) {
            for (var i = 0; i < s.length; i++) {
              var p = s[i];
              p.enumerable = p.enumerable || !1, p.configurable = !0, "value" in p && (p.writable = !0), Object.defineProperty(e, p.key, p);
            }
          }
          return function(e, s, i) {
            return s && t(e.prototype, s), i && t(e, i), e;
          };
        })();
        function n(t, e) {
          if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function");
        }
        var o = w(11);
        _.exports = (function() {
          function t(e, s) {
            n(this, t), (s !== null || s !== void 0) && (this.compareFunction = this._defaultCompareFunction);
            var i = void 0;
            e instanceof o ? i = e.size() : i = e.length, this._quicksort(e, 0, i - 1);
          }
          return f(t, [
            {
              key: "_quicksort",
              value: function(e, s, i) {
                if (s < i) {
                  var p = this._partition(e, s, i);
                  this._quicksort(e, s, p), this._quicksort(e, p + 1, i);
                }
              }
            },
            {
              key: "_partition",
              value: function(e, s, i) {
                for (var p = this._get(e, s), a = s, r = i; ; ) {
                  for (; this.compareFunction(p, this._get(e, r)); ) r--;
                  for (; this.compareFunction(this._get(e, a), p); ) a++;
                  if (a < r)
                    this._swap(e, a, r), a++, r--;
                  else return r;
                }
              }
            },
            {
              key: "_get",
              value: function(e, s) {
                return e instanceof o ? e.get_object_at(s) : e[s];
              }
            },
            {
              key: "_set",
              value: function(e, s, i) {
                e instanceof o ? e.set_object_at(s, i) : e[s] = i;
              }
            },
            {
              key: "_swap",
              value: function(e, s, i) {
                var p = this._get(e, s);
                this._set(e, s, this._get(e, i)), this._set(e, i, p);
              }
            },
            {
              key: "_defaultCompareFunction",
              value: function(e, s) {
                return s > e;
              }
            }
          ]), t;
        })();
      }),
      (function(_, O, w) {
        function f() {
        }
        f.svd = function(n) {
          this.U = null, this.V = null, this.s = null, this.m = 0, this.n = 0, this.m = n.length, this.n = n[0].length;
          var o = Math.min(this.m, this.n);
          this.s = (function(Mt) {
            for (var Lt = []; Mt-- > 0; ) Lt.push(0);
            return Lt;
          })(Math.min(this.m + 1, this.n)), this.U = (function(Mt) {
            return (function Lt(Ot) {
              if (Ot.length == 0) return 0;
              for (var St = [], Bt = 0; Bt < Ot[0]; Bt++) St.push(Lt(Ot.slice(1)));
              return St;
            })(Mt);
          })([this.m, o]), this.V = (function(Mt) {
            return (function Lt(Ot) {
              if (Ot.length == 0) return 0;
              for (var St = [], Bt = 0; Bt < Ot[0]; Bt++) St.push(Lt(Ot.slice(1)));
              return St;
            })(Mt);
          })([this.n, this.n]);
          for (var t = (function(Mt) {
            for (var Lt = []; Mt-- > 0; ) Lt.push(0);
            return Lt;
          })(this.n), e = (function(Mt) {
            for (var Lt = []; Mt-- > 0; ) Lt.push(0);
            return Lt;
          })(this.m), s = !0, i = !0, p = Math.min(this.m - 1, this.n), a = Math.max(0, Math.min(this.n - 2, this.m)), r = 0; r < Math.max(p, a); r++) {
            if (r < p) {
              this.s[r] = 0;
              for (var c = r; c < this.m; c++) this.s[r] = f.hypot(this.s[r], n[c][r]);
              if (this.s[r] !== 0) {
                n[r][r] < 0 && (this.s[r] = -this.s[r]);
                for (var h = r; h < this.m; h++) n[h][r] /= this.s[r];
                n[r][r] += 1;
              }
              this.s[r] = -this.s[r];
            }
            for (var g = r + 1; g < this.n; g++) {
              if (/* @__PURE__ */ (function(Mt, Lt) {
                return Mt && Lt;
              })(r < p, this.s[r] !== 0)) {
                for (var d = 0, v = r; v < this.m; v++) d += n[v][r] * n[v][g];
                d = -d / n[r][r];
                for (var N = r; N < this.m; N++) n[N][g] += d * n[N][r];
              }
              t[g] = n[r][g];
            }
            if (/* @__PURE__ */ (function(Mt, Lt) {
              return Mt && Lt;
            })(s, r < p)) for (var M = r; M < this.m; M++) this.U[M][r] = n[M][r];
            if (r < a) {
              t[r] = 0;
              for (var R = r + 1; R < this.n; R++) t[r] = f.hypot(t[r], t[R]);
              if (t[r] !== 0) {
                t[r + 1] < 0 && (t[r] = -t[r]);
                for (var S = r + 1; S < this.n; S++) t[S] /= t[r];
                t[r + 1] += 1;
              }
              if (t[r] = -t[r], /* @__PURE__ */ (function(Mt, Lt) {
                return Mt && Lt;
              })(r + 1 < this.m, t[r] !== 0)) {
                for (var G = r + 1; G < this.m; G++) e[G] = 0;
                for (var z = r + 1; z < this.n; z++) for (var X = r + 1; X < this.m; X++) e[X] += t[z] * n[X][z];
                for (var x = r + 1; x < this.n; x++)
                  for (var Q = -t[x] / t[r + 1], l = r + 1; l < this.m; l++) n[l][x] += Q * e[l];
              }
              if (i) for (var y = r + 1; y < this.n; y++) this.V[y][r] = t[y];
            }
          }
          var u = Math.min(this.n, this.m + 1);
          if (p < this.n && (this.s[p] = n[p][p]), this.m < u && (this.s[u - 1] = 0), a + 1 < u && (t[a] = n[a][u - 1]), t[u - 1] = 0, s) {
            for (var E = p; E < o; E++) {
              for (var m = 0; m < this.m; m++) this.U[m][E] = 0;
              this.U[E][E] = 1;
            }
            for (var A = p - 1; A >= 0; A--) if (this.s[A] !== 0) {
              for (var L = A + 1; L < o; L++) {
                for (var D = 0, b = A; b < this.m; b++) D += this.U[b][A] * this.U[b][L];
                D = -D / this.U[A][A];
                for (var F = A; F < this.m; F++) this.U[F][L] += D * this.U[F][A];
              }
              for (var j = A; j < this.m; j++) this.U[j][A] = -this.U[j][A];
              this.U[A][A] = 1 + this.U[A][A];
              for (var $ = 0; $ < A - 1; $++) this.U[$][A] = 0;
            } else {
              for (var K = 0; K < this.m; K++) this.U[K][A] = 0;
              this.U[A][A] = 1;
            }
          }
          if (i) for (var k = this.n - 1; k >= 0; k--) {
            if (/* @__PURE__ */ (function(Mt, Lt) {
              return Mt && Lt;
            })(k < a, t[k] !== 0)) for (var W = k + 1; W < o; W++) {
              for (var I = 0, V = k + 1; V < this.n; V++) I += this.V[V][k] * this.V[V][W];
              I = -I / this.V[k + 1][k];
              for (var et = k + 1; et < this.n; et++) this.V[et][W] += I * this.V[et][k];
            }
            for (var Y = 0; Y < this.n; Y++) this.V[Y][k] = 0;
            this.V[k][k] = 1;
          }
          for (var B = u - 1, ht = 0, dt = Math.pow(2, -52), Ct = Math.pow(2, -966); u > 0; ) {
            var q = void 0, ft = void 0;
            for (q = u - 2; q >= -1 && q !== -1; q--)
              if (Math.abs(t[q]) <= Ct + dt * (Math.abs(this.s[q]) + Math.abs(this.s[q + 1]))) {
                t[q] = 0;
                break;
              }
            if (q === u - 2) ft = 4;
            else {
              var yt = void 0;
              for (yt = u - 1; yt >= q && yt !== q; yt--) {
                var Yt = (yt !== u ? Math.abs(t[yt]) : 0) + (yt !== q + 1 ? Math.abs(t[yt - 1]) : 0);
                if (Math.abs(this.s[yt]) <= Ct + dt * Yt) {
                  this.s[yt] = 0;
                  break;
                }
              }
              yt === q ? ft = 3 : yt === u - 1 ? ft = 1 : (ft = 2, q = yt);
            }
            switch (q++, ft) {
              case 1:
                var Vt = t[u - 2];
                t[u - 2] = 0;
                for (var xt = u - 2; xt >= q; xt--) {
                  var Rt = f.hypot(this.s[xt], Vt), Ht = this.s[xt] / Rt, Gt = Vt / Rt;
                  if (this.s[xt] = Rt, xt !== q && (Vt = -Gt * t[xt - 1], t[xt - 1] = Ht * t[xt - 1]), i) for (var zt = 0; zt < this.n; zt++)
                    Rt = Ht * this.V[zt][xt] + Gt * this.V[zt][u - 1], this.V[zt][u - 1] = -Gt * this.V[zt][xt] + Ht * this.V[zt][u - 1], this.V[zt][xt] = Rt;
                }
                break;
              case 2:
                var Wt = t[q - 1];
                t[q - 1] = 0;
                for (var ot = q; ot < u; ot++) {
                  var nt = f.hypot(this.s[ot], Wt), ut = this.s[ot] / nt, pt = Wt / nt;
                  if (this.s[ot] = nt, Wt = -pt * t[ot], t[ot] = ut * t[ot], s) for (var C = 0; C < this.m; C++)
                    nt = ut * this.U[C][ot] + pt * this.U[C][q - 1], this.U[C][q - 1] = -pt * this.U[C][ot] + ut * this.U[C][q - 1], this.U[C][ot] = nt;
                }
                break;
              case 3:
                var U = Math.max(Math.max(Math.max(Math.max(Math.abs(this.s[u - 1]), Math.abs(this.s[u - 2])), Math.abs(t[u - 2])), Math.abs(this.s[q])), Math.abs(t[q])), Z = this.s[u - 1] / U, J = this.s[u - 2] / U, it = t[u - 2] / U, At = this.s[q] / U, Et = t[q] / U, rt = ((J + Z) * (J - Z) + it * it) / 2, vt = Z * it * (Z * it), It = 0;
                /* @__PURE__ */ (function(Mt, Lt) {
                  return Mt || Lt;
                })(rt !== 0, vt !== 0) && (It = Math.sqrt(rt * rt + vt), rt < 0 && (It = -It), It = vt / (rt + It));
                for (var Tt = (At + Z) * (At - Z) + It, Nt = At * Et, mt = q; mt < u - 1; mt++) {
                  var ct = f.hypot(Tt, Nt), tt = Tt / ct, gt = Nt / ct;
                  if (mt !== q && (t[mt - 1] = ct), Tt = tt * this.s[mt] + gt * t[mt], t[mt] = tt * t[mt] - gt * this.s[mt], Nt = gt * this.s[mt + 1], this.s[mt + 1] = tt * this.s[mt + 1], i) for (var wt = 0; wt < this.n; wt++)
                    ct = tt * this.V[wt][mt] + gt * this.V[wt][mt + 1], this.V[wt][mt + 1] = -gt * this.V[wt][mt] + tt * this.V[wt][mt + 1], this.V[wt][mt] = ct;
                  if (ct = f.hypot(Tt, Nt), tt = Tt / ct, gt = Nt / ct, this.s[mt] = ct, Tt = tt * t[mt] + gt * this.s[mt + 1], this.s[mt + 1] = -gt * t[mt] + tt * this.s[mt + 1], Nt = gt * t[mt + 1], t[mt + 1] = tt * t[mt + 1], s && mt < this.m - 1) for (var at = 0; at < this.m; at++)
                    ct = tt * this.U[at][mt] + gt * this.U[at][mt + 1], this.U[at][mt + 1] = -gt * this.U[at][mt] + tt * this.U[at][mt + 1], this.U[at][mt] = ct;
                }
                t[u - 2] = Tt, ht = ht + 1;
                break;
              case 4:
                if (this.s[q] <= 0 && (this.s[q] = this.s[q] < 0 ? -this.s[q] : 0, i))
                  for (var Ft = 0; Ft <= B; Ft++) this.V[Ft][q] = -this.V[Ft][q];
                for (; q < B && !(this.s[q] >= this.s[q + 1]); ) {
                  var bt = this.s[q];
                  if (this.s[q] = this.s[q + 1], this.s[q + 1] = bt, i && q < this.n - 1) for (var Dt = 0; Dt < this.n; Dt++)
                    bt = this.V[Dt][q + 1], this.V[Dt][q + 1] = this.V[Dt][q], this.V[Dt][q] = bt;
                  if (s && q < this.m - 1) for (var Pt = 0; Pt < this.m; Pt++)
                    bt = this.U[Pt][q + 1], this.U[Pt][q + 1] = this.U[Pt][q], this.U[Pt][q] = bt;
                  q++;
                }
                ht = 0, u--;
            }
          }
          return {
            U: this.U,
            V: this.V,
            S: this.s
          };
        }, f.hypot = function(n, o) {
          var t = void 0;
          return Math.abs(n) > Math.abs(o) ? (t = o / n, t = Math.abs(n) * Math.sqrt(1 + t * t)) : o != 0 ? (t = n / o, t = Math.abs(o) * Math.sqrt(1 + t * t)) : t = 0, t;
        }, _.exports = f;
      }),
      (function(_, O, w) {
        var f = /* @__PURE__ */ (function() {
          function o(t, e) {
            for (var s = 0; s < e.length; s++) {
              var i = e[s];
              i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(t, i.key, i);
            }
          }
          return function(t, e, s) {
            return e && o(t.prototype, e), s && o(t, s), t;
          };
        })();
        function n(o, t) {
          if (!(o instanceof t)) throw new TypeError("Cannot call a class as a function");
        }
        _.exports = (function() {
          function o(t, e) {
            var s = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 1, i = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : -1, p = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : -1;
            n(this, o), this.sequence1 = t, this.sequence2 = e, this.match_score = s, this.mismatch_penalty = i, this.gap_penalty = p, this.iMax = t.length + 1, this.jMax = e.length + 1, this.grid = new Array(this.iMax);
            for (var a = 0; a < this.iMax; a++) {
              this.grid[a] = new Array(this.jMax);
              for (var r = 0; r < this.jMax; r++) this.grid[a][r] = 0;
            }
            this.tracebackGrid = new Array(this.iMax);
            for (var c = 0; c < this.iMax; c++) {
              this.tracebackGrid[c] = new Array(this.jMax);
              for (var h = 0; h < this.jMax; h++) this.tracebackGrid[c][h] = [
                null,
                null,
                null
              ];
            }
            this.alignments = [], this.score = -1, this.computeGrids();
          }
          return f(o, [
            {
              key: "getScore",
              value: function() {
                return this.score;
              }
            },
            {
              key: "getAlignments",
              value: function() {
                return this.alignments;
              }
            },
            {
              key: "computeGrids",
              value: function() {
                for (var t = 1; t < this.jMax; t++)
                  this.grid[0][t] = this.grid[0][t - 1] + this.gap_penalty, this.tracebackGrid[0][t] = [
                    !1,
                    !1,
                    !0
                  ];
                for (var e = 1; e < this.iMax; e++)
                  this.grid[e][0] = this.grid[e - 1][0] + this.gap_penalty, this.tracebackGrid[e][0] = [
                    !1,
                    !0,
                    !1
                  ];
                for (var s = 1; s < this.iMax; s++) for (var i = 1; i < this.jMax; i++) {
                  var p = void 0;
                  this.sequence1[s - 1] === this.sequence2[i - 1] ? p = this.grid[s - 1][i - 1] + this.match_score : p = this.grid[s - 1][i - 1] + this.mismatch_penalty;
                  var a = this.grid[s - 1][i] + this.gap_penalty, r = this.grid[s][i - 1] + this.gap_penalty, c = [
                    p,
                    a,
                    r
                  ], h = this.arrayAllMaxIndexes(c);
                  this.grid[s][i] = c[h[0]], this.tracebackGrid[s][i] = [
                    h.includes(0),
                    h.includes(1),
                    h.includes(2)
                  ];
                }
                this.score = this.grid[this.iMax - 1][this.jMax - 1];
              }
            },
            {
              key: "alignmentTraceback",
              value: function() {
                var t = [];
                for (t.push({
                  pos: [this.sequence1.length, this.sequence2.length],
                  seq1: "",
                  seq2: ""
                }); t[0]; ) {
                  var e = t[0], s = this.tracebackGrid[e.pos[0]][e.pos[1]];
                  s[0] && t.push({
                    pos: [e.pos[0] - 1, e.pos[1] - 1],
                    seq1: this.sequence1[e.pos[0] - 1] + e.seq1,
                    seq2: this.sequence2[e.pos[1] - 1] + e.seq2
                  }), s[1] && t.push({
                    pos: [e.pos[0] - 1, e.pos[1]],
                    seq1: this.sequence1[e.pos[0] - 1] + e.seq1,
                    seq2: "-" + e.seq2
                  }), s[2] && t.push({
                    pos: [e.pos[0], e.pos[1] - 1],
                    seq1: "-" + e.seq1,
                    seq2: this.sequence2[e.pos[1] - 1] + e.seq2
                  }), e.pos[0] === 0 && e.pos[1] === 0 && this.alignments.push({
                    sequence1: e.seq1,
                    sequence2: e.seq2
                  }), t.shift();
                }
                return this.alignments;
              }
            },
            {
              key: "getAllIndexes",
              value: function(t, e) {
                for (var s = [], i = -1; (i = t.indexOf(e, i + 1)) !== -1; ) s.push(i);
                return s;
              }
            },
            {
              key: "arrayAllMaxIndexes",
              value: function(t) {
                return this.getAllIndexes(t, Math.max.apply(null, t));
              }
            }
          ]), o;
        })();
      }),
      (function(_, O, w) {
        var f = function() {
        };
        f.FDLayout = w(18), f.FDLayoutConstants = w(4), f.FDLayoutEdge = w(19), f.FDLayoutNode = w(20), f.DimensionD = w(21), f.HashMap = w(22), f.HashSet = w(23), f.IGeometry = w(8), f.IMath = w(9), f.Integer = w(10), f.Point = w(12), f.PointD = w(5), f.RandomSeed = w(16), f.RectangleD = w(13), f.Transform = w(17), f.UniqueIDGeneretor = w(14), f.Quicksort = w(25), f.LinkedList = w(11), f.LGraphObject = w(2), f.LGraph = w(6), f.LEdge = w(1), f.LGraphManager = w(7), f.LNode = w(3), f.Layout = w(15), f.LayoutConstants = w(0), f.NeedlemanWunsch = w(27), f.Matrix = w(24), f.SVD = w(26), _.exports = f;
      }),
      (function(_, O, w) {
        function f() {
          this.listeners = [];
        }
        var n = f.prototype;
        n.addListener = function(o, t) {
          this.listeners.push({
            event: o,
            callback: t
          });
        }, n.removeListener = function(o, t) {
          for (var e = this.listeners.length; e >= 0; e--) {
            var s = this.listeners[e];
            s.event === o && s.callback === t && this.listeners.splice(e, 1);
          }
        }, n.emit = function(o, t) {
          for (var e = 0; e < this.listeners.length; e++) {
            var s = this.listeners[e];
            o === s.event && s.callback(t);
          }
        }, _.exports = f;
      })
    ]);
  });
})), Me = /* @__PURE__ */ ve(((T, P, H) => {
  (function(_, O) {
    typeof T == "object" && typeof P == "object" ? P.exports = O(we()) : typeof T == "object" ? T.coseBase = O(we()) : _.coseBase = O(_.layoutBase);
  })(H, function(_) {
    return (() => {
      var O = {
        45: ((n, o, t) => {
          var e = {};
          e.layoutBase = t(551), e.CoSEConstants = t(806), e.CoSEEdge = t(767), e.CoSEGraph = t(880), e.CoSEGraphManager = t(578), e.CoSELayout = t(765), e.CoSENode = t(991), e.ConstraintHandler = t(902), n.exports = e;
        }),
        806: ((n, o, t) => {
          var e = t(551).FDLayoutConstants;
          function s() {
          }
          for (var i in e) s[i] = e[i];
          s.DEFAULT_USE_MULTI_LEVEL_SCALING = !1, s.DEFAULT_RADIAL_SEPARATION = e.DEFAULT_EDGE_LENGTH, s.DEFAULT_COMPONENT_SEPERATION = 60, s.TILE = !0, s.TILING_PADDING_VERTICAL = 10, s.TILING_PADDING_HORIZONTAL = 10, s.TRANSFORM_ON_CONSTRAINT_HANDLING = !0, s.ENFORCE_CONSTRAINTS = !0, s.APPLY_LAYOUT = !0, s.RELAX_MOVEMENT_ON_CONSTRAINTS = !0, s.TREE_REDUCTION_ON_INCREMENTAL = !0, s.PURE_INCREMENTAL = s.DEFAULT_INCREMENTAL, n.exports = s;
        }),
        767: ((n, o, t) => {
          var e = t(551).FDLayoutEdge;
          function s(p, a, r) {
            e.call(this, p, a, r);
          }
          s.prototype = Object.create(e.prototype);
          for (var i in e) s[i] = e[i];
          n.exports = s;
        }),
        880: ((n, o, t) => {
          var e = t(551).LGraph;
          function s(p, a, r) {
            e.call(this, p, a, r);
          }
          s.prototype = Object.create(e.prototype);
          for (var i in e) s[i] = e[i];
          n.exports = s;
        }),
        578: ((n, o, t) => {
          var e = t(551).LGraphManager;
          function s(p) {
            e.call(this, p);
          }
          s.prototype = Object.create(e.prototype);
          for (var i in e) s[i] = e[i];
          n.exports = s;
        }),
        765: ((n, o, t) => {
          var e = t(551).FDLayout, s = t(578), i = t(880), p = t(991), a = t(767), r = t(806), c = t(902), h = t(551).FDLayoutConstants, g = t(551).LayoutConstants, d = t(551).Point, v = t(551).PointD, N = t(551).DimensionD, M = t(551).Layout, R = t(551).Integer, S = t(551).IGeometry, G = t(551).LGraph, z = t(551).Transform, X = t(551).LinkedList;
          function x() {
            e.call(this), this.toBeTiled = {}, this.constraints = {};
          }
          x.prototype = Object.create(e.prototype);
          for (var Q in e) x[Q] = e[Q];
          x.prototype.newGraphManager = function() {
            var l = new s(this);
            return this.graphManager = l, l;
          }, x.prototype.newGraph = function(l) {
            return new i(null, this.graphManager, l);
          }, x.prototype.newNode = function(l) {
            return new p(this.graphManager, l);
          }, x.prototype.newEdge = function(l) {
            return new a(null, null, l);
          }, x.prototype.initParameters = function() {
            e.prototype.initParameters.call(this, arguments), this.isSubLayout || (r.DEFAULT_EDGE_LENGTH < 10 ? this.idealEdgeLength = 10 : this.idealEdgeLength = r.DEFAULT_EDGE_LENGTH, this.useSmartIdealEdgeLengthCalculation = r.DEFAULT_USE_SMART_IDEAL_EDGE_LENGTH_CALCULATION, this.gravityConstant = h.DEFAULT_GRAVITY_STRENGTH, this.compoundGravityConstant = h.DEFAULT_COMPOUND_GRAVITY_STRENGTH, this.gravityRangeFactor = h.DEFAULT_GRAVITY_RANGE_FACTOR, this.compoundGravityRangeFactor = h.DEFAULT_COMPOUND_GRAVITY_RANGE_FACTOR, this.prunedNodesAll = [], this.growTreeIterations = 0, this.afterGrowthIterations = 0, this.isTreeGrowing = !1, this.isGrowthFinished = !1);
          }, x.prototype.initSpringEmbedder = function() {
            e.prototype.initSpringEmbedder.call(this), this.coolingCycle = 0, this.maxCoolingCycle = this.maxIterations / h.CONVERGENCE_CHECK_PERIOD, this.finalTemperature = 0.04, this.coolingAdjuster = 1;
          }, x.prototype.layout = function() {
            return g.DEFAULT_CREATE_BENDS_AS_NEEDED && (this.createBendpoints(), this.graphManager.resetAllEdges()), this.level = 0, this.classicLayout();
          }, x.prototype.classicLayout = function() {
            if (this.nodesWithGravity = this.calculateNodesToApplyGravitationTo(), this.graphManager.setAllNodesToApplyGravitation(this.nodesWithGravity), this.calcNoOfChildrenForAllNodes(), this.graphManager.calcLowestCommonAncestors(), this.graphManager.calcInclusionTreeDepths(), this.graphManager.getRoot().calcEstimatedSize(), this.calcIdealEdgeLengths(), this.incremental) {
              if (r.TREE_REDUCTION_ON_INCREMENTAL) {
                this.reduceTrees(), this.graphManager.resetAllNodesToApplyGravitation();
                var l = new Set(this.getAllNodes()), y = this.nodesWithGravity.filter(function(E) {
                  return l.has(E);
                });
                this.graphManager.setAllNodesToApplyGravitation(y);
              }
            } else {
              var u = this.getFlatForest();
              if (u.length > 0) this.positionNodesRadially(u);
              else {
                this.reduceTrees(), this.graphManager.resetAllNodesToApplyGravitation();
                var l = new Set(this.getAllNodes()), y = this.nodesWithGravity.filter(function(A) {
                  return l.has(A);
                });
                this.graphManager.setAllNodesToApplyGravitation(y), this.positionNodesRandomly();
              }
            }
            return Object.keys(this.constraints).length > 0 && (c.handleConstraints(this), this.initConstraintVariables()), this.initSpringEmbedder(), r.APPLY_LAYOUT && this.runSpringEmbedder(), !0;
          }, x.prototype.tick = function() {
            if (this.totalIterations++, this.totalIterations === this.maxIterations && !this.isTreeGrowing && !this.isGrowthFinished)
              if (this.prunedNodesAll.length > 0) this.isTreeGrowing = !0;
              else return !0;
            if (this.totalIterations % h.CONVERGENCE_CHECK_PERIOD == 0 && !this.isTreeGrowing && !this.isGrowthFinished) {
              if (this.isConverged())
                if (this.prunedNodesAll.length > 0) this.isTreeGrowing = !0;
                else return !0;
              this.coolingCycle++, this.layoutQuality == 0 ? this.coolingAdjuster = this.coolingCycle : this.layoutQuality == 1 && (this.coolingAdjuster = this.coolingCycle / 3), this.coolingFactor = Math.max(this.initialCoolingFactor - Math.pow(this.coolingCycle, Math.log(100 * (this.initialCoolingFactor - this.finalTemperature)) / Math.log(this.maxCoolingCycle)) / 100 * this.coolingAdjuster, this.finalTemperature), this.animationPeriod = Math.ceil(this.initialAnimationPeriod * Math.sqrt(this.coolingFactor));
            }
            if (this.isTreeGrowing) {
              if (this.growTreeIterations % 10 == 0)
                if (this.prunedNodesAll.length > 0) {
                  this.graphManager.updateBounds(), this.updateGrid(), this.growTree(this.prunedNodesAll), this.graphManager.resetAllNodesToApplyGravitation();
                  var l = new Set(this.getAllNodes()), y = this.nodesWithGravity.filter(function(m) {
                    return l.has(m);
                  });
                  this.graphManager.setAllNodesToApplyGravitation(y), this.graphManager.updateBounds(), this.updateGrid(), r.PURE_INCREMENTAL ? this.coolingFactor = h.DEFAULT_COOLING_FACTOR_INCREMENTAL / 2 : this.coolingFactor = h.DEFAULT_COOLING_FACTOR_INCREMENTAL;
                } else
                  this.isTreeGrowing = !1, this.isGrowthFinished = !0;
              this.growTreeIterations++;
            }
            if (this.isGrowthFinished) {
              if (this.isConverged()) return !0;
              this.afterGrowthIterations % 10 == 0 && (this.graphManager.updateBounds(), this.updateGrid()), r.PURE_INCREMENTAL ? this.coolingFactor = h.DEFAULT_COOLING_FACTOR_INCREMENTAL / 2 * ((100 - this.afterGrowthIterations) / 100) : this.coolingFactor = h.DEFAULT_COOLING_FACTOR_INCREMENTAL * ((100 - this.afterGrowthIterations) / 100), this.afterGrowthIterations++;
            }
            var u = !this.isTreeGrowing && !this.isGrowthFinished, E = this.growTreeIterations % 10 == 1 && this.isTreeGrowing || this.afterGrowthIterations % 10 == 1 && this.isGrowthFinished;
            return this.totalDisplacement = 0, this.graphManager.updateBounds(), this.calcSpringForces(), this.calcRepulsionForces(u, E), this.calcGravitationalForces(), this.moveNodes(), this.animate(), !1;
          }, x.prototype.getPositionsData = function() {
            for (var l = this.graphManager.getAllNodes(), y = {}, u = 0; u < l.length; u++) {
              var E = l[u].rect, m = l[u].id;
              y[m] = {
                id: m,
                x: E.getCenterX(),
                y: E.getCenterY(),
                w: E.width,
                h: E.height
              };
            }
            return y;
          }, x.prototype.runSpringEmbedder = function() {
            this.initialAnimationPeriod = 25, this.animationPeriod = this.initialAnimationPeriod;
            var l = !1;
            if (h.ANIMATE === "during") this.emit("layoutstarted");
            else {
              for (; !l; ) l = this.tick();
              this.graphManager.updateBounds();
            }
          }, x.prototype.moveNodes = function() {
            for (var l = this.getAllNodes(), y, u = 0; u < l.length; u++)
              y = l[u], y.calculateDisplacement();
            Object.keys(this.constraints).length > 0 && this.updateDisplacements();
            for (var u = 0; u < l.length; u++)
              y = l[u], y.move();
          }, x.prototype.initConstraintVariables = function() {
            var l = this;
            this.idToNodeMap = /* @__PURE__ */ new Map(), this.fixedNodeSet = /* @__PURE__ */ new Set();
            for (var y = this.graphManager.getAllNodes(), u = 0; u < y.length; u++) {
              var E = y[u];
              this.idToNodeMap.set(E.id, E);
            }
            var m = function I(V) {
              for (var et = V.getChild().getNodes(), Y, B = 0, ht = 0; ht < et.length; ht++)
                Y = et[ht], Y.getChild() == null ? l.fixedNodeSet.has(Y.id) && (B += 100) : B += I(Y);
              return B;
            };
            if (this.constraints.fixedNodeConstraint) {
              this.constraints.fixedNodeConstraint.forEach(function(I) {
                l.fixedNodeSet.add(I.nodeId);
              });
              for (var y = this.graphManager.getAllNodes(), E, u = 0; u < y.length; u++)
                if (E = y[u], E.getChild() != null) {
                  var A = m(E);
                  A > 0 && (E.fixedNodeWeight = A);
                }
            }
            if (this.constraints.relativePlacementConstraint) {
              var L = /* @__PURE__ */ new Map(), D = /* @__PURE__ */ new Map();
              if (this.dummyToNodeForVerticalAlignment = /* @__PURE__ */ new Map(), this.dummyToNodeForHorizontalAlignment = /* @__PURE__ */ new Map(), this.fixedNodesOnHorizontal = /* @__PURE__ */ new Set(), this.fixedNodesOnVertical = /* @__PURE__ */ new Set(), this.fixedNodeSet.forEach(function(I) {
                l.fixedNodesOnHorizontal.add(I), l.fixedNodesOnVertical.add(I);
              }), this.constraints.alignmentConstraint) {
                if (this.constraints.alignmentConstraint.vertical)
                  for (var b = this.constraints.alignmentConstraint.vertical, u = 0; u < b.length; u++)
                    this.dummyToNodeForVerticalAlignment.set("dummy" + u, []), b[u].forEach(function(V) {
                      L.set(V, "dummy" + u), l.dummyToNodeForVerticalAlignment.get("dummy" + u).push(V), l.fixedNodeSet.has(V) && l.fixedNodesOnHorizontal.add("dummy" + u);
                    });
                if (this.constraints.alignmentConstraint.horizontal)
                  for (var F = this.constraints.alignmentConstraint.horizontal, u = 0; u < F.length; u++)
                    this.dummyToNodeForHorizontalAlignment.set("dummy" + u, []), F[u].forEach(function(V) {
                      D.set(V, "dummy" + u), l.dummyToNodeForHorizontalAlignment.get("dummy" + u).push(V), l.fixedNodeSet.has(V) && l.fixedNodesOnVertical.add("dummy" + u);
                    });
              }
              if (r.RELAX_MOVEMENT_ON_CONSTRAINTS)
                this.shuffle = function(I) {
                  for (var V, et, Y = I.length - 1; Y >= 2 * I.length / 3; Y--)
                    V = Math.floor(Math.random() * (Y + 1)), et = I[Y], I[Y] = I[V], I[V] = et;
                  return I;
                }, this.nodesInRelativeHorizontal = [], this.nodesInRelativeVertical = [], this.nodeToRelativeConstraintMapHorizontal = /* @__PURE__ */ new Map(), this.nodeToRelativeConstraintMapVertical = /* @__PURE__ */ new Map(), this.nodeToTempPositionMapHorizontal = /* @__PURE__ */ new Map(), this.nodeToTempPositionMapVertical = /* @__PURE__ */ new Map(), this.constraints.relativePlacementConstraint.forEach(function(I) {
                  if (I.left) {
                    var V = L.has(I.left) ? L.get(I.left) : I.left, et = L.has(I.right) ? L.get(I.right) : I.right;
                    l.nodesInRelativeHorizontal.includes(V) || (l.nodesInRelativeHorizontal.push(V), l.nodeToRelativeConstraintMapHorizontal.set(V, []), l.dummyToNodeForVerticalAlignment.has(V) ? l.nodeToTempPositionMapHorizontal.set(V, l.idToNodeMap.get(l.dummyToNodeForVerticalAlignment.get(V)[0]).getCenterX()) : l.nodeToTempPositionMapHorizontal.set(V, l.idToNodeMap.get(V).getCenterX())), l.nodesInRelativeHorizontal.includes(et) || (l.nodesInRelativeHorizontal.push(et), l.nodeToRelativeConstraintMapHorizontal.set(et, []), l.dummyToNodeForVerticalAlignment.has(et) ? l.nodeToTempPositionMapHorizontal.set(et, l.idToNodeMap.get(l.dummyToNodeForVerticalAlignment.get(et)[0]).getCenterX()) : l.nodeToTempPositionMapHorizontal.set(et, l.idToNodeMap.get(et).getCenterX())), l.nodeToRelativeConstraintMapHorizontal.get(V).push({
                      right: et,
                      gap: I.gap
                    }), l.nodeToRelativeConstraintMapHorizontal.get(et).push({
                      left: V,
                      gap: I.gap
                    });
                  } else {
                    var Y = D.has(I.top) ? D.get(I.top) : I.top, B = D.has(I.bottom) ? D.get(I.bottom) : I.bottom;
                    l.nodesInRelativeVertical.includes(Y) || (l.nodesInRelativeVertical.push(Y), l.nodeToRelativeConstraintMapVertical.set(Y, []), l.dummyToNodeForHorizontalAlignment.has(Y) ? l.nodeToTempPositionMapVertical.set(Y, l.idToNodeMap.get(l.dummyToNodeForHorizontalAlignment.get(Y)[0]).getCenterY()) : l.nodeToTempPositionMapVertical.set(Y, l.idToNodeMap.get(Y).getCenterY())), l.nodesInRelativeVertical.includes(B) || (l.nodesInRelativeVertical.push(B), l.nodeToRelativeConstraintMapVertical.set(B, []), l.dummyToNodeForHorizontalAlignment.has(B) ? l.nodeToTempPositionMapVertical.set(B, l.idToNodeMap.get(l.dummyToNodeForHorizontalAlignment.get(B)[0]).getCenterY()) : l.nodeToTempPositionMapVertical.set(B, l.idToNodeMap.get(B).getCenterY())), l.nodeToRelativeConstraintMapVertical.get(Y).push({
                      bottom: B,
                      gap: I.gap
                    }), l.nodeToRelativeConstraintMapVertical.get(B).push({
                      top: Y,
                      gap: I.gap
                    });
                  }
                });
              else {
                var j = /* @__PURE__ */ new Map(), $ = /* @__PURE__ */ new Map();
                this.constraints.relativePlacementConstraint.forEach(function(I) {
                  if (I.left) {
                    var V = L.has(I.left) ? L.get(I.left) : I.left, et = L.has(I.right) ? L.get(I.right) : I.right;
                    j.has(V) ? j.get(V).push(et) : j.set(V, [et]), j.has(et) ? j.get(et).push(V) : j.set(et, [V]);
                  } else {
                    var Y = D.has(I.top) ? D.get(I.top) : I.top, B = D.has(I.bottom) ? D.get(I.bottom) : I.bottom;
                    $.has(Y) ? $.get(Y).push(B) : $.set(Y, [B]), $.has(B) ? $.get(B).push(Y) : $.set(B, [Y]);
                  }
                });
                var K = function(I, V) {
                  var et = [], Y = [], B = new X(), ht = /* @__PURE__ */ new Set(), dt = 0;
                  return I.forEach(function(Ct, q) {
                    if (!ht.has(q)) {
                      et[dt] = [], Y[dt] = !1;
                      var ft = q;
                      for (B.push(ft), ht.add(ft), et[dt].push(ft); B.length != 0; )
                        ft = B.shift(), V.has(ft) && (Y[dt] = !0), I.get(ft).forEach(function(yt) {
                          ht.has(yt) || (B.push(yt), ht.add(yt), et[dt].push(yt));
                        });
                      dt++;
                    }
                  }), {
                    components: et,
                    isFixed: Y
                  };
                }, k = K(j, l.fixedNodesOnHorizontal);
                this.componentsOnHorizontal = k.components, this.fixedComponentsOnHorizontal = k.isFixed;
                var W = K($, l.fixedNodesOnVertical);
                this.componentsOnVertical = W.components, this.fixedComponentsOnVertical = W.isFixed;
              }
            }
          }, x.prototype.updateDisplacements = function() {
            var l = this;
            if (this.constraints.fixedNodeConstraint && this.constraints.fixedNodeConstraint.forEach(function(W) {
              var I = l.idToNodeMap.get(W.nodeId);
              I.displacementX = 0, I.displacementY = 0;
            }), this.constraints.alignmentConstraint) {
              if (this.constraints.alignmentConstraint.vertical)
                for (var y = this.constraints.alignmentConstraint.vertical, u = 0; u < y.length; u++) {
                  for (var E = 0, m = 0; m < y[u].length; m++) {
                    if (this.fixedNodeSet.has(y[u][m])) {
                      E = 0;
                      break;
                    }
                    E += this.idToNodeMap.get(y[u][m]).displacementX;
                  }
                  for (var A = E / y[u].length, m = 0; m < y[u].length; m++) this.idToNodeMap.get(y[u][m]).displacementX = A;
                }
              if (this.constraints.alignmentConstraint.horizontal)
                for (var L = this.constraints.alignmentConstraint.horizontal, u = 0; u < L.length; u++) {
                  for (var D = 0, m = 0; m < L[u].length; m++) {
                    if (this.fixedNodeSet.has(L[u][m])) {
                      D = 0;
                      break;
                    }
                    D += this.idToNodeMap.get(L[u][m]).displacementY;
                  }
                  for (var b = D / L[u].length, m = 0; m < L[u].length; m++) this.idToNodeMap.get(L[u][m]).displacementY = b;
                }
            }
            if (this.constraints.relativePlacementConstraint)
              if (r.RELAX_MOVEMENT_ON_CONSTRAINTS)
                this.totalIterations % 10 == 0 && (this.shuffle(this.nodesInRelativeHorizontal), this.shuffle(this.nodesInRelativeVertical)), this.nodesInRelativeHorizontal.forEach(function(W) {
                  if (!l.fixedNodesOnHorizontal.has(W)) {
                    var I = 0;
                    l.dummyToNodeForVerticalAlignment.has(W) ? I = l.idToNodeMap.get(l.dummyToNodeForVerticalAlignment.get(W)[0]).displacementX : I = l.idToNodeMap.get(W).displacementX, l.nodeToRelativeConstraintMapHorizontal.get(W).forEach(function(V) {
                      if (V.right) {
                        var et = l.nodeToTempPositionMapHorizontal.get(V.right) - l.nodeToTempPositionMapHorizontal.get(W) - I;
                        et < V.gap && (I -= V.gap - et);
                      } else {
                        var et = l.nodeToTempPositionMapHorizontal.get(W) - l.nodeToTempPositionMapHorizontal.get(V.left) + I;
                        et < V.gap && (I += V.gap - et);
                      }
                    }), l.nodeToTempPositionMapHorizontal.set(W, l.nodeToTempPositionMapHorizontal.get(W) + I), l.dummyToNodeForVerticalAlignment.has(W) ? l.dummyToNodeForVerticalAlignment.get(W).forEach(function(V) {
                      l.idToNodeMap.get(V).displacementX = I;
                    }) : l.idToNodeMap.get(W).displacementX = I;
                  }
                }), this.nodesInRelativeVertical.forEach(function(W) {
                  if (!l.fixedNodesOnHorizontal.has(W)) {
                    var I = 0;
                    l.dummyToNodeForHorizontalAlignment.has(W) ? I = l.idToNodeMap.get(l.dummyToNodeForHorizontalAlignment.get(W)[0]).displacementY : I = l.idToNodeMap.get(W).displacementY, l.nodeToRelativeConstraintMapVertical.get(W).forEach(function(V) {
                      if (V.bottom) {
                        var et = l.nodeToTempPositionMapVertical.get(V.bottom) - l.nodeToTempPositionMapVertical.get(W) - I;
                        et < V.gap && (I -= V.gap - et);
                      } else {
                        var et = l.nodeToTempPositionMapVertical.get(W) - l.nodeToTempPositionMapVertical.get(V.top) + I;
                        et < V.gap && (I += V.gap - et);
                      }
                    }), l.nodeToTempPositionMapVertical.set(W, l.nodeToTempPositionMapVertical.get(W) + I), l.dummyToNodeForHorizontalAlignment.has(W) ? l.dummyToNodeForHorizontalAlignment.get(W).forEach(function(V) {
                      l.idToNodeMap.get(V).displacementY = I;
                    }) : l.idToNodeMap.get(W).displacementY = I;
                  }
                });
              else {
                for (var u = 0; u < this.componentsOnHorizontal.length; u++) {
                  var F = this.componentsOnHorizontal[u];
                  if (this.fixedComponentsOnHorizontal[u]) for (var m = 0; m < F.length; m++) this.dummyToNodeForVerticalAlignment.has(F[m]) ? this.dummyToNodeForVerticalAlignment.get(F[m]).forEach(function(V) {
                    l.idToNodeMap.get(V).displacementX = 0;
                  }) : this.idToNodeMap.get(F[m]).displacementX = 0;
                  else {
                    for (var j = 0, $ = 0, m = 0; m < F.length; m++) if (this.dummyToNodeForVerticalAlignment.has(F[m])) {
                      var K = this.dummyToNodeForVerticalAlignment.get(F[m]);
                      j += K.length * this.idToNodeMap.get(K[0]).displacementX, $ += K.length;
                    } else
                      j += this.idToNodeMap.get(F[m]).displacementX, $++;
                    for (var k = j / $, m = 0; m < F.length; m++) this.dummyToNodeForVerticalAlignment.has(F[m]) ? this.dummyToNodeForVerticalAlignment.get(F[m]).forEach(function(V) {
                      l.idToNodeMap.get(V).displacementX = k;
                    }) : this.idToNodeMap.get(F[m]).displacementX = k;
                  }
                }
                for (var u = 0; u < this.componentsOnVertical.length; u++) {
                  var F = this.componentsOnVertical[u];
                  if (this.fixedComponentsOnVertical[u]) for (var m = 0; m < F.length; m++) this.dummyToNodeForHorizontalAlignment.has(F[m]) ? this.dummyToNodeForHorizontalAlignment.get(F[m]).forEach(function(et) {
                    l.idToNodeMap.get(et).displacementY = 0;
                  }) : this.idToNodeMap.get(F[m]).displacementY = 0;
                  else {
                    for (var j = 0, $ = 0, m = 0; m < F.length; m++) if (this.dummyToNodeForHorizontalAlignment.has(F[m])) {
                      var K = this.dummyToNodeForHorizontalAlignment.get(F[m]);
                      j += K.length * this.idToNodeMap.get(K[0]).displacementY, $ += K.length;
                    } else
                      j += this.idToNodeMap.get(F[m]).displacementY, $++;
                    for (var k = j / $, m = 0; m < F.length; m++) this.dummyToNodeForHorizontalAlignment.has(F[m]) ? this.dummyToNodeForHorizontalAlignment.get(F[m]).forEach(function(Y) {
                      l.idToNodeMap.get(Y).displacementY = k;
                    }) : this.idToNodeMap.get(F[m]).displacementY = k;
                  }
                }
              }
          }, x.prototype.calculateNodesToApplyGravitationTo = function() {
            for (var l = [], y, u = this.graphManager.getGraphs(), E = u.length, m = 0; m < E; m++)
              y = u[m], y.updateConnected(), y.isConnected || (l = l.concat(y.getNodes()));
            return l;
          }, x.prototype.createBendpoints = function() {
            var l = [];
            l = l.concat(this.graphManager.getAllEdges());
            for (var y = /* @__PURE__ */ new Set(), u = 0; u < l.length; u++) {
              var E = l[u];
              if (!y.has(E)) {
                var m = E.getSource(), A = E.getTarget();
                if (m == A)
                  E.getBendpoints().push(new v()), E.getBendpoints().push(new v()), this.createDummyNodesForBendpoints(E), y.add(E);
                else {
                  var L = [];
                  if (L = L.concat(m.getEdgeListToNode(A)), L = L.concat(A.getEdgeListToNode(m)), !y.has(L[0])) {
                    if (L.length > 1)
                      for (var D = 0; D < L.length; D++) {
                        var b = L[D];
                        b.getBendpoints().push(new v()), this.createDummyNodesForBendpoints(b);
                      }
                    L.forEach(function(F) {
                      y.add(F);
                    });
                  }
                }
              }
              if (y.size == l.length) break;
            }
          }, x.prototype.positionNodesRadially = function(l) {
            for (var y = new d(0, 0), u = Math.ceil(Math.sqrt(l.length)), E = 0, m = 0, A = 0, L = new v(0, 0), D = 0; D < l.length; D++) {
              D % u == 0 && (A = 0, m = E, D != 0 && (m += r.DEFAULT_COMPONENT_SEPERATION), E = 0);
              var b = l[D], F = M.findCenterOfTree(b);
              y.x = A, y.y = m, L = x.radialLayout(b, F, y), L.y > E && (E = Math.floor(L.y)), A = Math.floor(L.x + r.DEFAULT_COMPONENT_SEPERATION);
            }
            this.transform(new v(g.WORLD_CENTER_X - L.x / 2, g.WORLD_CENTER_Y - L.y / 2));
          }, x.radialLayout = function(l, y, u) {
            var E = Math.max(this.maxDiagonalInTree(l), r.DEFAULT_RADIAL_SEPARATION);
            x.branchRadialLayout(y, null, 0, 359, 0, E);
            var m = G.calculateBounds(l), A = new z();
            A.setDeviceOrgX(m.getMinX()), A.setDeviceOrgY(m.getMinY()), A.setWorldOrgX(u.x), A.setWorldOrgY(u.y);
            for (var L = 0; L < l.length; L++) l[L].transform(A);
            var D = new v(m.getMaxX(), m.getMaxY());
            return A.inverseTransformPoint(D);
          }, x.branchRadialLayout = function(l, y, u, E, m, A) {
            var L = (E - u + 1) / 2;
            L < 0 && (L += 180);
            var D = (L + u) % 360 * S.TWO_PI / 360, b = m * Math.cos(D), F = m * Math.sin(D);
            l.setCenter(b, F);
            var j = [];
            j = j.concat(l.getEdges());
            var $ = j.length;
            y != null && $--;
            for (var K = 0, k = j.length, W, I = l.getEdgesBetween(y); I.length > 1; ) {
              var V = I[0];
              I.splice(0, 1);
              var et = j.indexOf(V);
              et >= 0 && j.splice(et, 1), k--, $--;
            }
            y != null ? W = (j.indexOf(I[0]) + 1) % k : W = 0;
            for (var Y = Math.abs(E - u) / $, B = W; K != $; B = ++B % k) {
              var ht = j[B].getOtherEnd(l);
              if (ht != y) {
                var dt = (u + K * Y) % 360, Ct = (dt + Y) % 360;
                x.branchRadialLayout(ht, l, dt, Ct, m + A, A), K++;
              }
            }
          }, x.maxDiagonalInTree = function(l) {
            for (var y = R.MIN_VALUE, u = 0; u < l.length; u++) {
              var E = l[u].getDiagonal();
              E > y && (y = E);
            }
            return y;
          }, x.prototype.calcRepulsionRange = function() {
            return 2 * (this.level + 1) * this.idealEdgeLength;
          }, x.prototype.groupZeroDegreeMembers = function() {
            var l = this, y = {};
            this.memberGroups = {}, this.idToDummyNode = {};
            for (var u = [], E = this.graphManager.getAllNodes(), m = 0; m < E.length; m++) {
              var A = E[m], L = A.getParent();
              this.getNodeDegreeWithChildren(A) === 0 && (L.id == null || !this.getToBeTiled(L)) && u.push(A);
            }
            for (var m = 0; m < u.length; m++) {
              var A = u[m], D = A.getParent().id;
              typeof y[D] > "u" && (y[D] = []), y[D] = y[D].concat(A);
            }
            Object.keys(y).forEach(function(b) {
              if (y[b].length > 1) {
                var F = "DummyCompound_" + b;
                l.memberGroups[F] = y[b];
                var j = y[b][0].getParent(), $ = new p(l.graphManager);
                $.id = F, $.paddingLeft = j.paddingLeft || 0, $.paddingRight = j.paddingRight || 0, $.paddingBottom = j.paddingBottom || 0, $.paddingTop = j.paddingTop || 0, l.idToDummyNode[F] = $;
                var K = l.getGraphManager().add(l.newGraph(), $), k = j.getChild();
                k.add($);
                for (var W = 0; W < y[b].length; W++) {
                  var I = y[b][W];
                  k.remove(I), K.add(I);
                }
              }
            });
          }, x.prototype.clearCompounds = function() {
            var l = {}, y = {};
            this.performDFSOnCompounds();
            for (var u = 0; u < this.compoundOrder.length; u++)
              y[this.compoundOrder[u].id] = this.compoundOrder[u], l[this.compoundOrder[u].id] = [].concat(this.compoundOrder[u].getChild().getNodes()), this.graphManager.remove(this.compoundOrder[u].getChild()), this.compoundOrder[u].child = null;
            this.graphManager.resetAllNodes(), this.tileCompoundMembers(l, y);
          }, x.prototype.clearZeroDegreeMembers = function() {
            var l = this, y = this.tiledZeroDegreePack = [];
            Object.keys(this.memberGroups).forEach(function(u) {
              var E = l.idToDummyNode[u];
              if (y[u] = l.tileNodes(l.memberGroups[u], E.paddingLeft + E.paddingRight), E.rect.width = y[u].width, E.rect.height = y[u].height, E.setCenter(y[u].centerX, y[u].centerY), E.labelMarginLeft = 0, E.labelMarginTop = 0, r.NODE_DIMENSIONS_INCLUDE_LABELS) {
                var m = E.rect.width, A = E.rect.height;
                E.labelWidth && (E.labelPosHorizontal == "left" ? (E.rect.x -= E.labelWidth, E.setWidth(m + E.labelWidth), E.labelMarginLeft = E.labelWidth) : E.labelPosHorizontal == "center" && E.labelWidth > m ? (E.rect.x -= (E.labelWidth - m) / 2, E.setWidth(E.labelWidth), E.labelMarginLeft = (E.labelWidth - m) / 2) : E.labelPosHorizontal == "right" && E.setWidth(m + E.labelWidth)), E.labelHeight && (E.labelPosVertical == "top" ? (E.rect.y -= E.labelHeight, E.setHeight(A + E.labelHeight), E.labelMarginTop = E.labelHeight) : E.labelPosVertical == "center" && E.labelHeight > A ? (E.rect.y -= (E.labelHeight - A) / 2, E.setHeight(E.labelHeight), E.labelMarginTop = (E.labelHeight - A) / 2) : E.labelPosVertical == "bottom" && E.setHeight(A + E.labelHeight));
              }
            });
          }, x.prototype.repopulateCompounds = function() {
            for (var l = this.compoundOrder.length - 1; l >= 0; l--) {
              var y = this.compoundOrder[l], u = y.id, E = y.paddingLeft, m = y.paddingTop, A = y.labelMarginLeft, L = y.labelMarginTop;
              this.adjustLocations(this.tiledMemberPack[u], y.rect.x, y.rect.y, E, m, A, L);
            }
          }, x.prototype.repopulateZeroDegreeMembers = function() {
            var l = this, y = this.tiledZeroDegreePack;
            Object.keys(y).forEach(function(u) {
              var E = l.idToDummyNode[u], m = E.paddingLeft, A = E.paddingTop, L = E.labelMarginLeft, D = E.labelMarginTop;
              l.adjustLocations(y[u], E.rect.x, E.rect.y, m, A, L, D);
            });
          }, x.prototype.getToBeTiled = function(l) {
            var y = l.id;
            if (this.toBeTiled[y] != null) return this.toBeTiled[y];
            var u = l.getChild();
            if (u == null)
              return this.toBeTiled[y] = !1, !1;
            for (var E = u.getNodes(), m = 0; m < E.length; m++) {
              var A = E[m];
              if (this.getNodeDegree(A) > 0)
                return this.toBeTiled[y] = !1, !1;
              if (A.getChild() == null) {
                this.toBeTiled[A.id] = !1;
                continue;
              }
              if (!this.getToBeTiled(A))
                return this.toBeTiled[y] = !1, !1;
            }
            return this.toBeTiled[y] = !0, !0;
          }, x.prototype.getNodeDegree = function(l) {
            l.id;
            for (var y = l.getEdges(), u = 0, E = 0; E < y.length; E++) {
              var m = y[E];
              m.getSource().id !== m.getTarget().id && (u = u + 1);
            }
            return u;
          }, x.prototype.getNodeDegreeWithChildren = function(l) {
            var y = this.getNodeDegree(l);
            if (l.getChild() == null) return y;
            for (var u = l.getChild().getNodes(), E = 0; E < u.length; E++) {
              var m = u[E];
              y += this.getNodeDegreeWithChildren(m);
            }
            return y;
          }, x.prototype.performDFSOnCompounds = function() {
            this.compoundOrder = [], this.fillCompexOrderByDFS(this.graphManager.getRoot().getNodes());
          }, x.prototype.fillCompexOrderByDFS = function(l) {
            for (var y = 0; y < l.length; y++) {
              var u = l[y];
              u.getChild() != null && this.fillCompexOrderByDFS(u.getChild().getNodes()), this.getToBeTiled(u) && this.compoundOrder.push(u);
            }
          }, x.prototype.adjustLocations = function(l, y, u, E, m, A, L) {
            y += E + A, u += m + L;
            for (var D = y, b = 0; b < l.rows.length; b++) {
              var F = l.rows[b];
              y = D;
              for (var j = 0, $ = 0; $ < F.length; $++) {
                var K = F[$];
                K.rect.x = y, K.rect.y = u, y += K.rect.width + l.horizontalPadding, K.rect.height > j && (j = K.rect.height);
              }
              u += j + l.verticalPadding;
            }
          }, x.prototype.tileCompoundMembers = function(l, y) {
            var u = this;
            this.tiledMemberPack = [], Object.keys(l).forEach(function(E) {
              var m = y[E];
              if (u.tiledMemberPack[E] = u.tileNodes(l[E], m.paddingLeft + m.paddingRight), m.rect.width = u.tiledMemberPack[E].width, m.rect.height = u.tiledMemberPack[E].height, m.setCenter(u.tiledMemberPack[E].centerX, u.tiledMemberPack[E].centerY), m.labelMarginLeft = 0, m.labelMarginTop = 0, r.NODE_DIMENSIONS_INCLUDE_LABELS) {
                var A = m.rect.width, L = m.rect.height;
                m.labelWidth && (m.labelPosHorizontal == "left" ? (m.rect.x -= m.labelWidth, m.setWidth(A + m.labelWidth), m.labelMarginLeft = m.labelWidth) : m.labelPosHorizontal == "center" && m.labelWidth > A ? (m.rect.x -= (m.labelWidth - A) / 2, m.setWidth(m.labelWidth), m.labelMarginLeft = (m.labelWidth - A) / 2) : m.labelPosHorizontal == "right" && m.setWidth(A + m.labelWidth)), m.labelHeight && (m.labelPosVertical == "top" ? (m.rect.y -= m.labelHeight, m.setHeight(L + m.labelHeight), m.labelMarginTop = m.labelHeight) : m.labelPosVertical == "center" && m.labelHeight > L ? (m.rect.y -= (m.labelHeight - L) / 2, m.setHeight(m.labelHeight), m.labelMarginTop = (m.labelHeight - L) / 2) : m.labelPosVertical == "bottom" && m.setHeight(L + m.labelHeight));
              }
            });
          }, x.prototype.tileNodes = function(l, y) {
            var u = this.tileNodesByFavoringDim(l, y, !0), E = this.tileNodesByFavoringDim(l, y, !1), m = this.getOrgRatio(u), A = this.getOrgRatio(E), L;
            return A < m ? L = E : L = u, L;
          }, x.prototype.getOrgRatio = function(l) {
            var y = l.width / l.height;
            return y < 1 && (y = 1 / y), y;
          }, x.prototype.calcIdealRowWidth = function(l, y) {
            var u = r.TILING_PADDING_VERTICAL, E = r.TILING_PADDING_HORIZONTAL, m = l.length, A = 0, L = 0, D = 0;
            l.forEach(function(W) {
              A += W.getWidth(), L += W.getHeight(), W.getWidth() > D && (D = W.getWidth());
            });
            var b = A / m, F = L / m, j = Math.pow(u - E, 2) + 4 * (b + E) * (F + u) * m, $ = (E - u + Math.sqrt(j)) / (2 * (b + E)), K;
            y ? (K = Math.ceil($), K == $ && K++) : K = Math.floor($);
            var k = K * (b + E) - E;
            return D > k && (k = D), k += E * 2, k;
          }, x.prototype.tileNodesByFavoringDim = function(l, y, u) {
            var E = r.TILING_PADDING_VERTICAL, m = r.TILING_PADDING_HORIZONTAL, A = r.TILING_COMPARE_BY, L = {
              rows: [],
              rowWidth: [],
              rowHeight: [],
              width: 0,
              height: y,
              verticalPadding: E,
              horizontalPadding: m,
              centerX: 0,
              centerY: 0
            };
            A && (L.idealRowWidth = this.calcIdealRowWidth(l, u));
            var D = function(W) {
              return W.rect.width * W.rect.height;
            }, b = function(W, I) {
              return D(I) - D(W);
            };
            l.sort(function(W, I) {
              var V = b;
              return L.idealRowWidth ? (V = A, V(W.id, I.id)) : V(W, I);
            });
            for (var F = 0, j = 0, $ = 0; $ < l.length; $++) {
              var K = l[$];
              F += K.getCenterX(), j += K.getCenterY();
            }
            L.centerX = F / l.length, L.centerY = j / l.length;
            for (var $ = 0; $ < l.length; $++) {
              var K = l[$];
              if (L.rows.length == 0) this.insertNodeToRow(L, K, 0, y);
              else if (this.canAddHorizontal(L, K.rect.width, K.rect.height)) {
                var k = L.rows.length - 1;
                L.idealRowWidth || (k = this.getShortestRowIndex(L)), this.insertNodeToRow(L, K, k, y);
              } else this.insertNodeToRow(L, K, L.rows.length, y);
              this.shiftToLastRow(L);
            }
            return L;
          }, x.prototype.insertNodeToRow = function(l, y, u, E) {
            var m = E;
            u == l.rows.length && (l.rows.push([]), l.rowWidth.push(m), l.rowHeight.push(0));
            var A = l.rowWidth[u] + y.rect.width;
            l.rows[u].length > 0 && (A += l.horizontalPadding), l.rowWidth[u] = A, l.width < A && (l.width = A);
            var L = y.rect.height;
            u > 0 && (L += l.verticalPadding);
            var D = 0;
            L > l.rowHeight[u] && (D = l.rowHeight[u], l.rowHeight[u] = L, D = l.rowHeight[u] - D), l.height += D, l.rows[u].push(y);
          }, x.prototype.getShortestRowIndex = function(l) {
            for (var y = -1, u = Number.MAX_VALUE, E = 0; E < l.rows.length; E++) l.rowWidth[E] < u && (y = E, u = l.rowWidth[E]);
            return y;
          }, x.prototype.getLongestRowIndex = function(l) {
            for (var y = -1, u = Number.MIN_VALUE, E = 0; E < l.rows.length; E++) l.rowWidth[E] > u && (y = E, u = l.rowWidth[E]);
            return y;
          }, x.prototype.canAddHorizontal = function(l, y, u) {
            if (l.idealRowWidth) {
              var E = l.rows.length - 1;
              return l.rowWidth[E] + y + l.horizontalPadding <= l.idealRowWidth;
            }
            var m = this.getShortestRowIndex(l);
            if (m < 0) return !0;
            var A = l.rowWidth[m];
            if (A + l.horizontalPadding + y <= l.width) return !0;
            var L = 0;
            l.rowHeight[m] < u && m > 0 && (L = u + l.verticalPadding - l.rowHeight[m]);
            var D;
            l.width - A >= y + l.horizontalPadding ? D = (l.height + L) / (A + y + l.horizontalPadding) : D = (l.height + L) / l.width, L = u + l.verticalPadding;
            var b;
            return l.width < y ? b = (l.height + L) / y : b = (l.height + L) / l.width, b < 1 && (b = 1 / b), D < 1 && (D = 1 / D), D < b;
          }, x.prototype.shiftToLastRow = function(l) {
            var y = this.getLongestRowIndex(l), u = l.rowWidth.length - 1, E = l.rows[y], m = E[E.length - 1], A = m.width + l.horizontalPadding;
            if (l.width - l.rowWidth[u] > A && y != u) {
              E.splice(-1, 1), l.rows[u].push(m), l.rowWidth[y] = l.rowWidth[y] - A, l.rowWidth[u] = l.rowWidth[u] + A, l.width = l.rowWidth[instance.getLongestRowIndex(l)];
              for (var L = Number.MIN_VALUE, D = 0; D < E.length; D++) E[D].height > L && (L = E[D].height);
              y > 0 && (L += l.verticalPadding);
              var b = l.rowHeight[y] + l.rowHeight[u];
              l.rowHeight[y] = L, l.rowHeight[u] < m.height + l.verticalPadding && (l.rowHeight[u] = m.height + l.verticalPadding);
              var F = l.rowHeight[y] + l.rowHeight[u];
              l.height += F - b, this.shiftToLastRow(l);
            }
          }, x.prototype.tilingPreLayout = function() {
            r.TILE && (this.groupZeroDegreeMembers(), this.clearCompounds(), this.clearZeroDegreeMembers());
          }, x.prototype.tilingPostLayout = function() {
            r.TILE && (this.repopulateZeroDegreeMembers(), this.repopulateCompounds());
          }, x.prototype.reduceTrees = function() {
            for (var l = [], y = !0, u; y; ) {
              var E = this.graphManager.getAllNodes(), m = [];
              y = !1;
              for (var A = 0; A < E.length; A++)
                if (u = E[A], u.getEdges().length == 1 && !u.getEdges()[0].isInterGraph && u.getChild() == null) {
                  if (r.PURE_INCREMENTAL) {
                    var L = u.getEdges()[0].getOtherEnd(u), D = new N(u.getCenterX() - L.getCenterX(), u.getCenterY() - L.getCenterY());
                    m.push([
                      u,
                      u.getEdges()[0],
                      u.getOwner(),
                      D
                    ]);
                  } else m.push([
                    u,
                    u.getEdges()[0],
                    u.getOwner()
                  ]);
                  y = !0;
                }
              if (y == !0) {
                for (var b = [], F = 0; F < m.length; F++) m[F][0].getEdges().length == 1 && (b.push(m[F]), m[F][0].getOwner().remove(m[F][0]));
                l.push(b), this.graphManager.resetAllNodes(), this.graphManager.resetAllEdges();
              }
            }
            this.prunedNodesAll = l;
          }, x.prototype.growTree = function(l) {
            for (var y = l[l.length - 1], u, E = 0; E < y.length; E++)
              u = y[E], this.findPlaceforPrunedNode(u), u[2].add(u[0]), u[2].add(u[1], u[1].source, u[1].target);
            l.splice(l.length - 1, 1), this.graphManager.resetAllNodes(), this.graphManager.resetAllEdges();
          }, x.prototype.findPlaceforPrunedNode = function(l) {
            var y, u, E = l[0];
            if (E == l[1].source ? u = l[1].target : u = l[1].source, r.PURE_INCREMENTAL) E.setCenter(u.getCenterX() + l[3].getWidth(), u.getCenterY() + l[3].getHeight());
            else {
              var m = u.startX, A = u.finishX, L = u.startY, D = u.finishY, b = [
                0,
                0,
                0,
                0
              ];
              if (L > 0) for (var F = m; F <= A; F++) b[0] += this.grid[F][L - 1].length + this.grid[F][L].length - 1;
              if (A < this.grid.length - 1) for (var F = L; F <= D; F++) b[1] += this.grid[A + 1][F].length + this.grid[A][F].length - 1;
              if (D < this.grid[0].length - 1) for (var F = m; F <= A; F++) b[2] += this.grid[F][D + 1].length + this.grid[F][D].length - 1;
              if (m > 0) for (var F = L; F <= D; F++) b[3] += this.grid[m - 1][F].length + this.grid[m][F].length - 1;
              for (var j = R.MAX_VALUE, $, K, k = 0; k < b.length; k++) b[k] < j ? (j = b[k], $ = 1, K = k) : b[k] == j && $++;
              if ($ == 3 && j == 0)
                b[0] == 0 && b[1] == 0 && b[2] == 0 ? y = 1 : b[0] == 0 && b[1] == 0 && b[3] == 0 ? y = 0 : b[0] == 0 && b[2] == 0 && b[3] == 0 ? y = 3 : b[1] == 0 && b[2] == 0 && b[3] == 0 && (y = 2);
              else if ($ == 2 && j == 0) {
                var W = Math.floor(Math.random() * 2);
                b[0] == 0 && b[1] == 0 ? W == 0 ? y = 0 : y = 1 : b[0] == 0 && b[2] == 0 ? W == 0 ? y = 0 : y = 2 : b[0] == 0 && b[3] == 0 ? W == 0 ? y = 0 : y = 3 : b[1] == 0 && b[2] == 0 ? W == 0 ? y = 1 : y = 2 : b[1] == 0 && b[3] == 0 ? W == 0 ? y = 1 : y = 3 : W == 0 ? y = 2 : y = 3;
              } else if ($ == 4 && j == 0) {
                var W = Math.floor(Math.random() * 4);
                y = W;
              } else y = K;
              y == 0 ? E.setCenter(u.getCenterX(), u.getCenterY() - u.getHeight() / 2 - h.DEFAULT_EDGE_LENGTH - E.getHeight() / 2) : y == 1 ? E.setCenter(u.getCenterX() + u.getWidth() / 2 + h.DEFAULT_EDGE_LENGTH + E.getWidth() / 2, u.getCenterY()) : y == 2 ? E.setCenter(u.getCenterX(), u.getCenterY() + u.getHeight() / 2 + h.DEFAULT_EDGE_LENGTH + E.getHeight() / 2) : E.setCenter(u.getCenterX() - u.getWidth() / 2 - h.DEFAULT_EDGE_LENGTH - E.getWidth() / 2, u.getCenterY());
            }
          }, n.exports = x;
        }),
        991: ((n, o, t) => {
          var e = t(551).FDLayoutNode, s = t(551).IMath;
          function i(a, r, c, h) {
            e.call(this, a, r, c, h);
          }
          i.prototype = Object.create(e.prototype);
          for (var p in e) i[p] = e[p];
          i.prototype.calculateDisplacement = function() {
            var a = this.graphManager.getLayout();
            this.getChild() != null && this.fixedNodeWeight ? (this.displacementX += a.coolingFactor * (this.springForceX + this.repulsionForceX + this.gravitationForceX) / this.fixedNodeWeight, this.displacementY += a.coolingFactor * (this.springForceY + this.repulsionForceY + this.gravitationForceY) / this.fixedNodeWeight) : (this.displacementX += a.coolingFactor * (this.springForceX + this.repulsionForceX + this.gravitationForceX) / this.noOfChildren, this.displacementY += a.coolingFactor * (this.springForceY + this.repulsionForceY + this.gravitationForceY) / this.noOfChildren), Math.abs(this.displacementX) > a.coolingFactor * a.maxNodeDisplacement && (this.displacementX = a.coolingFactor * a.maxNodeDisplacement * s.sign(this.displacementX)), Math.abs(this.displacementY) > a.coolingFactor * a.maxNodeDisplacement && (this.displacementY = a.coolingFactor * a.maxNodeDisplacement * s.sign(this.displacementY)), this.child && this.child.getNodes().length > 0 && this.propogateDisplacementToChildren(this.displacementX, this.displacementY);
          }, i.prototype.propogateDisplacementToChildren = function(a, r) {
            for (var c = this.getChild().getNodes(), h, g = 0; g < c.length; g++)
              h = c[g], h.getChild() == null ? (h.displacementX += a, h.displacementY += r) : h.propogateDisplacementToChildren(a, r);
          }, i.prototype.move = function() {
            var a = this.graphManager.getLayout();
            (this.child == null || this.child.getNodes().length == 0) && (this.moveBy(this.displacementX, this.displacementY), a.totalDisplacement += Math.abs(this.displacementX) + Math.abs(this.displacementY)), this.springForceX = 0, this.springForceY = 0, this.repulsionForceX = 0, this.repulsionForceY = 0, this.gravitationForceX = 0, this.gravitationForceY = 0, this.displacementX = 0, this.displacementY = 0;
          }, i.prototype.setPred1 = function(a) {
            this.pred1 = a;
          }, i.prototype.getPred1 = function() {
            return pred1;
          }, i.prototype.getPred2 = function() {
            return pred2;
          }, i.prototype.setNext = function(a) {
            this.next = a;
          }, i.prototype.getNext = function() {
            return next;
          }, i.prototype.setProcessed = function(a) {
            this.processed = a;
          }, i.prototype.isProcessed = function() {
            return processed;
          }, n.exports = i;
        }),
        902: ((n, o, t) => {
          function e(c) {
            if (Array.isArray(c)) {
              for (var h = 0, g = Array(c.length); h < c.length; h++) g[h] = c[h];
              return g;
            } else return Array.from(c);
          }
          var s = t(806), i = t(551).LinkedList, p = t(551).Matrix, a = t(551).SVD;
          function r() {
          }
          r.handleConstraints = function(c) {
            var h = {};
            h.fixedNodeConstraint = c.constraints.fixedNodeConstraint, h.alignmentConstraint = c.constraints.alignmentConstraint, h.relativePlacementConstraint = c.constraints.relativePlacementConstraint;
            for (var g = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), v = [], N = [], M = c.getAllNodes(), R = 0, S = 0; S < M.length; S++) {
              var G = M[S];
              G.getChild() == null && (d.set(G.id, R++), v.push(G.getCenterX()), N.push(G.getCenterY()), g.set(G.id, G));
            }
            h.relativePlacementConstraint && h.relativePlacementConstraint.forEach(function(C) {
              !C.gap && C.gap != 0 && (C.left ? C.gap = s.DEFAULT_EDGE_LENGTH + g.get(C.left).getWidth() / 2 + g.get(C.right).getWidth() / 2 : C.gap = s.DEFAULT_EDGE_LENGTH + g.get(C.top).getHeight() / 2 + g.get(C.bottom).getHeight() / 2);
            });
            var z = function(C, U) {
              return {
                x: C.x - U.x,
                y: C.y - U.y
              };
            }, X = function(C) {
              var U = 0, Z = 0;
              return C.forEach(function(J) {
                U += v[d.get(J)], Z += N[d.get(J)];
              }), {
                x: U / C.size,
                y: Z / C.size
              };
            }, x = function(C, U, Z, J, it) {
              function At(ct, tt) {
                var gt = new Set(ct), wt = !0, at = !1, Ft = void 0;
                try {
                  for (var bt = tt[Symbol.iterator](), Dt; !(wt = (Dt = bt.next()).done); wt = !0) {
                    var Pt = Dt.value;
                    gt.add(Pt);
                  }
                } catch (Mt) {
                  at = !0, Ft = Mt;
                } finally {
                  try {
                    !wt && bt.return && bt.return();
                  } finally {
                    if (at) throw Ft;
                  }
                }
                return gt;
              }
              var Et = /* @__PURE__ */ new Map();
              C.forEach(function(ct, tt) {
                Et.set(tt, 0);
              }), C.forEach(function(ct, tt) {
                ct.forEach(function(gt) {
                  Et.set(gt.id, Et.get(gt.id) + 1);
                });
              });
              var rt = /* @__PURE__ */ new Map(), vt = /* @__PURE__ */ new Map(), It = new i();
              Et.forEach(function(ct, tt) {
                ct == 0 ? (It.push(tt), Z || (U == "horizontal" ? rt.set(tt, d.has(tt) ? v[d.get(tt)] : J.get(tt)) : rt.set(tt, d.has(tt) ? N[d.get(tt)] : J.get(tt)))) : rt.set(tt, Number.NEGATIVE_INFINITY), Z && vt.set(tt, /* @__PURE__ */ new Set([tt]));
              }), Z && it.forEach(function(ct) {
                var tt = [];
                if (ct.forEach(function(at) {
                  Z.has(at) && tt.push(at);
                }), tt.length > 0) {
                  var gt = 0;
                  tt.forEach(function(at) {
                    U == "horizontal" ? (rt.set(at, d.has(at) ? v[d.get(at)] : J.get(at)), gt += rt.get(at)) : (rt.set(at, d.has(at) ? N[d.get(at)] : J.get(at)), gt += rt.get(at));
                  }), gt = gt / tt.length, ct.forEach(function(at) {
                    Z.has(at) || rt.set(at, gt);
                  });
                } else {
                  var wt = 0;
                  ct.forEach(function(at) {
                    U == "horizontal" ? wt += d.has(at) ? v[d.get(at)] : J.get(at) : wt += d.has(at) ? N[d.get(at)] : J.get(at);
                  }), wt = wt / ct.length, ct.forEach(function(at) {
                    rt.set(at, wt);
                  });
                }
              });
              for (var Tt = function() {
                var ct = It.shift();
                C.get(ct).forEach(function(tt) {
                  if (rt.get(tt.id) < rt.get(ct) + tt.gap)
                    if (Z && Z.has(tt.id)) {
                      var gt = void 0;
                      if (U == "horizontal" ? gt = d.has(tt.id) ? v[d.get(tt.id)] : J.get(tt.id) : gt = d.has(tt.id) ? N[d.get(tt.id)] : J.get(tt.id), rt.set(tt.id, gt), gt < rt.get(ct) + tt.gap) {
                        var wt = rt.get(ct) + tt.gap - gt;
                        vt.get(ct).forEach(function(at) {
                          rt.set(at, rt.get(at) - wt);
                        });
                      }
                    } else rt.set(tt.id, rt.get(ct) + tt.gap);
                  Et.set(tt.id, Et.get(tt.id) - 1), Et.get(tt.id) == 0 && It.push(tt.id), Z && vt.set(tt.id, At(vt.get(ct), vt.get(tt.id)));
                });
              }; It.length != 0; ) Tt();
              if (Z) {
                var Nt = /* @__PURE__ */ new Set();
                C.forEach(function(ct, tt) {
                  ct.length == 0 && Nt.add(tt);
                });
                var mt = [];
                vt.forEach(function(ct, tt) {
                  if (Nt.has(tt)) {
                    var gt = !1, wt = !0, at = !1, Ft = void 0;
                    try {
                      for (var bt = ct[Symbol.iterator](), Dt; !(wt = (Dt = bt.next()).done); wt = !0) {
                        var Pt = Dt.value;
                        Z.has(Pt) && (gt = !0);
                      }
                    } catch (Ot) {
                      at = !0, Ft = Ot;
                    } finally {
                      try {
                        !wt && bt.return && bt.return();
                      } finally {
                        if (at) throw Ft;
                      }
                    }
                    if (!gt) {
                      var Mt = !1, Lt = void 0;
                      mt.forEach(function(Ot, St) {
                        Ot.has([].concat(e(ct))[0]) && (Mt = !0, Lt = St);
                      }), Mt ? ct.forEach(function(Ot) {
                        mt[Lt].add(Ot);
                      }) : mt.push(new Set(ct));
                    }
                  }
                }), mt.forEach(function(ct, tt) {
                  var gt = Number.POSITIVE_INFINITY, wt = Number.POSITIVE_INFINITY, at = Number.NEGATIVE_INFINITY, Ft = Number.NEGATIVE_INFINITY, bt = !0, Dt = !1, Pt = void 0;
                  try {
                    for (var Mt = ct[Symbol.iterator](), Lt; !(bt = (Lt = Mt.next()).done); bt = !0) {
                      var Ot = Lt.value, St = void 0;
                      U == "horizontal" ? St = d.has(Ot) ? v[d.get(Ot)] : J.get(Ot) : St = d.has(Ot) ? N[d.get(Ot)] : J.get(Ot);
                      var Bt = rt.get(Ot);
                      St < gt && (gt = St), St > at && (at = St), Bt < wt && (wt = Bt), Bt > Ft && (Ft = Bt);
                    }
                  } catch (Kt) {
                    Dt = !0, Pt = Kt;
                  } finally {
                    try {
                      !bt && Mt.return && Mt.return();
                    } finally {
                      if (Dt) throw Pt;
                    }
                  }
                  var oe = (gt + at) / 2 - (wt + Ft) / 2, $t = !0, Qt = !1, Zt = void 0;
                  try {
                    for (var qt = ct[Symbol.iterator](), re; !($t = (re = qt.next()).done); $t = !0) {
                      var Jt = re.value;
                      rt.set(Jt, rt.get(Jt) + oe);
                    }
                  } catch (Kt) {
                    Qt = !0, Zt = Kt;
                  } finally {
                    try {
                      !$t && qt.return && qt.return();
                    } finally {
                      if (Qt) throw Zt;
                    }
                  }
                });
              }
              return rt;
            }, Q = function(C) {
              var U = 0, Z = 0, J = 0, it = 0;
              if (C.forEach(function(vt) {
                vt.left ? v[d.get(vt.left)] - v[d.get(vt.right)] >= 0 ? U++ : Z++ : N[d.get(vt.top)] - N[d.get(vt.bottom)] >= 0 ? J++ : it++;
              }), U > Z && J > it) for (var At = 0; At < d.size; At++)
                v[At] = -1 * v[At], N[At] = -1 * N[At];
              else if (U > Z) for (var Et = 0; Et < d.size; Et++) v[Et] = -1 * v[Et];
              else if (J > it) for (var rt = 0; rt < d.size; rt++) N[rt] = -1 * N[rt];
            }, l = function(C) {
              var U = [], Z = new i(), J = /* @__PURE__ */ new Set(), it = 0;
              return C.forEach(function(At, Et) {
                if (!J.has(Et)) {
                  U[it] = [];
                  var rt = Et;
                  for (Z.push(rt), J.add(rt), U[it].push(rt); Z.length != 0; )
                    rt = Z.shift(), C.get(rt).forEach(function(vt) {
                      J.has(vt.id) || (Z.push(vt.id), J.add(vt.id), U[it].push(vt.id));
                    });
                  it++;
                }
              }), U;
            }, y = function(C) {
              var U = /* @__PURE__ */ new Map();
              return C.forEach(function(Z, J) {
                U.set(J, []);
              }), C.forEach(function(Z, J) {
                Z.forEach(function(it) {
                  U.get(J).push(it), U.get(it.id).push({
                    id: J,
                    gap: it.gap,
                    direction: it.direction
                  });
                });
              }), U;
            }, u = function(C) {
              var U = /* @__PURE__ */ new Map();
              return C.forEach(function(Z, J) {
                U.set(J, []);
              }), C.forEach(function(Z, J) {
                Z.forEach(function(it) {
                  U.get(it.id).push({
                    id: J,
                    gap: it.gap,
                    direction: it.direction
                  });
                });
              }), U;
            }, E = [], m = [], A = !1, L = !1, D = /* @__PURE__ */ new Set(), b = /* @__PURE__ */ new Map(), F = /* @__PURE__ */ new Map(), j = [];
            if (h.fixedNodeConstraint && h.fixedNodeConstraint.forEach(function(C) {
              D.add(C.nodeId);
            }), h.relativePlacementConstraint && (h.relativePlacementConstraint.forEach(function(C) {
              C.left ? (b.has(C.left) ? b.get(C.left).push({
                id: C.right,
                gap: C.gap,
                direction: "horizontal"
              }) : b.set(C.left, [{
                id: C.right,
                gap: C.gap,
                direction: "horizontal"
              }]), b.has(C.right) || b.set(C.right, [])) : (b.has(C.top) ? b.get(C.top).push({
                id: C.bottom,
                gap: C.gap,
                direction: "vertical"
              }) : b.set(C.top, [{
                id: C.bottom,
                gap: C.gap,
                direction: "vertical"
              }]), b.has(C.bottom) || b.set(C.bottom, []));
            }), F = y(b), j = l(F)), s.TRANSFORM_ON_CONSTRAINT_HANDLING) {
              if (h.fixedNodeConstraint && h.fixedNodeConstraint.length > 1)
                h.fixedNodeConstraint.forEach(function(C, U) {
                  E[U] = [C.position.x, C.position.y], m[U] = [v[d.get(C.nodeId)], N[d.get(C.nodeId)]];
                }), A = !0;
              else if (h.alignmentConstraint) (function() {
                var C = 0;
                if (h.alignmentConstraint.vertical) {
                  for (var U = h.alignmentConstraint.vertical, Z = function(rt) {
                    var vt = /* @__PURE__ */ new Set();
                    U[rt].forEach(function(Nt) {
                      vt.add(Nt);
                    });
                    var It = new Set([].concat(e(vt)).filter(function(Nt) {
                      return D.has(Nt);
                    })), Tt = void 0;
                    It.size > 0 ? Tt = v[d.get(It.values().next().value)] : Tt = X(vt).x, U[rt].forEach(function(Nt) {
                      E[C] = [Tt, N[d.get(Nt)]], m[C] = [v[d.get(Nt)], N[d.get(Nt)]], C++;
                    });
                  }, J = 0; J < U.length; J++) Z(J);
                  A = !0;
                }
                if (h.alignmentConstraint.horizontal) {
                  for (var it = h.alignmentConstraint.horizontal, At = function(rt) {
                    var vt = /* @__PURE__ */ new Set();
                    it[rt].forEach(function(Nt) {
                      vt.add(Nt);
                    });
                    var It = new Set([].concat(e(vt)).filter(function(Nt) {
                      return D.has(Nt);
                    })), Tt = void 0;
                    It.size > 0 ? Tt = v[d.get(It.values().next().value)] : Tt = X(vt).y, it[rt].forEach(function(Nt) {
                      E[C] = [v[d.get(Nt)], Tt], m[C] = [v[d.get(Nt)], N[d.get(Nt)]], C++;
                    });
                  }, Et = 0; Et < it.length; Et++) At(Et);
                  A = !0;
                }
                h.relativePlacementConstraint && (L = !0);
              })();
              else if (h.relativePlacementConstraint) {
                for (var $ = 0, K = 0, k = 0; k < j.length; k++) j[k].length > $ && ($ = j[k].length, K = k);
                if ($ < F.size / 2)
                  Q(h.relativePlacementConstraint), A = !1, L = !1;
                else {
                  var W = /* @__PURE__ */ new Map(), I = /* @__PURE__ */ new Map(), V = [];
                  j[K].forEach(function(C) {
                    b.get(C).forEach(function(U) {
                      U.direction == "horizontal" ? (W.has(C) ? W.get(C).push(U) : W.set(C, [U]), W.has(U.id) || W.set(U.id, []), V.push({
                        left: C,
                        right: U.id
                      })) : (I.has(C) ? I.get(C).push(U) : I.set(C, [U]), I.has(U.id) || I.set(U.id, []), V.push({
                        top: C,
                        bottom: U.id
                      }));
                    });
                  }), Q(V), L = !1;
                  var et = x(W, "horizontal"), Y = x(I, "vertical");
                  j[K].forEach(function(C, U) {
                    m[U] = [v[d.get(C)], N[d.get(C)]], E[U] = [], et.has(C) ? E[U][0] = et.get(C) : E[U][0] = v[d.get(C)], Y.has(C) ? E[U][1] = Y.get(C) : E[U][1] = N[d.get(C)];
                  }), A = !0;
                }
              }
              if (A) {
                for (var B = void 0, ht = p.transpose(E), dt = p.transpose(m), Ct = 0; Ct < ht.length; Ct++)
                  ht[Ct] = p.multGamma(ht[Ct]), dt[Ct] = p.multGamma(dt[Ct]);
                var q = p.multMat(ht, p.transpose(dt)), ft = a.svd(q);
                B = p.multMat(ft.V, p.transpose(ft.U));
                for (var yt = 0; yt < d.size; yt++) {
                  var Yt = [v[yt], N[yt]], Vt = [B[0][0], B[1][0]], xt = [B[0][1], B[1][1]];
                  v[yt] = p.dotProduct(Yt, Vt), N[yt] = p.dotProduct(Yt, xt);
                }
                L && Q(h.relativePlacementConstraint);
              }
            }
            if (s.ENFORCE_CONSTRAINTS) {
              if (h.fixedNodeConstraint && h.fixedNodeConstraint.length > 0) {
                var Rt = {
                  x: 0,
                  y: 0
                };
                h.fixedNodeConstraint.forEach(function(C, U) {
                  var Z = {
                    x: v[d.get(C.nodeId)],
                    y: N[d.get(C.nodeId)]
                  }, J = z(C.position, Z);
                  Rt.x += J.x, Rt.y += J.y;
                }), Rt.x /= h.fixedNodeConstraint.length, Rt.y /= h.fixedNodeConstraint.length, v.forEach(function(C, U) {
                  v[U] += Rt.x;
                }), N.forEach(function(C, U) {
                  N[U] += Rt.y;
                }), h.fixedNodeConstraint.forEach(function(C) {
                  v[d.get(C.nodeId)] = C.position.x, N[d.get(C.nodeId)] = C.position.y;
                });
              }
              if (h.alignmentConstraint) {
                if (h.alignmentConstraint.vertical)
                  for (var Ht = h.alignmentConstraint.vertical, Gt = function(C) {
                    var U = /* @__PURE__ */ new Set();
                    Ht[C].forEach(function(it) {
                      U.add(it);
                    });
                    var Z = new Set([].concat(e(U)).filter(function(it) {
                      return D.has(it);
                    })), J = void 0;
                    Z.size > 0 ? J = v[d.get(Z.values().next().value)] : J = X(U).x, U.forEach(function(it) {
                      D.has(it) || (v[d.get(it)] = J);
                    });
                  }, zt = 0; zt < Ht.length; zt++) Gt(zt);
                if (h.alignmentConstraint.horizontal)
                  for (var Wt = h.alignmentConstraint.horizontal, ot = function(C) {
                    var U = /* @__PURE__ */ new Set();
                    Wt[C].forEach(function(it) {
                      U.add(it);
                    });
                    var Z = new Set([].concat(e(U)).filter(function(it) {
                      return D.has(it);
                    })), J = void 0;
                    Z.size > 0 ? J = N[d.get(Z.values().next().value)] : J = X(U).y, U.forEach(function(it) {
                      D.has(it) || (N[d.get(it)] = J);
                    });
                  }, nt = 0; nt < Wt.length; nt++) ot(nt);
              }
              h.relativePlacementConstraint && (function() {
                var C = /* @__PURE__ */ new Map(), U = /* @__PURE__ */ new Map(), Z = /* @__PURE__ */ new Map(), J = /* @__PURE__ */ new Map(), it = /* @__PURE__ */ new Map(), At = /* @__PURE__ */ new Map(), Et = /* @__PURE__ */ new Set(), rt = /* @__PURE__ */ new Set();
                if (D.forEach(function(lt) {
                  Et.add(lt), rt.add(lt);
                }), h.alignmentConstraint) {
                  if (h.alignmentConstraint.vertical)
                    for (var vt = h.alignmentConstraint.vertical, It = function(lt) {
                      Z.set("dummy" + lt, []), vt[lt].forEach(function(_t) {
                        C.set(_t, "dummy" + lt), Z.get("dummy" + lt).push(_t), D.has(_t) && Et.add("dummy" + lt);
                      }), it.set("dummy" + lt, v[d.get(vt[lt][0])]);
                    }, Tt = 0; Tt < vt.length; Tt++) It(Tt);
                  if (h.alignmentConstraint.horizontal)
                    for (var Nt = h.alignmentConstraint.horizontal, mt = function(lt) {
                      J.set("dummy" + lt, []), Nt[lt].forEach(function(_t) {
                        U.set(_t, "dummy" + lt), J.get("dummy" + lt).push(_t), D.has(_t) && rt.add("dummy" + lt);
                      }), At.set("dummy" + lt, N[d.get(Nt[lt][0])]);
                    }, ct = 0; ct < Nt.length; ct++) mt(ct);
                }
                var tt = /* @__PURE__ */ new Map(), gt = /* @__PURE__ */ new Map(), wt = function(lt) {
                  b.get(lt).forEach(function(_t) {
                    var kt = void 0, Xt = void 0;
                    _t.direction == "horizontal" ? (kt = C.get(lt) ? C.get(lt) : lt, C.get(_t.id) ? Xt = {
                      id: C.get(_t.id),
                      gap: _t.gap,
                      direction: _t.direction
                    } : Xt = _t, tt.has(kt) ? tt.get(kt).push(Xt) : tt.set(kt, [Xt]), tt.has(Xt.id) || tt.set(Xt.id, [])) : (kt = U.get(lt) ? U.get(lt) : lt, U.get(_t.id) ? Xt = {
                      id: U.get(_t.id),
                      gap: _t.gap,
                      direction: _t.direction
                    } : Xt = _t, gt.has(kt) ? gt.get(kt).push(Xt) : gt.set(kt, [Xt]), gt.has(Xt.id) || gt.set(Xt.id, []));
                  });
                }, at = !0, Ft = !1, bt = void 0;
                try {
                  for (var Dt = b.keys()[Symbol.iterator](), Pt; !(at = (Pt = Dt.next()).done); at = !0) wt(Pt.value);
                } catch (lt) {
                  Ft = !0, bt = lt;
                } finally {
                  try {
                    !at && Dt.return && Dt.return();
                  } finally {
                    if (Ft) throw bt;
                  }
                }
                var Mt = y(tt), Lt = y(gt), Ot = l(Mt), St = l(Lt), Bt = u(tt), oe = u(gt), $t = [], Qt = [];
                Ot.forEach(function(lt, _t) {
                  $t[_t] = [], lt.forEach(function(kt) {
                    Bt.get(kt).length == 0 && $t[_t].push(kt);
                  });
                }), St.forEach(function(lt, _t) {
                  Qt[_t] = [], lt.forEach(function(kt) {
                    oe.get(kt).length == 0 && Qt[_t].push(kt);
                  });
                });
                var Zt = x(tt, "horizontal", Et, it, $t), qt = x(gt, "vertical", rt, At, Qt), re = function(lt) {
                  Z.get(lt) ? Z.get(lt).forEach(function(_t) {
                    v[d.get(_t)] = Zt.get(lt);
                  }) : v[d.get(lt)] = Zt.get(lt);
                }, Jt = !0, Kt = !1, ye = void 0;
                try {
                  for (var ae = Zt.keys()[Symbol.iterator](), Ee; !(Jt = (Ee = ae.next()).done); Jt = !0) {
                    var se = Ee.value;
                    re(se);
                  }
                } catch (lt) {
                  Kt = !0, ye = lt;
                } finally {
                  try {
                    !Jt && ae.return && ae.return();
                  } finally {
                    if (Kt) throw ye;
                  }
                }
                var Ye = function(lt) {
                  J.get(lt) ? J.get(lt).forEach(function(_t) {
                    N[d.get(_t)] = qt.get(lt);
                  }) : N[d.get(lt)] = qt.get(lt);
                }, he = !0, Ne = !1, Te = void 0;
                try {
                  for (var le = qt.keys()[Symbol.iterator](), Ae; !(he = (Ae = le.next()).done); he = !0) {
                    var se = Ae.value;
                    Ye(se);
                  }
                } catch (lt) {
                  Ne = !0, Te = lt;
                } finally {
                  try {
                    !he && le.return && le.return();
                  } finally {
                    if (Ne) throw Te;
                  }
                }
              })();
            }
            for (var ut = 0; ut < M.length; ut++) {
              var pt = M[ut];
              pt.getChild() == null && pt.setCenter(v[d.get(pt.id)], N[d.get(pt.id)]);
            }
          }, n.exports = r;
        }),
        551: ((n) => {
          n.exports = _;
        })
      }, w = {};
      function f(n) {
        var o = w[n];
        if (o !== void 0) return o.exports;
        var t = w[n] = { exports: {} };
        return O[n](t, t.exports, f), t.exports;
      }
      return f(45);
    })();
  });
})), li = /* @__PURE__ */ ve(((T, P, H) => {
  (function(_, O) {
    typeof T == "object" && typeof P == "object" ? P.exports = O(Me()) : typeof T == "object" ? T.cytoscapeFcose = O(Me()) : _.cytoscapeFcose = O(_.coseBase);
  })(H, function(_) {
    return (() => {
      var O = {
        658: ((n) => {
          n.exports = Object.assign != null ? Object.assign.bind(Object) : function(o) {
            for (var t = arguments.length, e = Array(t > 1 ? t - 1 : 0), s = 1; s < t; s++) e[s - 1] = arguments[s];
            return e.forEach(function(i) {
              Object.keys(i).forEach(function(p) {
                return o[p] = i[p];
              });
            }), o;
          };
        }),
        548: ((n, o, t) => {
          var e = /* @__PURE__ */ (function() {
            function p(a, r) {
              var c = [], h = !0, g = !1, d = void 0;
              try {
                for (var v = a[Symbol.iterator](), N; !(h = (N = v.next()).done) && (c.push(N.value), !(r && c.length === r)); h = !0)
                  ;
              } catch (M) {
                g = !0, d = M;
              } finally {
                try {
                  !h && v.return && v.return();
                } finally {
                  if (g) throw d;
                }
              }
              return c;
            }
            return function(a, r) {
              if (Array.isArray(a)) return a;
              if (Symbol.iterator in Object(a)) return p(a, r);
              throw new TypeError("Invalid attempt to destructure non-iterable instance");
            };
          })(), s = t(140).layoutBase.LinkedList, i = {};
          i.getTopMostNodes = function(p) {
            for (var a = {}, r = 0; r < p.length; r++) a[p[r].id()] = !0;
            return p.filter(function(c, h) {
              typeof c == "number" && (c = h);
              for (var g = c.parent()[0]; g != null; ) {
                if (a[g.id()]) return !1;
                g = g.parent()[0];
              }
              return !0;
            });
          }, i.connectComponents = function(p, a, r, c) {
            var h = new s(), g = /* @__PURE__ */ new Set(), d = [], v = void 0, N = void 0, M = void 0, R = !1, S = 1, G = [], z = [], X = function() {
              var x = p.collection();
              z.push(x);
              var Q = r[0], l = p.collection();
              l.merge(Q).merge(Q.descendants().intersection(a)), d.push(Q), l.forEach(function(E) {
                h.push(E), g.add(E), x.merge(E);
              });
              for (var y = function() {
                Q = h.shift();
                var E = p.collection();
                Q.neighborhood().nodes().forEach(function(L) {
                  a.intersection(Q.edgesWith(L)).length > 0 && E.merge(L);
                });
                for (var m = 0; m < E.length; m++) {
                  var A = E[m];
                  v = r.intersection(A.union(A.ancestors())), v != null && !g.has(v[0]) && v.union(v.descendants()).forEach(function(L) {
                    h.push(L), g.add(L), x.merge(L), r.has(L) && d.push(L);
                  });
                }
              }; h.length != 0; ) y();
              if (x.forEach(function(E) {
                a.intersection(E.connectedEdges()).forEach(function(m) {
                  x.has(m.source()) && x.has(m.target()) && x.merge(m);
                });
              }), d.length == r.length && (R = !0), !R || R && S > 1) {
                N = d[0], M = N.connectedEdges().length, d.forEach(function(E) {
                  E.connectedEdges().length < M && (M = E.connectedEdges().length, N = E);
                }), G.push(N.id());
                var u = p.collection();
                u.merge(d[0]), d.forEach(function(E) {
                  u.merge(E);
                }), d = [], r = r.difference(u), S++;
              }
            };
            do
              X();
            while (!R);
            return c && G.length > 0 && c.set("dummy" + (c.size + 1), G), z;
          }, i.relocateComponent = function(p, a, r) {
            if (!r.fixedNodeConstraint) {
              var c = Number.POSITIVE_INFINITY, h = Number.NEGATIVE_INFINITY, g = Number.POSITIVE_INFINITY, d = Number.NEGATIVE_INFINITY;
              if (r.quality == "draft") {
                var v = !0, N = !1, M = void 0;
                try {
                  for (var R = a.nodeIndexes[Symbol.iterator](), S; !(v = (S = R.next()).done); v = !0) {
                    var G = e(S.value, 2), z = G[0], X = G[1], x = r.cy.getElementById(z);
                    if (x) {
                      var Q = x.boundingBox(), l = a.xCoords[X] - Q.w / 2, y = a.xCoords[X] + Q.w / 2, u = a.yCoords[X] - Q.h / 2, E = a.yCoords[X] + Q.h / 2;
                      l < c && (c = l), y > h && (h = y), u < g && (g = u), E > d && (d = E);
                    }
                  }
                } catch (b) {
                  N = !0, M = b;
                } finally {
                  try {
                    !v && R.return && R.return();
                  } finally {
                    if (N) throw M;
                  }
                }
                var m = p.x - (h + c) / 2, A = p.y - (d + g) / 2;
                a.xCoords = a.xCoords.map(function(b) {
                  return b + m;
                }), a.yCoords = a.yCoords.map(function(b) {
                  return b + A;
                });
              } else {
                Object.keys(a).forEach(function(b) {
                  var F = a[b], j = F.getRect().x, $ = F.getRect().x + F.getRect().width, K = F.getRect().y, k = F.getRect().y + F.getRect().height;
                  j < c && (c = j), $ > h && (h = $), K < g && (g = K), k > d && (d = k);
                });
                var L = p.x - (h + c) / 2, D = p.y - (d + g) / 2;
                Object.keys(a).forEach(function(b) {
                  var F = a[b];
                  F.setCenter(F.getCenterX() + L, F.getCenterY() + D);
                });
              }
            }
          }, i.calcBoundingBox = function(p, a, r, c) {
            for (var h = Number.MAX_SAFE_INTEGER, g = Number.MIN_SAFE_INTEGER, d = Number.MAX_SAFE_INTEGER, v = Number.MIN_SAFE_INTEGER, N = void 0, M = void 0, R = void 0, S = void 0, G = p.descendants().not(":parent"), z = G.length, X = 0; X < z; X++) {
              var x = G[X];
              N = a[c.get(x.id())] - x.width() / 2, M = a[c.get(x.id())] + x.width() / 2, R = r[c.get(x.id())] - x.height() / 2, S = r[c.get(x.id())] + x.height() / 2, h > N && (h = N), g < M && (g = M), d > R && (d = R), v < S && (v = S);
            }
            var Q = {};
            return Q.topLeftX = h, Q.topLeftY = d, Q.width = g - h, Q.height = v - d, Q;
          }, i.calcParentsWithoutChildren = function(p, a) {
            var r = p.collection();
            return a.nodes(":parent").forEach(function(c) {
              var h = !1;
              c.children().forEach(function(g) {
                g.css("display") != "none" && (h = !0);
              }), h || r.merge(c);
            }), r;
          }, n.exports = i;
        }),
        816: ((n, o, t) => {
          var e = t(548), s = t(140).CoSELayout, i = t(140).CoSENode, p = t(140).layoutBase.PointD, a = t(140).layoutBase.DimensionD, r = t(140).layoutBase.LayoutConstants, c = t(140).layoutBase.FDLayoutConstants, h = t(140).CoSEConstants;
          n.exports = { coseLayout: function(g, d) {
            var v = g.cy, N = g.eles, M = N.nodes(), R = N.edges(), S = void 0, G = void 0, z = void 0, X = {};
            g.randomize && (S = d.nodeIndexes, G = d.xCoords, z = d.yCoords);
            var x = function(L) {
              return typeof L == "function";
            }, Q = function(L, D) {
              return x(L) ? L(D) : L;
            }, l = e.calcParentsWithoutChildren(v, N), y = function L(D, b, F, j) {
              for (var $ = b.length, K = 0; K < $; K++) {
                var k = b[K], W = null;
                k.intersection(l).length == 0 && (W = k.children());
                var I = void 0, V = k.layoutDimensions({ nodeDimensionsIncludeLabels: j.nodeDimensionsIncludeLabels });
                if (k.outerWidth() != null && k.outerHeight() != null)
                  if (j.randomize)
                    if (!k.isParent()) I = D.add(new i(F.graphManager, new p(G[S.get(k.id())] - V.w / 2, z[S.get(k.id())] - V.h / 2), new a(parseFloat(V.w), parseFloat(V.h))));
                    else {
                      var et = e.calcBoundingBox(k, G, z, S);
                      k.intersection(l).length == 0 ? I = D.add(new i(F.graphManager, new p(et.topLeftX, et.topLeftY), new a(et.width, et.height))) : I = D.add(new i(F.graphManager, new p(et.topLeftX, et.topLeftY), new a(parseFloat(V.w), parseFloat(V.h))));
                    }
                  else I = D.add(new i(F.graphManager, new p(k.position("x") - V.w / 2, k.position("y") - V.h / 2), new a(parseFloat(V.w), parseFloat(V.h))));
                else I = D.add(new i(this.graphManager));
                if (I.id = k.data("id"), I.nodeRepulsion = Q(j.nodeRepulsion, k), I.paddingLeft = parseInt(k.css("padding")), I.paddingTop = parseInt(k.css("padding")), I.paddingRight = parseInt(k.css("padding")), I.paddingBottom = parseInt(k.css("padding")), j.nodeDimensionsIncludeLabels && (I.labelWidth = k.boundingBox({
                  includeLabels: !0,
                  includeNodes: !1,
                  includeOverlays: !1
                }).w, I.labelHeight = k.boundingBox({
                  includeLabels: !0,
                  includeNodes: !1,
                  includeOverlays: !1
                }).h, I.labelPosVertical = k.css("text-valign"), I.labelPosHorizontal = k.css("text-halign")), X[k.data("id")] = I, isNaN(I.rect.x) && (I.rect.x = 0), isNaN(I.rect.y) && (I.rect.y = 0), W != null && W.length > 0) {
                  var Y = void 0;
                  Y = F.getGraphManager().add(F.newGraph(), I), L(Y, W, F, j);
                }
              }
            }, u = function(L, D, b) {
              for (var F = 0, j = 0, $ = 0; $ < b.length; $++) {
                var K = b[$], k = X[K.data("source")], W = X[K.data("target")];
                if (k && W && k !== W && k.getEdgesBetween(W).length == 0) {
                  var I = D.add(L.newEdge(), k, W);
                  I.id = K.id(), I.idealLength = Q(g.idealEdgeLength, K), I.edgeElasticity = Q(g.edgeElasticity, K), F += I.idealLength, j++;
                }
              }
              g.idealEdgeLength != null && (j > 0 ? h.DEFAULT_EDGE_LENGTH = c.DEFAULT_EDGE_LENGTH = F / j : x(g.idealEdgeLength) ? h.DEFAULT_EDGE_LENGTH = c.DEFAULT_EDGE_LENGTH = 50 : h.DEFAULT_EDGE_LENGTH = c.DEFAULT_EDGE_LENGTH = g.idealEdgeLength, h.MIN_REPULSION_DIST = c.MIN_REPULSION_DIST = c.DEFAULT_EDGE_LENGTH / 10, h.DEFAULT_RADIAL_SEPARATION = c.DEFAULT_EDGE_LENGTH);
            }, E = function(L, D) {
              D.fixedNodeConstraint && (L.constraints.fixedNodeConstraint = D.fixedNodeConstraint), D.alignmentConstraint && (L.constraints.alignmentConstraint = D.alignmentConstraint), D.relativePlacementConstraint && (L.constraints.relativePlacementConstraint = D.relativePlacementConstraint);
            };
            g.nestingFactor != null && (h.PER_LEVEL_IDEAL_EDGE_LENGTH_FACTOR = c.PER_LEVEL_IDEAL_EDGE_LENGTH_FACTOR = g.nestingFactor), g.gravity != null && (h.DEFAULT_GRAVITY_STRENGTH = c.DEFAULT_GRAVITY_STRENGTH = g.gravity), g.numIter != null && (h.MAX_ITERATIONS = c.MAX_ITERATIONS = g.numIter), g.gravityRange != null && (h.DEFAULT_GRAVITY_RANGE_FACTOR = c.DEFAULT_GRAVITY_RANGE_FACTOR = g.gravityRange), g.gravityCompound != null && (h.DEFAULT_COMPOUND_GRAVITY_STRENGTH = c.DEFAULT_COMPOUND_GRAVITY_STRENGTH = g.gravityCompound), g.gravityRangeCompound != null && (h.DEFAULT_COMPOUND_GRAVITY_RANGE_FACTOR = c.DEFAULT_COMPOUND_GRAVITY_RANGE_FACTOR = g.gravityRangeCompound), g.initialEnergyOnIncremental != null && (h.DEFAULT_COOLING_FACTOR_INCREMENTAL = c.DEFAULT_COOLING_FACTOR_INCREMENTAL = g.initialEnergyOnIncremental), g.tilingCompareBy != null && (h.TILING_COMPARE_BY = g.tilingCompareBy), g.quality == "proof" ? r.QUALITY = 2 : r.QUALITY = 0, h.NODE_DIMENSIONS_INCLUDE_LABELS = c.NODE_DIMENSIONS_INCLUDE_LABELS = r.NODE_DIMENSIONS_INCLUDE_LABELS = g.nodeDimensionsIncludeLabels, h.DEFAULT_INCREMENTAL = c.DEFAULT_INCREMENTAL = r.DEFAULT_INCREMENTAL = !g.randomize, h.ANIMATE = c.ANIMATE = r.ANIMATE = g.animate, h.TILE = g.tile, h.TILING_PADDING_VERTICAL = typeof g.tilingPaddingVertical == "function" ? g.tilingPaddingVertical.call() : g.tilingPaddingVertical, h.TILING_PADDING_HORIZONTAL = typeof g.tilingPaddingHorizontal == "function" ? g.tilingPaddingHorizontal.call() : g.tilingPaddingHorizontal, h.DEFAULT_INCREMENTAL = c.DEFAULT_INCREMENTAL = r.DEFAULT_INCREMENTAL = !0, h.PURE_INCREMENTAL = !g.randomize, r.DEFAULT_UNIFORM_LEAF_NODE_SIZES = g.uniformNodeDimensions, g.step == "transformed" && (h.TRANSFORM_ON_CONSTRAINT_HANDLING = !0, h.ENFORCE_CONSTRAINTS = !1, h.APPLY_LAYOUT = !1), g.step == "enforced" && (h.TRANSFORM_ON_CONSTRAINT_HANDLING = !1, h.ENFORCE_CONSTRAINTS = !0, h.APPLY_LAYOUT = !1), g.step == "cose" && (h.TRANSFORM_ON_CONSTRAINT_HANDLING = !1, h.ENFORCE_CONSTRAINTS = !1, h.APPLY_LAYOUT = !0), g.step == "all" && (g.randomize ? h.TRANSFORM_ON_CONSTRAINT_HANDLING = !0 : h.TRANSFORM_ON_CONSTRAINT_HANDLING = !1, h.ENFORCE_CONSTRAINTS = !0, h.APPLY_LAYOUT = !0), g.fixedNodeConstraint || g.alignmentConstraint || g.relativePlacementConstraint ? h.TREE_REDUCTION_ON_INCREMENTAL = !1 : h.TREE_REDUCTION_ON_INCREMENTAL = !0;
            var m = new s(), A = m.newGraphManager();
            return y(A.addRoot(), e.getTopMostNodes(M), m, g), u(m, A, R), E(m, g), m.runLayout(), X;
          } };
        }),
        212: ((n, o, t) => {
          var e = /* @__PURE__ */ (function() {
            function h(g, d) {
              for (var v = 0; v < d.length; v++) {
                var N = d[v];
                N.enumerable = N.enumerable || !1, N.configurable = !0, "value" in N && (N.writable = !0), Object.defineProperty(g, N.key, N);
              }
            }
            return function(g, d, v) {
              return d && h(g.prototype, d), v && h(g, v), g;
            };
          })();
          function s(h, g) {
            if (!(h instanceof g)) throw new TypeError("Cannot call a class as a function");
          }
          var i = t(658), p = t(548), a = t(657).spectralLayout, r = t(816).coseLayout, c = Object.freeze({
            quality: "default",
            randomize: !0,
            animate: !0,
            animationDuration: 1e3,
            animationEasing: void 0,
            fit: !0,
            padding: 30,
            nodeDimensionsIncludeLabels: !1,
            uniformNodeDimensions: !1,
            packComponents: !0,
            step: "all",
            samplingType: !0,
            sampleSize: 25,
            nodeSeparation: 75,
            piTol: 1e-7,
            nodeRepulsion: function(h) {
              return 4500;
            },
            idealEdgeLength: function(h) {
              return 50;
            },
            edgeElasticity: function(h) {
              return 0.45;
            },
            nestingFactor: 0.1,
            gravity: 0.25,
            numIter: 2500,
            tile: !0,
            tilingCompareBy: void 0,
            tilingPaddingVertical: 10,
            tilingPaddingHorizontal: 10,
            gravityRangeCompound: 1.5,
            gravityCompound: 1,
            gravityRange: 3.8,
            initialEnergyOnIncremental: 0.3,
            fixedNodeConstraint: void 0,
            alignmentConstraint: void 0,
            relativePlacementConstraint: void 0,
            ready: function() {
            },
            stop: function() {
            }
          });
          n.exports = (function() {
            function h(g) {
              s(this, h), this.options = i({}, c, g);
            }
            return e(h, [{
              key: "run",
              value: function() {
                var g = this, d = this.options, v = d.cy, N = d.eles, M = [], R = [], S = void 0, G = [];
                d.fixedNodeConstraint && (!Array.isArray(d.fixedNodeConstraint) || d.fixedNodeConstraint.length == 0) && (d.fixedNodeConstraint = void 0), d.alignmentConstraint && (d.alignmentConstraint.vertical && (!Array.isArray(d.alignmentConstraint.vertical) || d.alignmentConstraint.vertical.length == 0) && (d.alignmentConstraint.vertical = void 0), d.alignmentConstraint.horizontal && (!Array.isArray(d.alignmentConstraint.horizontal) || d.alignmentConstraint.horizontal.length == 0) && (d.alignmentConstraint.horizontal = void 0)), d.relativePlacementConstraint && (!Array.isArray(d.relativePlacementConstraint) || d.relativePlacementConstraint.length == 0) && (d.relativePlacementConstraint = void 0), (d.fixedNodeConstraint || d.alignmentConstraint || d.relativePlacementConstraint) && (d.tile = !1, d.packComponents = !1);
                var z = void 0, X = !1;
                if (v.layoutUtilities && d.packComponents && (z = v.layoutUtilities("get"), z || (z = v.layoutUtilities()), X = !0), N.nodes().length > 0)
                  if (X) {
                    var x = p.getTopMostNodes(d.eles.nodes());
                    if (S = p.connectComponents(v, d.eles, x), S.forEach(function(Y) {
                      var B = Y.boundingBox();
                      G.push({
                        x: B.x1 + B.w / 2,
                        y: B.y1 + B.h / 2
                      });
                    }), d.randomize && S.forEach(function(Y) {
                      d.eles = Y, M.push(a(d));
                    }), d.quality == "default" || d.quality == "proof") {
                      var Q = v.collection();
                      if (d.tile) {
                        var l = /* @__PURE__ */ new Map(), y = [], u = [], E = 0, m = {
                          nodeIndexes: l,
                          xCoords: y,
                          yCoords: u
                        }, A = [];
                        if (S.forEach(function(Y, B) {
                          Y.edges().length == 0 && (Y.nodes().forEach(function(ht, dt) {
                            Q.merge(Y.nodes()[dt]), ht.isParent() || (m.nodeIndexes.set(Y.nodes()[dt].id(), E++), m.xCoords.push(Y.nodes()[0].position().x), m.yCoords.push(Y.nodes()[0].position().y));
                          }), A.push(B));
                        }), Q.length > 1) {
                          var L = Q.boundingBox();
                          G.push({
                            x: L.x1 + L.w / 2,
                            y: L.y1 + L.h / 2
                          }), S.push(Q), M.push(m);
                          for (var D = A.length - 1; D >= 0; D--)
                            S.splice(A[D], 1), M.splice(A[D], 1), G.splice(A[D], 1);
                        }
                      }
                      S.forEach(function(Y, B) {
                        d.eles = Y, R.push(r(d, M[B])), p.relocateComponent(G[B], R[B], d);
                      });
                    } else S.forEach(function(Y, B) {
                      p.relocateComponent(G[B], M[B], d);
                    });
                    var b = /* @__PURE__ */ new Set();
                    if (S.length > 1) {
                      var F = [], j = N.filter(function(Y) {
                        return Y.css("display") == "none";
                      });
                      S.forEach(function(Y, B) {
                        var ht = void 0;
                        if (d.quality == "draft" && (ht = M[B].nodeIndexes), Y.nodes().not(j).length > 0) {
                          var dt = {};
                          dt.edges = [], dt.nodes = [];
                          var Ct = void 0;
                          Y.nodes().not(j).forEach(function(q) {
                            if (d.quality == "draft")
                              if (!q.isParent())
                                Ct = ht.get(q.id()), dt.nodes.push({
                                  x: M[B].xCoords[Ct] - q.boundingbox().w / 2,
                                  y: M[B].yCoords[Ct] - q.boundingbox().h / 2,
                                  width: q.boundingbox().w,
                                  height: q.boundingbox().h
                                });
                              else {
                                var ft = p.calcBoundingBox(q, M[B].xCoords, M[B].yCoords, ht);
                                dt.nodes.push({
                                  x: ft.topLeftX,
                                  y: ft.topLeftY,
                                  width: ft.width,
                                  height: ft.height
                                });
                              }
                            else R[B][q.id()] && dt.nodes.push({
                              x: R[B][q.id()].getLeft(),
                              y: R[B][q.id()].getTop(),
                              width: R[B][q.id()].getWidth(),
                              height: R[B][q.id()].getHeight()
                            });
                          }), Y.edges().forEach(function(q) {
                            var ft = q.source(), yt = q.target();
                            if (ft.css("display") != "none" && yt.css("display") != "none")
                              if (d.quality == "draft") {
                                var Yt = ht.get(ft.id()), Vt = ht.get(yt.id()), xt = [], Rt = [];
                                if (ft.isParent()) {
                                  var Ht = p.calcBoundingBox(ft, M[B].xCoords, M[B].yCoords, ht);
                                  xt.push(Ht.topLeftX + Ht.width / 2), xt.push(Ht.topLeftY + Ht.height / 2);
                                } else
                                  xt.push(M[B].xCoords[Yt]), xt.push(M[B].yCoords[Yt]);
                                if (yt.isParent()) {
                                  var Gt = p.calcBoundingBox(yt, M[B].xCoords, M[B].yCoords, ht);
                                  Rt.push(Gt.topLeftX + Gt.width / 2), Rt.push(Gt.topLeftY + Gt.height / 2);
                                } else
                                  Rt.push(M[B].xCoords[Vt]), Rt.push(M[B].yCoords[Vt]);
                                dt.edges.push({
                                  startX: xt[0],
                                  startY: xt[1],
                                  endX: Rt[0],
                                  endY: Rt[1]
                                });
                              } else R[B][ft.id()] && R[B][yt.id()] && dt.edges.push({
                                startX: R[B][ft.id()].getCenterX(),
                                startY: R[B][ft.id()].getCenterY(),
                                endX: R[B][yt.id()].getCenterX(),
                                endY: R[B][yt.id()].getCenterY()
                              });
                          }), dt.nodes.length > 0 && (F.push(dt), b.add(B));
                        }
                      });
                      var $ = z.packComponents(F, d.randomize).shifts;
                      if (d.quality == "draft") M.forEach(function(Y, B) {
                        var ht = Y.xCoords.map(function(Ct) {
                          return Ct + $[B].dx;
                        }), dt = Y.yCoords.map(function(Ct) {
                          return Ct + $[B].dy;
                        });
                        Y.xCoords = ht, Y.yCoords = dt;
                      });
                      else {
                        var K = 0;
                        b.forEach(function(Y) {
                          Object.keys(R[Y]).forEach(function(B) {
                            var ht = R[Y][B];
                            ht.setCenter(ht.getCenterX() + $[K].dx, ht.getCenterY() + $[K].dy);
                          }), K++;
                        });
                      }
                    }
                  } else {
                    var k = d.eles.boundingBox();
                    if (G.push({
                      x: k.x1 + k.w / 2,
                      y: k.y1 + k.h / 2
                    }), d.randomize) {
                      var W = a(d);
                      M.push(W);
                    }
                    d.quality == "default" || d.quality == "proof" ? (R.push(r(d, M[0])), p.relocateComponent(G[0], R[0], d)) : p.relocateComponent(G[0], M[0], d);
                  }
                var I = function(Y, B) {
                  if (d.quality == "default" || d.quality == "proof") {
                    typeof Y == "number" && (Y = B);
                    var ht = void 0, dt = void 0, Ct = Y.data("id");
                    return R.forEach(function(ft) {
                      Ct in ft && (ht = {
                        x: ft[Ct].getRect().getCenterX(),
                        y: ft[Ct].getRect().getCenterY()
                      }, dt = ft[Ct]);
                    }), d.nodeDimensionsIncludeLabels && (dt.labelWidth && (dt.labelPosHorizontal == "left" ? ht.x += dt.labelWidth / 2 : dt.labelPosHorizontal == "right" && (ht.x -= dt.labelWidth / 2)), dt.labelHeight && (dt.labelPosVertical == "top" ? ht.y += dt.labelHeight / 2 : dt.labelPosVertical == "bottom" && (ht.y -= dt.labelHeight / 2))), ht == null && (ht = {
                      x: Y.position("x"),
                      y: Y.position("y")
                    }), {
                      x: ht.x,
                      y: ht.y
                    };
                  } else {
                    var q = void 0;
                    return M.forEach(function(ft) {
                      var yt = ft.nodeIndexes.get(Y.id());
                      yt != null && (q = {
                        x: ft.xCoords[yt],
                        y: ft.yCoords[yt]
                      });
                    }), q == null && (q = {
                      x: Y.position("x"),
                      y: Y.position("y")
                    }), {
                      x: q.x,
                      y: q.y
                    };
                  }
                };
                if (d.quality == "default" || d.quality == "proof" || d.randomize) {
                  var V = p.calcParentsWithoutChildren(v, N), et = N.filter(function(Y) {
                    return Y.css("display") == "none";
                  });
                  d.eles = N.not(et), N.nodes().not(":parent").not(et).layoutPositions(g, d, I), V.length > 0 && V.forEach(function(Y) {
                    Y.position(I(Y));
                  });
                } else console.log("If randomize option is set to false, then quality option must be 'default' or 'proof'.");
              }
            }]), h;
          })();
        }),
        657: ((n, o, t) => {
          var e = t(548), s = t(140).layoutBase.Matrix, i = t(140).layoutBase.SVD;
          n.exports = { spectralLayout: function(p) {
            var a = p.cy, r = p.eles, c = r.nodes(), h = r.nodes(":parent"), g = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ new Map(), N = [], M = [], R = [], S = [], G = [], z = [], X = [], x = [], Q = void 0, l = 1e8, y = 1e-9, u = p.piTol, E = p.samplingType, m = p.nodeSeparation, A = void 0, L = function() {
              for (var ot = 0, nt = 0, ut = !1; nt < A; ) {
                ot = Math.floor(Math.random() * Q), ut = !1;
                for (var pt = 0; pt < nt; pt++) if (S[pt] == ot) {
                  ut = !0;
                  break;
                }
                if (!ut)
                  S[nt] = ot, nt++;
                else continue;
              }
            }, D = function(ot, nt, ut) {
              for (var pt = [], C = 0, U = 0, Z = 0, J = void 0, it = [], At = 0, Et = 1, rt = 0; rt < Q; rt++) it[rt] = l;
              for (pt[U] = ot, it[ot] = 0; U >= C; ) {
                Z = pt[C++];
                for (var vt = N[Z], It = 0; It < vt.length; It++)
                  J = d.get(vt[It]), it[J] == l && (it[J] = it[Z] + 1, pt[++U] = J);
                z[Z][nt] = it[Z] * m;
              }
              if (ut) {
                for (var Tt = 0; Tt < Q; Tt++) z[Tt][nt] < G[Tt] && (G[Tt] = z[Tt][nt]);
                for (var Nt = 0; Nt < Q; Nt++) G[Nt] > At && (At = G[Nt], Et = Nt);
              }
              return Et;
            }, b = function(ot) {
              var nt = void 0;
              if (ot) {
                nt = Math.floor(Math.random() * Q);
                for (var ut = 0; ut < Q; ut++) G[ut] = l;
                for (var pt = 0; pt < A; pt++)
                  S[pt] = nt, nt = D(nt, pt, ot);
              } else {
                L();
                for (var C = 0; C < A; C++) D(S[C], C, ot);
              }
              for (var U = 0; U < Q; U++) for (var Z = 0; Z < A; Z++) z[U][Z] *= z[U][Z];
              for (var J = 0; J < A; J++) X[J] = [];
              for (var it = 0; it < A; it++) for (var At = 0; At < A; At++) X[it][At] = z[S[At]][it];
            }, F = function() {
              for (var ot = i.svd(X), nt = ot.S, ut = ot.U, pt = ot.V, C = nt[0] * nt[0] * nt[0], U = [], Z = 0; Z < A; Z++) {
                U[Z] = [];
                for (var J = 0; J < A; J++)
                  U[Z][J] = 0, Z == J && (U[Z][J] = nt[Z] / (nt[Z] * nt[Z] + C / (nt[Z] * nt[Z])));
              }
              x = s.multMat(s.multMat(pt, U), s.transpose(ut));
            }, j = function() {
              for (var ot = void 0, nt = void 0, ut = [], pt = [], C = [], U = [], Z = 0; Z < Q; Z++)
                ut[Z] = Math.random(), pt[Z] = Math.random();
              ut = s.normalize(ut), pt = s.normalize(pt);
              for (var J = 0, it = y, At = y, Et = void 0; ; ) {
                J++;
                for (var rt = 0; rt < Q; rt++) C[rt] = ut[rt];
                if (ut = s.multGamma(s.multL(s.multGamma(C), z, x)), ot = s.dotProduct(C, ut), ut = s.normalize(ut), it = s.dotProduct(C, ut), Et = Math.abs(it / At), Et <= 1 + u && Et >= 1) break;
                At = it;
              }
              for (var vt = 0; vt < Q; vt++) C[vt] = ut[vt];
              for (J = 0, At = y; ; ) {
                J++;
                for (var It = 0; It < Q; It++) U[It] = pt[It];
                if (U = s.minusOp(U, s.multCons(C, s.dotProduct(C, U))), pt = s.multGamma(s.multL(s.multGamma(U), z, x)), nt = s.dotProduct(U, pt), pt = s.normalize(pt), it = s.dotProduct(U, pt), Et = Math.abs(it / At), Et <= 1 + u && Et >= 1) break;
                At = it;
              }
              for (var Tt = 0; Tt < Q; Tt++) U[Tt] = pt[Tt];
              M = s.multCons(C, Math.sqrt(Math.abs(ot))), R = s.multCons(U, Math.sqrt(Math.abs(nt)));
            };
            e.connectComponents(a, r, e.getTopMostNodes(c), g), h.forEach(function(ot) {
              e.connectComponents(a, r, e.getTopMostNodes(ot.descendants().intersection(r)), g);
            });
            for (var $ = 0, K = 0; K < c.length; K++) c[K].isParent() || d.set(c[K].id(), $++);
            var k = !0, W = !1, I = void 0;
            try {
              for (var V = g.keys()[Symbol.iterator](), et; !(k = (et = V.next()).done); k = !0) {
                var Y = et.value;
                d.set(Y, $++);
              }
            } catch (ot) {
              W = !0, I = ot;
            } finally {
              try {
                !k && V.return && V.return();
              } finally {
                if (W) throw I;
              }
            }
            for (var B = 0; B < d.size; B++) N[B] = [];
            h.forEach(function(ot) {
              for (var nt = ot.children().intersection(r); nt.nodes(":childless").length == 0; ) nt = nt.nodes()[0].children().intersection(r);
              var ut = 0, pt = nt.nodes(":childless")[0].connectedEdges().length;
              nt.nodes(":childless").forEach(function(C, U) {
                C.connectedEdges().length < pt && (pt = C.connectedEdges().length, ut = U);
              }), v.set(ot.id(), nt.nodes(":childless")[ut].id());
            }), c.forEach(function(ot) {
              var nt = void 0;
              ot.isParent() ? nt = d.get(v.get(ot.id())) : nt = d.get(ot.id()), ot.neighborhood().nodes().forEach(function(ut) {
                r.intersection(ot.edgesWith(ut)).length > 0 && (ut.isParent() ? N[nt].push(v.get(ut.id())) : N[nt].push(ut.id()));
              });
            });
            var ht = function(ot) {
              var nt = d.get(ot), ut = void 0;
              g.get(ot).forEach(function(pt) {
                a.getElementById(pt).isParent() ? ut = v.get(pt) : ut = pt, N[nt].push(ut), N[d.get(ut)].push(ot);
              });
            }, dt = !0, Ct = !1, q = void 0;
            try {
              for (var ft = g.keys()[Symbol.iterator](), yt; !(dt = (yt = ft.next()).done); dt = !0) ht(yt.value);
            } catch (ot) {
              Ct = !0, q = ot;
            } finally {
              try {
                !dt && ft.return && ft.return();
              } finally {
                if (Ct) throw q;
              }
            }
            Q = d.size;
            var Yt = void 0;
            if (Q > 2) {
              A = Q < p.sampleSize ? Q : p.sampleSize;
              for (var Vt = 0; Vt < Q; Vt++) z[Vt] = [];
              for (var xt = 0; xt < A; xt++) x[xt] = [];
              return p.quality == "draft" || p.step == "all" ? (b(E), F(), j(), Yt = {
                nodeIndexes: d,
                xCoords: M,
                yCoords: R
              }) : (d.forEach(function(ot, nt) {
                M.push(a.getElementById(nt).position("x")), R.push(a.getElementById(nt).position("y"));
              }), Yt = {
                nodeIndexes: d,
                xCoords: M,
                yCoords: R
              }), Yt;
            } else {
              var Rt = d.keys(), Ht = a.getElementById(Rt.next().value), Gt = Ht.position(), zt = Ht.outerWidth();
              if (M.push(Gt.x), R.push(Gt.y), Q == 2) {
                var Wt = a.getElementById(Rt.next().value).outerWidth();
                M.push(Gt.x + zt / 2 + Wt / 2 + p.idealEdgeLength), R.push(Gt.y);
              }
              return Yt = {
                nodeIndexes: d,
                xCoords: M,
                yCoords: R
              }, Yt;
            }
          } };
        }),
        579: ((n, o, t) => {
          var e = t(212), s = function(i) {
            i && i("layout", "fcose", e);
          };
          typeof cytoscape < "u" && s(cytoscape), n.exports = s;
        }),
        140: ((n) => {
          n.exports = _;
        })
      }, w = {};
      function f(n) {
        var o = w[n];
        if (o !== void 0) return o.exports;
        var t = w[n] = { exports: {} };
        return O[n](t, t.exports, f), t.exports;
      }
      return f(579);
    })();
  });
})), di = /* @__PURE__ */ ni(li()), de, Le = {
  L: "left",
  R: "right",
  T: "top",
  B: "bottom"
}, _e = {
  L: /* @__PURE__ */ st((T) => `${T},${T / 2} 0,${T} 0,0`, "L"),
  R: /* @__PURE__ */ st((T) => `0,${T / 2} ${T},0 ${T},${T}`, "R"),
  T: /* @__PURE__ */ st((T) => `0,0 ${T},0 ${T / 2},${T}`, "T"),
  B: /* @__PURE__ */ st((T) => `${T / 2},0 ${T},${T} 0,${T}`, "B")
}, ne = {
  L: /* @__PURE__ */ st((T, P) => T - P + 2, "L"),
  R: /* @__PURE__ */ st((T, P) => T - 2, "R"),
  T: /* @__PURE__ */ st((T, P) => T - P + 2, "T"),
  B: /* @__PURE__ */ st((T, P) => T - 2, "B")
}, ci = /* @__PURE__ */ st(function(T) {
  return Ut(T) ? T === "L" ? "R" : "L" : T === "T" ? "B" : "T";
}, "getOppositeArchitectureDirection"), Ce = /* @__PURE__ */ st(function(T) {
  const P = T;
  return P === "L" || P === "R" || P === "T" || P === "B";
}, "isArchitectureDirection"), Ut = /* @__PURE__ */ st(function(T) {
  const P = T;
  return P === "L" || P === "R";
}, "isArchitectureDirectionX"), jt = /* @__PURE__ */ st(function(T) {
  const P = T;
  return P === "T" || P === "B";
}, "isArchitectureDirectionY"), me = /* @__PURE__ */ st(function(T, P) {
  const H = Ut(T) && jt(P), _ = jt(T) && Ut(P);
  return H || _;
}, "isArchitectureDirectionXY"), gi = /* @__PURE__ */ st(function(T) {
  const P = T[0], H = T[1], _ = Ut(P) && jt(H), O = jt(P) && Ut(H);
  return _ || O;
}, "isArchitecturePairXY"), ui = /* @__PURE__ */ st(function(T) {
  return T !== "LL" && T !== "RR" && T !== "TT" && T !== "BB";
}, "isValidArchitectureDirectionPair"), ge = /* @__PURE__ */ st(function(T, P) {
  const H = `${T}${P}`;
  return ui(H) ? H : void 0;
}, "getArchitectureDirectionPair"), fi = /* @__PURE__ */ st(function([T, P], H) {
  const _ = H[0], O = H[1];
  return Ut(_) ? jt(O) ? [T + (_ === "L" ? -1 : 1), P + (O === "T" ? 1 : -1)] : [T + (_ === "L" ? -1 : 1), P] : Ut(O) ? [T + (O === "L" ? 1 : -1), P + (_ === "T" ? 1 : -1)] : [T, P + (_ === "T" ? 1 : -1)];
}, "shiftPositionByArchitectureDirectionPair"), pi = /* @__PURE__ */ st(function(T) {
  return T === "LT" || T === "TL" ? [1, 1] : T === "BL" || T === "LB" ? [1, -1] : T === "BR" || T === "RB" ? [-1, -1] : [-1, 1];
}, "getArchitectureDirectionXYFactors"), vi = /* @__PURE__ */ st(function(T, P) {
  return me(T, P) ? "bend" : Ut(T) ? "horizontal" : "vertical";
}, "getArchitectureDirectionAlignment"), mi = /* @__PURE__ */ st(function(T) {
  return T.type === "service";
}, "isArchitectureService"), yi = /* @__PURE__ */ st(function(T) {
  return T.type === "junction";
}, "isArchitectureJunction"), Oe = /* @__PURE__ */ st((T, P) => {
  const [H, _] = [T, P].sort();
  return `${JSON.stringify(H)}-${JSON.stringify(_)}`;
}, "architectureGroupAlignmentKey"), Re = /* @__PURE__ */ st((T) => T.data(), "edgeData"), ee = /* @__PURE__ */ st((T) => T.data(), "nodeData"), Ei = ri.architecture, be = (de = class {
  constructor() {
    this.nodes = /* @__PURE__ */ new Map(), this.groups = /* @__PURE__ */ new Map(), this.edges = [], this.layoutHints = [], this.registeredIds = /* @__PURE__ */ new Map(), this.elements = /* @__PURE__ */ new Map(), this.diagramId = "", this.setAccTitle = $e, this.getAccTitle = qe, this.setDiagramTitle = Qe, this.getDiagramTitle = Ze, this.getAccDescription = Je, this.setAccDescription = Ke, this.clear();
  }
  setDiagramId(T) {
    this.diagramId = T;
  }
  getDiagramId() {
    return this.diagramId;
  }
  clear() {
    this.nodes = /* @__PURE__ */ new Map(), this.groups = /* @__PURE__ */ new Map(), this.edges = [], this.layoutHints = [], this.registeredIds = /* @__PURE__ */ new Map(), this.dataStructures = void 0, this.elements = /* @__PURE__ */ new Map(), this.diagramId = "", ti();
  }
  addService({ id: T, icon: P, in: H, title: _, iconText: O }) {
    if (this.registeredIds.has(T)) throw new Error(`The service id [${T}] is already in use by another ${this.registeredIds.get(T)}`);
    if (H !== void 0) {
      if (T === H) throw new Error(`The service [${T}] cannot be placed within itself`);
      if (!this.registeredIds.has(H)) throw new Error(`The service [${T}]'s parent does not exist. Please make sure the parent is created before this service`);
      if (this.registeredIds.get(H) === "node") throw new Error(`The service [${T}]'s parent is not a group`);
    }
    this.registeredIds.set(T, "node"), this.nodes.set(T, {
      id: T,
      type: "service",
      icon: P,
      iconText: O,
      title: _,
      edges: [],
      in: H
    });
  }
  getServices() {
    return [...this.nodes.values()].filter(mi);
  }
  addJunction({ id: T, in: P }) {
    if (this.registeredIds.has(T)) throw new Error(`The junction id [${T}] is already in use by another ${this.registeredIds.get(T)}`);
    if (P !== void 0) {
      if (T === P) throw new Error(`The junction [${T}] cannot be placed within itself`);
      if (!this.registeredIds.has(P)) throw new Error(`The junction [${T}]'s parent does not exist. Please make sure the parent is created before this junction`);
      if (this.registeredIds.get(P) === "node") throw new Error(`The junction [${T}]'s parent is not a group`);
    }
    this.registeredIds.set(T, "node"), this.nodes.set(T, {
      id: T,
      type: "junction",
      edges: [],
      in: P
    });
  }
  getJunctions() {
    return [...this.nodes.values()].filter(yi);
  }
  getNodes() {
    return [...this.nodes.values()];
  }
  getNode(T) {
    return this.nodes.get(T) ?? null;
  }
  addGroup({ id: T, icon: P, in: H, title: _ }) {
    if (this.registeredIds.has(T)) throw new Error(`The group id [${T}] is already in use by another ${this.registeredIds.get(T)}`);
    if (H !== void 0) {
      if (T === H) throw new Error(`The group [${T}] cannot be placed within itself`);
      if (!this.registeredIds.has(H)) throw new Error(`The group [${T}]'s parent does not exist. Please make sure the parent is created before this group`);
      if (this.registeredIds.get(H) === "node") throw new Error(`The group [${T}]'s parent is not a group`);
    }
    this.registeredIds.set(T, "group"), this.groups.set(T, {
      id: T,
      icon: P,
      title: _,
      in: H
    });
  }
  getGroups() {
    return [...this.groups.values()];
  }
  addEdge({ lhsId: T, rhsId: P, lhsDir: H, rhsDir: _, lhsInto: O, rhsInto: w, lhsGroup: f, rhsGroup: n, title: o }) {
    if (!Ce(H)) throw new Error(`Invalid direction given for left hand side of edge ${T}--${P}. Expected (L,R,T,B) got ${String(H)}`);
    if (!Ce(_)) throw new Error(`Invalid direction given for right hand side of edge ${T}--${P}. Expected (L,R,T,B) got ${String(_)}`);
    if (!this.nodes.has(T) && !this.groups.has(T)) throw new Error(`The left-hand id [${T}] does not yet exist. Please create the service/group before declaring an edge to it.`);
    if (!this.nodes.has(P) && !this.groups.has(P)) throw new Error(`The right-hand id [${P}] does not yet exist. Please create the service/group before declaring an edge to it.`);
    const t = this.nodes.get(T).in, e = this.nodes.get(P).in;
    if (f && t && e && t == e) throw new Error(`The left-hand id [${T}] is modified to traverse the group boundary, but the edge does not pass through two groups.`);
    if (n && t && e && t == e) throw new Error(`The right-hand id [${P}] is modified to traverse the group boundary, but the edge does not pass through two groups.`);
    const s = {
      lhsId: T,
      lhsDir: H,
      lhsInto: O,
      lhsGroup: f,
      rhsId: P,
      rhsDir: _,
      rhsInto: w,
      rhsGroup: n,
      title: o
    };
    this.edges.push(s);
    const i = this.nodes.get(T), p = this.nodes.get(P);
    i && p && (i.edges.push(this.edges[this.edges.length - 1]), p.edges.push(this.edges[this.edges.length - 1]));
  }
  getEdges() {
    return this.edges;
  }
  addLayoutHint(T) {
    if (T.members.length < 2) throw new Error(`An align directive requires at least two members; got ${T.members.length}`);
    const P = /* @__PURE__ */ new Set();
    T.members.forEach((H) => {
      if (this.registeredIds.get(H) !== "node") throw new Error(`align ${T.direction} references [${H}], which is not a service or junction`);
      if (P.has(H)) throw new Error(`align ${T.direction} lists [${H}] more than once`);
      P.add(H);
    }), this.layoutHints.push(T);
  }
  getLayoutHints() {
    return this.layoutHints;
  }
  getDataStructures() {
    if (this.dataStructures === void 0) {
      const T = /* @__PURE__ */ new Map(), P = /* @__PURE__ */ new Map();
      for (const [f, n] of this.nodes.entries()) {
        const o = /* @__PURE__ */ new Map();
        for (const t of n.edges) {
          const e = this.getNode(t.lhsId)?.in, s = this.getNode(t.rhsId)?.in;
          if (e && s && e !== s) {
            const i = vi(t.lhsDir, t.rhsDir);
            i !== "bend" && T.set(Oe(e, s), i);
          }
          if (t.lhsId === f) {
            const i = ge(t.lhsDir, t.rhsDir);
            i && o.set(i, t.rhsId);
          } else {
            const i = ge(t.rhsDir, t.lhsDir);
            i && o.set(i, t.lhsId);
          }
        }
        P.set(f, o);
      }
      const H = /* @__PURE__ */ new Set(), _ = new Set(P.keys()), O = /* @__PURE__ */ st((f) => {
        const n = /* @__PURE__ */ new Map([[f, [0, 0]]]), o = [f];
        for (; o.length > 0; ) {
          const t = o.shift();
          if (t) {
            H.add(t), _.delete(t);
            const e = P.get(t);
            if (!e) throw new Error(`BFS error: adjacency list for id ${t} not found. Please report this as a bug.`);
            const s = n.get(t);
            if (!s) throw new Error(`BFS error: position for id ${t} not found in spatial map. Please report this as a bug.`);
            const [i, p] = s;
            e.forEach((a, r) => {
              H.has(a) || (n.set(a, fi([i, p], r)), o.push(a));
            });
          }
        }
        return n;
      }, "BFS"), w = [];
      for (; _.size > 0; ) {
        const f = _.values().next().value;
        w.push(O(f));
      }
      this.dataStructures = {
        adjList: P,
        spatialMaps: w,
        groupAlignments: T
      };
    }
    return this.dataStructures;
  }
  setElementForId(T, P) {
    this.elements.set(T, P);
  }
  getElementById(T) {
    return this.elements.get(T);
  }
  getConfig() {
    return ei({
      ...Ei,
      ...ii().architecture
    });
  }
  getConfigField(T) {
    return this.getConfig()[T];
  }
}, st(de, "ArchitectureDB"), de), Ni = /* @__PURE__ */ st((T, P) => {
  si(T, P), T.groups.map((H) => P.addGroup(H)), T.services.map((H) => P.addService({
    ...H,
    type: "service"
  })), T.junctions.map((H) => P.addJunction({
    ...H,
    type: "junction"
  })), T.edges.map((H) => P.addEdge(H)), T.alignments?.map((H) => P.addLayoutHint({
    direction: H.direction,
    members: [...H.members]
  }));
}, "populateDb"), De = {
  parser: { yy: void 0 },
  parse: /* @__PURE__ */ st(async (T) => {
    const P = await hi("architecture", T);
    Ie.debug(P);
    const H = De.parser?.yy;
    if (!(H instanceof be)) throw new Error("parser.parser?.yy was not a ArchitectureDB. This is due to a bug within Mermaid, please report this issue at https://github.com/mermaid-js/mermaid/issues.");
    Ni(P, H);
  }, "parse")
}, Ti = /* @__PURE__ */ st((T) => `
  .edge {
    stroke-width: ${T.archEdgeWidth};
    stroke: ${T.archEdgeColor};
    fill: none;
  }

  .arrow {
    fill: ${T.archEdgeArrowColor};
  }

  .node-bkg {
    fill: none;
    stroke: ${T.archGroupBorderColor};
    stroke-width: ${T.archGroupBorderWidth};
    stroke-dasharray: 8;
  }
  .node-icon-text {
    display: flex; 
    align-items: center;
  }
  
  .node-icon-text > div {
    color: #fff;
    margin: 1px;
    height: fit-content;
    text-align: center;
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
  }
`, "getStyles");
function ue(T, P) {
  if (T === 0) return P();
  const H = Math.random;
  let _ = T >>> 0;
  Math.random = function() {
    _ = _ + 1831565813 >>> 0;
    let O = _;
    return O = Math.imul(O ^ O >>> 15, O | 1), O ^= O + Math.imul(O ^ O >>> 7, O | 61), ((O ^ O >>> 14) >>> 0) / 4294967296;
  };
  try {
    return P();
  } finally {
    Math.random = H;
  }
}
st(ue, "withSeededRandom");
var te = /* @__PURE__ */ st((T) => `<g><rect width="80" height="80" style="fill: #087ebf; stroke-width: 0px;"/>${T}</g>`, "wrapIcon"), ie = {
  prefix: "mermaid-architecture",
  height: 80,
  width: 80,
  icons: {
    database: { body: te('<path id="b" data-name="4" d="m20,57.86c0,3.94,8.95,7.14,20,7.14s20-3.2,20-7.14" style="fill: none; stroke: #fff; stroke-miterlimit: 10; stroke-width: 2px;"/><path id="c" data-name="3" d="m20,45.95c0,3.94,8.95,7.14,20,7.14s20-3.2,20-7.14" style="fill: none; stroke: #fff; stroke-miterlimit: 10; stroke-width: 2px;"/><path id="d" data-name="2" d="m20,34.05c0,3.94,8.95,7.14,20,7.14s20-3.2,20-7.14" style="fill: none; stroke: #fff; stroke-miterlimit: 10; stroke-width: 2px;"/><ellipse id="e" data-name="1" cx="40" cy="22.14" rx="20" ry="7.14" style="fill: none; stroke: #fff; stroke-miterlimit: 10; stroke-width: 2px;"/><line x1="20" y1="57.86" x2="20" y2="22.14" style="fill: none; stroke: #fff; stroke-miterlimit: 10; stroke-width: 2px;"/><line x1="60" y1="57.86" x2="60" y2="22.14" style="fill: none; stroke: #fff; stroke-miterlimit: 10; stroke-width: 2px;"/>') },
    server: { body: te('<rect x="17.5" y="17.5" width="45" height="45" rx="2" ry="2" style="fill: none; stroke: #fff; stroke-miterlimit: 10; stroke-width: 2px;"/><line x1="17.5" y1="32.5" x2="62.5" y2="32.5" style="fill: none; stroke: #fff; stroke-miterlimit: 10; stroke-width: 2px;"/><line x1="17.5" y1="47.5" x2="62.5" y2="47.5" style="fill: none; stroke: #fff; stroke-miterlimit: 10; stroke-width: 2px;"/><g><path d="m56.25,25c0,.27-.45.5-1,.5h-10.5c-.55,0-1-.23-1-.5s.45-.5,1-.5h10.5c.55,0,1,.23,1,.5Z" style="fill: #fff; stroke-width: 0px;"/><path d="m56.25,25c0,.27-.45.5-1,.5h-10.5c-.55,0-1-.23-1-.5s.45-.5,1-.5h10.5c.55,0,1,.23,1,.5Z" style="fill: none; stroke: #fff; stroke-miterlimit: 10;"/></g><g><path d="m56.25,40c0,.27-.45.5-1,.5h-10.5c-.55,0-1-.23-1-.5s.45-.5,1-.5h10.5c.55,0,1,.23,1,.5Z" style="fill: #fff; stroke-width: 0px;"/><path d="m56.25,40c0,.27-.45.5-1,.5h-10.5c-.55,0-1-.23-1-.5s.45-.5,1-.5h10.5c.55,0,1,.23,1,.5Z" style="fill: none; stroke: #fff; stroke-miterlimit: 10;"/></g><g><path d="m56.25,55c0,.27-.45.5-1,.5h-10.5c-.55,0-1-.23-1-.5s.45-.5,1-.5h10.5c.55,0,1,.23,1,.5Z" style="fill: #fff; stroke-width: 0px;"/><path d="m56.25,55c0,.27-.45.5-1,.5h-10.5c-.55,0-1-.23-1-.5s.45-.5,1-.5h10.5c.55,0,1,.23,1,.5Z" style="fill: none; stroke: #fff; stroke-miterlimit: 10;"/></g><g><circle cx="32.5" cy="25" r=".75" style="fill: #fff; stroke: #fff; stroke-miterlimit: 10;"/><circle cx="27.5" cy="25" r=".75" style="fill: #fff; stroke: #fff; stroke-miterlimit: 10;"/><circle cx="22.5" cy="25" r=".75" style="fill: #fff; stroke: #fff; stroke-miterlimit: 10;"/></g><g><circle cx="32.5" cy="40" r=".75" style="fill: #fff; stroke: #fff; stroke-miterlimit: 10;"/><circle cx="27.5" cy="40" r=".75" style="fill: #fff; stroke: #fff; stroke-miterlimit: 10;"/><circle cx="22.5" cy="40" r=".75" style="fill: #fff; stroke: #fff; stroke-miterlimit: 10;"/></g><g><circle cx="32.5" cy="55" r=".75" style="fill: #fff; stroke: #fff; stroke-miterlimit: 10;"/><circle cx="27.5" cy="55" r=".75" style="fill: #fff; stroke: #fff; stroke-miterlimit: 10;"/><circle cx="22.5" cy="55" r=".75" style="fill: #fff; stroke: #fff; stroke-miterlimit: 10;"/></g>') },
    disk: { body: te('<rect x="20" y="15" width="40" height="50" rx="1" ry="1" style="fill: none; stroke: #fff; stroke-miterlimit: 10; stroke-width: 2px;"/><ellipse cx="24" cy="19.17" rx=".8" ry=".83" style="fill: none; stroke: #fff; stroke-miterlimit: 10; stroke-width: 2px;"/><ellipse cx="56" cy="19.17" rx=".8" ry=".83" style="fill: none; stroke: #fff; stroke-miterlimit: 10; stroke-width: 2px;"/><ellipse cx="24" cy="60.83" rx=".8" ry=".83" style="fill: none; stroke: #fff; stroke-miterlimit: 10; stroke-width: 2px;"/><ellipse cx="56" cy="60.83" rx=".8" ry=".83" style="fill: none; stroke: #fff; stroke-miterlimit: 10; stroke-width: 2px;"/><ellipse cx="40" cy="33.75" rx="14" ry="14.58" style="fill: none; stroke: #fff; stroke-miterlimit: 10; stroke-width: 2px;"/><ellipse cx="40" cy="33.75" rx="4" ry="4.17" style="fill: #fff; stroke: #fff; stroke-miterlimit: 10; stroke-width: 2px;"/><path d="m37.51,42.52l-4.83,13.22c-.26.71-1.1,1.02-1.76.64l-4.18-2.42c-.66-.38-.81-1.26-.33-1.84l9.01-10.8c.88-1.05,2.56-.08,2.09,1.2Z" style="fill: #fff; stroke-width: 0px;"/>') },
    internet: { body: te('<circle cx="40" cy="40" r="22.5" style="fill: none; stroke: #fff; stroke-miterlimit: 10; stroke-width: 2px;"/><line x1="40" y1="17.5" x2="40" y2="62.5" style="fill: none; stroke: #fff; stroke-miterlimit: 10; stroke-width: 2px;"/><line x1="17.5" y1="40" x2="62.5" y2="40" style="fill: none; stroke: #fff; stroke-miterlimit: 10; stroke-width: 2px;"/><path d="m39.99,17.51c-15.28,11.1-15.28,33.88,0,44.98" style="fill: none; stroke: #fff; stroke-miterlimit: 10; stroke-width: 2px;"/><path d="m40.01,17.51c15.28,11.1,15.28,33.88,0,44.98" style="fill: none; stroke: #fff; stroke-miterlimit: 10; stroke-width: 2px;"/><line x1="19.75" y1="30.1" x2="60.25" y2="30.1" style="fill: none; stroke: #fff; stroke-miterlimit: 10; stroke-width: 2px;"/><line x1="19.75" y1="49.9" x2="60.25" y2="49.9" style="fill: none; stroke: #fff; stroke-miterlimit: 10; stroke-width: 2px;"/>') },
    cloud: { body: te('<path d="m65,47.5c0,2.76-2.24,5-5,5H20c-2.76,0-5-2.24-5-5,0-1.87,1.03-3.51,2.56-4.36-.04-.21-.06-.42-.06-.64,0-2.6,2.48-4.74,5.65-4.97,1.65-4.51,6.34-7.76,11.85-7.76.86,0,1.69.08,2.5.23,2.09-1.57,4.69-2.5,7.5-2.5,6.1,0,11.19,4.38,12.28,10.17,2.14.56,3.72,2.51,3.72,4.83,0,.03,0,.07-.01.1,2.29.46,4.01,2.48,4.01,4.9Z" style="fill: none; stroke: #fff; stroke-miterlimit: 10; stroke-width: 2px;"/>') },
    unknown: ai,
    blank: { body: te("") }
  }
}, Ai = /* @__PURE__ */ st(async function(T, P, H, _) {
  const O = H.getConfigField("padding"), w = H.getConfigField("iconSize"), f = w / 2, n = w / 6, o = n / 2;
  await Promise.all(P.edges().map(async (t) => {
    const { source: e, sourceDir: s, sourceArrow: i, sourceGroup: p, target: a, targetDir: r, targetArrow: c, targetGroup: h, label: g } = Re(t);
    let { x: d, y: v } = t[0].sourceEndpoint();
    const { x: N, y: M } = t[0].midpoint();
    let { x: R, y: S } = t[0].targetEndpoint();
    const G = O + 4;
    if (p && (Ut(s) ? d += s === "L" ? -G : G : v += s === "T" ? -G : G + 18), h && (Ut(r) ? R += r === "L" ? -G : G : S += r === "T" ? -G : G + 18), !p && H.getNode(e)?.type === "junction" && (Ut(s) ? d += s === "L" ? f : -f : v += s === "T" ? f : -f), !h && H.getNode(a)?.type === "junction" && (Ut(r) ? R += r === "L" ? f : -f : S += r === "T" ? f : -f), t[0]._private.rscratch) {
      const z = T.insert("g");
      if (z.insert("path").attr("d", `M ${d},${v} L ${N},${M} L${R},${S} `).attr("class", "edge").attr("id", `${_}-${je(e, a, { prefix: "L" })}`), i) {
        const X = Ut(s) ? ne[s](d, n) : d - o, x = jt(s) ? ne[s](v, n) : v - o;
        z.insert("polygon").attr("points", _e[s](n)).attr("transform", `translate(${X},${x})`).attr("class", "arrow");
      }
      if (c) {
        const X = Ut(r) ? ne[r](R, n) : R - o, x = jt(r) ? ne[r](S, n) : S - o;
        z.insert("polygon").attr("points", _e[r](n)).attr("transform", `translate(${X},${x})`).attr("class", "arrow");
      }
      if (g) {
        const X = me(s, r) ? "XY" : Ut(s) ? "X" : "Y";
        let x = 0;
        X === "X" ? x = Math.abs(d - R) : X === "Y" ? x = Math.abs(v - S) / 1.5 : x = Math.abs(d - R) / 2;
        const Q = z.append("g");
        if (await pe(Q, g, {
          useHtmlLabels: !1,
          width: x,
          classes: "architecture-service-label"
        }, fe()), Q.attr("dy", "1em").attr("alignment-baseline", "middle").attr("dominant-baseline", "middle").attr("text-anchor", "middle"), X === "X") Q.attr("transform", "translate(" + N + ", " + M + ")");
        else if (X === "Y") Q.attr("transform", "translate(" + N + ", " + M + ") rotate(-90)");
        else if (X === "XY") {
          const l = ge(s, r);
          if (l && gi(l)) {
            const y = Q.node().getBoundingClientRect(), [u, E] = pi(l);
            Q.attr("dominant-baseline", "auto").attr("transform", `rotate(${-1 * u * E * 45})`);
            const m = Q.node().getBoundingClientRect();
            Q.attr("transform", `
                translate(${N}, ${M - y.height / 2})
                translate(${u * m.width / 2}, ${E * m.height / 2})
                rotate(${-1 * u * E * 45}, 0, ${y.height / 2})
              `);
          }
        }
      }
    }
  }));
}, "drawEdges"), wi = /* @__PURE__ */ st(async function(T, P, H, _) {
  const O = H.getConfigField("padding") * 0.75, w = H.getConfigField("fontSize"), f = H.getConfigField("iconSize") / 2;
  await Promise.all(P.nodes().map(async (n) => {
    const o = ee(n);
    if (o.type === "group") {
      const { h: t, w: e, x1: s, y1: i } = n.boundingBox(), p = T.append("rect");
      p.attr("id", `${_}-group-${o.id}`).attr("x", s + f).attr("y", i + f).attr("width", e).attr("height", t).attr("class", "node-bkg");
      const a = T.append("g");
      let r = s, c = i;
      if (o.icon) {
        const h = a.append("g");
        h.html(`<g>${await ce(o.icon, {
          height: O,
          width: O,
          fallbackPrefix: ie.prefix
        })}</g>`), h.attr("transform", "translate(" + (r + f + 1) + ", " + (c + f + 1) + ")"), r += O, c += w / 2 - 1 - 2;
      }
      if (o.label) {
        const h = a.append("g");
        await pe(h, o.label, {
          useHtmlLabels: !1,
          width: e,
          classes: "architecture-service-label"
        }, fe()), h.attr("dy", "1em").attr("alignment-baseline", "middle").attr("dominant-baseline", "start").attr("text-anchor", "start"), h.attr("transform", "translate(" + (r + f + 4) + ", " + (c + f + 2) + ")");
      }
      H.setElementForId(o.id, p);
    }
  }));
}, "drawGroups"), Mi = /* @__PURE__ */ st(async function(T, P, H, _) {
  const O = fe();
  for (const w of H) {
    const f = P.append("g"), n = T.getConfigField("iconSize");
    if (w.title) {
      const s = f.append("g");
      await pe(s, w.title, {
        useHtmlLabels: !1,
        width: n * 1.5,
        classes: "architecture-service-label"
      }, O), s.attr("dy", "1em").attr("alignment-baseline", "middle").attr("dominant-baseline", "middle").attr("text-anchor", "middle"), s.attr("transform", "translate(" + n / 2 + ", " + n + ")");
    }
    const o = f.append("g");
    if (w.icon) o.html(`<g>${await ce(w.icon, {
      height: n,
      width: n,
      fallbackPrefix: ie.prefix
    })}</g>`);
    else if (w.iconText) {
      o.html(`<g>${await ce("blank", {
        height: n,
        width: n,
        fallbackPrefix: ie.prefix
      })}</g>`);
      const s = o.append("g").append("foreignObject").attr("width", n).attr("height", n).append("div").attr("class", "node-icon-text").attr("style", `height: ${n}px;`).append("div").html(Xe(w.iconText, O)), i = parseInt(window.getComputedStyle(s.node(), null).getPropertyValue("font-size").replace(/\D/g, "")) ?? 16;
      s.attr("style", `-webkit-line-clamp: ${Math.floor((n - 2) / i)};`);
    } else o.append("path").attr("class", "node-bkg").attr("id", `${_}-node-${w.id}`).attr("d", `M0,${n} V5 Q0,0 5,0 H${n - 5} Q${n},0 ${n},5 V${n} Z`);
    f.attr("id", `${_}-service-${w.id}`).attr("class", "architecture-service");
    const { width: t, height: e } = f.node().getBBox();
    w.width = t, w.height = e, T.setElementForId(w.id, f);
  }
  return 0;
}, "drawServices"), Li = /* @__PURE__ */ st(function(T, P, H, _) {
  H.forEach((O) => {
    const w = P.append("g"), f = T.getConfigField("iconSize");
    w.append("g").append("rect").attr("id", `${_}-node-${O.id}`).attr("fill-opacity", "0").attr("width", f).attr("height", f), w.attr("class", "architecture-junction");
    const { width: n, height: o } = w._groups[0][0].getBBox();
    w.width = n, w.height = o, T.setElementForId(O.id, w);
  });
}, "drawJunctions");
oi([{
  name: ie.prefix,
  icons: ie
}]);
xe.use(di.default);
function Fe(T, P, H) {
  T.forEach((_) => {
    P.add({
      group: "nodes",
      data: {
        type: "service",
        id: _.id,
        icon: _.icon,
        label: _.title,
        parent: _.in,
        width: H.getConfigField("iconSize"),
        height: H.getConfigField("iconSize")
      },
      classes: "node-service"
    });
  });
}
st(Fe, "addServices");
function Pe(T, P, H) {
  T.forEach((_) => {
    P.add({
      group: "nodes",
      data: {
        type: "junction",
        id: _.id,
        parent: _.in,
        width: H.getConfigField("iconSize"),
        height: H.getConfigField("iconSize")
      },
      classes: "node-junction"
    });
  });
}
st(Pe, "addJunctions");
function Se(T, P) {
  P.nodes().map((H) => {
    const _ = ee(H);
    _.type !== "group" && (_.x = H.position().x, _.y = H.position().y, T.getElementById(_.id).attr("transform", "translate(" + (_.x || 0) + "," + (_.y || 0) + ")"));
  });
}
st(Se, "positionNodes");
function Ge(T, P) {
  T.forEach((H) => {
    P.add({
      group: "nodes",
      data: {
        type: "group",
        id: H.id,
        icon: H.icon,
        label: H.title,
        parent: H.in
      },
      classes: "node-group"
    });
  });
}
st(Ge, "addGroups");
function Ue(T, P) {
  T.forEach((H) => {
    const { lhsId: _, rhsId: O, lhsInto: w, lhsGroup: f, rhsInto: n, lhsDir: o, rhsDir: t, rhsGroup: e, title: s } = H, i = me(H.lhsDir, H.rhsDir) ? "segments" : "straight", p = {
      id: `${_}-${O}`,
      label: s,
      source: _,
      sourceDir: o,
      sourceArrow: w,
      sourceGroup: f,
      sourceEndpoint: o === "L" ? "0 50%" : o === "R" ? "100% 50%" : o === "T" ? "50% 0" : "50% 100%",
      target: O,
      targetDir: t,
      targetArrow: n,
      targetGroup: e,
      targetEndpoint: t === "L" ? "0 50%" : t === "R" ? "100% 50%" : t === "T" ? "50% 0" : "50% 100%"
    };
    P.add({
      group: "edges",
      data: p,
      classes: i
    });
  });
}
st(Ue, "addEdges");
function He(T, P, H, _ = []) {
  const O = /* @__PURE__ */ st((s, i) => {
    const p = /* @__PURE__ */ new Map();
    for (const [a, r] of s.entries()) {
      const c = `${a}`;
      let h = 0;
      const g = [...r.entries()];
      if (g.length === 1) {
        p.set(c, g[0][1]);
        continue;
      }
      for (let d = 0; d < g.length - 1; d++) for (let v = d + 1; v < g.length; v++) {
        const [N, M] = g[d], [R, S] = g[v];
        if (H.get(Oe(N, R)) === i) p.set(c, [
          ...p.get(c) ?? [],
          ...M,
          ...S
        ]);
        else if (N === "default" || R === "default") p.set(c, [
          ...p.get(c) ?? [],
          ...M,
          ...S
        ]);
        else {
          const G = `${c}-${h++}`;
          p.set(G, M);
          const z = `${c}-${h++}`;
          p.set(z, S);
        }
      }
    }
    return p;
  }, "flattenAlignments"), [w, f] = P.map((s) => {
    const i = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map();
    return s.forEach(([a, r], c) => {
      const h = T.getNode(c)?.in ?? "default", g = i.get(r) ?? /* @__PURE__ */ new Map();
      i.has(r) || i.set(r, g);
      const d = p.get(a) ?? /* @__PURE__ */ new Map();
      p.has(a) || p.set(a, d);
      for (const v of [g, d]) {
        const N = v.get(h) ?? [];
        v.has(h) || v.set(h, N), N.push(c);
      }
    }), {
      horiz: [...O(i, "horizontal").values()].filter((a) => a.length > 1),
      vert: [...O(p, "vertical").values()].filter((a) => a.length > 1)
    };
  }).reduce(([s, i], { horiz: p, vert: a }) => [[...s, ...p], [...i, ...a]], [[], []]), n = /* @__PURE__ */ new Set();
  _.forEach((s) => s.members.forEach((i) => n.add(i)));
  const o = /* @__PURE__ */ st((s) => s.filter((i) => !i.some((p) => n.has(p))), "dropOverlapping"), t = o(w), e = o(f);
  return _.forEach((s) => {
    s.members.length < 2 || (s.direction === "row" ? t.push([...s.members]) : e.push([...s.members]));
  }), {
    horizontal: t,
    vertical: e
  };
}
st(He, "getAlignments");
function ze(T, P, H = []) {
  const _ = [], O = P.getConfigField("iconSize"), w = P.getConfigField("idealEdgeLengthMultiplier"), f = w * O, n = /* @__PURE__ */ new Set();
  H.forEach((e) => {
    for (let s = 0; s < e.members.length - 1; s++) {
      const i = e.members[s], p = e.members[s + 1];
      n.add(`${i}|${p}`), n.add(`${p}|${i}`), e.direction === "row" ? _.push({
        left: i,
        right: p,
        gap: f
      }) : _.push({
        top: i,
        bottom: p,
        gap: f
      });
    }
  });
  const o = /* @__PURE__ */ st((e) => `${e[0]},${e[1]}`, "posToStr"), t = /* @__PURE__ */ st((e) => e.split(",").map((s) => parseInt(s)), "strToPos");
  return T.forEach((e) => {
    const s = new Map([...e.entries()].map(([r, c]) => [o(c), r])), i = [o([0, 0])], p = {}, a = {
      L: [-1, 0],
      R: [1, 0],
      T: [0, 1],
      B: [0, -1]
    };
    for (; i.length > 0; ) {
      const r = i.shift();
      if (r) {
        p[r] = 1;
        const c = s.get(r);
        if (c) {
          const h = t(r);
          Object.entries(a).forEach(([g, d]) => {
            const v = o([h[0] + d[0], h[1] + d[1]]), N = s.get(v);
            if (N && !p[v]) {
              if (i.push(v), n.has(`${c}|${N}`)) return;
              _.push({
                [Le[g]]: N,
                [Le[ci(g)]]: c,
                gap: w * O
              });
            }
          });
        }
      }
    }
  }), _;
}
st(ze, "getRelativeConstraints");
function ke(T, P, H, _, O, { spatialMaps: w, groupAlignments: f }) {
  return new Promise((n) => {
    const o = We("body").append("div").attr("id", "cy").attr("style", "display:none"), t = xe({
      container: document.getElementById("cy"),
      style: [
        {
          selector: "edge",
          style: {
            "curve-style": "straight",
            "source-endpoint": "data(sourceEndpoint)",
            "target-endpoint": "data(targetEndpoint)"
          }
        },
        {
          selector: "edge[label]",
          style: { label: "data(label)" }
        },
        {
          selector: "edge.segments",
          style: {
            "curve-style": "segments",
            "segment-weights": "0",
            "segment-distances": [0.5],
            "edge-distances": "endpoints",
            "source-endpoint": "data(sourceEndpoint)",
            "target-endpoint": "data(targetEndpoint)"
          }
        },
        {
          selector: "node",
          style: { "compound-sizing-wrt-labels": "include" }
        },
        {
          selector: "node[label]",
          style: {
            "text-valign": "bottom",
            "text-halign": "center",
            "font-size": `${O.getConfigField("fontSize")}px`
          }
        },
        {
          selector: ".node-service",
          style: {
            label: "data(label)",
            width: "data(width)",
            height: "data(height)"
          }
        },
        {
          selector: ".node-junction",
          style: {
            width: "data(width)",
            height: "data(height)"
          }
        },
        {
          selector: ".node-group",
          style: { padding: `${O.getConfigField("padding")}px` }
        }
      ],
      layout: {
        name: "grid",
        boundingBox: {
          x1: 0,
          x2: 100,
          y1: 0,
          y2: 100
        }
      }
    });
    o.remove(), Ge(H, t), Fe(T, t, O), Pe(P, t, O), Ue(_, t);
    const e = O.getLayoutHints(), s = He(O, w, f, e), i = ze(w, O, e), p = O.getConfigField("iconSize"), a = O.getConfigField("idealEdgeLengthMultiplier") * p, r = 0.5 * p, c = O.getConfigField("edgeElasticity"), h = O.getConfigField("seed"), g = t.layout({
      name: "fcose",
      quality: "proof",
      randomize: O.getConfigField("randomize"),
      nodeSeparation: O.getConfigField("nodeSeparation"),
      numIter: O.getConfigField("numIter"),
      styleEnabled: !1,
      animate: !1,
      nodeDimensionsIncludeLabels: !1,
      idealEdgeLength(d) {
        const [v, N] = d.connectedNodes(), { parent: M } = ee(v), { parent: R } = ee(N);
        return M === R ? a : r;
      },
      edgeElasticity(d) {
        const [v, N] = d.connectedNodes(), { parent: M } = ee(v), { parent: R } = ee(N);
        return M === R ? c : 1e-3;
      },
      alignmentConstraint: s,
      relativePlacementConstraint: i
    });
    g.one("layoutstop", () => {
      function d(v, N, M, R) {
        let S, G;
        const { x: z, y: X } = v, { x, y: Q } = N;
        G = (R - X + (z - M) * (X - Q) / (z - x)) / Math.sqrt(1 + Math.pow((X - Q) / (z - x), 2)), S = Math.sqrt(Math.pow(R - X, 2) + Math.pow(M - z, 2) - Math.pow(G, 2));
        const l = Math.sqrt(Math.pow(x - z, 2) + Math.pow(Q - X, 2));
        S = S / l;
        let y = (x - z) * (R - X) - (Q - X) * (M - z);
        switch (!0) {
          case y >= 0:
            y = 1;
            break;
          case y < 0:
            y = -1;
        }
        let u = (x - z) * (M - z) + (Q - X) * (R - X);
        switch (!0) {
          case u >= 0:
            u = 1;
            break;
          case u < 0:
            u = -1;
        }
        return G = Math.abs(G) * y, S = S * u, {
          distances: G,
          weights: S
        };
      }
      st(d, "getSegmentWeights"), t.startBatch();
      for (const v of Object.values(t.edges())) if (v.data?.()) {
        const { x: N, y: M } = v.source().position(), { x: R, y: S } = v.target().position();
        if (N !== R && M !== S) {
          const G = v.sourceEndpoint(), z = v.targetEndpoint(), { sourceDir: X } = Re(v), [x, Q] = jt(X) ? [G.x, z.y] : [z.x, G.y], { weights: l, distances: y } = d(G, z, x, Q);
          v.style("segment-distances", y), v.style("segment-weights", l);
        }
      }
      t.endBatch(), ue(h, () => g.run());
    });
    try {
      ue(h, () => g.run());
    } catch (d) {
      throw d instanceof RangeError && d.message.includes("Invalid array length") ? new Error("Architecture layout failed: a declared `align row|column` directive likely contradicts the edge directions, or two declared alignments overlap on a shared node. Check that the order of members in each `align` chain is consistent with the edges between them, and that no node appears in two `align` directives along the same axis.") : d;
    }
    t.ready((d) => {
      Ie.info("Ready", d), n(t);
    });
  });
}
st(ke, "layoutArchitecture");
var Oi = {
  parser: De,
  get db() {
    return new be();
  },
  renderer: { draw: /* @__PURE__ */ st(async (T, P, H, _) => {
    const O = _.db;
    O.setDiagramId(P);
    const w = O.getServices(), f = O.getJunctions(), n = O.getGroups(), o = O.getEdges(), t = O.getDataStructures(), e = Ve(P), s = e.append("g");
    s.attr("class", "architecture-edges");
    const i = e.append("g");
    i.attr("class", "architecture-services");
    const p = e.append("g");
    p.attr("class", "architecture-groups"), await Mi(O, i, w, P), Li(O, i, f, P);
    const a = await ke(w, f, n, o, O, t);
    await Ai(s, a, O, P), await wi(p, a, O, P), Se(O, a), Be(void 0, e, O.getConfigField("padding"), O.getConfigField("useMaxWidth"));
  }, "draw") },
  styles: Ti
};
export {
  Oi as diagram
};
