import { b as Se, B as ke, F as ae, S as Pe, k as Fe, T as Ce, n as r, u as Et, R as yt, g as Pt, a as Le, v as ve, J as D, H as Ee, ap as De } from "./engine-Cqwba5Lg.js";
import { f as ie } from "./linear-C3v5RQBr-CTGWCL-c.js";
var Ft, Ct, Lt = (function() {
  var t = /* @__PURE__ */ r(function(a, m, d, h) {
    for (d = d || {}, h = a.length; h--; d[a[h]] = m) ;
    return d;
  }, "o"), l = [1, 3], y = [1, 4], x = [1, 5], o = [1, 6], u = [1, 7], A = [
    1,
    4,
    5,
    10,
    12,
    13,
    14,
    15,
    18,
    25,
    35,
    37,
    39,
    41,
    42,
    48,
    50,
    51,
    52,
    53,
    54,
    55,
    56,
    57,
    60,
    61,
    63,
    64,
    65,
    66,
    67
  ], c = [
    1,
    4,
    5,
    10,
    12,
    13,
    14,
    15,
    18,
    25,
    28,
    35,
    37,
    39,
    41,
    42,
    48,
    50,
    51,
    52,
    53,
    54,
    55,
    56,
    57,
    60,
    61,
    63,
    64,
    65,
    66,
    67
  ], s = [
    55,
    56,
    57
  ], I = [2, 36], T = [1, 37], q = [1, 36], g = [1, 38], p = [1, 35], f = [1, 43], b = [1, 41], S = [1, 45], ht = [1, 14], ct = [1, 23], dt = [1, 18], rt = [1, 19], ot = [1, 20], i = [1, 21], Dt = [1, 22], zt = [1, 24], It = [1, 25], Nt = [1, 26], Bt = [1, 27], Rt = [1, 28], $t = [1, 29], W = [1, 32], O = [1, 33], k = [1, 34], P = [1, 39], F = [1, 40], C = [1, 42], L = [1, 44], H = [1, 63], X = [1, 62], v = [
    4,
    5,
    8,
    10,
    12,
    13,
    14,
    15,
    18,
    44,
    47,
    49,
    55,
    56,
    57,
    63,
    64,
    65,
    66,
    67
  ], wt = [1, 66], Ut = [1, 67], Wt = [1, 68], Ot = [1, 69], Qt = [1, 70], Ht = [1, 71], Xt = [1, 72], Mt = [1, 73], Yt = [1, 74], jt = [1, 75], Kt = [1, 76], Jt = [1, 77], R = [
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12,
    13,
    14,
    15,
    18
  ], K = [1, 91], J = [1, 92], V = [1, 93], Z = [1, 100], G = [1, 94], tt = [1, 97], et = [1, 95], it = [1, 96], at = [1, 98], nt = [1, 99], qt = [1, 103], Vt = [
    10,
    55,
    56,
    57
  ], $ = [
    4,
    5,
    6,
    8,
    10,
    11,
    13,
    17,
    18,
    19,
    20,
    55,
    56,
    57
  ], mt = {
    trace: /* @__PURE__ */ r(function() {
    }, "trace"),
    yy: {},
    symbols_: {
      error: 2,
      idStringToken: 3,
      ALPHA: 4,
      NUM: 5,
      NODE_STRING: 6,
      DOWN: 7,
      MINUS: 8,
      DEFAULT: 9,
      COMMA: 10,
      COLON: 11,
      AMP: 12,
      BRKT: 13,
      MULT: 14,
      UNICODE_TEXT: 15,
      styleComponent: 16,
      UNIT: 17,
      SPACE: 18,
      STYLE: 19,
      PCT: 20,
      idString: 21,
      style: 22,
      stylesOpt: 23,
      classDefStatement: 24,
      CLASSDEF: 25,
      start: 26,
      eol: 27,
      QUADRANT: 28,
      document: 29,
      line: 30,
      statement: 31,
      axisDetails: 32,
      quadrantDetails: 33,
      points: 34,
      title: 35,
      title_value: 36,
      acc_title: 37,
      acc_title_value: 38,
      acc_descr: 39,
      acc_descr_value: 40,
      acc_descr_multiline_value: 41,
      section: 42,
      text: 43,
      point_start: 44,
      point_x: 45,
      point_y: 46,
      class_name: 47,
      "X-AXIS": 48,
      "AXIS-TEXT-DELIMITER": 49,
      "Y-AXIS": 50,
      QUADRANT_1: 51,
      QUADRANT_2: 52,
      QUADRANT_3: 53,
      QUADRANT_4: 54,
      NEWLINE: 55,
      SEMI: 56,
      EOF: 57,
      alphaNumToken: 58,
      textNoTagsToken: 59,
      STR: 60,
      MD_STR: 61,
      alphaNum: 62,
      PUNCTUATION: 63,
      PLUS: 64,
      EQUALS: 65,
      DOT: 66,
      UNDERSCORE: 67,
      $accept: 0,
      $end: 1
    },
    terminals_: {
      2: "error",
      4: "ALPHA",
      5: "NUM",
      6: "NODE_STRING",
      7: "DOWN",
      8: "MINUS",
      9: "DEFAULT",
      10: "COMMA",
      11: "COLON",
      12: "AMP",
      13: "BRKT",
      14: "MULT",
      15: "UNICODE_TEXT",
      17: "UNIT",
      18: "SPACE",
      19: "STYLE",
      20: "PCT",
      25: "CLASSDEF",
      28: "QUADRANT",
      35: "title",
      36: "title_value",
      37: "acc_title",
      38: "acc_title_value",
      39: "acc_descr",
      40: "acc_descr_value",
      41: "acc_descr_multiline_value",
      42: "section",
      44: "point_start",
      45: "point_x",
      46: "point_y",
      47: "class_name",
      48: "X-AXIS",
      49: "AXIS-TEXT-DELIMITER",
      50: "Y-AXIS",
      51: "QUADRANT_1",
      52: "QUADRANT_2",
      53: "QUADRANT_3",
      54: "QUADRANT_4",
      55: "NEWLINE",
      56: "SEMI",
      57: "EOF",
      60: "STR",
      61: "MD_STR",
      63: "PUNCTUATION",
      64: "PLUS",
      65: "EQUALS",
      66: "DOT",
      67: "UNDERSCORE"
    },
    productions_: [
      0,
      [3, 1],
      [3, 1],
      [3, 1],
      [3, 1],
      [3, 1],
      [3, 1],
      [3, 1],
      [3, 1],
      [3, 1],
      [3, 1],
      [3, 1],
      [3, 1],
      [16, 1],
      [16, 1],
      [16, 1],
      [16, 1],
      [16, 1],
      [16, 1],
      [16, 1],
      [16, 1],
      [16, 1],
      [16, 1],
      [21, 1],
      [21, 2],
      [22, 1],
      [22, 2],
      [23, 1],
      [23, 3],
      [24, 5],
      [26, 2],
      [26, 2],
      [26, 2],
      [29, 0],
      [29, 2],
      [30, 2],
      [31, 0],
      [31, 1],
      [31, 2],
      [31, 1],
      [31, 1],
      [31, 1],
      [31, 2],
      [31, 2],
      [31, 2],
      [31, 1],
      [31, 1],
      [34, 4],
      [34, 5],
      [34, 5],
      [34, 6],
      [32, 4],
      [32, 3],
      [32, 2],
      [32, 4],
      [32, 3],
      [32, 2],
      [33, 2],
      [33, 2],
      [33, 2],
      [33, 2],
      [27, 1],
      [27, 1],
      [27, 1],
      [43, 1],
      [43, 2],
      [43, 1],
      [43, 1],
      [62, 1],
      [62, 2],
      [58, 1],
      [58, 1],
      [58, 1],
      [58, 1],
      [58, 1],
      [58, 1],
      [58, 1],
      [58, 1],
      [58, 1],
      [58, 1],
      [58, 1],
      [58, 1],
      [59, 1],
      [59, 1],
      [59, 1]
    ],
    performAction: /* @__PURE__ */ r(function(a, m, d, h, _, e, lt) {
      var n = e.length - 1;
      switch (_) {
        case 23:
          this.$ = e[n];
          break;
        case 24:
          this.$ = e[n - 1] + "" + e[n];
          break;
        case 26:
          this.$ = e[n - 1] + e[n];
          break;
        case 27:
          this.$ = [e[n].trim()];
          break;
        case 28:
          e[n - 2].push(e[n].trim()), this.$ = e[n - 2];
          break;
        case 29:
          this.$ = e[n - 4], h.addClass(e[n - 2], e[n]);
          break;
        case 37:
          this.$ = [];
          break;
        case 42:
          this.$ = e[n].trim(), h.setDiagramTitle(this.$);
          break;
        case 43:
          this.$ = e[n].trim(), h.setAccTitle(this.$);
          break;
        case 44:
        case 45:
          this.$ = e[n].trim(), h.setAccDescription(this.$);
          break;
        case 46:
          h.addSection(e[n].substr(8)), this.$ = e[n].substr(8);
          break;
        case 47:
          h.addPoint(e[n - 3], "", e[n - 1], e[n], []);
          break;
        case 48:
          h.addPoint(e[n - 4], e[n - 3], e[n - 1], e[n], []);
          break;
        case 49:
          h.addPoint(e[n - 4], "", e[n - 2], e[n - 1], e[n]);
          break;
        case 50:
          h.addPoint(e[n - 5], e[n - 4], e[n - 2], e[n - 1], e[n]);
          break;
        case 51:
          h.setXAxisLeftText(e[n - 2]), h.setXAxisRightText(e[n]);
          break;
        case 52:
          e[n - 1].text += " ⟶ ", h.setXAxisLeftText(e[n - 1]);
          break;
        case 53:
          h.setXAxisLeftText(e[n]);
          break;
        case 54:
          h.setYAxisBottomText(e[n - 2]), h.setYAxisTopText(e[n]);
          break;
        case 55:
          e[n - 1].text += " ⟶ ", h.setYAxisBottomText(e[n - 1]);
          break;
        case 56:
          h.setYAxisBottomText(e[n]);
          break;
        case 57:
          h.setQuadrant1Text(e[n]);
          break;
        case 58:
          h.setQuadrant2Text(e[n]);
          break;
        case 59:
          h.setQuadrant3Text(e[n]);
          break;
        case 60:
          h.setQuadrant4Text(e[n]);
          break;
        case 64:
          this.$ = {
            text: e[n],
            type: "text"
          };
          break;
        case 65:
          this.$ = {
            text: e[n - 1].text + "" + e[n],
            type: e[n - 1].type
          };
          break;
        case 66:
          this.$ = {
            text: e[n],
            type: "text"
          };
          break;
        case 67:
          this.$ = {
            text: e[n],
            type: "markdown"
          };
          break;
        case 68:
          this.$ = e[n];
          break;
        case 69:
          this.$ = e[n - 1] + "" + e[n];
      }
    }, "anonymous"),
    table: [
      {
        18: l,
        26: 1,
        27: 2,
        28: y,
        55: x,
        56: o,
        57: u
      },
      { 1: [3] },
      {
        18: l,
        26: 8,
        27: 2,
        28: y,
        55: x,
        56: o,
        57: u
      },
      {
        18: l,
        26: 9,
        27: 2,
        28: y,
        55: x,
        56: o,
        57: u
      },
      t(A, [2, 33], { 29: 10 }),
      t(c, [2, 61]),
      t(c, [2, 62]),
      t(c, [2, 63]),
      { 1: [2, 30] },
      { 1: [2, 31] },
      t(s, I, {
        30: 11,
        31: 12,
        24: 13,
        32: 15,
        33: 16,
        34: 17,
        43: 30,
        58: 31,
        1: [2, 32],
        4: T,
        5: q,
        10: g,
        12: p,
        13: f,
        14: b,
        15: S,
        18: ht,
        25: ct,
        35: dt,
        37: rt,
        39: ot,
        41: i,
        42: Dt,
        48: zt,
        50: It,
        51: Nt,
        52: Bt,
        53: Rt,
        54: $t,
        60: W,
        61: O,
        63: k,
        64: P,
        65: F,
        66: C,
        67: L
      }),
      t(A, [2, 34]),
      {
        27: 46,
        55: x,
        56: o,
        57: u
      },
      t(s, [2, 37]),
      t(s, I, {
        24: 13,
        32: 15,
        33: 16,
        34: 17,
        43: 30,
        58: 31,
        31: 47,
        4: T,
        5: q,
        10: g,
        12: p,
        13: f,
        14: b,
        15: S,
        18: ht,
        25: ct,
        35: dt,
        37: rt,
        39: ot,
        41: i,
        42: Dt,
        48: zt,
        50: It,
        51: Nt,
        52: Bt,
        53: Rt,
        54: $t,
        60: W,
        61: O,
        63: k,
        64: P,
        65: F,
        66: C,
        67: L
      }),
      t(s, [2, 39]),
      t(s, [2, 40]),
      t(s, [2, 41]),
      { 36: [1, 48] },
      { 38: [1, 49] },
      { 40: [1, 50] },
      t(s, [2, 45]),
      t(s, [2, 46]),
      { 18: [1, 51] },
      {
        4: T,
        5: q,
        10: g,
        12: p,
        13: f,
        14: b,
        15: S,
        43: 52,
        58: 31,
        60: W,
        61: O,
        63: k,
        64: P,
        65: F,
        66: C,
        67: L
      },
      {
        4: T,
        5: q,
        10: g,
        12: p,
        13: f,
        14: b,
        15: S,
        43: 53,
        58: 31,
        60: W,
        61: O,
        63: k,
        64: P,
        65: F,
        66: C,
        67: L
      },
      {
        4: T,
        5: q,
        10: g,
        12: p,
        13: f,
        14: b,
        15: S,
        43: 54,
        58: 31,
        60: W,
        61: O,
        63: k,
        64: P,
        65: F,
        66: C,
        67: L
      },
      {
        4: T,
        5: q,
        10: g,
        12: p,
        13: f,
        14: b,
        15: S,
        43: 55,
        58: 31,
        60: W,
        61: O,
        63: k,
        64: P,
        65: F,
        66: C,
        67: L
      },
      {
        4: T,
        5: q,
        10: g,
        12: p,
        13: f,
        14: b,
        15: S,
        43: 56,
        58: 31,
        60: W,
        61: O,
        63: k,
        64: P,
        65: F,
        66: C,
        67: L
      },
      {
        4: T,
        5: q,
        10: g,
        12: p,
        13: f,
        14: b,
        15: S,
        43: 57,
        58: 31,
        60: W,
        61: O,
        63: k,
        64: P,
        65: F,
        66: C,
        67: L
      },
      {
        4: T,
        5: q,
        8: H,
        10: g,
        12: p,
        13: f,
        14: b,
        15: S,
        18: X,
        44: [1, 58],
        47: [1, 59],
        58: 61,
        59: 60,
        63: k,
        64: P,
        65: F,
        66: C,
        67: L
      },
      t(v, [2, 64]),
      t(v, [2, 66]),
      t(v, [2, 67]),
      t(v, [2, 70]),
      t(v, [2, 71]),
      t(v, [2, 72]),
      t(v, [2, 73]),
      t(v, [2, 74]),
      t(v, [2, 75]),
      t(v, [2, 76]),
      t(v, [2, 77]),
      t(v, [2, 78]),
      t(v, [2, 79]),
      t(v, [2, 80]),
      t(v, [2, 81]),
      t(A, [2, 35]),
      t(s, [2, 38]),
      t(s, [2, 42]),
      t(s, [2, 43]),
      t(s, [2, 44]),
      {
        3: 65,
        4: wt,
        5: Ut,
        6: Wt,
        7: Ot,
        8: Qt,
        9: Ht,
        10: Xt,
        11: Mt,
        12: Yt,
        13: jt,
        14: Kt,
        15: Jt,
        21: 64
      },
      t(s, [2, 53], {
        59: 60,
        58: 61,
        4: T,
        5: q,
        8: H,
        10: g,
        12: p,
        13: f,
        14: b,
        15: S,
        18: X,
        49: [1, 78],
        63: k,
        64: P,
        65: F,
        66: C,
        67: L
      }),
      t(s, [2, 56], {
        59: 60,
        58: 61,
        4: T,
        5: q,
        8: H,
        10: g,
        12: p,
        13: f,
        14: b,
        15: S,
        18: X,
        49: [1, 79],
        63: k,
        64: P,
        65: F,
        66: C,
        67: L
      }),
      t(s, [2, 57], {
        59: 60,
        58: 61,
        4: T,
        5: q,
        8: H,
        10: g,
        12: p,
        13: f,
        14: b,
        15: S,
        18: X,
        63: k,
        64: P,
        65: F,
        66: C,
        67: L
      }),
      t(s, [2, 58], {
        59: 60,
        58: 61,
        4: T,
        5: q,
        8: H,
        10: g,
        12: p,
        13: f,
        14: b,
        15: S,
        18: X,
        63: k,
        64: P,
        65: F,
        66: C,
        67: L
      }),
      t(s, [2, 59], {
        59: 60,
        58: 61,
        4: T,
        5: q,
        8: H,
        10: g,
        12: p,
        13: f,
        14: b,
        15: S,
        18: X,
        63: k,
        64: P,
        65: F,
        66: C,
        67: L
      }),
      t(s, [2, 60], {
        59: 60,
        58: 61,
        4: T,
        5: q,
        8: H,
        10: g,
        12: p,
        13: f,
        14: b,
        15: S,
        18: X,
        63: k,
        64: P,
        65: F,
        66: C,
        67: L
      }),
      { 45: [1, 80] },
      { 44: [1, 81] },
      t(v, [2, 65]),
      t(v, [2, 82]),
      t(v, [2, 83]),
      t(v, [2, 84]),
      {
        3: 83,
        4: wt,
        5: Ut,
        6: Wt,
        7: Ot,
        8: Qt,
        9: Ht,
        10: Xt,
        11: Mt,
        12: Yt,
        13: jt,
        14: Kt,
        15: Jt,
        18: [1, 82]
      },
      t(R, [2, 23]),
      t(R, [2, 1]),
      t(R, [2, 2]),
      t(R, [2, 3]),
      t(R, [2, 4]),
      t(R, [2, 5]),
      t(R, [2, 6]),
      t(R, [2, 7]),
      t(R, [2, 8]),
      t(R, [2, 9]),
      t(R, [2, 10]),
      t(R, [2, 11]),
      t(R, [2, 12]),
      t(s, [2, 52], {
        58: 31,
        43: 84,
        4: T,
        5: q,
        10: g,
        12: p,
        13: f,
        14: b,
        15: S,
        60: W,
        61: O,
        63: k,
        64: P,
        65: F,
        66: C,
        67: L
      }),
      t(s, [2, 55], {
        58: 31,
        43: 85,
        4: T,
        5: q,
        10: g,
        12: p,
        13: f,
        14: b,
        15: S,
        60: W,
        61: O,
        63: k,
        64: P,
        65: F,
        66: C,
        67: L
      }),
      { 46: [1, 86] },
      { 45: [1, 87] },
      {
        4: K,
        5: J,
        6: V,
        8: Z,
        11: G,
        13: tt,
        16: 90,
        17: et,
        18: it,
        19: at,
        20: nt,
        22: 89,
        23: 88
      },
      t(R, [2, 24]),
      t(s, [2, 51], {
        59: 60,
        58: 61,
        4: T,
        5: q,
        8: H,
        10: g,
        12: p,
        13: f,
        14: b,
        15: S,
        18: X,
        63: k,
        64: P,
        65: F,
        66: C,
        67: L
      }),
      t(s, [2, 54], {
        59: 60,
        58: 61,
        4: T,
        5: q,
        8: H,
        10: g,
        12: p,
        13: f,
        14: b,
        15: S,
        18: X,
        63: k,
        64: P,
        65: F,
        66: C,
        67: L
      }),
      t(s, [2, 47], {
        22: 89,
        16: 90,
        23: 101,
        4: K,
        5: J,
        6: V,
        8: Z,
        11: G,
        13: tt,
        17: et,
        18: it,
        19: at,
        20: nt
      }),
      { 46: [1, 102] },
      t(s, [2, 29], { 10: qt }),
      t(Vt, [2, 27], {
        16: 104,
        4: K,
        5: J,
        6: V,
        8: Z,
        11: G,
        13: tt,
        17: et,
        18: it,
        19: at,
        20: nt
      }),
      t($, [2, 25]),
      t($, [2, 13]),
      t($, [2, 14]),
      t($, [2, 15]),
      t($, [2, 16]),
      t($, [2, 17]),
      t($, [2, 18]),
      t($, [2, 19]),
      t($, [2, 20]),
      t($, [2, 21]),
      t($, [2, 22]),
      t(s, [2, 49], { 10: qt }),
      t(s, [2, 48], {
        22: 89,
        16: 90,
        23: 105,
        4: K,
        5: J,
        6: V,
        8: Z,
        11: G,
        13: tt,
        17: et,
        18: it,
        19: at,
        20: nt
      }),
      {
        4: K,
        5: J,
        6: V,
        8: Z,
        11: G,
        13: tt,
        16: 90,
        17: et,
        18: it,
        19: at,
        20: nt,
        22: 106
      },
      t($, [2, 26]),
      t(s, [2, 50], { 10: qt }),
      t(Vt, [2, 28], {
        16: 104,
        4: K,
        5: J,
        6: V,
        8: Z,
        11: G,
        13: tt,
        17: et,
        18: it,
        19: at,
        20: nt
      })
    ],
    defaultActions: {
      8: [2, 30],
      9: [2, 31]
    },
    parseError: /* @__PURE__ */ r(function(a, m) {
      if (m.recoverable) this.trace(a);
      else {
        var d = new Error(a);
        throw d.hash = m, d;
      }
    }, "parseError"),
    parse: /* @__PURE__ */ r(function(a) {
      var m = this, d = [0], h = [], _ = [null], e = [], lt = this.table, n = "", xt = 0, Zt = 0, qe = 0, me = 2, Gt = 1, Ae = e.slice.call(arguments, 1), E = Object.create(this.lexer), Y = { yy: {} };
      for (var At in this.yy) Object.prototype.hasOwnProperty.call(this.yy, At) && (Y.yy[At] = this.yy[At]);
      E.setInput(a, Y.yy), Y.yy.lexer = E, Y.yy.parser = this, typeof E.yylloc > "u" && (E.yylloc = {});
      var _t = E.yylloc;
      e.push(_t);
      var _e = E.options && E.options.ranges;
      typeof Y.yy.parseError == "function" ? this.parseError = Y.yy.parseError : this.parseError = Object.getPrototypeOf(this).parseError;
      function be(U) {
        d.length = d.length - 2 * U, _.length = _.length - U, e.length = e.length - U;
      }
      r(be, "popStack");
      function te() {
        var U = h.pop() || E.lex() || Gt;
        return typeof U != "number" && (U instanceof Array && (h = U, U = h.pop()), U = m.symbols_[U] || U), U;
      }
      r(te, "lex");
      for (var N, bt, j, w, St, st = {}, ft, M, ee, gt; ; ) {
        if (j = d[d.length - 1], this.defaultActions[j] ? w = this.defaultActions[j] : ((N === null || typeof N > "u") && (N = te()), w = lt[j] && lt[j][N]), typeof w > "u" || !w.length || !w[0]) {
          var kt = "";
          gt = [];
          for (ft in lt[j]) this.terminals_[ft] && ft > me && gt.push("'" + this.terminals_[ft] + "'");
          E.showPosition ? kt = "Parse error on line " + (xt + 1) + `:
` + E.showPosition() + `
Expecting ` + gt.join(", ") + ", got '" + (this.terminals_[N] || N) + "'" : kt = "Parse error on line " + (xt + 1) + ": Unexpected " + (N == Gt ? "end of input" : "'" + (this.terminals_[N] || N) + "'"), this.parseError(kt, {
            text: E.match,
            token: this.terminals_[N] || N,
            line: E.yylineno,
            loc: _t,
            expected: gt
          });
        }
        if (w[0] instanceof Array && w.length > 1) throw new Error("Parse Error: multiple actions possible at state: " + j + ", token: " + N);
        switch (w[0]) {
          case 1:
            d.push(N), _.push(E.yytext), e.push(E.yylloc), d.push(w[1]), N = null, bt ? (N = bt, bt = null) : (Zt = E.yyleng, n = E.yytext, xt = E.yylineno, _t = E.yylloc, qe > 0);
            break;
          case 2:
            if (M = this.productions_[w[1]][1], st.$ = _[_.length - M], st._$ = {
              first_line: e[e.length - (M || 1)].first_line,
              last_line: e[e.length - 1].last_line,
              first_column: e[e.length - (M || 1)].first_column,
              last_column: e[e.length - 1].last_column
            }, _e && (st._$.range = [e[e.length - (M || 1)].range[0], e[e.length - 1].range[1]]), St = this.performAction.apply(st, [
              n,
              Zt,
              xt,
              Y.yy,
              w[1],
              _,
              e
            ].concat(Ae)), typeof St < "u") return St;
            M && (d = d.slice(0, -1 * M * 2), _ = _.slice(0, -1 * M), e = e.slice(0, -1 * M)), d.push(this.productions_[w[1]][0]), _.push(st.$), e.push(st._$), ee = lt[d[d.length - 2]][d[d.length - 1]], d.push(ee);
            break;
          case 3:
            return !0;
        }
      }
      return !0;
    }, "parse")
  };
  mt.lexer = /* @__PURE__ */ (function() {
    return {
      EOF: 1,
      parseError: /* @__PURE__ */ r(function(a, m) {
        if (this.yy.parser) this.yy.parser.parseError(a, m);
        else throw new Error(a);
      }, "parseError"),
      setInput: /* @__PURE__ */ r(function(a, m) {
        return this.yy = m || this.yy || {}, this._input = a, this._more = this._backtrack = this.done = !1, this.yylineno = this.yyleng = 0, this.yytext = this.matched = this.match = "", this.conditionStack = ["INITIAL"], this.yylloc = {
          first_line: 1,
          first_column: 0,
          last_line: 1,
          last_column: 0
        }, this.options.ranges && (this.yylloc.range = [0, 0]), this.offset = 0, this;
      }, "setInput"),
      input: /* @__PURE__ */ r(function() {
        var a = this._input[0];
        return this.yytext += a, this.yyleng++, this.offset++, this.match += a, this.matched += a, a.match(/(?:\r\n?|\n).*/g) ? (this.yylineno++, this.yylloc.last_line++) : this.yylloc.last_column++, this.options.ranges && this.yylloc.range[1]++, this._input = this._input.slice(1), a;
      }, "input"),
      unput: /* @__PURE__ */ r(function(a) {
        var m = a.length, d = a.split(/(?:\r\n?|\n)/g);
        this._input = a + this._input, this.yytext = this.yytext.substr(0, this.yytext.length - m), this.offset -= m;
        var h = this.match.split(/(?:\r\n?|\n)/g);
        this.match = this.match.substr(0, this.match.length - 1), this.matched = this.matched.substr(0, this.matched.length - 1), d.length - 1 && (this.yylineno -= d.length - 1);
        var _ = this.yylloc.range;
        return this.yylloc = {
          first_line: this.yylloc.first_line,
          last_line: this.yylineno + 1,
          first_column: this.yylloc.first_column,
          last_column: d ? (d.length === h.length ? this.yylloc.first_column : 0) + h[h.length - d.length].length - d[0].length : this.yylloc.first_column - m
        }, this.options.ranges && (this.yylloc.range = [_[0], _[0] + this.yyleng - m]), this.yyleng = this.yytext.length, this;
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
      less: /* @__PURE__ */ r(function(a) {
        this.unput(this.match.slice(a));
      }, "less"),
      pastInput: /* @__PURE__ */ r(function() {
        var a = this.matched.substr(0, this.matched.length - this.match.length);
        return (a.length > 20 ? "..." : "") + a.substr(-20).replace(/\n/g, "");
      }, "pastInput"),
      upcomingInput: /* @__PURE__ */ r(function() {
        var a = this.match;
        return a.length < 20 && (a += this._input.substr(0, 20 - a.length)), (a.substr(0, 20) + (a.length > 20 ? "..." : "")).replace(/\n/g, "");
      }, "upcomingInput"),
      showPosition: /* @__PURE__ */ r(function() {
        var a = this.pastInput(), m = new Array(a.length + 1).join("-");
        return a + this.upcomingInput() + `
` + m + "^";
      }, "showPosition"),
      test_match: /* @__PURE__ */ r(function(a, m) {
        var d, h, _;
        if (this.options.backtrack_lexer && (_ = {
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
        }, this.options.ranges && (_.yylloc.range = this.yylloc.range.slice(0))), h = a[0].match(/(?:\r\n?|\n).*/g), h && (this.yylineno += h.length), this.yylloc = {
          first_line: this.yylloc.last_line,
          last_line: this.yylineno + 1,
          first_column: this.yylloc.last_column,
          last_column: h ? h[h.length - 1].length - h[h.length - 1].match(/\r?\n?/)[0].length : this.yylloc.last_column + a[0].length
        }, this.yytext += a[0], this.match += a[0], this.matches = a, this.yyleng = this.yytext.length, this.options.ranges && (this.yylloc.range = [this.offset, this.offset += this.yyleng]), this._more = !1, this._backtrack = !1, this._input = this._input.slice(a[0].length), this.matched += a[0], d = this.performAction.call(this, this.yy, this, m, this.conditionStack[this.conditionStack.length - 1]), this.done && this._input && (this.done = !1), d) return d;
        if (this._backtrack) {
          for (var e in _) this[e] = _[e];
          return !1;
        }
        return !1;
      }, "test_match"),
      next: /* @__PURE__ */ r(function() {
        if (this.done) return this.EOF;
        this._input || (this.done = !0);
        var a, m, d, h;
        this._more || (this.yytext = "", this.match = "");
        for (var _ = this._currentRules(), e = 0; e < _.length; e++)
          if (d = this._input.match(this.rules[_[e]]), d && (!m || d[0].length > m[0].length)) {
            if (m = d, h = e, this.options.backtrack_lexer) {
              if (a = this.test_match(d, _[e]), a !== !1) return a;
              if (this._backtrack) {
                m = !1;
                continue;
              } else return !1;
            } else if (!this.options.flex) break;
          }
        return m ? (a = this.test_match(m, _[h]), a !== !1 ? a : !1) : this._input === "" ? this.EOF : this.parseError("Lexical error on line " + (this.yylineno + 1) + `. Unrecognized text.
` + this.showPosition(), {
          text: "",
          token: null,
          line: this.yylineno
        });
      }, "next"),
      lex: /* @__PURE__ */ r(function() {
        var a = this.next();
        return a || this.lex();
      }, "lex"),
      begin: /* @__PURE__ */ r(function(a) {
        this.conditionStack.push(a);
      }, "begin"),
      popState: /* @__PURE__ */ r(function() {
        return this.conditionStack.length - 1 > 0 ? this.conditionStack.pop() : this.conditionStack[0];
      }, "popState"),
      _currentRules: /* @__PURE__ */ r(function() {
        return this.conditionStack.length && this.conditionStack[this.conditionStack.length - 1] ? this.conditions[this.conditionStack[this.conditionStack.length - 1]].rules : this.conditions.INITIAL.rules;
      }, "_currentRules"),
      topState: /* @__PURE__ */ r(function(a) {
        return a = this.conditionStack.length - 1 - Math.abs(a || 0), a >= 0 ? this.conditionStack[a] : "INITIAL";
      }, "topState"),
      pushState: /* @__PURE__ */ r(function(a) {
        this.begin(a);
      }, "pushState"),
      stateStackSize: /* @__PURE__ */ r(function() {
        return this.conditionStack.length;
      }, "stateStackSize"),
      options: { "case-insensitive": !0 },
      performAction: /* @__PURE__ */ r(function(a, m, d, h) {
        switch (d) {
          case 0:
            break;
          case 1:
            break;
          case 2:
            return 55;
          case 3:
            break;
          case 4:
            return this.begin("title"), 35;
          case 5:
            return this.popState(), "title_value";
          case 6:
            return this.begin("acc_title"), 37;
          case 7:
            return this.popState(), "acc_title_value";
          case 8:
            return this.begin("acc_descr"), 39;
          case 9:
            return this.popState(), "acc_descr_value";
          case 10:
            this.begin("acc_descr_multiline");
            break;
          case 11:
            this.popState();
            break;
          case 12:
            return "acc_descr_multiline_value";
          case 13:
            return 48;
          case 14:
            return 50;
          case 15:
            return 49;
          case 16:
            return 51;
          case 17:
            return 52;
          case 18:
            return 53;
          case 19:
            return 54;
          case 20:
            return 25;
          case 21:
            this.begin("md_string");
            break;
          case 22:
            return "MD_STR";
          case 23:
            this.popState();
            break;
          case 24:
            this.begin("string");
            break;
          case 25:
            this.popState();
            break;
          case 26:
            return "STR";
          case 27:
            this.begin("class_name");
            break;
          case 28:
            return this.popState(), 47;
          case 29:
            return this.begin("point_start"), 44;
          case 30:
            return this.begin("point_x"), 45;
          case 31:
            this.popState();
            break;
          case 32:
            this.popState(), this.begin("point_y");
            break;
          case 33:
            return this.popState(), 46;
          case 34:
            return 28;
          case 35:
            return 4;
          case 36:
            return 15;
          case 37:
            return 11;
          case 38:
            return 64;
          case 39:
            return 10;
          case 40:
            return 65;
          case 41:
            return 65;
          case 42:
            return 14;
          case 43:
            return 13;
          case 44:
            return 67;
          case 45:
            return 66;
          case 46:
            return 12;
          case 47:
            return 8;
          case 48:
            return 5;
          case 49:
            return 18;
          case 50:
            return 56;
          case 51:
            return 63;
          case 52:
            return 57;
        }
      }, "anonymous"),
      rules: [
        /^(?:%%(?!\{)[^\n]*)/i,
        /^(?:[^\}]%%[^\n]*)/i,
        /^(?:[\n\r]+)/i,
        /^(?:%%[^\n]*)/i,
        /^(?:title\b)/i,
        /^(?:(?!\n||)*[^\n]*)/i,
        /^(?:accTitle\s*:\s*)/i,
        /^(?:(?!\n||)*[^\n]*)/i,
        /^(?:accDescr\s*:\s*)/i,
        /^(?:(?!\n||)*[^\n]*)/i,
        /^(?:accDescr\s*\{\s*)/i,
        /^(?:[\}])/i,
        /^(?:[^\}]*)/i,
        /^(?: *x-axis *)/i,
        /^(?: *y-axis *)/i,
        /^(?: *--+> *)/i,
        /^(?: *quadrant-1 *)/i,
        /^(?: *quadrant-2 *)/i,
        /^(?: *quadrant-3 *)/i,
        /^(?: *quadrant-4 *)/i,
        /^(?:classDef\b)/i,
        /^(?:["][`])/i,
        /^(?:[^`"]+)/i,
        /^(?:[`]["])/i,
        /^(?:["])/i,
        /^(?:["])/i,
        /^(?:[^"]*)/i,
        /^(?::::)/i,
        /^(?:^\w+)/i,
        /^(?:\s*:\s*\[\s*)/i,
        /^(?:(1)|(0(.\d+)?))/i,
        /^(?:\s*\] *)/i,
        /^(?:\s*,\s*)/i,
        /^(?:(1)|(0(.\d+)?))/i,
        /^(?: *quadrantChart *)/i,
        /^(?:[A-Za-z]+)/i,
        /^(?:[^\x00-\x7F]+)/i,
        /^(?::)/i,
        /^(?:\+)/i,
        /^(?:,)/i,
        /^(?:=)/i,
        /^(?:=)/i,
        /^(?:\*)/i,
        /^(?:#)/i,
        /^(?:[\_])/i,
        /^(?:\.)/i,
        /^(?:&)/i,
        /^(?:-)/i,
        /^(?:[0-9]+)/i,
        /^(?:\s)/i,
        /^(?:;)/i,
        /^(?:[!"#$%&'*+,-.`?\\_/])/i,
        /^(?:$)/i
      ],
      conditions: {
        class_name: {
          rules: [28],
          inclusive: !1
        },
        point_y: {
          rules: [33],
          inclusive: !1
        },
        point_x: {
          rules: [32],
          inclusive: !1
        },
        point_start: {
          rules: [30, 31],
          inclusive: !1
        },
        acc_descr_multiline: {
          rules: [11, 12],
          inclusive: !1
        },
        acc_descr: {
          rules: [9],
          inclusive: !1
        },
        acc_title: {
          rules: [7],
          inclusive: !1
        },
        title: {
          rules: [5],
          inclusive: !1
        },
        md_string: {
          rules: [22, 23],
          inclusive: !1
        },
        string: {
          rules: [25, 26],
          inclusive: !1
        },
        INITIAL: {
          rules: [
            0,
            1,
            2,
            3,
            4,
            6,
            8,
            10,
            13,
            14,
            15,
            16,
            17,
            18,
            19,
            20,
            21,
            24,
            27,
            29,
            34,
            35,
            36,
            37,
            38,
            39,
            40,
            41,
            42,
            43,
            44,
            45,
            46,
            47,
            48,
            49,
            50,
            51,
            52
          ],
          inclusive: !0
        }
      }
    };
  })();
  function ut() {
    this.yy = {};
  }
  return r(ut, "Parser"), ut.prototype = mt, mt.Parser = ut, new ut();
})();
Lt.parser = Lt;
var ze = Lt, B = De(), Ie = (Ft = class {
  constructor() {
    this.classes = /* @__PURE__ */ new Map(), this.config = this.getDefaultConfig(), this.themeConfig = this.getDefaultThemeConfig(), this.data = this.getDefaultData();
  }
  getDefaultData() {
    return {
      titleText: "",
      quadrant1Text: "",
      quadrant2Text: "",
      quadrant3Text: "",
      quadrant4Text: "",
      xAxisLeftText: "",
      xAxisRightText: "",
      yAxisBottomText: "",
      yAxisTopText: "",
      points: []
    };
  }
  getDefaultConfig() {
    return {
      showXAxis: !0,
      showYAxis: !0,
      showTitle: !0,
      chartHeight: D.quadrantChart?.chartWidth || 500,
      chartWidth: D.quadrantChart?.chartHeight || 500,
      titlePadding: D.quadrantChart?.titlePadding || 10,
      titleFontSize: D.quadrantChart?.titleFontSize || 20,
      quadrantPadding: D.quadrantChart?.quadrantPadding || 5,
      xAxisLabelPadding: D.quadrantChart?.xAxisLabelPadding || 5,
      yAxisLabelPadding: D.quadrantChart?.yAxisLabelPadding || 5,
      xAxisLabelFontSize: D.quadrantChart?.xAxisLabelFontSize || 16,
      yAxisLabelFontSize: D.quadrantChart?.yAxisLabelFontSize || 16,
      quadrantLabelFontSize: D.quadrantChart?.quadrantLabelFontSize || 16,
      quadrantTextTopPadding: D.quadrantChart?.quadrantTextTopPadding || 5,
      pointTextPadding: D.quadrantChart?.pointTextPadding || 5,
      pointLabelFontSize: D.quadrantChart?.pointLabelFontSize || 12,
      pointRadius: D.quadrantChart?.pointRadius || 5,
      xAxisPosition: D.quadrantChart?.xAxisPosition || "top",
      yAxisPosition: D.quadrantChart?.yAxisPosition || "left",
      quadrantInternalBorderStrokeWidth: D.quadrantChart?.quadrantInternalBorderStrokeWidth || 1,
      quadrantExternalBorderStrokeWidth: D.quadrantChart?.quadrantExternalBorderStrokeWidth || 2
    };
  }
  getDefaultThemeConfig() {
    return {
      quadrant1Fill: B.quadrant1Fill,
      quadrant2Fill: B.quadrant2Fill,
      quadrant3Fill: B.quadrant3Fill,
      quadrant4Fill: B.quadrant4Fill,
      quadrant1TextFill: B.quadrant1TextFill,
      quadrant2TextFill: B.quadrant2TextFill,
      quadrant3TextFill: B.quadrant3TextFill,
      quadrant4TextFill: B.quadrant4TextFill,
      quadrantPointFill: B.quadrantPointFill,
      quadrantPointTextFill: B.quadrantPointTextFill,
      quadrantXAxisTextFill: B.quadrantXAxisTextFill,
      quadrantYAxisTextFill: B.quadrantYAxisTextFill,
      quadrantTitleFill: B.quadrantTitleFill,
      quadrantInternalBorderStrokeFill: B.quadrantInternalBorderStrokeFill,
      quadrantExternalBorderStrokeFill: B.quadrantExternalBorderStrokeFill
    };
  }
  clear() {
    this.config = this.getDefaultConfig(), this.themeConfig = this.getDefaultThemeConfig(), this.data = this.getDefaultData(), this.classes = /* @__PURE__ */ new Map(), yt.info("clear called");
  }
  setData(t) {
    this.data = {
      ...this.data,
      ...t
    };
  }
  addPoints(t) {
    this.data.points = [...t, ...this.data.points];
  }
  addClass(t, l) {
    this.classes.set(t, l);
  }
  setConfig(t) {
    yt.trace("setConfig called with: ", t), this.config = {
      ...this.config,
      ...t
    };
  }
  setThemeConfig(t) {
    yt.trace("setThemeConfig called with: ", t), this.themeConfig = {
      ...this.themeConfig,
      ...t
    };
  }
  calculateSpace(t, l, y, x) {
    const o = this.config.xAxisLabelPadding * 2 + this.config.xAxisLabelFontSize, u = {
      top: t === "top" && l ? o : 0,
      bottom: t === "bottom" && l ? o : 0
    }, A = this.config.yAxisLabelPadding * 2 + this.config.yAxisLabelFontSize, c = {
      left: this.config.yAxisPosition === "left" && y ? A : 0,
      right: this.config.yAxisPosition === "right" && y ? A : 0
    }, s = this.config.titleFontSize + this.config.titlePadding * 2, I = { top: x ? s : 0 }, T = this.config.quadrantPadding + c.left, q = this.config.quadrantPadding + u.top + I.top, g = this.config.chartWidth - this.config.quadrantPadding * 2 - c.left - c.right, p = this.config.chartHeight - this.config.quadrantPadding * 2 - u.top - u.bottom - I.top;
    return {
      xAxisSpace: u,
      yAxisSpace: c,
      titleSpace: I,
      quadrantSpace: {
        quadrantLeft: T,
        quadrantTop: q,
        quadrantWidth: g,
        quadrantHalfWidth: g / 2,
        quadrantHeight: p,
        quadrantHalfHeight: p / 2
      }
    };
  }
  getAxisLabels(t, l, y, x) {
    const { quadrantSpace: o, titleSpace: u } = x, { quadrantHalfHeight: A, quadrantHeight: c, quadrantLeft: s, quadrantHalfWidth: I, quadrantTop: T, quadrantWidth: q } = o, g = !!this.data.xAxisRightText, p = !!this.data.yAxisTopText, f = [];
    return this.data.xAxisLeftText && l && f.push({
      text: this.data.xAxisLeftText,
      fill: this.themeConfig.quadrantXAxisTextFill,
      x: s + (g ? I / 2 : 0),
      y: t === "top" ? this.config.xAxisLabelPadding + u.top : this.config.xAxisLabelPadding + T + c + this.config.quadrantPadding,
      fontSize: this.config.xAxisLabelFontSize,
      verticalPos: g ? "center" : "left",
      horizontalPos: "top",
      rotation: 0
    }), this.data.xAxisRightText && l && f.push({
      text: this.data.xAxisRightText,
      fill: this.themeConfig.quadrantXAxisTextFill,
      x: s + I + (g ? I / 2 : 0),
      y: t === "top" ? this.config.xAxisLabelPadding + u.top : this.config.xAxisLabelPadding + T + c + this.config.quadrantPadding,
      fontSize: this.config.xAxisLabelFontSize,
      verticalPos: g ? "center" : "left",
      horizontalPos: "top",
      rotation: 0
    }), this.data.yAxisBottomText && y && f.push({
      text: this.data.yAxisBottomText,
      fill: this.themeConfig.quadrantYAxisTextFill,
      x: this.config.yAxisPosition === "left" ? this.config.yAxisLabelPadding : this.config.yAxisLabelPadding + s + q + this.config.quadrantPadding,
      y: T + c - (p ? A / 2 : 0),
      fontSize: this.config.yAxisLabelFontSize,
      verticalPos: p ? "center" : "left",
      horizontalPos: "top",
      rotation: -90
    }), this.data.yAxisTopText && y && f.push({
      text: this.data.yAxisTopText,
      fill: this.themeConfig.quadrantYAxisTextFill,
      x: this.config.yAxisPosition === "left" ? this.config.yAxisLabelPadding : this.config.yAxisLabelPadding + s + q + this.config.quadrantPadding,
      y: T + A - (p ? A / 2 : 0),
      fontSize: this.config.yAxisLabelFontSize,
      verticalPos: p ? "center" : "left",
      horizontalPos: "top",
      rotation: -90
    }), f;
  }
  getQuadrants(t) {
    const { quadrantSpace: l } = t, { quadrantHalfHeight: y, quadrantLeft: x, quadrantHalfWidth: o, quadrantTop: u } = l, A = [
      {
        text: {
          text: this.data.quadrant1Text,
          fill: this.themeConfig.quadrant1TextFill,
          x: 0,
          y: 0,
          fontSize: this.config.quadrantLabelFontSize,
          verticalPos: "center",
          horizontalPos: "middle",
          rotation: 0
        },
        x: x + o,
        y: u,
        width: o,
        height: y,
        fill: this.themeConfig.quadrant1Fill
      },
      {
        text: {
          text: this.data.quadrant2Text,
          fill: this.themeConfig.quadrant2TextFill,
          x: 0,
          y: 0,
          fontSize: this.config.quadrantLabelFontSize,
          verticalPos: "center",
          horizontalPos: "middle",
          rotation: 0
        },
        x,
        y: u,
        width: o,
        height: y,
        fill: this.themeConfig.quadrant2Fill
      },
      {
        text: {
          text: this.data.quadrant3Text,
          fill: this.themeConfig.quadrant3TextFill,
          x: 0,
          y: 0,
          fontSize: this.config.quadrantLabelFontSize,
          verticalPos: "center",
          horizontalPos: "middle",
          rotation: 0
        },
        x,
        y: u + y,
        width: o,
        height: y,
        fill: this.themeConfig.quadrant3Fill
      },
      {
        text: {
          text: this.data.quadrant4Text,
          fill: this.themeConfig.quadrant4TextFill,
          x: 0,
          y: 0,
          fontSize: this.config.quadrantLabelFontSize,
          verticalPos: "center",
          horizontalPos: "middle",
          rotation: 0
        },
        x: x + o,
        y: u + y,
        width: o,
        height: y,
        fill: this.themeConfig.quadrant4Fill
      }
    ];
    for (const c of A)
      c.text.x = c.x + c.width / 2, this.data.points.length === 0 ? (c.text.y = c.y + c.height / 2, c.text.horizontalPos = "middle") : (c.text.y = c.y + this.config.quadrantTextTopPadding, c.text.horizontalPos = "top");
    return A;
  }
  getQuadrantPoints(t) {
    const { quadrantSpace: l } = t, { quadrantHeight: y, quadrantLeft: x, quadrantTop: o, quadrantWidth: u } = l, A = ie().domain([0, 1]).range([x, u + x]), c = ie().domain([0, 1]).range([y + o, o]);
    return this.data.points.map((s) => {
      const I = this.classes.get(s.className);
      return I && (s = {
        ...I,
        ...s
      }), {
        x: A(s.x),
        y: c(s.y),
        fill: s.color ?? this.themeConfig.quadrantPointFill,
        radius: s.radius ?? this.config.pointRadius,
        text: {
          text: s.text,
          fill: this.themeConfig.quadrantPointTextFill,
          x: A(s.x),
          y: c(s.y) + this.config.pointTextPadding,
          verticalPos: "center",
          horizontalPos: "top",
          fontSize: this.config.pointLabelFontSize,
          rotation: 0
        },
        strokeColor: s.strokeColor ?? this.themeConfig.quadrantPointFill,
        strokeWidth: s.strokeWidth ?? "0px"
      };
    });
  }
  getBorders(t) {
    const l = this.config.quadrantExternalBorderStrokeWidth / 2, { quadrantSpace: y } = t, { quadrantHalfHeight: x, quadrantHeight: o, quadrantLeft: u, quadrantHalfWidth: A, quadrantTop: c, quadrantWidth: s } = y;
    return [
      {
        strokeFill: this.themeConfig.quadrantExternalBorderStrokeFill,
        strokeWidth: this.config.quadrantExternalBorderStrokeWidth,
        x1: u - l,
        y1: c,
        x2: u + s + l,
        y2: c
      },
      {
        strokeFill: this.themeConfig.quadrantExternalBorderStrokeFill,
        strokeWidth: this.config.quadrantExternalBorderStrokeWidth,
        x1: u + s,
        y1: c + l,
        x2: u + s,
        y2: c + o - l
      },
      {
        strokeFill: this.themeConfig.quadrantExternalBorderStrokeFill,
        strokeWidth: this.config.quadrantExternalBorderStrokeWidth,
        x1: u - l,
        y1: c + o,
        x2: u + s + l,
        y2: c + o
      },
      {
        strokeFill: this.themeConfig.quadrantExternalBorderStrokeFill,
        strokeWidth: this.config.quadrantExternalBorderStrokeWidth,
        x1: u,
        y1: c + l,
        x2: u,
        y2: c + o - l
      },
      {
        strokeFill: this.themeConfig.quadrantInternalBorderStrokeFill,
        strokeWidth: this.config.quadrantInternalBorderStrokeWidth,
        x1: u + A,
        y1: c + l,
        x2: u + A,
        y2: c + o - l
      },
      {
        strokeFill: this.themeConfig.quadrantInternalBorderStrokeFill,
        strokeWidth: this.config.quadrantInternalBorderStrokeWidth,
        x1: u + l,
        y1: c + x,
        x2: u + s - l,
        y2: c + x
      }
    ];
  }
  getTitle(t) {
    if (t) return {
      text: this.data.titleText,
      fill: this.themeConfig.quadrantTitleFill,
      fontSize: this.config.titleFontSize,
      horizontalPos: "top",
      verticalPos: "center",
      rotation: 0,
      y: this.config.titlePadding,
      x: this.config.chartWidth / 2
    };
  }
  build() {
    const t = this.config.showXAxis && !!(this.data.xAxisLeftText || this.data.xAxisRightText), l = this.config.showYAxis && !!(this.data.yAxisTopText || this.data.yAxisBottomText), y = this.config.showTitle && !!this.data.titleText, x = this.data.points.length > 0 ? "bottom" : this.config.xAxisPosition, o = this.calculateSpace(x, t, l, y);
    return {
      points: this.getQuadrantPoints(o),
      quadrants: this.getQuadrants(o),
      axisLabels: this.getAxisLabels(x, t, l, o),
      borderLines: this.getBorders(o),
      title: this.getTitle(y)
    };
  }
}, r(Ft, "QuadrantBuilder"), Ft), pt = (Ct = class extends Error {
  constructor(t, l, y) {
    super(`value for ${t} ${l} is invalid, please use a valid ${y}`), this.name = "InvalidStyleError";
  }
}, r(Ct, "InvalidStyleError"), Ct);
function vt(t) {
  return !/^#?([\dA-Fa-f]{6}|[\dA-Fa-f]{3})$/.test(t);
}
r(vt, "validateHexCode");
function ne(t) {
  return !/^\d+$/.test(t);
}
r(ne, "validateNumber");
function se(t) {
  return !/^\d+px$/.test(t);
}
r(se, "validateSizeInPixels");
function Q(t) {
  return Ee(t.trim(), Et());
}
r(Q, "textSanitizer");
var z = new Ie();
function re(t) {
  z.setData({ quadrant1Text: Q(t.text) });
}
r(re, "setQuadrant1Text");
function oe(t) {
  z.setData({ quadrant2Text: Q(t.text) });
}
r(oe, "setQuadrant2Text");
function le(t) {
  z.setData({ quadrant3Text: Q(t.text) });
}
r(le, "setQuadrant3Text");
function he(t) {
  z.setData({ quadrant4Text: Q(t.text) });
}
r(he, "setQuadrant4Text");
function ce(t) {
  z.setData({ xAxisLeftText: Q(t.text) });
}
r(ce, "setXAxisLeftText");
function de(t) {
  z.setData({ xAxisRightText: Q(t.text) });
}
r(de, "setXAxisRightText");
function ue(t) {
  z.setData({ yAxisTopText: Q(t.text) });
}
r(ue, "setYAxisTopText");
function xe(t) {
  z.setData({ yAxisBottomText: Q(t.text) });
}
r(xe, "setYAxisBottomText");
function Tt(t) {
  const l = {};
  for (const y of t) {
    const [x, o] = y.trim().split(/\s*:\s*/);
    if (x === "radius") {
      if (ne(o)) throw new pt(x, o, "number");
      l.radius = parseInt(o);
    } else if (x === "color") {
      if (vt(o)) throw new pt(x, o, "hex code");
      l.color = o;
    } else if (x === "stroke-color") {
      if (vt(o)) throw new pt(x, o, "hex code");
      l.strokeColor = o;
    } else if (x === "stroke-width") {
      if (se(o)) throw new pt(x, o, "number of pixels (eg. 10px)");
      l.strokeWidth = o;
    } else throw new Error(`style named ${x} is not supported.`);
  }
  return l;
}
r(Tt, "parseStyles");
function fe(t, l, y, x, o) {
  const u = Tt(o);
  z.addPoints([{
    x: y,
    y: x,
    text: Q(t.text),
    className: l,
    ...u
  }]);
}
r(fe, "addPoint");
function ge(t, l) {
  z.addClass(t, Tt(l));
}
r(ge, "addClass");
function pe(t) {
  z.setConfig({ chartWidth: t });
}
r(pe, "setWidth");
function ye(t) {
  z.setConfig({ chartHeight: t });
}
r(ye, "setHeight");
function Te() {
  const { themeVariables: t, quadrantChart: l } = Et();
  return l && z.setConfig(l), z.setThemeConfig({
    quadrant1Fill: t.quadrant1Fill,
    quadrant2Fill: t.quadrant2Fill,
    quadrant3Fill: t.quadrant3Fill,
    quadrant4Fill: t.quadrant4Fill,
    quadrant1TextFill: t.quadrant1TextFill,
    quadrant2TextFill: t.quadrant2TextFill,
    quadrant3TextFill: t.quadrant3TextFill,
    quadrant4TextFill: t.quadrant4TextFill,
    quadrantPointFill: t.quadrantPointFill,
    quadrantPointTextFill: t.quadrantPointTextFill,
    quadrantXAxisTextFill: t.quadrantXAxisTextFill,
    quadrantYAxisTextFill: t.quadrantYAxisTextFill,
    quadrantExternalBorderStrokeFill: t.quadrantExternalBorderStrokeFill,
    quadrantInternalBorderStrokeFill: t.quadrantInternalBorderStrokeFill,
    quadrantTitleFill: t.quadrantTitleFill
  }), z.setData({ titleText: ae() }), z.build();
}
r(Te, "getQuadrantData");
var Re = {
  parser: ze,
  db: {
    setWidth: pe,
    setHeight: ye,
    setQuadrant1Text: re,
    setQuadrant2Text: oe,
    setQuadrant3Text: le,
    setQuadrant4Text: he,
    setXAxisLeftText: ce,
    setXAxisRightText: de,
    setYAxisTopText: ue,
    setYAxisBottomText: xe,
    parseStyles: Tt,
    addPoint: fe,
    addClass: ge,
    getQuadrantData: Te,
    clear: /* @__PURE__ */ r(function() {
      z.clear(), ve();
    }, "clear"),
    setAccTitle: Ce,
    getAccTitle: Fe,
    setDiagramTitle: Pe,
    getDiagramTitle: ae,
    getAccDescription: ke,
    setAccDescription: Se
  },
  renderer: { draw: /* @__PURE__ */ r((t, l, y, x) => {
    function o(i) {
      return i === "top" ? "hanging" : "middle";
    }
    r(o, "getDominantBaseLine");
    function u(i) {
      return i === "left" ? "start" : "middle";
    }
    r(u, "getTextAnchor");
    function A(i) {
      return `translate(${i.x}, ${i.y}) rotate(${i.rotation || 0})`;
    }
    r(A, "getTransformation");
    const c = Et();
    yt.debug(`Rendering quadrant chart
` + t);
    const s = c.securityLevel;
    let I;
    s === "sandbox" && (I = Pt("#i" + l));
    const T = (s === "sandbox" ? Pt(I.nodes()[0].contentDocument.body) : Pt("body")).select(`[id="${l}"]`), q = T.append("g").attr("class", "main"), g = c.quadrantChart?.chartWidth ?? 500, p = c.quadrantChart?.chartHeight ?? 500;
    Le(T, p, g, c.quadrantChart?.useMaxWidth ?? !0), T.attr("viewBox", "0 0 " + g + " " + p), x.db.setHeight(p), x.db.setWidth(g);
    const f = x.db.getQuadrantData(), b = q.append("g").attr("class", "quadrants"), S = q.append("g").attr("class", "border"), ht = q.append("g").attr("class", "data-points"), ct = q.append("g").attr("class", "labels"), dt = q.append("g").attr("class", "title");
    f.title && dt.append("text").attr("x", 0).attr("y", 0).attr("fill", f.title.fill).attr("font-size", f.title.fontSize).attr("dominant-baseline", o(f.title.horizontalPos)).attr("text-anchor", u(f.title.verticalPos)).attr("transform", A(f.title)).text(f.title.text), f.borderLines && S.selectAll("line").data(f.borderLines).enter().append("line").attr("x1", (i) => i.x1).attr("y1", (i) => i.y1).attr("x2", (i) => i.x2).attr("y2", (i) => i.y2).style("stroke", (i) => i.strokeFill).style("stroke-width", (i) => i.strokeWidth);
    const rt = b.selectAll("g.quadrant").data(f.quadrants).enter().append("g").attr("class", "quadrant");
    rt.append("rect").attr("x", (i) => i.x).attr("y", (i) => i.y).attr("width", (i) => i.width).attr("height", (i) => i.height).attr("fill", (i) => i.fill), rt.append("text").attr("x", 0).attr("y", 0).attr("fill", (i) => i.text.fill).attr("font-size", (i) => i.text.fontSize).attr("dominant-baseline", (i) => o(i.text.horizontalPos)).attr("text-anchor", (i) => u(i.text.verticalPos)).attr("transform", (i) => A(i.text)).text((i) => i.text.text), ct.selectAll("g.label").data(f.axisLabels).enter().append("g").attr("class", "label").append("text").attr("x", 0).attr("y", 0).text((i) => i.text).attr("fill", (i) => i.fill).attr("font-size", (i) => i.fontSize).attr("dominant-baseline", (i) => o(i.horizontalPos)).attr("text-anchor", (i) => u(i.verticalPos)).attr("transform", (i) => A(i));
    const ot = ht.selectAll("g.data-point").data(f.points).enter().append("g").attr("class", "data-point");
    ot.append("circle").attr("cx", (i) => i.x).attr("cy", (i) => i.y).attr("r", (i) => i.radius).attr("fill", (i) => i.fill).attr("stroke", (i) => i.strokeColor).attr("stroke-width", (i) => i.strokeWidth), ot.append("text").attr("x", 0).attr("y", 0).text((i) => i.text.text).attr("fill", (i) => i.text.fill).attr("font-size", (i) => i.text.fontSize).attr("dominant-baseline", (i) => o(i.text.horizontalPos)).attr("text-anchor", (i) => u(i.text.verticalPos)).attr("transform", (i) => A(i.text));
  }, "draw") },
  styles: /* @__PURE__ */ r(() => "", "styles")
};
export {
  Re as diagram
};
