import { n as r, u as lt, a9 as ut, a8 as yt, bg as dt, v as pt, o as gt, S as it, k as ft, T as kt, B as mt, b as wt, F as xt, a as bt } from "./engine-Cqwba5Lg.js";
var Z, G = (function() {
  var e = /* @__PURE__ */ r(function(t, d, i, h) {
    for (i = i || {}, h = t.length; h--; i[t[h]] = d) ;
    return i;
  }, "o"), y = [1, 4], s = [1, 14], n = [1, 12], a = [1, 13], c = [
    6,
    7,
    8
  ], f = [1, 20], u = [1, 18], g = [1, 19], p = [
    6,
    7,
    11
  ], w = [
    1,
    6,
    13,
    14
  ], k = [1, 23], E = [1, 24], b = [
    1,
    6,
    7,
    11,
    13,
    14
  ], M = {
    trace: /* @__PURE__ */ r(function() {
    }, "trace"),
    yy: {},
    symbols_: {
      error: 2,
      start: 3,
      ishikawa: 4,
      spaceLines: 5,
      SPACELINE: 6,
      NL: 7,
      ISHIKAWA: 8,
      document: 9,
      stop: 10,
      EOF: 11,
      statement: 12,
      SPACELIST: 13,
      TEXT: 14,
      $accept: 0,
      $end: 1
    },
    terminals_: {
      2: "error",
      6: "SPACELINE",
      7: "NL",
      8: "ISHIKAWA",
      11: "EOF",
      13: "SPACELIST",
      14: "TEXT"
    },
    productions_: [
      0,
      [3, 1],
      [3, 2],
      [5, 1],
      [5, 2],
      [5, 2],
      [4, 2],
      [4, 3],
      [10, 1],
      [10, 1],
      [10, 1],
      [10, 2],
      [10, 2],
      [9, 3],
      [9, 2],
      [12, 2],
      [12, 1],
      [12, 1],
      [12, 1]
    ],
    performAction: /* @__PURE__ */ r(function(t, d, i, h, o, l, B) {
      var _ = l.length - 1;
      switch (o) {
        case 6:
        case 7:
          return h;
        case 15:
          h.addNode(l[_ - 1].length, l[_].trim());
          break;
        case 16:
          h.addNode(0, l[_].trim());
      }
    }, "anonymous"),
    table: [
      {
        3: 1,
        4: 2,
        5: 3,
        6: [1, 5],
        8: y
      },
      { 1: [3] },
      { 1: [2, 1] },
      {
        4: 6,
        6: [1, 7],
        7: [1, 8],
        8: y
      },
      {
        6: s,
        7: [1, 10],
        9: 9,
        12: 11,
        13: n,
        14: a
      },
      e(c, [2, 3]),
      { 1: [2, 2] },
      e(c, [2, 4]),
      e(c, [2, 5]),
      {
        1: [2, 6],
        6: s,
        12: 15,
        13: n,
        14: a
      },
      {
        6: s,
        9: 16,
        12: 11,
        13: n,
        14: a
      },
      {
        6: f,
        7: u,
        10: 17,
        11: g
      },
      e(p, [2, 18], { 14: [1, 21] }),
      e(p, [2, 16]),
      e(p, [2, 17]),
      {
        6: f,
        7: u,
        10: 22,
        11: g
      },
      {
        1: [2, 7],
        6: s,
        12: 15,
        13: n,
        14: a
      },
      e(w, [2, 14], {
        7: k,
        11: E
      }),
      e(b, [2, 8]),
      e(b, [2, 9]),
      e(b, [2, 10]),
      e(p, [2, 15]),
      e(w, [2, 13], {
        7: k,
        11: E
      }),
      e(b, [2, 11]),
      e(b, [2, 12])
    ],
    defaultActions: {
      2: [2, 1],
      6: [2, 2]
    },
    parseError: /* @__PURE__ */ r(function(t, d) {
      if (d.recoverable) this.trace(t);
      else {
        var i = new Error(t);
        throw i.hash = d, i;
      }
    }, "parseError"),
    parse: /* @__PURE__ */ r(function(t) {
      var d = this, i = [0], h = [], o = [null], l = [], B = this.table, _ = "", x = 0, S = 0, L = 0, $ = 2, A = 1, P = l.slice.call(arguments, 1), m = Object.create(this.lexer), v = { yy: {} };
      for (var T in this.yy) Object.prototype.hasOwnProperty.call(this.yy, T) && (v.yy[T] = this.yy[T]);
      m.setInput(t, v.yy), v.yy.lexer = m, v.yy.parser = this, typeof m.yylloc > "u" && (m.yylloc = {});
      var R = m.yylloc;
      l.push(R);
      var q = m.options && m.options.ranges;
      typeof v.yy.parseError == "function" ? this.parseError = v.yy.parseError : this.parseError = Object.getPrototypeOf(this).parseError;
      function H(D) {
        i.length = i.length - 2 * D, o.length = o.length - D, l.length = l.length - D;
      }
      r(H, "popStack");
      function tt() {
        var D = h.pop() || m.lex() || A;
        return typeof D != "number" && (D instanceof Array && (h = D, D = h.pop()), D = d.symbols_[D] || D), D;
      }
      r(tt, "lex");
      for (var C, J, F, j, V, O = {}, N, z, et, U; ; ) {
        if (F = i[i.length - 1], this.defaultActions[F] ? j = this.defaultActions[F] : ((C === null || typeof C > "u") && (C = tt()), j = B[F] && B[F][C]), typeof j > "u" || !j.length || !j[0]) {
          var X = "";
          U = [];
          for (N in B[F]) this.terminals_[N] && N > $ && U.push("'" + this.terminals_[N] + "'");
          m.showPosition ? X = "Parse error on line " + (x + 1) + `:
` + m.showPosition() + `
Expecting ` + U.join(", ") + ", got '" + (this.terminals_[C] || C) + "'" : X = "Parse error on line " + (x + 1) + ": Unexpected " + (C == A ? "end of input" : "'" + (this.terminals_[C] || C) + "'"), this.parseError(X, {
            text: m.match,
            token: this.terminals_[C] || C,
            line: m.yylineno,
            loc: R,
            expected: U
          });
        }
        if (j[0] instanceof Array && j.length > 1) throw new Error("Parse Error: multiple actions possible at state: " + F + ", token: " + C);
        switch (j[0]) {
          case 1:
            i.push(C), o.push(m.yytext), l.push(m.yylloc), i.push(j[1]), C = null, J ? (C = J, J = null) : (S = m.yyleng, _ = m.yytext, x = m.yylineno, R = m.yylloc, L > 0);
            break;
          case 2:
            if (z = this.productions_[j[1]][1], O.$ = o[o.length - z], O._$ = {
              first_line: l[l.length - (z || 1)].first_line,
              last_line: l[l.length - 1].last_line,
              first_column: l[l.length - (z || 1)].first_column,
              last_column: l[l.length - 1].last_column
            }, q && (O._$.range = [l[l.length - (z || 1)].range[0], l[l.length - 1].range[1]]), V = this.performAction.apply(O, [
              _,
              S,
              x,
              v.yy,
              j[1],
              o,
              l
            ].concat(P)), typeof V < "u") return V;
            z && (i = i.slice(0, -1 * z * 2), o = o.slice(0, -1 * z), l = l.slice(0, -1 * z)), i.push(this.productions_[j[1]][0]), o.push(O.$), l.push(O._$), et = B[i[i.length - 2]][i[i.length - 1]], i.push(et);
            break;
          case 3:
            return !0;
        }
      }
      return !0;
    }, "parse")
  };
  M.lexer = /* @__PURE__ */ (function() {
    return {
      EOF: 1,
      parseError: /* @__PURE__ */ r(function(t, d) {
        if (this.yy.parser) this.yy.parser.parseError(t, d);
        else throw new Error(t);
      }, "parseError"),
      setInput: /* @__PURE__ */ r(function(t, d) {
        return this.yy = d || this.yy || {}, this._input = t, this._more = this._backtrack = this.done = !1, this.yylineno = this.yyleng = 0, this.yytext = this.matched = this.match = "", this.conditionStack = ["INITIAL"], this.yylloc = {
          first_line: 1,
          first_column: 0,
          last_line: 1,
          last_column: 0
        }, this.options.ranges && (this.yylloc.range = [0, 0]), this.offset = 0, this;
      }, "setInput"),
      input: /* @__PURE__ */ r(function() {
        var t = this._input[0];
        return this.yytext += t, this.yyleng++, this.offset++, this.match += t, this.matched += t, t.match(/(?:\r\n?|\n).*/g) ? (this.yylineno++, this.yylloc.last_line++) : this.yylloc.last_column++, this.options.ranges && this.yylloc.range[1]++, this._input = this._input.slice(1), t;
      }, "input"),
      unput: /* @__PURE__ */ r(function(t) {
        var d = t.length, i = t.split(/(?:\r\n?|\n)/g);
        this._input = t + this._input, this.yytext = this.yytext.substr(0, this.yytext.length - d), this.offset -= d;
        var h = this.match.split(/(?:\r\n?|\n)/g);
        this.match = this.match.substr(0, this.match.length - 1), this.matched = this.matched.substr(0, this.matched.length - 1), i.length - 1 && (this.yylineno -= i.length - 1);
        var o = this.yylloc.range;
        return this.yylloc = {
          first_line: this.yylloc.first_line,
          last_line: this.yylineno + 1,
          first_column: this.yylloc.first_column,
          last_column: i ? (i.length === h.length ? this.yylloc.first_column : 0) + h[h.length - i.length].length - i[0].length : this.yylloc.first_column - d
        }, this.options.ranges && (this.yylloc.range = [o[0], o[0] + this.yyleng - d]), this.yyleng = this.yytext.length, this;
      }, "unput"),
      more: /* @__PURE__ */ r(function() {
        return this._more = !0, this;
      }, "more"),
      reject: /* @__PURE__ */ r(function() {
        if (this.options.backtrack_lexer) this._backtrack = !0;
        else return this.parseError("Lexical error on line " + (this.yylineno + 1) + `. You can only invoke reject() in the lexer when the lexer is of the backtracking persuasion (options.backtrack_lexer = true).
` + this.showPosition(), {
          text: "",
          token: null,
          line: this.yylineno
        });
        return this;
      }, "reject"),
      less: /* @__PURE__ */ r(function(t) {
        this.unput(this.match.slice(t));
      }, "less"),
      pastInput: /* @__PURE__ */ r(function() {
        var t = this.matched.substr(0, this.matched.length - this.match.length);
        return (t.length > 20 ? "..." : "") + t.substr(-20).replace(/\n/g, "");
      }, "pastInput"),
      upcomingInput: /* @__PURE__ */ r(function() {
        var t = this.match;
        return t.length < 20 && (t += this._input.substr(0, 20 - t.length)), (t.substr(0, 20) + (t.length > 20 ? "..." : "")).replace(/\n/g, "");
      }, "upcomingInput"),
      showPosition: /* @__PURE__ */ r(function() {
        var t = this.pastInput(), d = new Array(t.length + 1).join("-");
        return t + this.upcomingInput() + `
` + d + "^";
      }, "showPosition"),
      test_match: /* @__PURE__ */ r(function(t, d) {
        var i, h, o;
        if (this.options.backtrack_lexer && (o = {
          yylineno: this.yylineno,
          yylloc: {
            first_line: this.yylloc.first_line,
            last_line: this.last_line,
            first_column: this.yylloc.first_column,
            last_column: this.yylloc.last_column
          },
          yytext: this.yytext,
          match: this.match,
          matches: this.matches,
          matched: this.matched,
          yyleng: this.yyleng,
          offset: this.offset,
          _more: this._more,
          _input: this._input,
          yy: this.yy,
          conditionStack: this.conditionStack.slice(0),
          done: this.done
        }, this.options.ranges && (o.yylloc.range = this.yylloc.range.slice(0))), h = t[0].match(/(?:\r\n?|\n).*/g), h && (this.yylineno += h.length), this.yylloc = {
          first_line: this.yylloc.last_line,
          last_line: this.yylineno + 1,
          first_column: this.yylloc.last_column,
          last_column: h ? h[h.length - 1].length - h[h.length - 1].match(/\r?\n?/)[0].length : this.yylloc.last_column + t[0].length
        }, this.yytext += t[0], this.match += t[0], this.matches = t, this.yyleng = this.yytext.length, this.options.ranges && (this.yylloc.range = [this.offset, this.offset += this.yyleng]), this._more = !1, this._backtrack = !1, this._input = this._input.slice(t[0].length), this.matched += t[0], i = this.performAction.call(this, this.yy, this, d, this.conditionStack[this.conditionStack.length - 1]), this.done && this._input && (this.done = !1), i) return i;
        if (this._backtrack) {
          for (var l in o) this[l] = o[l];
          return !1;
        }
        return !1;
      }, "test_match"),
      next: /* @__PURE__ */ r(function() {
        if (this.done) return this.EOF;
        this._input || (this.done = !0);
        var t, d, i, h;
        this._more || (this.yytext = "", this.match = "");
        for (var o = this._currentRules(), l = 0; l < o.length; l++)
          if (i = this._input.match(this.rules[o[l]]), i && (!d || i[0].length > d[0].length)) {
            if (d = i, h = l, this.options.backtrack_lexer) {
              if (t = this.test_match(i, o[l]), t !== !1) return t;
              if (this._backtrack) {
                d = !1;
                continue;
              } else return !1;
            } else if (!this.options.flex) break;
          }
        return d ? (t = this.test_match(d, o[h]), t !== !1 ? t : !1) : this._input === "" ? this.EOF : this.parseError("Lexical error on line " + (this.yylineno + 1) + `. Unrecognized text.
` + this.showPosition(), {
          text: "",
          token: null,
          line: this.yylineno
        });
      }, "next"),
      lex: /* @__PURE__ */ r(function() {
        var t = this.next();
        return t || this.lex();
      }, "lex"),
      begin: /* @__PURE__ */ r(function(t) {
        this.conditionStack.push(t);
      }, "begin"),
      popState: /* @__PURE__ */ r(function() {
        return this.conditionStack.length - 1 > 0 ? this.conditionStack.pop() : this.conditionStack[0];
      }, "popState"),
      _currentRules: /* @__PURE__ */ r(function() {
        return this.conditionStack.length && this.conditionStack[this.conditionStack.length - 1] ? this.conditions[this.conditionStack[this.conditionStack.length - 1]].rules : this.conditions.INITIAL.rules;
      }, "_currentRules"),
      topState: /* @__PURE__ */ r(function(t) {
        return t = this.conditionStack.length - 1 - Math.abs(t || 0), t >= 0 ? this.conditionStack[t] : "INITIAL";
      }, "topState"),
      pushState: /* @__PURE__ */ r(function(t) {
        this.begin(t);
      }, "pushState"),
      stateStackSize: /* @__PURE__ */ r(function() {
        return this.conditionStack.length;
      }, "stateStackSize"),
      options: { "case-insensitive": !0 },
      performAction: /* @__PURE__ */ r(function(t, d, i, h) {
        switch (i) {
          case 0:
            return 6;
          case 1:
            return 8;
          case 2:
            return 8;
          case 3:
            return 6;
          case 4:
            return 7;
          case 5:
            return 13;
          case 6:
            return 14;
          case 7:
            return 11;
        }
      }, "anonymous"),
      rules: [
        /^(?:\s*%%.*)/i,
        /^(?:ishikawa-beta\b)/i,
        /^(?:ishikawa\b)/i,
        /^(?:[\s]+[\n])/i,
        /^(?:[\n]+)/i,
        /^(?:[\s]+)/i,
        /^(?:[^\n]+)/i,
        /^(?:$)/i
      ],
      conditions: { INITIAL: {
        rules: [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7
        ],
        inclusive: !0
      } }
    };
  })();
  function I() {
    this.yy = {};
  }
  return r(I, "Parser"), I.prototype = M, M.Parser = I, new I();
})();
G.parser = G;
var _t = G, vt = (Z = class {
  constructor() {
    this.stack = [], this.clear = this.clear.bind(this), this.addNode = this.addNode.bind(this), this.getRoot = this.getRoot.bind(this);
  }
  clear() {
    this.root = void 0, this.stack = [], this.baseLevel = void 0, pt();
  }
  getRoot() {
    return this.root;
  }
  addNode(e, y) {
    const s = gt.sanitizeText(y, lt());
    if (!this.root) {
      this.root = {
        text: s,
        children: []
      }, this.stack = [{
        level: 0,
        node: this.root
      }], it(s);
      return;
    }
    this.baseLevel ?? (this.baseLevel = e);
    let n = e - this.baseLevel + 1;
    for (n <= 0 && (n = 1); this.stack.length > 1 && this.stack[this.stack.length - 1].level >= n; ) this.stack.pop();
    const a = this.stack[this.stack.length - 1].node, c = {
      text: s,
      children: []
    };
    a.children.push(c), this.stack.push({
      level: n,
      node: c
    });
  }
  getAccTitle() {
    return ft();
  }
  setAccTitle(e) {
    kt(e);
  }
  getAccDescription() {
    return mt();
  }
  setAccDescription(e) {
    wt(e);
  }
  getDiagramTitle() {
    return xt();
  }
  setDiagramTitle(e) {
    it(e);
  }
}, r(Z, "IshikawaDB"), Z), St = 14, W = 250, $t = 30, Et = 60, It = 5, ot = 82 * Math.PI / 180, st = Math.cos(ot), nt = Math.sin(ot), at = /* @__PURE__ */ r((e, y, s) => {
  const n = e.node().getBBox(), a = n.width + y * 2, c = n.height + y * 2;
  bt(e, c, a, s), e.attr("viewBox", `${n.x - y} ${n.y - y} ${a} ${c}`);
}, "applyPaddedViewBox"), At = /* @__PURE__ */ r((e, y, s, n) => {
  const a = n.db.getRoot();
  if (!a) return;
  const c = lt(), { look: f, handDrawnSeed: u, themeVariables: g } = c, p = ut(c.fontSize)[0] ?? St, w = f === "handDrawn", k = a.children ?? [], E = c.ishikawa?.diagramPadding ?? 20, b = c.ishikawa?.useMaxWidth ?? !1, M = yt(y), I = M.append("g").attr("class", "ishikawa"), t = w ? dt.svg(M.node()) : void 0, d = t ? {
    roughSvg: t,
    seed: u ?? 0,
    lineColor: g?.lineColor ?? "#333",
    fillColor: g?.mainBkg ?? "#fff"
  } : void 0, i = `ishikawa-arrow-${y}`;
  w || I.append("defs").append("marker").attr("id", i).attr("viewBox", "0 0 10 10").attr("refX", 0).attr("refY", 5).attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto").append("path").attr("d", "M 10 0 L 0 5 L 10 10 Z").attr("class", "ishikawa-arrow");
  let h = 0, o = W;
  const l = w ? void 0 : Y(I, h, o, h, o, "ishikawa-spine");
  if (Ct(I, h, o, a.text, p, d), !k.length) {
    w && Y(I, h, o, h, o, "ishikawa-spine", d), at(M, E, b);
    return;
  }
  h -= 20;
  const B = k.filter((v, T) => T % 2 === 0), _ = k.filter((v, T) => T % 2 === 1), x = rt(B), S = rt(_), L = x.total + S.total;
  let $ = W, A = W;
  if (L > 0) {
    const v = W * 2, T = W * 0.3;
    $ = Math.max(T, v * (x.total / L)), A = Math.max(T, v * (S.total / L));
  }
  const P = p * 2;
  $ = Math.max($, x.max * P), A = Math.max(A, S.max * P), o = Math.max($, W), l && l.attr("y1", o).attr("y2", o), I.select(".ishikawa-head-group").attr("transform", `translate(0,${o})`);
  const m = Math.ceil(k.length / 2);
  for (let v = 0; v < m; v++) {
    const T = I.append("g").attr("class", "ishikawa-pair");
    for (const [R, q, H] of [[
      k[v * 2],
      -1,
      $
    ], [
      k[v * 2 + 1],
      1,
      A
    ]]) R && Tt(T, R, h, o, q, H, p, d);
    h = T.selectAll("text").nodes().reduce((R, q) => Math.min(R, q.getBBox().x), 1 / 0);
  }
  if (w) Y(I, h, o, 0, o, "ishikawa-spine", d);
  else {
    l.attr("x1", h);
    const v = `url(#${i})`;
    I.selectAll("line.ishikawa-branch, line.ishikawa-sub-branch").attr("marker-start", v);
  }
  at(M, E, b);
}, "draw"), rt = /* @__PURE__ */ r((e) => {
  const y = /* @__PURE__ */ r((s) => s.children.reduce((n, a) => n + 1 + y(a), 0), "countDescendants");
  return e.reduce((s, n) => {
    const a = y(n);
    return s.total += a, s.max = Math.max(s.max, a), s;
  }, {
    total: 0,
    max: 0
  });
}, "sideStats"), Ct = /* @__PURE__ */ r((e, y, s, n, a, c) => {
  const f = Math.max(6, Math.floor(110 / (a * 0.6))), u = e.append("g").attr("class", "ishikawa-head-group").attr("transform", `translate(${y},${s})`), g = Q(u, ct(n, f), 0, 0, "ishikawa-head-label", "start", a), p = g.node().getBBox(), w = Math.max(60, p.width + 6), k = Math.max(40, p.height * 2 + 40), E = `M 0 ${-k / 2} L 0 ${k / 2} Q ${w * 2.4} 0 0 ${-k / 2} Z`;
  if (c) {
    const b = c.roughSvg.path(E, {
      roughness: 1.5,
      seed: c.seed,
      fill: c.fillColor,
      fillStyle: "hachure",
      fillWeight: 2.5,
      hachureGap: 5,
      stroke: c.lineColor,
      strokeWidth: 2
    });
    u.insert(() => b, ":first-child").attr("class", "ishikawa-head");
  } else u.insert("path", ":first-child").attr("class", "ishikawa-head").attr("d", E);
  g.attr("transform", `translate(${(w - p.width) / 2 - p.x + 3},${-p.y - p.height / 2})`);
}, "drawHead"), Mt = /* @__PURE__ */ r((e, y) => {
  const s = [], n = [], a = /* @__PURE__ */ r((c, f, u) => {
    const g = y === -1 ? [...c].reverse() : c;
    for (const p of g) {
      const w = s.length, k = p.children ?? [];
      s.push({
        depth: u,
        text: ct(p.text, 15),
        parentIndex: f,
        childCount: k.length
      }), u % 2 === 0 ? (n.push(w), k.length && a(k, w, u + 1)) : (k.length && a(k, w, u + 1), n.push(w));
    }
  }, "walk");
  return a(e, -1, 2), {
    entries: s,
    yOrder: n
  };
}, "flattenTree"), Pt = /* @__PURE__ */ r((e, y, s, n, a, c, f) => {
  const u = e.append("g").attr("class", "ishikawa-label-group"), g = Q(u, y, s, n + 11 * a, "ishikawa-label cause", "middle", c).node().getBBox();
  if (f) {
    const p = f.roughSvg.rectangle(g.x - 20, g.y - 2, g.width + 40, g.height + 4, {
      roughness: 1.5,
      seed: f.seed,
      fill: f.fillColor,
      fillStyle: "hachure",
      fillWeight: 2.5,
      hachureGap: 5,
      stroke: f.lineColor,
      strokeWidth: 2
    });
    u.insert(() => p, ":first-child").attr("class", "ishikawa-label-box");
  } else u.insert("rect", ":first-child").attr("class", "ishikawa-label-box").attr("x", g.x - 20).attr("y", g.y - 2).attr("width", g.width + 40).attr("height", g.height + 4);
}, "drawCauseLabel"), K = /* @__PURE__ */ r((e, y, s, n, a, c) => {
  const f = Math.sqrt(n * n + a * a);
  if (f === 0) return;
  const u = n / f, g = a / f, p = 6, w = -g * p, k = u * p, E = y, b = s, M = `M ${E} ${b} L ${E - u * p * 2 + w} ${b - g * p * 2 + k} L ${E - u * p * 2 - w} ${b - g * p * 2 - k} Z`, I = c.roughSvg.path(M, {
    roughness: 1,
    seed: c.seed,
    fill: c.lineColor,
    fillStyle: "solid",
    stroke: c.lineColor,
    strokeWidth: 1
  });
  e.append(() => I);
}, "drawArrowMarker"), Tt = /* @__PURE__ */ r((e, y, s, n, a, c, f, u) => {
  const g = y.children ?? [], p = c * (g.length ? 1 : 0.2), w = -st * p, k = nt * p * a, E = s + w, b = n + k;
  if (Y(e, s, n, E, b, "ishikawa-branch", u), u && K(e, s, n, s - E, n - b, u), Pt(e, y.text, E, b, a, f, u), !g.length) return;
  const { entries: M, yOrder: I } = Mt(g, a), t = M.length, d = new Array(t);
  for (const [B, _] of I.entries()) d[_] = n + k * ((B + 1) / (t + 1));
  const i = /* @__PURE__ */ new Map();
  i.set(-1, {
    x0: s,
    y0: n,
    x1: E,
    y1: b,
    childCount: g.length,
    childrenDrawn: 0
  });
  const h = -st, o = nt * a, l = a < 0 ? "ishikawa-label up" : "ishikawa-label down";
  for (const [B, _] of M.entries()) {
    const x = d[B], S = i.get(_.parentIndex), L = e.append("g").attr("class", "ishikawa-sub-group");
    let $ = 0, A = 0, P = 0;
    if (_.depth % 2 === 0) {
      const m = S.y1 - S.y0;
      $ = ht(S.x0, S.x1, m ? (x - S.y0) / m : 0.5), A = x, P = $ - (_.childCount > 0 ? Et + _.childCount * It : $t), Y(L, $, x, P, x, "ishikawa-sub-branch", u), u && K(L, $, x, 1, 0, u), Q(L, _.text, P, x, "ishikawa-label align", "end", f);
    } else {
      const m = S.childrenDrawn++;
      $ = ht(S.x0, S.x1, (S.childCount - m) / (S.childCount + 1)), A = S.y0, P = $ + h * ((x - A) / o), Y(L, $, A, P, x, "ishikawa-sub-branch", u), u && K(L, $, A, $ - P, A - x, u), Q(L, _.text, P, x, l, "end", f);
    }
    _.childCount > 0 && i.set(B, {
      x0: $,
      y0: A,
      x1: P,
      y1: x,
      childCount: _.childCount,
      childrenDrawn: 0
    });
  }
}, "drawBranch"), Bt = /* @__PURE__ */ r((e) => e.split(/<br\s*\/?>|\n/), "splitLines"), ct = /* @__PURE__ */ r((e, y) => {
  if (e.length <= y) return e;
  const s = [];
  for (const n of e.split(/\s+/)) {
    const a = s.length - 1;
    a >= 0 && s[a].length + 1 + n.length <= y ? s[a] += " " + n : s.push(n);
  }
  return s.join(`
`);
}, "wrapText"), Q = /* @__PURE__ */ r((e, y, s, n, a, c, f) => {
  const u = Bt(y), g = f * 1.05, p = e.append("text").attr("class", a).attr("text-anchor", c).attr("x", s).attr("y", n - (u.length - 1) * g / 2);
  for (const [w, k] of u.entries()) p.append("tspan").attr("x", s).attr("dy", w === 0 ? 0 : g).text(k);
  return p;
}, "drawMultilineText"), ht = /* @__PURE__ */ r((e, y, s) => e + (y - e) * s, "lerp"), Y = /* @__PURE__ */ r((e, y, s, n, a, c, f) => {
  if (f) {
    const u = f.roughSvg.line(y, s, n, a, {
      roughness: 1.5,
      seed: f.seed,
      stroke: f.lineColor,
      strokeWidth: 2
    });
    e.append(() => u).attr("class", c);
    return;
  }
  return e.append("line").attr("class", c).attr("x1", y).attr("y1", s).attr("x2", n).attr("y2", a);
}, "drawLine"), jt = {
  parser: _t,
  get db() {
    return new vt();
  },
  renderer: { draw: At },
  styles: /* @__PURE__ */ r((e) => `
.ishikawa .ishikawa-spine,
.ishikawa .ishikawa-branch,
.ishikawa .ishikawa-sub-branch {
  stroke: ${e.lineColor};
  stroke-width: 2;
  fill: none;
}

.ishikawa .ishikawa-sub-branch {
  stroke-width: 1;
}

.ishikawa .ishikawa-arrow {
  fill: ${e.lineColor};
}

.ishikawa .ishikawa-head {
  fill: ${e.mainBkg};
  stroke: ${e.lineColor};
  stroke-width: 2;
}

.ishikawa .ishikawa-label-box {
  fill: ${e.mainBkg};
  stroke: ${e.lineColor};
  stroke-width: 2;
}

.ishikawa text {
  font-family: ${e.fontFamily};
  font-size: ${e.fontSize};
  fill: ${e.textColor};
}

.ishikawa .ishikawa-head-label {
  font-weight: 600;
  text-anchor: middle;
  dominant-baseline: middle;
  font-size: 14px;
}

.ishikawa .ishikawa-label {
  text-anchor: end;
}

.ishikawa .ishikawa-label.cause {
  text-anchor: middle;
  dominant-baseline: middle;
}

.ishikawa .ishikawa-label.align {
  text-anchor: end;
  dominant-baseline: middle;
}

.ishikawa .ishikawa-label.up {
  dominant-baseline: baseline;
}

.ishikawa .ishikawa-label.down {
  dominant-baseline: hanging;
}
`, "getStyles")
};
export {
  jt as diagram
};
