var ec = Object.create;
var {
  getPrototypeOf: nc,
  defineProperty: Ut,
  getOwnPropertyNames: lc,
} = Object;
var tc = Object.prototype.hasOwnProperty;
var oe = (A, e, n) => {
  n = A != null ? ec(nc(A)) : {};
  let l =
    e || !A || !A.__esModule
      ? Ut(n, "default", { value: A, enumerable: !0 })
      : n;
  for (let t of lc(A))
    if (!tc.call(l, t)) Ut(l, t, { get: () => A[t], enumerable: !0 });
  return l;
};
var il = (A, e) => () => (e || A((e = { exports: {} }).exports, e), e.exports);
var uc = (A, e) => {
  for (var n in e)
    Ut(A, n, {
      get: e[n],
      enumerable: !0,
      configurable: !0,
      set: (l) => (e[n] = () => l),
    });
};
var rc = (A, e) => () => (A && (e = A((A = 0))), e);
var mn = il((Tc) => {
  var cn = Symbol.for("react.element"),
    pc = Symbol.for("react.portal"),
    ic = Symbol.for("react.fragment"),
    qc = Symbol.for("react.strict_mode"),
    ac = Symbol.for("react.profiler"),
    cc = Symbol.for("react.provider"),
    mc = Symbol.for("react.context"),
    Ic = Symbol.for("react.forward_ref"),
    Zc = Symbol.for("react.suspense"),
    oc = Symbol.for("react.memo"),
    dc = Symbol.for("react.lazy"),
    up = Symbol.iterator;
  function hc(A) {
    if (A === null || typeof A !== "object") return null;
    return (
      (A = (up && A[up]) || A["@@iterator"]),
      typeof A === "function" ? A : null
    );
  }
  var ip = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    qp = Object.assign,
    ap = {};
  function Se(A, e, n) {
    ((this.props = A),
      (this.context = e),
      (this.refs = ap),
      (this.updater = n || ip));
  }
  Se.prototype.isReactComponent = {};
  Se.prototype.setState = function (A, e) {
    if (typeof A !== "object" && typeof A !== "function" && A != null)
      throw Error(
        "setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
      );
    this.updater.enqueueSetState(this, A, e, "setState");
  };
  Se.prototype.forceUpdate = function (A) {
    this.updater.enqueueForceUpdate(this, A, "forceUpdate");
  };
  function cp() {}
  cp.prototype = Se.prototype;
  function St(A, e, n) {
    ((this.props = A),
      (this.context = e),
      (this.refs = ap),
      (this.updater = n || ip));
  }
  var jt = (St.prototype = new cp());
  jt.constructor = St;
  qp(jt, Se.prototype);
  jt.isPureReactComponent = !0;
  var rp = Array.isArray,
    mp = Object.prototype.hasOwnProperty,
    Dt = { current: null },
    Ip = { key: !0, ref: !0, __self: !0, __source: !0 };
  function Zp(A, e, n) {
    var l,
      t = {},
      u = null,
      r = null;
    if (e != null)
      for (l in (e.ref !== void 0 && (r = e.ref),
      e.key !== void 0 && (u = "" + e.key),
      e))
        mp.call(e, l) && !Ip.hasOwnProperty(l) && (t[l] = e[l]);
    var p = arguments.length - 2;
    if (p === 1) t.children = n;
    else if (1 < p) {
      for (var i = Array(p), c = 0; c < p; c++) i[c] = arguments[c + 2];
      t.children = i;
    }
    if (A && A.defaultProps)
      for (l in ((p = A.defaultProps), p)) t[l] === void 0 && (t[l] = p[l]);
    return {
      $$typeof: cn,
      type: A,
      key: u,
      ref: r,
      props: t,
      _owner: Dt.current,
    };
  }
  function Rc(A, e) {
    return {
      $$typeof: cn,
      type: A.type,
      key: e,
      ref: A.ref,
      props: A.props,
      _owner: A._owner,
    };
  }
  function Gt(A) {
    return typeof A === "object" && A !== null && A.$$typeof === cn;
  }
  function Vc(A) {
    var e = { "=": "=0", ":": "=2" };
    return (
      "$" +
      A.replace(/[=:]/g, function (n) {
        return e[n];
      })
    );
  }
  var pp = /\/+/g;
  function Pt(A, e) {
    return typeof A === "object" && A !== null && A.key != null
      ? Vc("" + A.key)
      : e.toString(36);
  }
  function al(A, e, n, l, t) {
    var u = typeof A;
    if (u === "undefined" || u === "boolean") A = null;
    var r = !1;
    if (A === null) r = !0;
    else
      switch (u) {
        case "string":
        case "number":
          r = !0;
          break;
        case "object":
          switch (A.$$typeof) {
            case cn:
            case pc:
              r = !0;
          }
      }
    if (r)
      return (
        (r = A),
        (t = t(r)),
        (A = l === "" ? "." + Pt(r, 0) : l),
        rp(t)
          ? ((n = ""),
            A != null && (n = A.replace(pp, "$&/") + "/"),
            al(t, e, n, "", function (c) {
              return c;
            }))
          : t != null &&
            (Gt(t) &&
              (t = Rc(
                t,
                n +
                  (!t.key || (r && r.key === t.key)
                    ? ""
                    : ("" + t.key).replace(pp, "$&/") + "/") +
                  A,
              )),
            e.push(t)),
        1
      );
    if (((r = 0), (l = l === "" ? "." : l + ":"), rp(A)))
      for (var p = 0; p < A.length; p++) {
        u = A[p];
        var i = l + Pt(u, p);
        r += al(u, e, n, i, t);
      }
    else if (((i = hc(A)), typeof i === "function"))
      for (A = i.call(A), p = 0; !(u = A.next()).done; )
        ((u = u.value), (i = l + Pt(u, p++)), (r += al(u, e, n, i, t)));
    else if (u === "object")
      throw (
        (e = String(A)),
        Error(
          "Objects are not valid as a React child (found: " +
            (e === "[object Object]"
              ? "object with keys {" + Object.keys(A).join(", ") + "}"
              : e) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    return r;
  }
  function ql(A, e, n) {
    if (A == null) return A;
    var l = [],
      t = 0;
    return (
      al(A, l, "", "", function (u) {
        return e.call(n, u, t++);
      }),
      l
    );
  }
  function Mc(A) {
    if (A._status === -1) {
      var e = A._result;
      ((e = e()),
        e.then(
          function (n) {
            if (A._status === 0 || A._status === -1)
              ((A._status = 1), (A._result = n));
          },
          function (n) {
            if (A._status === 0 || A._status === -1)
              ((A._status = 2), (A._result = n));
          },
        ),
        A._status === -1 && ((A._status = 0), (A._result = e)));
    }
    if (A._status === 1) return A._result.default;
    throw A._result;
  }
  var nA = { current: null },
    cl = { transition: null },
    yc = {
      ReactCurrentDispatcher: nA,
      ReactCurrentBatchConfig: cl,
      ReactCurrentOwner: Dt,
    };
  function op() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  Tc.Children = {
    map: ql,
    forEach: function (A, e, n) {
      ql(
        A,
        function () {
          e.apply(this, arguments);
        },
        n,
      );
    },
    count: function (A) {
      var e = 0;
      return (
        ql(A, function () {
          e++;
        }),
        e
      );
    },
    toArray: function (A) {
      return (
        ql(A, function (e) {
          return e;
        }) || []
      );
    },
    only: function (A) {
      if (!Gt(A))
        throw Error(
          "React.Children.only expected to receive a single React element child.",
        );
      return A;
    },
  };
  Tc.Component = Se;
  Tc.Fragment = ic;
  Tc.Profiler = ac;
  Tc.PureComponent = St;
  Tc.StrictMode = qc;
  Tc.Suspense = Zc;
  Tc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = yc;
  Tc.act = op;
  Tc.cloneElement = function (A, e, n) {
    if (A === null || A === void 0)
      throw Error(
        "React.cloneElement(...): The argument must be a React element, but you passed " +
          A +
          ".",
      );
    var l = qp({}, A.props),
      t = A.key,
      u = A.ref,
      r = A._owner;
    if (e != null) {
      if (
        (e.ref !== void 0 && ((u = e.ref), (r = Dt.current)),
        e.key !== void 0 && (t = "" + e.key),
        A.type && A.type.defaultProps)
      )
        var p = A.type.defaultProps;
      for (i in e)
        mp.call(e, i) &&
          !Ip.hasOwnProperty(i) &&
          (l[i] = e[i] === void 0 && p !== void 0 ? p[i] : e[i]);
    }
    var i = arguments.length - 2;
    if (i === 1) l.children = n;
    else if (1 < i) {
      p = Array(i);
      for (var c = 0; c < i; c++) p[c] = arguments[c + 2];
      l.children = p;
    }
    return { $$typeof: cn, type: A.type, key: t, ref: u, props: l, _owner: r };
  };
  Tc.createContext = function (A) {
    return (
      (A = {
        $$typeof: mc,
        _currentValue: A,
        _currentValue2: A,
        _threadCount: 0,
        Provider: null,
        Consumer: null,
        _defaultValue: null,
        _globalName: null,
      }),
      (A.Provider = { $$typeof: cc, _context: A }),
      (A.Consumer = A)
    );
  };
  Tc.createElement = Zp;
  Tc.createFactory = function (A) {
    var e = Zp.bind(null, A);
    return ((e.type = A), e);
  };
  Tc.createRef = function () {
    return { current: null };
  };
  Tc.forwardRef = function (A) {
    return { $$typeof: Ic, render: A };
  };
  Tc.isValidElement = Gt;
  Tc.lazy = function (A) {
    return { $$typeof: dc, _payload: { _status: -1, _result: A }, _init: Mc };
  };
  Tc.memo = function (A, e) {
    return { $$typeof: oc, type: A, compare: e === void 0 ? null : e };
  };
  Tc.startTransition = function (A) {
    var e = cl.transition;
    cl.transition = {};
    try {
      A();
    } finally {
      cl.transition = e;
    }
  };
  Tc.unstable_act = op;
  Tc.useCallback = function (A, e) {
    return nA.current.useCallback(A, e);
  };
  Tc.useContext = function (A) {
    return nA.current.useContext(A);
  };
  Tc.useDebugValue = function () {};
  Tc.useDeferredValue = function (A) {
    return nA.current.useDeferredValue(A);
  };
  Tc.useEffect = function (A, e) {
    return nA.current.useEffect(A, e);
  };
  Tc.useId = function () {
    return nA.current.useId();
  };
  Tc.useImperativeHandle = function (A, e, n) {
    return nA.current.useImperativeHandle(A, e, n);
  };
  Tc.useInsertionEffect = function (A, e) {
    return nA.current.useInsertionEffect(A, e);
  };
  Tc.useLayoutEffect = function (A, e) {
    return nA.current.useLayoutEffect(A, e);
  };
  Tc.useMemo = function (A, e) {
    return nA.current.useMemo(A, e);
  };
  Tc.useReducer = function (A, e, n) {
    return nA.current.useReducer(A, e, n);
  };
  Tc.useRef = function (A) {
    return nA.current.useRef(A);
  };
  Tc.useState = function (A) {
    return nA.current.useState(A);
  };
  Tc.useSyncExternalStore = function (A, e, n) {
    return nA.current.useSyncExternalStore(A, e, n);
  };
  Tc.useTransition = function () {
    return nA.current.useTransition();
  };
  Tc.version = "18.3.1";
});
var Tp = il((rm) => {
  function Ht(A, e) {
    var n = A.length;
    A.push(e);
    A: for (; 0 < n; ) {
      var l = (n - 1) >>> 1,
        t = A[l];
      if (0 < ml(t, e)) ((A[l] = e), (A[n] = t), (n = l));
      else break A;
    }
  }
  function TA(A) {
    return A.length === 0 ? null : A[0];
  }
  function dl(A) {
    if (A.length === 0) return null;
    var e = A[0],
      n = A.pop();
    if (n !== e) {
      A[0] = n;
      A: for (var l = 0, t = A.length, u = t >>> 1; l < u; ) {
        var r = 2 * (l + 1) - 1,
          p = A[r],
          i = r + 1,
          c = A[i];
        if (0 > ml(p, n))
          i < t && 0 > ml(c, p)
            ? ((A[l] = c), (A[i] = n), (l = i))
            : ((A[l] = p), (A[r] = n), (l = r));
        else if (i < t && 0 > ml(c, n)) ((A[l] = c), (A[i] = n), (l = i));
        else break A;
      }
    }
    return e;
  }
  function ml(A, e) {
    var n = A.sortIndex - e.sortIndex;
    return n !== 0 ? n : A.id - e.id;
  }
  if (typeof performance === "object" && typeof performance.now === "function")
    ((Xt = performance),
      (rm.unstable_now = function () {
        return Xt.now();
      }));
  else
    ((Il = Date),
      (Jt = Il.now()),
      (rm.unstable_now = function () {
        return Il.now() - Jt;
      }));
  var Xt,
    Il,
    Jt,
    UA = [],
    YA = [],
    um = 1,
    oA = null,
    g = 3,
    hl = !1,
    de = !1,
    Zn = !1,
    hp = typeof setTimeout === "function" ? setTimeout : null,
    Rp = typeof clearTimeout === "function" ? clearTimeout : null,
    dp = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" &&
    navigator.scheduling !== void 0 &&
    navigator.scheduling.isInputPending !== void 0 &&
    navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function Qt(A) {
    for (var e = TA(YA); e !== null; ) {
      if (e.callback === null) dl(YA);
      else if (e.startTime <= A)
        (dl(YA), (e.sortIndex = e.expirationTime), Ht(UA, e));
      else break;
      e = TA(YA);
    }
  }
  function Ct(A) {
    if (((Zn = !1), Qt(A), !de))
      if (TA(UA) !== null) ((de = !0), Nt(xt));
      else {
        var e = TA(YA);
        e !== null && vt(Ct, e.startTime - A);
      }
  }
  function xt(A, e) {
    ((de = !1), Zn && ((Zn = !1), Rp(on), (on = -1)), (hl = !0));
    var n = g;
    try {
      Qt(e);
      for (
        oA = TA(UA);
        oA !== null && (!(oA.expirationTime > e) || (A && !yp()));
      ) {
        var l = oA.callback;
        if (typeof l === "function") {
          ((oA.callback = null), (g = oA.priorityLevel));
          var t = l(oA.expirationTime <= e);
          ((e = rm.unstable_now()),
            typeof t === "function"
              ? (oA.callback = t)
              : oA === TA(UA) && dl(UA),
            Qt(e));
        } else dl(UA);
        oA = TA(UA);
      }
      if (oA !== null) var u = !0;
      else {
        var r = TA(YA);
        (r !== null && vt(Ct, r.startTime - e), (u = !1));
      }
      return u;
    } finally {
      ((oA = null), (g = n), (hl = !1));
    }
  }
  var Rl = !1,
    Zl = null,
    on = -1,
    Vp = 5,
    Mp = -1;
  function yp() {
    return rm.unstable_now() - Mp < Vp ? !1 : !0;
  }
  function Wt() {
    if (Zl !== null) {
      var A = rm.unstable_now();
      Mp = A;
      var e = !0;
      try {
        e = Zl(!0, A);
      } finally {
        e ? In() : ((Rl = !1), (Zl = null));
      }
    } else Rl = !1;
  }
  var In;
  if (typeof dp === "function")
    In = function () {
      dp(Wt);
    };
  else if (typeof MessageChannel < "u")
    ((ol = new MessageChannel()),
      (ft = ol.port2),
      (ol.port1.onmessage = Wt),
      (In = function () {
        ft.postMessage(null);
      }));
  else
    In = function () {
      hp(Wt, 0);
    };
  var ol, ft;
  function Nt(A) {
    ((Zl = A), Rl || ((Rl = !0), In()));
  }
  function vt(A, e) {
    on = hp(function () {
      A(rm.unstable_now());
    }, e);
  }
  rm.unstable_IdlePriority = 5;
  rm.unstable_ImmediatePriority = 1;
  rm.unstable_LowPriority = 4;
  rm.unstable_NormalPriority = 3;
  rm.unstable_Profiling = null;
  rm.unstable_UserBlockingPriority = 2;
  rm.unstable_cancelCallback = function (A) {
    A.callback = null;
  };
  rm.unstable_continueExecution = function () {
    de || hl || ((de = !0), Nt(xt));
  };
  rm.unstable_forceFrameRate = function (A) {
    0 > A || 125 < A
      ? console.error(
          "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
        )
      : (Vp = 0 < A ? Math.floor(1000 / A) : 5);
  };
  rm.unstable_getCurrentPriorityLevel = function () {
    return g;
  };
  rm.unstable_getFirstCallbackNode = function () {
    return TA(UA);
  };
  rm.unstable_next = function (A) {
    switch (g) {
      case 1:
      case 2:
      case 3:
        var e = 3;
        break;
      default:
        e = g;
    }
    var n = g;
    g = e;
    try {
      return A();
    } finally {
      g = n;
    }
  };
  rm.unstable_pauseExecution = function () {};
  rm.unstable_requestPaint = function () {};
  rm.unstable_runWithPriority = function (A, e) {
    switch (A) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        A = 3;
    }
    var n = g;
    g = A;
    try {
      return e();
    } finally {
      g = n;
    }
  };
  rm.unstable_scheduleCallback = function (A, e, n) {
    var l = rm.unstable_now();
    switch (
      (typeof n === "object" && n !== null
        ? ((n = n.delay), (n = typeof n === "number" && 0 < n ? l + n : l))
        : (n = l),
      A)
    ) {
      case 1:
        var t = -1;
        break;
      case 2:
        t = 250;
        break;
      case 5:
        t = 1073741823;
        break;
      case 4:
        t = 1e4;
        break;
      default:
        t = 5000;
    }
    return (
      (t = n + t),
      (A = {
        id: um++,
        callback: e,
        priorityLevel: A,
        startTime: n,
        expirationTime: t,
        sortIndex: -1,
      }),
      n > l
        ? ((A.sortIndex = n),
          Ht(YA, A),
          TA(UA) === null &&
            A === TA(YA) &&
            (Zn ? (Rp(on), (on = -1)) : (Zn = !0), vt(Ct, n - l)))
        : ((A.sortIndex = t), Ht(UA, A), de || hl || ((de = !0), Nt(xt))),
      A
    );
  };
  rm.unstable_shouldYield = yp;
  rm.unstable_wrapCallback = function (A) {
    var e = g;
    return function () {
      var n = g;
      g = e;
      try {
        return A.apply(this, arguments);
      } finally {
        g = n;
      }
    };
  };
});
var gr = {};
uc(gr, {
  version: () => Wa,
  unstable_renderSubtreeIntoContainer: () => Ga,
  unstable_batchedUpdates: () => Da,
  unmountComponentAtNode: () => ja,
  render: () => Sa,
  hydrateRoot: () => Pa,
  hydrate: () => Ua,
  flushSync: () => ka,
  findDOMNode: () => Oa,
  createRoot: () => sa,
  createPortal: () => La,
  __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: () => Ea,
});
function d(A) {
  for (
    var e = "https://reactjs.org/docs/error-decoder.html?invariant=" + A, n = 1;
    n < arguments.length;
    n++
  )
    e += "&args[]=" + encodeURIComponent(arguments[n]);
  return (
    "Minified React error #" +
    A +
    "; visit " +
    e +
    " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
  );
}
function Ue(A, e) {
  (An(A, e), An(A + "Capture", e));
}
function An(A, e) {
  Qn[A] = e;
  for (A = 0; A < e.length; A++) Oi.add(e[A]);
}
function Lm(A) {
  if (Iu.call(zp, A)) return !0;
  if (Iu.call(wp, A)) return !1;
  if (Em.test(A)) return (zp[A] = !0);
  return ((wp[A] = !0), !1);
}
function sm(A, e, n, l) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof e) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      if (l) return !1;
      if (n !== null) return !n.acceptsBooleans;
      return (
        (A = A.toLowerCase().slice(0, 5)),
        A !== "data-" && A !== "aria-"
      );
    default:
      return !1;
  }
}
function Om(A, e, n, l) {
  if (e === null || typeof e > "u" || sm(A, e, n, l)) return !0;
  if (l) return !1;
  if (n !== null)
    switch (n.type) {
      case 3:
        return !e;
      case 4:
        return e === !1;
      case 5:
        return isNaN(e);
      case 6:
        return isNaN(e) || 1 > e;
    }
  return !1;
}
function uA(A, e, n, l, t, u, r) {
  ((this.acceptsBooleans = e === 2 || e === 3 || e === 4),
    (this.attributeName = l),
    (this.attributeNamespace = t),
    (this.mustUseProperty = n),
    (this.propertyName = A),
    (this.type = e),
    (this.sanitizeURL = u),
    (this.removeEmptyString = r));
}
function ir(A) {
  return A[1].toUpperCase();
}
function qr(A, e, n, l) {
  var t = B.hasOwnProperty(e) ? B[e] : null;
  if (
    t !== null
      ? t.type !== 0
      : l ||
        !(2 < e.length) ||
        (e[0] !== "o" && e[0] !== "O") ||
        (e[1] !== "n" && e[1] !== "N")
  )
    (Om(e, n, t, l) && (n = null),
      l || t === null
        ? Lm(e) &&
          (n === null ? A.removeAttribute(e) : A.setAttribute(e, "" + n))
        : t.mustUseProperty
          ? (A[t.propertyName] = n === null ? (t.type === 3 ? !1 : "") : n)
          : ((e = t.attributeName),
            (l = t.attributeNamespace),
            n === null
              ? A.removeAttribute(e)
              : ((t = t.type),
                (n = t === 3 || (t === 4 && n === !0) ? "" : "" + n),
                l ? A.setAttributeNS(l, e, n) : A.setAttribute(e, n))));
}
function dn(A) {
  if (A === null || typeof A !== "object") return null;
  return (
    (A = (Ep && A[Ep]) || A["@@iterator"]),
    typeof A === "function" ? A : null
  );
}
function wn(A) {
  if (Kt === void 0)
    try {
      throw Error();
    } catch (n) {
      var e = n.stack.trim().match(/\n( *(at )?)/);
      Kt = (e && e[1]) || "";
    }
  return (
    `
` +
    Kt +
    A
  );
}
function Ft(A, e) {
  if (!A || Yt) return "";
  Yt = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (e)
      if (
        ((e = function () {
          throw Error();
        }),
        Object.defineProperty(e.prototype, "props", {
          set: function () {
            throw Error();
          },
        }),
        typeof Reflect === "object" && Reflect.construct)
      ) {
        try {
          Reflect.construct(e, []);
        } catch (c) {
          var l = c;
        }
        Reflect.construct(A, [], e);
      } else {
        try {
          e.call();
        } catch (c) {
          l = c;
        }
        A.call(e.prototype);
      }
    else {
      try {
        throw Error();
      } catch (c) {
        l = c;
      }
      A();
    }
  } catch (c) {
    if (c && l && typeof c.stack === "string") {
      for (
        var t = c.stack.split(`
`),
          u = l.stack.split(`
`),
          r = t.length - 1,
          p = u.length - 1;
        1 <= r && 0 <= p && t[r] !== u[p];
      )
        p--;
      for (; 1 <= r && 0 <= p; r--, p--)
        if (t[r] !== u[p]) {
          if (r !== 1 || p !== 1)
            do
              if ((r--, p--, 0 > p || t[r] !== u[p])) {
                var i =
                  `
` + t[r].replace(" at new ", " at ");
                return (
                  A.displayName &&
                    i.includes("<anonymous>") &&
                    (i = i.replace("<anonymous>", A.displayName)),
                  i
                );
              }
            while (1 <= r && 0 <= p);
          break;
        }
    }
  } finally {
    ((Yt = !1), (Error.prepareStackTrace = n));
  }
  return (A = A ? A.displayName || A.name : "") ? wn(A) : "";
}
function km(A) {
  switch (A.tag) {
    case 5:
      return wn(A.type);
    case 16:
      return wn("Lazy");
    case 13:
      return wn("Suspense");
    case 19:
      return wn("SuspenseList");
    case 0:
    case 2:
    case 15:
      return ((A = Ft(A.type, !1)), A);
    case 11:
      return ((A = Ft(A.type.render, !1)), A);
    case 1:
      return ((A = Ft(A.type, !0)), A);
    default:
      return "";
  }
}
function hu(A) {
  if (A == null) return null;
  if (typeof A === "function") return A.displayName || A.name || null;
  if (typeof A === "string") return A;
  switch (A) {
    case He:
      return "Fragment";
    case We:
      return "Portal";
    case Zu:
      return "Profiler";
    case ar:
      return "StrictMode";
    case ou:
      return "Suspense";
    case du:
      return "SuspenseList";
  }
  if (typeof A === "object")
    switch (A.$$typeof) {
      case Ui:
        return (A.displayName || "Context") + ".Consumer";
      case ki:
        return (A._context.displayName || "Context") + ".Provider";
      case cr:
        var e = A.render;
        return (
          (A = A.displayName),
          A ||
            ((A = e.displayName || e.name || ""),
            (A = A !== "" ? "ForwardRef(" + A + ")" : "ForwardRef")),
          A
        );
      case mr:
        return (
          (e = A.displayName || null),
          e !== null ? e : hu(A.type) || "Memo"
        );
      case bA:
        ((e = A._payload), (A = A._init));
        try {
          return hu(A(e));
        } catch (n) {}
    }
  return null;
}
function Um(A) {
  var e = A.type;
  switch (A.tag) {
    case 24:
      return "Cache";
    case 9:
      return (e.displayName || "Context") + ".Consumer";
    case 10:
      return (e._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return (
        (A = e.render),
        (A = A.displayName || A.name || ""),
        e.displayName || (A !== "" ? "ForwardRef(" + A + ")" : "ForwardRef")
      );
    case 7:
      return "Fragment";
    case 5:
      return e;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return hu(e);
    case 8:
      return e === ar ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof e === "function") return e.displayName || e.name || null;
      if (typeof e === "string") return e;
  }
  return null;
}
function qe(A) {
  switch (typeof A) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return A;
    case "object":
      return A;
    default:
      return "";
  }
}
function Si(A) {
  var e = A.type;
  return (
    (A = A.nodeName) &&
    A.toLowerCase() === "input" &&
    (e === "checkbox" || e === "radio")
  );
}
function Pm(A) {
  var e = Si(A) ? "checked" : "value",
    n = Object.getOwnPropertyDescriptor(A.constructor.prototype, e),
    l = "" + A[e];
  if (
    !A.hasOwnProperty(e) &&
    typeof n < "u" &&
    typeof n.get === "function" &&
    typeof n.set === "function"
  ) {
    var { get: t, set: u } = n;
    return (
      Object.defineProperty(A, e, {
        configurable: !0,
        get: function () {
          return t.call(this);
        },
        set: function (r) {
          ((l = "" + r), u.call(this, r));
        },
      }),
      Object.defineProperty(A, e, { enumerable: n.enumerable }),
      {
        getValue: function () {
          return l;
        },
        setValue: function (r) {
          l = "" + r;
        },
        stopTracking: function () {
          ((A._valueTracker = null), delete A[e]);
        },
      }
    );
  }
}
function Ml(A) {
  A._valueTracker || (A._valueTracker = Pm(A));
}
function ji(A) {
  if (!A) return !1;
  var e = A._valueTracker;
  if (!e) return !0;
  var n = e.getValue(),
    l = "";
  return (
    A && (l = Si(A) ? (A.checked ? "true" : "false") : A.value),
    (A = l),
    A !== n ? (e.setValue(A), !0) : !1
  );
}
function vl(A) {
  if (((A = A || (typeof document < "u" ? document : void 0)), typeof A > "u"))
    return null;
  try {
    return A.activeElement || A.body;
  } catch (e) {
    return A.body;
  }
}
function Ru(A, e) {
  var n = e.checked;
  return J({}, e, {
    defaultChecked: void 0,
    defaultValue: void 0,
    value: void 0,
    checked: n != null ? n : A._wrapperState.initialChecked,
  });
}
function Lp(A, e) {
  var n = e.defaultValue == null ? "" : e.defaultValue,
    l = e.checked != null ? e.checked : e.defaultChecked;
  ((n = qe(e.value != null ? e.value : n)),
    (A._wrapperState = {
      initialChecked: l,
      initialValue: n,
      controlled:
        e.type === "checkbox" || e.type === "radio"
          ? e.checked != null
          : e.value != null,
    }));
}
function Di(A, e) {
  ((e = e.checked), e != null && qr(A, "checked", e, !1));
}
function Vu(A, e) {
  Di(A, e);
  var n = qe(e.value),
    l = e.type;
  if (n != null)
    if (l === "number") {
      if ((n === 0 && A.value === "") || A.value != n) A.value = "" + n;
    } else A.value !== "" + n && (A.value = "" + n);
  else if (l === "submit" || l === "reset") {
    A.removeAttribute("value");
    return;
  }
  (e.hasOwnProperty("value")
    ? Mu(A, e.type, n)
    : e.hasOwnProperty("defaultValue") && Mu(A, e.type, qe(e.defaultValue)),
    e.checked == null &&
      e.defaultChecked != null &&
      (A.defaultChecked = !!e.defaultChecked));
}
function sp(A, e, n) {
  if (e.hasOwnProperty("value") || e.hasOwnProperty("defaultValue")) {
    var l = e.type;
    if (
      !(
        (l !== "submit" && l !== "reset") ||
        (e.value !== void 0 && e.value !== null)
      )
    )
      return;
    ((e = "" + A._wrapperState.initialValue),
      n || e === A.value || (A.value = e),
      (A.defaultValue = e));
  }
  ((n = A.name),
    n !== "" && (A.name = ""),
    (A.defaultChecked = !!A._wrapperState.initialChecked),
    n !== "" && (A.name = n));
}
function Mu(A, e, n) {
  if (e !== "number" || vl(A.ownerDocument) !== A)
    n == null
      ? (A.defaultValue = "" + A._wrapperState.initialValue)
      : A.defaultValue !== "" + n && (A.defaultValue = "" + n);
}
function Fe(A, e, n, l) {
  if (((A = A.options), e)) {
    e = {};
    for (var t = 0; t < n.length; t++) e["$" + n[t]] = !0;
    for (n = 0; n < A.length; n++)
      ((t = e.hasOwnProperty("$" + A[n].value)),
        A[n].selected !== t && (A[n].selected = t),
        t && l && (A[n].defaultSelected = !0));
  } else {
    ((n = "" + qe(n)), (e = null));
    for (t = 0; t < A.length; t++) {
      if (A[t].value === n) {
        ((A[t].selected = !0), l && (A[t].defaultSelected = !0));
        return;
      }
      e !== null || A[t].disabled || (e = A[t]);
    }
    e !== null && (e.selected = !0);
  }
}
function yu(A, e) {
  if (e.dangerouslySetInnerHTML != null) throw Error(d(91));
  return J({}, e, {
    value: void 0,
    defaultValue: void 0,
    children: "" + A._wrapperState.initialValue,
  });
}
function Op(A, e) {
  var n = e.value;
  if (n == null) {
    if (((n = e.children), (e = e.defaultValue), n != null)) {
      if (e != null) throw Error(d(92));
      if (zn(n)) {
        if (1 < n.length) throw Error(d(93));
        n = n[0];
      }
      e = n;
    }
    (e == null && (e = ""), (n = e));
  }
  A._wrapperState = { initialValue: qe(n) };
}
function Gi(A, e) {
  var n = qe(e.value),
    l = qe(e.defaultValue);
  (n != null &&
    ((n = "" + n),
    n !== A.value && (A.value = n),
    e.defaultValue == null && A.defaultValue !== n && (A.defaultValue = n)),
    l != null && (A.defaultValue = "" + l));
}
function kp(A) {
  var e = A.textContent;
  e === A._wrapperState.initialValue && e !== "" && e !== null && (A.value = e);
}
function Wi(A) {
  switch (A) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function Tu(A, e) {
  return A == null || A === "http://www.w3.org/1999/xhtml"
    ? Wi(e)
    : A === "http://www.w3.org/2000/svg" && e === "foreignObject"
      ? "http://www.w3.org/1999/xhtml"
      : A;
}
function fn(A, e) {
  if (e) {
    var n = A.firstChild;
    if (n && n === A.lastChild && n.nodeType === 3) {
      n.nodeValue = e;
      return;
    }
  }
  A.textContent = e;
}
function Xi(A, e, n) {
  return e == null || typeof e === "boolean" || e === ""
    ? ""
    : n || typeof e !== "number" || e === 0 || (Pn.hasOwnProperty(A) && Pn[A])
      ? ("" + e).trim()
      : e + "px";
}
function Ji(A, e) {
  A = A.style;
  for (var n in e)
    if (e.hasOwnProperty(n)) {
      var l = n.indexOf("--") === 0,
        t = Xi(n, e[n], l);
      (n === "float" && (n = "cssFloat"), l ? A.setProperty(n, t) : (A[n] = t));
    }
}
function wu(A, e) {
  if (e) {
    if (jm[A] && (e.children != null || e.dangerouslySetInnerHTML != null))
      throw Error(d(137, A));
    if (e.dangerouslySetInnerHTML != null) {
      if (e.children != null) throw Error(d(60));
      if (
        typeof e.dangerouslySetInnerHTML !== "object" ||
        !("__html" in e.dangerouslySetInnerHTML)
      )
        throw Error(d(61));
    }
    if (e.style != null && typeof e.style !== "object") throw Error(d(62));
  }
}
function zu(A, e) {
  if (A.indexOf("-") === -1) return typeof e.is === "string";
  switch (A) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return !1;
    default:
      return !0;
  }
}
function Ir(A) {
  return (
    (A = A.target || A.srcElement || window),
    A.correspondingUseElement && (A = A.correspondingUseElement),
    A.nodeType === 3 ? A.parentNode : A
  );
}
function Up(A) {
  if ((A = ul(A))) {
    if (typeof Lu !== "function") throw Error(d(280));
    var e = A.stateNode;
    e && ((e = Vt(e)), Lu(A.stateNode, A.type, e));
  }
}
function Qi(A) {
  be ? (Be ? Be.push(A) : (Be = [A])) : (be = A);
}
function fi() {
  if (be) {
    var A = be,
      e = Be;
    if (((Be = be = null), Up(A), e)) for (A = 0; A < e.length; A++) Up(e[A]);
  }
}
function Ci(A, e) {
  return A(e);
}
function xi() {}
function Ni(A, e, n) {
  if (bt) return A(e, n);
  bt = !0;
  try {
    return Ci(A, e, n);
  } finally {
    if (((bt = !1), be !== null || Be !== null)) (xi(), fi());
  }
}
function Cn(A, e) {
  var n = A.stateNode;
  if (n === null) return null;
  var l = Vt(n);
  if (l === null) return null;
  n = l[e];
  A: switch (e) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      ((l = !l.disabled) ||
        ((A = A.type),
        (l = !(
          A === "button" ||
          A === "input" ||
          A === "select" ||
          A === "textarea"
        ))),
        (A = !l));
      break A;
    default:
      A = !1;
  }
  if (A) return null;
  if (n && typeof n !== "function") throw Error(d(231, e, typeof n));
  return n;
}
function Dm(A, e, n, l, t, u, r, p, i) {
  var c = Array.prototype.slice.call(arguments, 3);
  try {
    e.apply(n, c);
  } catch (Z) {
    this.onError(Z);
  }
}
function Wm(A, e, n, l, t, u, r, p, i) {
  ((Sn = !1), (Kl = null), Dm.apply(Gm, arguments));
}
function Hm(A, e, n, l, t, u, r, p, i) {
  if ((Wm.apply(this, arguments), Sn)) {
    if (Sn) {
      var c = Kl;
      ((Sn = !1), (Kl = null));
    } else throw Error(d(198));
    Yl || ((Yl = !0), (Ou = c));
  }
}
function Pe(A) {
  var e = A,
    n = A;
  if (A.alternate) for (; e.return; ) e = e.return;
  else {
    A = e;
    do ((e = A), (e.flags & 4098) !== 0 && (n = e.return), (A = e.return));
    while (A);
  }
  return e.tag === 3 ? n : null;
}
function vi(A) {
  if (A.tag === 13) {
    var e = A.memoizedState;
    if (
      (e === null && ((A = A.alternate), A !== null && (e = A.memoizedState)),
      e !== null)
    )
      return e.dehydrated;
  }
  return null;
}
function Pp(A) {
  if (Pe(A) !== A) throw Error(d(188));
}
function Xm(A) {
  var e = A.alternate;
  if (!e) {
    if (((e = Pe(A)), e === null)) throw Error(d(188));
    return e !== A ? null : A;
  }
  for (var n = A, l = e; ; ) {
    var t = n.return;
    if (t === null) break;
    var u = t.alternate;
    if (u === null) {
      if (((l = t.return), l !== null)) {
        n = l;
        continue;
      }
      break;
    }
    if (t.child === u.child) {
      for (u = t.child; u; ) {
        if (u === n) return (Pp(t), A);
        if (u === l) return (Pp(t), e);
        u = u.sibling;
      }
      throw Error(d(188));
    }
    if (n.return !== l.return) ((n = t), (l = u));
    else {
      for (var r = !1, p = t.child; p; ) {
        if (p === n) {
          ((r = !0), (n = t), (l = u));
          break;
        }
        if (p === l) {
          ((r = !0), (l = t), (n = u));
          break;
        }
        p = p.sibling;
      }
      if (!r) {
        for (p = u.child; p; ) {
          if (p === n) {
            ((r = !0), (n = u), (l = t));
            break;
          }
          if (p === l) {
            ((r = !0), (l = u), (n = t));
            break;
          }
          p = p.sibling;
        }
        if (!r) throw Error(d(189));
      }
    }
    if (n.alternate !== l) throw Error(d(190));
  }
  if (n.tag !== 3) throw Error(d(188));
  return n.stateNode.current === n ? A : e;
}
function Ki(A) {
  return ((A = Xm(A)), A !== null ? Yi(A) : null);
}
function Yi(A) {
  if (A.tag === 5 || A.tag === 6) return A;
  for (A = A.child; A !== null; ) {
    var e = Yi(A);
    if (e !== null) return e;
    A = A.sibling;
  }
  return null;
}
function xm(A) {
  if (DA && typeof DA.onCommitFiberRoot === "function")
    try {
      DA.onCommitFiberRoot(ot, A, void 0, (A.current.flags & 128) === 128);
    } catch (e) {}
}
function Km(A) {
  return ((A >>>= 0), A === 0 ? 32 : (31 - ((Nm(A) / vm) | 0)) | 0);
}
function En(A) {
  switch (A & -A) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return A & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return A & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return A;
  }
}
function bl(A, e) {
  var n = A.pendingLanes;
  if (n === 0) return 0;
  var l = 0,
    t = A.suspendedLanes,
    u = A.pingedLanes,
    r = n & 268435455;
  if (r !== 0) {
    var p = r & ~t;
    p !== 0 ? (l = En(p)) : ((u &= r), u !== 0 && (l = En(u)));
  } else ((r = n & ~t), r !== 0 ? (l = En(r)) : u !== 0 && (l = En(u)));
  if (l === 0) return 0;
  if (
    e !== 0 &&
    e !== l &&
    (e & t) === 0 &&
    ((t = l & -l), (u = e & -e), t >= u || (t === 16 && (u & 4194240) !== 0))
  )
    return e;
  if (((l & 4) !== 0 && (l |= n & 16), (e = A.entangledLanes), e !== 0))
    for (A = A.entanglements, e &= l; 0 < e; )
      ((n = 31 - sA(e)), (t = 1 << n), (l |= A[n]), (e &= ~t));
  return l;
}
function Ym(A, e) {
  switch (A) {
    case 1:
    case 2:
    case 4:
      return e + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return e + 5000;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function Fm(A, e) {
  for (
    var {
      suspendedLanes: n,
      pingedLanes: l,
      expirationTimes: t,
      pendingLanes: u,
    } = A;
    0 < u;
  ) {
    var r = 31 - sA(u),
      p = 1 << r,
      i = t[r];
    if (i === -1) {
      if ((p & n) === 0 || (p & l) !== 0) t[r] = Ym(p, e);
    } else i <= e && (A.expiredLanes |= p);
    u &= ~p;
  }
}
function ku(A) {
  return (
    (A = A.pendingLanes & -1073741825),
    A !== 0 ? A : A & 1073741824 ? 1073741824 : 0
  );
}
function gi() {
  var A = Tl;
  return ((Tl <<= 1), (Tl & 4194240) === 0 && (Tl = 64), A);
}
function Bt(A) {
  for (var e = [], n = 0; 31 > n; n++) e.push(A);
  return e;
}
function ll(A, e, n) {
  ((A.pendingLanes |= e),
    e !== 536870912 && ((A.suspendedLanes = 0), (A.pingedLanes = 0)),
    (A = A.eventTimes),
    (e = 31 - sA(e)),
    (A[e] = n));
}
function bm(A, e) {
  var n = A.pendingLanes & ~e;
  ((A.pendingLanes = e),
    (A.suspendedLanes = 0),
    (A.pingedLanes = 0),
    (A.expiredLanes &= e),
    (A.mutableReadLanes &= e),
    (A.entangledLanes &= e),
    (e = A.entanglements));
  var l = A.eventTimes;
  for (A = A.expirationTimes; 0 < n; ) {
    var t = 31 - sA(n),
      u = 1 << t;
    ((e[t] = 0), (l[t] = -1), (A[t] = -1), (n &= ~u));
  }
}
function or(A, e) {
  var n = (A.entangledLanes |= e);
  for (A = A.entanglements; n; ) {
    var l = 31 - sA(n),
      t = 1 << l;
    ((t & e) | (A[l] & e) && (A[l] |= e), (n &= ~t));
  }
}
function _i(A) {
  return (
    (A &= -A),
    1 < A ? (4 < A ? ((A & 268435455) !== 0 ? 16 : 536870912) : 4) : 1
  );
}
function jp(A, e) {
  switch (A) {
    case "focusin":
    case "focusout":
      ee = null;
      break;
    case "dragenter":
    case "dragleave":
      ne = null;
      break;
    case "mouseover":
    case "mouseout":
      le = null;
      break;
    case "pointerover":
    case "pointerout":
      xn.delete(e.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Nn.delete(e.pointerId);
  }
}
function hn(A, e, n, l, t, u) {
  if (A === null || A.nativeEvent !== u)
    return (
      (A = {
        blockedOn: e,
        domEventName: n,
        eventSystemFlags: l,
        nativeEvent: u,
        targetContainers: [t],
      }),
      e !== null && ((e = ul(e)), e !== null && dr(e)),
      A
    );
  return (
    (A.eventSystemFlags |= l),
    (e = A.targetContainers),
    t !== null && e.indexOf(t) === -1 && e.push(t),
    A
  );
}
function gm(A, e, n, l, t) {
  switch (e) {
    case "focusin":
      return ((ee = hn(ee, A, e, n, l, t)), !0);
    case "dragenter":
      return ((ne = hn(ne, A, e, n, l, t)), !0);
    case "mouseover":
      return ((le = hn(le, A, e, n, l, t)), !0);
    case "pointerover":
      var u = t.pointerId;
      return (xn.set(u, hn(xn.get(u) || null, A, e, n, l, t)), !0);
    case "gotpointercapture":
      return (
        (u = t.pointerId),
        Nn.set(u, hn(Nn.get(u) || null, A, e, n, l, t)),
        !0
      );
  }
  return !1;
}
function lq(A) {
  var e = Me(A.target);
  if (e !== null) {
    var n = Pe(e);
    if (n !== null) {
      if (((e = n.tag), e === 13)) {
        if (((e = vi(n)), e !== null)) {
          ((A.blockedOn = e),
            nq(A.priority, function () {
              Aq(n);
            }));
          return;
        }
      } else if (e === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        A.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  A.blockedOn = null;
}
function Dl(A) {
  if (A.blockedOn !== null) return !1;
  for (var e = A.targetContainers; 0 < e.length; ) {
    var n = Pu(A.domEventName, A.eventSystemFlags, e[0], A.nativeEvent);
    if (n === null) {
      n = A.nativeEvent;
      var l = new n.constructor(n.type, n);
      ((Eu = l), n.target.dispatchEvent(l), (Eu = null));
    } else return ((e = ul(n)), e !== null && dr(e), (A.blockedOn = n), !1);
    e.shift();
  }
  return !0;
}
function Dp(A, e, n) {
  Dl(A) && n.delete(e);
}
function _m() {
  ((Uu = !1),
    ee !== null && Dl(ee) && (ee = null),
    ne !== null && Dl(ne) && (ne = null),
    le !== null && Dl(le) && (le = null),
    xn.forEach(Dp),
    Nn.forEach(Dp));
}
function Rn(A, e) {
  A.blockedOn === e &&
    ((A.blockedOn = null),
    Uu ||
      ((Uu = !0), W.unstable_scheduleCallback(W.unstable_NormalPriority, _m)));
}
function vn(A) {
  function e(t) {
    return Rn(t, A);
  }
  if (0 < zl.length) {
    Rn(zl[0], A);
    for (var n = 1; n < zl.length; n++) {
      var l = zl[n];
      l.blockedOn === A && (l.blockedOn = null);
    }
  }
  (ee !== null && Rn(ee, A),
    ne !== null && Rn(ne, A),
    le !== null && Rn(le, A),
    xn.forEach(e),
    Nn.forEach(e));
  for (n = 0; n < gA.length; n++)
    ((l = gA[n]), l.blockedOn === A && (l.blockedOn = null));
  for (; 0 < gA.length && ((n = gA[0]), n.blockedOn === null); )
    (lq(n), n.blockedOn === null && gA.shift());
}
function $m(A, e, n, l) {
  var t = P,
    u = ge.transition;
  ge.transition = null;
  try {
    ((P = 1), hr(A, e, n, l));
  } finally {
    ((P = t), (ge.transition = u));
  }
}
function AI(A, e, n, l) {
  var t = P,
    u = ge.transition;
  ge.transition = null;
  try {
    ((P = 4), hr(A, e, n, l));
  } finally {
    ((P = t), (ge.transition = u));
  }
}
function hr(A, e, n, l) {
  if (Bl) {
    var t = Pu(A, e, n, l);
    if (t === null) (nu(A, e, l, gl, n), jp(A, l));
    else if (gm(t, A, e, n, l)) l.stopPropagation();
    else if ((jp(A, l), e & 4 && -1 < Bm.indexOf(A))) {
      for (; t !== null; ) {
        var u = ul(t);
        if (
          (u !== null && $i(u),
          (u = Pu(A, e, n, l)),
          u === null && nu(A, e, l, gl, n),
          u === t)
        )
          break;
        t = u;
      }
      t !== null && l.stopPropagation();
    } else nu(A, e, l, null, n);
  }
}
function Pu(A, e, n, l) {
  if (((gl = null), (A = Ir(l)), (A = Me(A)), A !== null))
    if (((e = Pe(A)), e === null)) A = null;
    else if (((n = e.tag), n === 13)) {
      if (((A = vi(e)), A !== null)) return A;
      A = null;
    } else if (n === 3) {
      if (e.stateNode.current.memoizedState.isDehydrated)
        return e.tag === 3 ? e.stateNode.containerInfo : null;
      A = null;
    } else e !== A && (A = null);
  return ((gl = A), null);
}
function tq(A) {
  switch (A) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (fm()) {
        case Zr:
          return 1;
        case bi:
          return 4;
        case Fl:
        case Cm:
          return 16;
        case Bi:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
function uq() {
  if (Gl) return Gl;
  var A,
    e = Rr,
    n = e.length,
    l,
    t = "value" in $A ? $A.value : $A.textContent,
    u = t.length;
  for (A = 0; A < n && e[A] === t[A]; A++);
  var r = n - A;
  for (l = 1; l <= r && e[n - l] === t[u - l]; l++);
  return (Gl = t.slice(A, 1 < l ? 1 - l : void 0));
}
function Wl(A) {
  var e = A.keyCode;
  return (
    "charCode" in A
      ? ((A = A.charCode), A === 0 && e === 13 && (A = 13))
      : (A = e),
    A === 10 && (A = 13),
    32 <= A || A === 13 ? A : 0
  );
}
function El() {
  return !0;
}
function Gp() {
  return !1;
}
function ZA(A) {
  function e(n, l, t, u, r) {
    ((this._reactName = n),
      (this._targetInst = t),
      (this.type = l),
      (this.nativeEvent = u),
      (this.target = r),
      (this.currentTarget = null));
    for (var p in A)
      A.hasOwnProperty(p) && ((n = A[p]), (this[p] = n ? n(u) : u[p]));
    return (
      (this.isDefaultPrevented = (
        u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1
      )
        ? El
        : Gp),
      (this.isPropagationStopped = Gp),
      this
    );
  }
  return (
    J(e.prototype, {
      preventDefault: function () {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n &&
          (n.preventDefault
            ? n.preventDefault()
            : typeof n.returnValue !== "unknown" && (n.returnValue = !1),
          (this.isDefaultPrevented = El));
      },
      stopPropagation: function () {
        var n = this.nativeEvent;
        n &&
          (n.stopPropagation
            ? n.stopPropagation()
            : typeof n.cancelBubble !== "unknown" && (n.cancelBubble = !0),
          (this.isPropagationStopped = El));
      },
      persist: function () {},
      isPersistent: El,
    }),
    e
  );
}
function II(A) {
  var e = this.nativeEvent;
  return e.getModifierState ? e.getModifierState(A) : (A = mI[A]) ? !!e[A] : !1;
}
function Mr() {
  return II;
}
function pq(A, e) {
  switch (A) {
    case "keyup":
      return wI.indexOf(e.keyCode) !== -1;
    case "keydown":
      return e.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function iq(A) {
  return ((A = A.detail), typeof A === "object" && "data" in A ? A.data : null);
}
function EI(A, e) {
  switch (A) {
    case "compositionend":
      return iq(e);
    case "keypress":
      if (e.which !== 32) return null;
      return ((Qp = !0), Jp);
    case "textInput":
      return ((A = e.data), A === Jp && Qp ? null : A);
    default:
      return null;
  }
}
function LI(A, e) {
  if (Xe)
    return A === "compositionend" || (!yr && pq(A, e))
      ? ((A = uq()), (Gl = Rr = $A = null), (Xe = !1), A)
      : null;
  switch (A) {
    case "paste":
      return null;
    case "keypress":
      if (!(e.ctrlKey || e.altKey || e.metaKey) || (e.ctrlKey && e.altKey)) {
        if (e.char && 1 < e.char.length) return e.char;
        if (e.which) return String.fromCharCode(e.which);
      }
      return null;
    case "compositionend":
      return rq && e.locale !== "ko" ? null : e.data;
    default:
      return null;
  }
}
function fp(A) {
  var e = A && A.nodeName && A.nodeName.toLowerCase();
  return e === "input" ? !!sI[A.type] : e === "textarea" ? !0 : !1;
}
function qq(A, e, n, l) {
  (Qi(l),
    (e = _l(e, "onChange")),
    0 < e.length &&
      ((n = new Vr("onChange", "change", null, n, l)),
      A.push({ event: n, listeners: e })));
}
function OI(A) {
  Mq(A, 0);
}
function ht(A) {
  var e = fe(A);
  if (ji(e)) return A;
}
function kI(A, e) {
  if (A === "change") return e;
}
function Cp() {
  Dn && (Dn.detachEvent("onpropertychange", cq), (Kn = Dn = null));
}
function cq(A) {
  if (A.propertyName === "value" && ht(Kn)) {
    var e = [];
    (qq(e, Kn, A, Ir(A)), Ni(OI, e));
  }
}
function UI(A, e, n) {
  A === "focusin"
    ? (Cp(), (Dn = e), (Kn = n), Dn.attachEvent("onpropertychange", cq))
    : A === "focusout" && Cp();
}
function PI(A) {
  if (A === "selectionchange" || A === "keyup" || A === "keydown")
    return ht(Kn);
}
function SI(A, e) {
  if (A === "click") return ht(e);
}
function jI(A, e) {
  if (A === "input" || A === "change") return ht(e);
}
function DI(A, e) {
  return (A === e && (A !== 0 || 1 / A === 1 / e)) || (A !== A && e !== e);
}
function Yn(A, e) {
  if (kA(A, e)) return !0;
  if (
    typeof A !== "object" ||
    A === null ||
    typeof e !== "object" ||
    e === null
  )
    return !1;
  var n = Object.keys(A),
    l = Object.keys(e);
  if (n.length !== l.length) return !1;
  for (l = 0; l < n.length; l++) {
    var t = n[l];
    if (!Iu.call(e, t) || !kA(A[t], e[t])) return !1;
  }
  return !0;
}
function xp(A) {
  for (; A && A.firstChild; ) A = A.firstChild;
  return A;
}
function Np(A, e) {
  var n = xp(A);
  A = 0;
  for (var l; n; ) {
    if (n.nodeType === 3) {
      if (((l = A + n.textContent.length), A <= e && l >= e))
        return { node: n, offset: e - A };
      A = l;
    }
    A: {
      for (; n; ) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break A;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = xp(n);
  }
}
function mq(A, e) {
  return A && e
    ? A === e
      ? !0
      : A && A.nodeType === 3
        ? !1
        : e && e.nodeType === 3
          ? mq(A, e.parentNode)
          : "contains" in A
            ? A.contains(e)
            : A.compareDocumentPosition
              ? !!(A.compareDocumentPosition(e) & 16)
              : !1
    : !1;
}
function Iq() {
  for (var A = window, e = vl(); e instanceof A.HTMLIFrameElement; ) {
    try {
      var n = typeof e.contentWindow.location.href === "string";
    } catch (l) {
      n = !1;
    }
    if (n) A = e.contentWindow;
    else break;
    e = vl(A.document);
  }
  return e;
}
function Tr(A) {
  var e = A && A.nodeName && A.nodeName.toLowerCase();
  return (
    e &&
    ((e === "input" &&
      (A.type === "text" ||
        A.type === "search" ||
        A.type === "tel" ||
        A.type === "url" ||
        A.type === "password")) ||
      e === "textarea" ||
      A.contentEditable === "true")
  );
}
function GI(A) {
  var e = Iq(),
    n = A.focusedElem,
    l = A.selectionRange;
  if (
    e !== n &&
    n &&
    n.ownerDocument &&
    mq(n.ownerDocument.documentElement, n)
  ) {
    if (l !== null && Tr(n)) {
      if (
        ((e = l.start),
        (A = l.end),
        A === void 0 && (A = e),
        "selectionStart" in n)
      )
        ((n.selectionStart = e),
          (n.selectionEnd = Math.min(A, n.value.length)));
      else if (
        ((A = ((e = n.ownerDocument || document) && e.defaultView) || window),
        A.getSelection)
      ) {
        A = A.getSelection();
        var t = n.textContent.length,
          u = Math.min(l.start, t);
        ((l = l.end === void 0 ? u : Math.min(l.end, t)),
          !A.extend && u > l && ((t = l), (l = u), (u = t)),
          (t = Np(n, u)));
        var r = Np(n, l);
        t &&
          r &&
          (A.rangeCount !== 1 ||
            A.anchorNode !== t.node ||
            A.anchorOffset !== t.offset ||
            A.focusNode !== r.node ||
            A.focusOffset !== r.offset) &&
          ((e = e.createRange()),
          e.setStart(t.node, t.offset),
          A.removeAllRanges(),
          u > l
            ? (A.addRange(e), A.extend(r.node, r.offset))
            : (e.setEnd(r.node, r.offset), A.addRange(e)));
      }
    }
    e = [];
    for (A = n; (A = A.parentNode); )
      A.nodeType === 1 &&
        e.push({ element: A, left: A.scrollLeft, top: A.scrollTop });
    typeof n.focus === "function" && n.focus();
    for (n = 0; n < e.length; n++)
      ((A = e[n]),
        (A.element.scrollLeft = A.left),
        (A.element.scrollTop = A.top));
  }
}
function vp(A, e, n) {
  var l = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  ju ||
    Je == null ||
    Je !== vl(l) ||
    ((l = Je),
    "selectionStart" in l && Tr(l)
      ? (l = { start: l.selectionStart, end: l.selectionEnd })
      : ((l = (
          (l.ownerDocument && l.ownerDocument.defaultView) ||
          window
        ).getSelection()),
        (l = {
          anchorNode: l.anchorNode,
          anchorOffset: l.anchorOffset,
          focusNode: l.focusNode,
          focusOffset: l.focusOffset,
        })),
    (Gn && Yn(Gn, l)) ||
      ((Gn = l),
      (l = _l(Su, "onSelect")),
      0 < l.length &&
        ((e = new Vr("onSelect", "select", null, e, n)),
        A.push({ event: e, listeners: l }),
        (e.target = Je))));
}
function Ll(A, e) {
  var n = {};
  return (
    (n[A.toLowerCase()] = e.toLowerCase()),
    (n["Webkit" + A] = "webkit" + e),
    (n["Moz" + A] = "moz" + e),
    n
  );
}
function Rt(A) {
  if (Au[A]) return Au[A];
  if (!Qe[A]) return A;
  var e = Qe[A],
    n;
  for (n in e) if (e.hasOwnProperty(n) && n in Zq) return (Au[A] = e[n]);
  return A;
}
function ce(A, e) {
  (Vq.set(A, e), Ue(e, [A]));
}
function Yp(A, e, n) {
  var l = A.type || "unknown-event";
  ((A.currentTarget = n), Hm(l, e, void 0, A), (A.currentTarget = null));
}
function Mq(A, e) {
  e = (e & 4) !== 0;
  for (var n = 0; n < A.length; n++) {
    var l = A[n],
      t = l.event;
    l = l.listeners;
    A: {
      var u = void 0;
      if (e)
        for (var r = l.length - 1; 0 <= r; r--) {
          var p = l[r],
            i = p.instance,
            c = p.currentTarget;
          if (((p = p.listener), i !== u && t.isPropagationStopped())) break A;
          (Yp(t, p, c), (u = i));
        }
      else
        for (r = 0; r < l.length; r++) {
          if (
            ((p = l[r]),
            (i = p.instance),
            (c = p.currentTarget),
            (p = p.listener),
            i !== u && t.isPropagationStopped())
          )
            break A;
          (Yp(t, p, c), (u = i));
        }
    }
  }
  if (Yl) throw ((A = Ou), (Yl = !1), (Ou = null), A);
}
function j(A, e) {
  var n = e[Qu];
  n === void 0 && (n = e[Qu] = new Set());
  var l = A + "__bubble";
  n.has(l) || (yq(e, A, 2, !1), n.add(l));
}
function eu(A, e, n) {
  var l = 0;
  (e && (l |= 4), yq(n, A, l, e));
}
function Fn(A) {
  if (!A[sl]) {
    ((A[sl] = !0),
      Oi.forEach(function (n) {
        n !== "selectionchange" && (HI.has(n) || eu(n, !1, A), eu(n, !0, A));
      }));
    var e = A.nodeType === 9 ? A : A.ownerDocument;
    e === null || e[sl] || ((e[sl] = !0), eu("selectionchange", !1, e));
  }
}
function yq(A, e, n, l) {
  switch (tq(e)) {
    case 1:
      var t = $m;
      break;
    case 4:
      t = AI;
      break;
    default:
      t = hr;
  }
  ((n = t.bind(null, e, n, A)),
    (t = void 0),
    !su ||
      (e !== "touchstart" && e !== "touchmove" && e !== "wheel") ||
      (t = !0),
    l
      ? t !== void 0
        ? A.addEventListener(e, n, { capture: !0, passive: t })
        : A.addEventListener(e, n, !0)
      : t !== void 0
        ? A.addEventListener(e, n, { passive: t })
        : A.addEventListener(e, n, !1));
}
function nu(A, e, n, l, t) {
  var u = l;
  if ((e & 1) === 0 && (e & 2) === 0 && l !== null)
    A: for (;;) {
      if (l === null) return;
      var r = l.tag;
      if (r === 3 || r === 4) {
        var p = l.stateNode.containerInfo;
        if (p === t || (p.nodeType === 8 && p.parentNode === t)) break;
        if (r === 4)
          for (r = l.return; r !== null; ) {
            var i = r.tag;
            if (i === 3 || i === 4) {
              if (
                ((i = r.stateNode.containerInfo),
                i === t || (i.nodeType === 8 && i.parentNode === t))
              )
                return;
            }
            r = r.return;
          }
        for (; p !== null; ) {
          if (((r = Me(p)), r === null)) return;
          if (((i = r.tag), i === 5 || i === 6)) {
            l = u = r;
            continue A;
          }
          p = p.parentNode;
        }
      }
      l = l.return;
    }
  Ni(function () {
    var c = u,
      Z = Ir(n),
      o = [];
    A: {
      var I = Vq.get(A);
      if (I !== void 0) {
        var V = Vr,
          M = A;
        switch (A) {
          case "keypress":
            if (Wl(n) === 0) break A;
          case "keydown":
          case "keyup":
            V = oI;
            break;
          case "focusin":
            ((M = "focus"), (V = $t));
            break;
          case "focusout":
            ((M = "blur"), (V = $t));
            break;
          case "beforeblur":
          case "afterblur":
            V = $t;
            break;
          case "click":
            if (n.button === 2) break A;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            V = Wp;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            V = lI;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            V = RI;
            break;
          case oq:
          case dq:
          case hq:
            V = rI;
            break;
          case Rq:
            V = MI;
            break;
          case "scroll":
            V = eI;
            break;
          case "wheel":
            V = TI;
            break;
          case "copy":
          case "cut":
          case "paste":
            V = iI;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            V = Xp;
        }
        var T = (e & 4) !== 0,
          z = !T && A === "scroll",
          a = T ? (I !== null ? I + "Capture" : null) : I;
        T = [];
        for (var q = c, m; q !== null; ) {
          m = q;
          var h = m.stateNode;
          if (
            (m.tag === 5 &&
              h !== null &&
              ((m = h),
              a !== null && ((h = Cn(q, a)), h != null && T.push(bn(q, h, m)))),
            z)
          )
            break;
          q = q.return;
        }
        0 < T.length &&
          ((I = new V(I, M, null, n, Z)), o.push({ event: I, listeners: T }));
      }
    }
    if ((e & 7) === 0) {
      A: {
        if (
          ((I = A === "mouseover" || A === "pointerover"),
          (V = A === "mouseout" || A === "pointerout"),
          I &&
            n !== Eu &&
            (M = n.relatedTarget || n.fromElement) &&
            (Me(M) || M[CA]))
        )
          break A;
        if (V || I) {
          if (
            ((I =
              Z.window === Z
                ? Z
                : (I = Z.ownerDocument)
                  ? I.defaultView || I.parentWindow
                  : window),
            V)
          ) {
            if (
              ((M = n.relatedTarget || n.toElement),
              (V = c),
              (M = M ? Me(M) : null),
              M !== null &&
                ((z = Pe(M)), M !== z || (M.tag !== 5 && M.tag !== 6)))
            )
              M = null;
          } else ((V = null), (M = c));
          if (V !== M) {
            if (
              ((T = Wp),
              (h = "onMouseLeave"),
              (a = "onMouseEnter"),
              (q = "mouse"),
              A === "pointerout" || A === "pointerover")
            )
              ((T = Xp),
                (h = "onPointerLeave"),
                (a = "onPointerEnter"),
                (q = "pointer"));
            if (
              ((z = V == null ? I : fe(V)),
              (m = M == null ? I : fe(M)),
              (I = new T(h, q + "leave", V, n, Z)),
              (I.target = z),
              (I.relatedTarget = m),
              (h = null),
              Me(Z) === c &&
                ((T = new T(a, q + "enter", M, n, Z)),
                (T.target = m),
                (T.relatedTarget = z),
                (h = T)),
              (z = h),
              V && M)
            )
              e: {
                ((T = V), (a = M), (q = 0));
                for (m = T; m; m = De(m)) q++;
                m = 0;
                for (h = a; h; h = De(h)) m++;
                for (; 0 < q - m; ) ((T = De(T)), q--);
                for (; 0 < m - q; ) ((a = De(a)), m--);
                for (; q--; ) {
                  if (T === a || (a !== null && T === a.alternate)) break e;
                  ((T = De(T)), (a = De(a)));
                }
                T = null;
              }
            else T = null;
            (V !== null && Fp(o, I, V, T, !1),
              M !== null && z !== null && Fp(o, z, M, T, !0));
          }
        }
      }
      A: {
        if (
          ((I = c ? fe(c) : window),
          (V = I.nodeName && I.nodeName.toLowerCase()),
          V === "select" || (V === "input" && I.type === "file"))
        )
          var w = kI;
        else if (fp(I))
          if (aq) w = jI;
          else {
            w = PI;
            var E = UI;
          }
        else
          (V = I.nodeName) &&
            V.toLowerCase() === "input" &&
            (I.type === "checkbox" || I.type === "radio") &&
            (w = SI);
        if (w && (w = w(A, c))) {
          qq(o, w, n, Z);
          break A;
        }
        (E && E(A, I, c),
          A === "focusout" &&
            (E = I._wrapperState) &&
            E.controlled &&
            I.type === "number" &&
            Mu(I, "number", I.value));
      }
      switch (((E = c ? fe(c) : window), A)) {
        case "focusin":
          if (fp(E) || E.contentEditable === "true")
            ((Je = E), (Su = c), (Gn = null));
          break;
        case "focusout":
          Gn = Su = Je = null;
          break;
        case "mousedown":
          ju = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          ((ju = !1), vp(o, n, Z));
          break;
        case "selectionchange":
          if (WI) break;
        case "keydown":
        case "keyup":
          vp(o, n, Z);
      }
      var L;
      if (yr)
        A: {
          switch (A) {
            case "compositionstart":
              var O = "onCompositionStart";
              break A;
            case "compositionend":
              O = "onCompositionEnd";
              break A;
            case "compositionupdate":
              O = "onCompositionUpdate";
              break A;
          }
          O = void 0;
        }
      else
        Xe
          ? pq(A, n) && (O = "onCompositionEnd")
          : A === "keydown" && n.keyCode === 229 && (O = "onCompositionStart");
      if (
        (O &&
          (rq &&
            n.locale !== "ko" &&
            (Xe || O !== "onCompositionStart"
              ? O === "onCompositionEnd" && Xe && (L = uq())
              : (($A = Z),
                (Rr = "value" in $A ? $A.value : $A.textContent),
                (Xe = !0))),
          (E = _l(c, O)),
          0 < E.length &&
            ((O = new Hp(O, A, null, n, Z)),
            o.push({ event: O, listeners: E }),
            L ? (O.data = L) : ((L = iq(n)), L !== null && (O.data = L)))),
        (L = zI ? EI(A, n) : LI(A, n)))
      )
        ((c = _l(c, "onBeforeInput")),
          0 < c.length &&
            ((Z = new Hp("onBeforeInput", "beforeinput", null, n, Z)),
            o.push({ event: Z, listeners: c }),
            (Z.data = L)));
    }
    Mq(o, e);
  });
}
function bn(A, e, n) {
  return { instance: A, listener: e, currentTarget: n };
}
function _l(A, e) {
  for (var n = e + "Capture", l = []; A !== null; ) {
    var t = A,
      u = t.stateNode;
    (t.tag === 5 &&
      u !== null &&
      ((t = u),
      (u = Cn(A, n)),
      u != null && l.unshift(bn(A, u, t)),
      (u = Cn(A, e)),
      u != null && l.push(bn(A, u, t))),
      (A = A.return));
  }
  return l;
}
function De(A) {
  if (A === null) return null;
  do A = A.return;
  while (A && A.tag !== 5);
  return A ? A : null;
}
function Fp(A, e, n, l, t) {
  for (var u = e._reactName, r = []; n !== null && n !== l; ) {
    var p = n,
      i = p.alternate,
      c = p.stateNode;
    if (i !== null && i === l) break;
    (p.tag === 5 &&
      c !== null &&
      ((p = c),
      t
        ? ((i = Cn(n, u)), i != null && r.unshift(bn(n, i, p)))
        : t || ((i = Cn(n, u)), i != null && r.push(bn(n, i, p)))),
      (n = n.return));
  }
  r.length !== 0 && A.push({ event: e, listeners: r });
}
function bp(A) {
  return (typeof A === "string" ? A : "" + A)
    .replace(
      XI,
      `
`,
    )
    .replace(JI, "");
}
function Ol(A, e, n) {
  if (((e = bp(e)), bp(A) !== e && n)) throw Error(d(425));
}
function $l() {}
function Xu(A, e) {
  return (
    A === "textarea" ||
    A === "noscript" ||
    typeof e.children === "string" ||
    typeof e.children === "number" ||
    (typeof e.dangerouslySetInnerHTML === "object" &&
      e.dangerouslySetInnerHTML !== null &&
      e.dangerouslySetInnerHTML.__html != null)
  );
}
function CI(A) {
  setTimeout(function () {
    throw A;
  });
}
function lu(A, e) {
  var n = e,
    l = 0;
  do {
    var t = n.nextSibling;
    if ((A.removeChild(n), t && t.nodeType === 8))
      if (((n = t.data), n === "/$")) {
        if (l === 0) {
          (A.removeChild(t), vn(e));
          return;
        }
        l--;
      } else (n !== "$" && n !== "$?" && n !== "$!") || l++;
    n = t;
  } while (n);
  vn(e);
}
function te(A) {
  for (; A != null; A = A.nextSibling) {
    var e = A.nodeType;
    if (e === 1 || e === 3) break;
    if (e === 8) {
      if (((e = A.data), e === "$" || e === "$!" || e === "$?")) break;
      if (e === "/$") return null;
    }
  }
  return A;
}
function gp(A) {
  A = A.previousSibling;
  for (var e = 0; A; ) {
    if (A.nodeType === 8) {
      var n = A.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (e === 0) return A;
        e--;
      } else n === "/$" && e++;
    }
    A = A.previousSibling;
  }
  return null;
}
function Me(A) {
  var e = A[jA];
  if (e) return e;
  for (var n = A.parentNode; n; ) {
    if ((e = n[CA] || n[jA])) {
      if (
        ((n = e.alternate),
        e.child !== null || (n !== null && n.child !== null))
      )
        for (A = gp(A); A !== null; ) {
          if ((n = A[jA])) return n;
          A = gp(A);
        }
      return e;
    }
    ((A = n), (n = A.parentNode));
  }
  return null;
}
function ul(A) {
  return (
    (A = A[jA] || A[CA]),
    !A || (A.tag !== 5 && A.tag !== 6 && A.tag !== 13 && A.tag !== 3) ? null : A
  );
}
function fe(A) {
  if (A.tag === 5 || A.tag === 6) return A.stateNode;
  throw Error(d(33));
}
function Vt(A) {
  return A[Bn] || null;
}
function me(A) {
  return { current: A };
}
function D(A) {
  0 > Ce || ((A.current = fu[Ce]), (fu[Ce] = null), Ce--);
}
function S(A, e) {
  (Ce++, (fu[Ce] = A.current), (A.current = e));
}
function en(A, e) {
  var n = A.type.contextTypes;
  if (!n) return ae;
  var l = A.stateNode;
  if (l && l.__reactInternalMemoizedUnmaskedChildContext === e)
    return l.__reactInternalMemoizedMaskedChildContext;
  var t = {},
    u;
  for (u in n) t[u] = e[u];
  return (
    l &&
      ((A = A.stateNode),
      (A.__reactInternalMemoizedUnmaskedChildContext = e),
      (A.__reactInternalMemoizedMaskedChildContext = t)),
    t
  );
}
function qA(A) {
  return ((A = A.childContextTypes), A !== null && A !== void 0);
}
function At() {
  (D(iA), D(eA));
}
function _p(A, e, n) {
  if (eA.current !== ae) throw Error(d(168));
  (S(eA, e), S(iA, n));
}
function Tq(A, e, n) {
  var l = A.stateNode;
  if (((e = e.childContextTypes), typeof l.getChildContext !== "function"))
    return n;
  l = l.getChildContext();
  for (var t in l) if (!(t in e)) throw Error(d(108, Um(A) || "Unknown", t));
  return J({}, n, l);
}
function et(A) {
  return (
    (A =
      ((A = A.stateNode) && A.__reactInternalMemoizedMergedChildContext) || ae),
    (Ee = eA.current),
    S(eA, A),
    S(iA, iA.current),
    !0
  );
}
function $p(A, e, n) {
  var l = A.stateNode;
  if (!l) throw Error(d(169));
  (n
    ? ((A = Tq(A, e, Ee)),
      (l.__reactInternalMemoizedMergedChildContext = A),
      D(iA),
      D(eA),
      S(eA, A))
    : D(iA),
    S(iA, n));
}
function wq(A) {
  HA === null ? (HA = [A]) : HA.push(A);
}
function vI(A) {
  ((Mt = !0), wq(A));
}
function Ie() {
  if (!tu && HA !== null) {
    tu = !0;
    var A = 0,
      e = P;
    try {
      var n = HA;
      for (P = 1; A < n.length; A++) {
        var l = n[A];
        do l = l(!0);
        while (l !== null);
      }
      ((HA = null), (Mt = !1));
    } catch (t) {
      throw (HA !== null && (HA = HA.slice(A + 1)), Fi(Zr, Ie), t);
    } finally {
      ((P = e), (tu = !1));
    }
  }
  return null;
}
function Re(A, e) {
  ((xe[Ne++] = lt), (xe[Ne++] = nt), (nt = A), (lt = e));
}
function zq(A, e, n) {
  ((dA[hA++] = XA), (dA[hA++] = JA), (dA[hA++] = Le), (Le = A));
  var l = XA;
  A = JA;
  var t = 32 - sA(l) - 1;
  ((l &= ~(1 << t)), (n += 1));
  var u = 32 - sA(e) + t;
  if (30 < u) {
    var r = t - (t % 5);
    ((u = (l & ((1 << r) - 1)).toString(32)),
      (l >>= r),
      (t -= r),
      (XA = (1 << (32 - sA(e) + t)) | (n << t) | l),
      (JA = u + A));
  } else ((XA = (1 << u) | (n << t) | l), (JA = A));
}
function wr(A) {
  A.return !== null && (Re(A, 1), zq(A, 1, 0));
}
function zr(A) {
  for (; A === nt; )
    ((nt = xe[--Ne]), (xe[Ne] = null), (lt = xe[--Ne]), (xe[Ne] = null));
  for (; A === Le; )
    ((Le = dA[--hA]),
      (dA[hA] = null),
      (JA = dA[--hA]),
      (dA[hA] = null),
      (XA = dA[--hA]),
      (dA[hA] = null));
}
function Eq(A, e) {
  var n = RA(5, null, null, 0);
  ((n.elementType = "DELETED"),
    (n.stateNode = e),
    (n.return = A),
    (e = A.deletions),
    e === null ? ((A.deletions = [n]), (A.flags |= 16)) : e.push(n));
}
function Ai(A, e) {
  switch (A.tag) {
    case 5:
      var n = A.type;
      return (
        (e =
          e.nodeType !== 1 || n.toLowerCase() !== e.nodeName.toLowerCase()
            ? null
            : e),
        e !== null
          ? ((A.stateNode = e), (IA = A), (mA = te(e.firstChild)), !0)
          : !1
      );
    case 6:
      return (
        (e = A.pendingProps === "" || e.nodeType !== 3 ? null : e),
        e !== null ? ((A.stateNode = e), (IA = A), (mA = null), !0) : !1
      );
    case 13:
      return (
        (e = e.nodeType !== 8 ? null : e),
        e !== null
          ? ((n = Le !== null ? { id: XA, overflow: JA } : null),
            (A.memoizedState = {
              dehydrated: e,
              treeContext: n,
              retryLane: 1073741824,
            }),
            (n = RA(18, null, null, 0)),
            (n.stateNode = e),
            (n.return = A),
            (A.child = n),
            (IA = A),
            (mA = null),
            !0)
          : !1
      );
    default:
      return !1;
  }
}
function Cu(A) {
  return (A.mode & 1) !== 0 && (A.flags & 128) === 0;
}
function xu(A) {
  if (G) {
    var e = mA;
    if (e) {
      var n = e;
      if (!Ai(A, e)) {
        if (Cu(A)) throw Error(d(418));
        e = te(n.nextSibling);
        var l = IA;
        e && Ai(A, e)
          ? Eq(l, n)
          : ((A.flags = (A.flags & -4097) | 2), (G = !1), (IA = A));
      }
    } else {
      if (Cu(A)) throw Error(d(418));
      ((A.flags = (A.flags & -4097) | 2), (G = !1), (IA = A));
    }
  }
}
function ei(A) {
  for (A = A.return; A !== null && A.tag !== 5 && A.tag !== 3 && A.tag !== 13; )
    A = A.return;
  IA = A;
}
function kl(A) {
  if (A !== IA) return !1;
  if (!G) return (ei(A), (G = !0), !1);
  var e;
  if (
    ((e = A.tag !== 3) &&
      !(e = A.tag !== 5) &&
      ((e = A.type),
      (e = e !== "head" && e !== "body" && !Xu(A.type, A.memoizedProps))),
    e && (e = mA))
  ) {
    if (Cu(A)) throw (Lq(), Error(d(418)));
    for (; e; ) (Eq(A, e), (e = te(e.nextSibling)));
  }
  if ((ei(A), A.tag === 13)) {
    if (((A = A.memoizedState), (A = A !== null ? A.dehydrated : null), !A))
      throw Error(d(317));
    A: {
      A = A.nextSibling;
      for (e = 0; A; ) {
        if (A.nodeType === 8) {
          var n = A.data;
          if (n === "/$") {
            if (e === 0) {
              mA = te(A.nextSibling);
              break A;
            }
            e--;
          } else (n !== "$" && n !== "$!" && n !== "$?") || e++;
        }
        A = A.nextSibling;
      }
      mA = null;
    }
  } else mA = IA ? te(A.stateNode.nextSibling) : null;
  return !0;
}
function Lq() {
  for (var A = mA; A; ) A = te(A.nextSibling);
}
function nn() {
  ((mA = IA = null), (G = !1));
}
function Er(A) {
  LA === null ? (LA = [A]) : LA.push(A);
}
function Mn(A, e, n) {
  if (
    ((A = n.ref),
    A !== null && typeof A !== "function" && typeof A !== "object")
  ) {
    if (n._owner) {
      if (((n = n._owner), n)) {
        if (n.tag !== 1) throw Error(d(309));
        var l = n.stateNode;
      }
      if (!l) throw Error(d(147, A));
      var t = l,
        u = "" + A;
      if (
        e !== null &&
        e.ref !== null &&
        typeof e.ref === "function" &&
        e.ref._stringRef === u
      )
        return e.ref;
      return (
        (e = function (r) {
          var p = t.refs;
          r === null ? delete p[u] : (p[u] = r);
        }),
        (e._stringRef = u),
        e
      );
    }
    if (typeof A !== "string") throw Error(d(284));
    if (!n._owner) throw Error(d(290, A));
  }
  return A;
}
function Ul(A, e) {
  throw (
    (A = Object.prototype.toString.call(e)),
    Error(
      d(
        31,
        A === "[object Object]"
          ? "object with keys {" + Object.keys(e).join(", ") + "}"
          : A,
      ),
    )
  );
}
function ni(A) {
  var e = A._init;
  return e(A._payload);
}
function sq(A) {
  function e(a, q) {
    if (A) {
      var m = a.deletions;
      m === null ? ((a.deletions = [q]), (a.flags |= 16)) : m.push(q);
    }
  }
  function n(a, q) {
    if (!A) return null;
    for (; q !== null; ) (e(a, q), (q = q.sibling));
    return null;
  }
  function l(a, q) {
    for (a = new Map(); q !== null; )
      (q.key !== null ? a.set(q.key, q) : a.set(q.index, q), (q = q.sibling));
    return a;
  }
  function t(a, q) {
    return ((a = ie(a, q)), (a.index = 0), (a.sibling = null), a);
  }
  function u(a, q, m) {
    if (((a.index = m), !A)) return ((a.flags |= 1048576), q);
    if (((m = a.alternate), m !== null))
      return ((m = m.index), m < q ? ((a.flags |= 2), q) : m);
    return ((a.flags |= 2), q);
  }
  function r(a) {
    return (A && a.alternate === null && (a.flags |= 2), a);
  }
  function p(a, q, m, h) {
    if (q === null || q.tag !== 6)
      return ((q = cu(m, a.mode, h)), (q.return = a), q);
    return ((q = t(q, m)), (q.return = a), q);
  }
  function i(a, q, m, h) {
    var w = m.type;
    if (w === He) return Z(a, q, m.props.children, h, m.key);
    if (
      q !== null &&
      (q.elementType === w ||
        (typeof w === "object" &&
          w !== null &&
          w.$$typeof === bA &&
          ni(w) === q.type))
    )
      return ((h = t(q, m.props)), (h.ref = Mn(a, q, m)), (h.return = a), h);
    return (
      (h = Nl(m.type, m.key, m.props, null, a.mode, h)),
      (h.ref = Mn(a, q, m)),
      (h.return = a),
      h
    );
  }
  function c(a, q, m, h) {
    if (
      q === null ||
      q.tag !== 4 ||
      q.stateNode.containerInfo !== m.containerInfo ||
      q.stateNode.implementation !== m.implementation
    )
      return ((q = mu(m, a.mode, h)), (q.return = a), q);
    return ((q = t(q, m.children || [])), (q.return = a), q);
  }
  function Z(a, q, m, h, w) {
    if (q === null || q.tag !== 7)
      return ((q = ze(m, a.mode, h, w)), (q.return = a), q);
    return ((q = t(q, m)), (q.return = a), q);
  }
  function o(a, q, m) {
    if ((typeof q === "string" && q !== "") || typeof q === "number")
      return ((q = cu("" + q, a.mode, m)), (q.return = a), q);
    if (typeof q === "object" && q !== null) {
      switch (q.$$typeof) {
        case Vl:
          return (
            (m = Nl(q.type, q.key, q.props, null, a.mode, m)),
            (m.ref = Mn(a, null, q)),
            (m.return = a),
            m
          );
        case We:
          return ((q = mu(q, a.mode, m)), (q.return = a), q);
        case bA:
          var h = q._init;
          return o(a, h(q._payload), m);
      }
      if (zn(q) || dn(q))
        return ((q = ze(q, a.mode, m, null)), (q.return = a), q);
      Ul(a, q);
    }
    return null;
  }
  function I(a, q, m, h) {
    var w = q !== null ? q.key : null;
    if ((typeof m === "string" && m !== "") || typeof m === "number")
      return w !== null ? null : p(a, q, "" + m, h);
    if (typeof m === "object" && m !== null) {
      switch (m.$$typeof) {
        case Vl:
          return m.key === w ? i(a, q, m, h) : null;
        case We:
          return m.key === w ? c(a, q, m, h) : null;
        case bA:
          return ((w = m._init), I(a, q, w(m._payload), h));
      }
      if (zn(m) || dn(m)) return w !== null ? null : Z(a, q, m, h, null);
      Ul(a, m);
    }
    return null;
  }
  function V(a, q, m, h, w) {
    if ((typeof h === "string" && h !== "") || typeof h === "number")
      return ((a = a.get(m) || null), p(q, a, "" + h, w));
    if (typeof h === "object" && h !== null) {
      switch (h.$$typeof) {
        case Vl:
          return (
            (a = a.get(h.key === null ? m : h.key) || null),
            i(q, a, h, w)
          );
        case We:
          return (
            (a = a.get(h.key === null ? m : h.key) || null),
            c(q, a, h, w)
          );
        case bA:
          var E = h._init;
          return V(a, q, m, E(h._payload), w);
      }
      if (zn(h) || dn(h)) return ((a = a.get(m) || null), Z(q, a, h, w, null));
      Ul(q, h);
    }
    return null;
  }
  function M(a, q, m, h) {
    for (
      var w = null, E = null, L = q, O = (q = 0), v = null;
      L !== null && O < m.length;
      O++
    ) {
      L.index > O ? ((v = L), (L = null)) : (v = L.sibling);
      var U = I(a, L, m[O], h);
      if (U === null) {
        L === null && (L = v);
        break;
      }
      (A && L && U.alternate === null && e(a, L),
        (q = u(U, q, O)),
        E === null ? (w = U) : (E.sibling = U),
        (E = U),
        (L = v));
    }
    if (O === m.length) return (n(a, L), G && Re(a, O), w);
    if (L === null) {
      for (; O < m.length; O++)
        ((L = o(a, m[O], h)),
          L !== null &&
            ((q = u(L, q, O)),
            E === null ? (w = L) : (E.sibling = L),
            (E = L)));
      return (G && Re(a, O), w);
    }
    for (L = l(a, L); O < m.length; O++)
      ((v = V(L, a, O, m[O], h)),
        v !== null &&
          (A && v.alternate !== null && L.delete(v.key === null ? O : v.key),
          (q = u(v, q, O)),
          E === null ? (w = v) : (E.sibling = v),
          (E = v)));
    return (
      A &&
        L.forEach(function (KA) {
          return e(a, KA);
        }),
      G && Re(a, O),
      w
    );
  }
  function T(a, q, m, h) {
    var w = dn(m);
    if (typeof w !== "function") throw Error(d(150));
    if (((m = w.call(m)), m == null)) throw Error(d(151));
    for (
      var E = (w = null), L = q, O = (q = 0), v = null, U = m.next();
      L !== null && !U.done;
      O++, U = m.next()
    ) {
      L.index > O ? ((v = L), (L = null)) : (v = L.sibling);
      var KA = I(a, L, U.value, h);
      if (KA === null) {
        L === null && (L = v);
        break;
      }
      (A && L && KA.alternate === null && e(a, L),
        (q = u(KA, q, O)),
        E === null ? (w = KA) : (E.sibling = KA),
        (E = KA),
        (L = v));
    }
    if (U.done) return (n(a, L), G && Re(a, O), w);
    if (L === null) {
      for (; !U.done; O++, U = m.next())
        ((U = o(a, U.value, h)),
          U !== null &&
            ((q = u(U, q, O)),
            E === null ? (w = U) : (E.sibling = U),
            (E = U)));
      return (G && Re(a, O), w);
    }
    for (L = l(a, L); !U.done; O++, U = m.next())
      ((U = V(L, a, O, U.value, h)),
        U !== null &&
          (A && U.alternate !== null && L.delete(U.key === null ? O : U.key),
          (q = u(U, q, O)),
          E === null ? (w = U) : (E.sibling = U),
          (E = U)));
    return (
      A &&
        L.forEach(function (Ac) {
          return e(a, Ac);
        }),
      G && Re(a, O),
      w
    );
  }
  function z(a, q, m, h) {
    if (
      (typeof m === "object" &&
        m !== null &&
        m.type === He &&
        m.key === null &&
        (m = m.props.children),
      typeof m === "object" && m !== null)
    ) {
      switch (m.$$typeof) {
        case Vl:
          A: {
            for (var w = m.key, E = q; E !== null; ) {
              if (E.key === w) {
                if (((w = m.type), w === He)) {
                  if (E.tag === 7) {
                    (n(a, E.sibling),
                      (q = t(E, m.props.children)),
                      (q.return = a),
                      (a = q));
                    break A;
                  }
                } else if (
                  E.elementType === w ||
                  (typeof w === "object" &&
                    w !== null &&
                    w.$$typeof === bA &&
                    ni(w) === E.type)
                ) {
                  (n(a, E.sibling),
                    (q = t(E, m.props)),
                    (q.ref = Mn(a, E, m)),
                    (q.return = a),
                    (a = q));
                  break A;
                }
                n(a, E);
                break;
              } else e(a, E);
              E = E.sibling;
            }
            m.type === He
              ? ((q = ze(m.props.children, a.mode, h, m.key)),
                (q.return = a),
                (a = q))
              : ((h = Nl(m.type, m.key, m.props, null, a.mode, h)),
                (h.ref = Mn(a, q, m)),
                (h.return = a),
                (a = h));
          }
          return r(a);
        case We:
          A: {
            for (E = m.key; q !== null; ) {
              if (q.key === E)
                if (
                  q.tag === 4 &&
                  q.stateNode.containerInfo === m.containerInfo &&
                  q.stateNode.implementation === m.implementation
                ) {
                  (n(a, q.sibling),
                    (q = t(q, m.children || [])),
                    (q.return = a),
                    (a = q));
                  break A;
                } else {
                  n(a, q);
                  break;
                }
              else e(a, q);
              q = q.sibling;
            }
            ((q = mu(m, a.mode, h)), (q.return = a), (a = q));
          }
          return r(a);
        case bA:
          return ((E = m._init), z(a, q, E(m._payload), h));
      }
      if (zn(m)) return M(a, q, m, h);
      if (dn(m)) return T(a, q, m, h);
      Ul(a, m);
    }
    return (typeof m === "string" && m !== "") || typeof m === "number"
      ? ((m = "" + m),
        q !== null && q.tag === 6
          ? (n(a, q.sibling), (q = t(q, m)), (q.return = a), (a = q))
          : (n(a, q), (q = cu(m, a.mode, h)), (q.return = a), (a = q)),
        r(a))
      : n(a, q);
  }
  return z;
}
function sr() {
  Lr = ve = ut = null;
}
function Or(A) {
  var e = tt.current;
  (D(tt), (A._currentValue = e));
}
function Nu(A, e, n) {
  for (; A !== null; ) {
    var l = A.alternate;
    if (
      ((A.childLanes & e) !== e
        ? ((A.childLanes |= e), l !== null && (l.childLanes |= e))
        : l !== null && (l.childLanes & e) !== e && (l.childLanes |= e),
      A === n)
    )
      break;
    A = A.return;
  }
}
function _e(A, e) {
  ((ut = A),
    (Lr = ve = null),
    (A = A.dependencies),
    A !== null &&
      A.firstContext !== null &&
      ((A.lanes & e) !== 0 && (pA = !0), (A.firstContext = null)));
}
function MA(A) {
  var e = A._currentValue;
  if (Lr !== A)
    if (((A = { context: A, memoizedValue: e, next: null }), ve === null)) {
      if (ut === null) throw Error(d(308));
      ((ve = A), (ut.dependencies = { lanes: 0, firstContext: A }));
    } else ve = ve.next = A;
  return e;
}
function kr(A) {
  ye === null ? (ye = [A]) : ye.push(A);
}
function kq(A, e, n, l) {
  var t = e.interleaved;
  return (
    t === null ? ((n.next = n), kr(e)) : ((n.next = t.next), (t.next = n)),
    (e.interleaved = n),
    xA(A, l)
  );
}
function xA(A, e) {
  A.lanes |= e;
  var n = A.alternate;
  (n !== null && (n.lanes |= e), (n = A));
  for (A = A.return; A !== null; )
    ((A.childLanes |= e),
      (n = A.alternate),
      n !== null && (n.childLanes |= e),
      (n = A),
      (A = A.return));
  return n.tag === 3 ? n.stateNode : null;
}
function Ur(A) {
  A.updateQueue = {
    baseState: A.memoizedState,
    firstBaseUpdate: null,
    lastBaseUpdate: null,
    shared: { pending: null, interleaved: null, lanes: 0 },
    effects: null,
  };
}
function Uq(A, e) {
  ((A = A.updateQueue),
    e.updateQueue === A &&
      (e.updateQueue = {
        baseState: A.baseState,
        firstBaseUpdate: A.firstBaseUpdate,
        lastBaseUpdate: A.lastBaseUpdate,
        shared: A.shared,
        effects: A.effects,
      }));
}
function QA(A, e) {
  return {
    eventTime: A,
    lane: e,
    tag: 0,
    payload: null,
    callback: null,
    next: null,
  };
}
function ue(A, e, n) {
  var l = A.updateQueue;
  if (l === null) return null;
  if (((l = l.shared), (k & 2) !== 0)) {
    var t = l.pending;
    return (
      t === null ? (e.next = e) : ((e.next = t.next), (t.next = e)),
      (l.pending = e),
      xA(A, n)
    );
  }
  return (
    (t = l.interleaved),
    t === null ? ((e.next = e), kr(l)) : ((e.next = t.next), (t.next = e)),
    (l.interleaved = e),
    xA(A, n)
  );
}
function Xl(A, e, n) {
  if (
    ((e = e.updateQueue), e !== null && ((e = e.shared), (n & 4194240) !== 0))
  ) {
    var l = e.lanes;
    ((l &= A.pendingLanes), (n |= l), (e.lanes = n), or(A, n));
  }
}
function li(A, e) {
  var { updateQueue: n, alternate: l } = A;
  if (l !== null && ((l = l.updateQueue), n === l)) {
    var t = null,
      u = null;
    if (((n = n.firstBaseUpdate), n !== null)) {
      do {
        var r = {
          eventTime: n.eventTime,
          lane: n.lane,
          tag: n.tag,
          payload: n.payload,
          callback: n.callback,
          next: null,
        };
        (u === null ? (t = u = r) : (u = u.next = r), (n = n.next));
      } while (n !== null);
      u === null ? (t = u = e) : (u = u.next = e);
    } else t = u = e;
    ((n = {
      baseState: l.baseState,
      firstBaseUpdate: t,
      lastBaseUpdate: u,
      shared: l.shared,
      effects: l.effects,
    }),
      (A.updateQueue = n));
    return;
  }
  ((A = n.lastBaseUpdate),
    A === null ? (n.firstBaseUpdate = e) : (A.next = e),
    (n.lastBaseUpdate = e));
}
function rt(A, e, n, l) {
  var t = A.updateQueue;
  BA = !1;
  var { firstBaseUpdate: u, lastBaseUpdate: r } = t,
    p = t.shared.pending;
  if (p !== null) {
    t.shared.pending = null;
    var i = p,
      c = i.next;
    ((i.next = null), r === null ? (u = c) : (r.next = c), (r = i));
    var Z = A.alternate;
    Z !== null &&
      ((Z = Z.updateQueue),
      (p = Z.lastBaseUpdate),
      p !== r &&
        (p === null ? (Z.firstBaseUpdate = c) : (p.next = c),
        (Z.lastBaseUpdate = i)));
  }
  if (u !== null) {
    var o = t.baseState;
    ((r = 0), (Z = c = i = null), (p = u));
    do {
      var { lane: I, eventTime: V } = p;
      if ((l & I) === I) {
        Z !== null &&
          (Z = Z.next =
            {
              eventTime: V,
              lane: 0,
              tag: p.tag,
              payload: p.payload,
              callback: p.callback,
              next: null,
            });
        A: {
          var M = A,
            T = p;
          switch (((I = e), (V = n), T.tag)) {
            case 1:
              if (((M = T.payload), typeof M === "function")) {
                o = M.call(V, o, I);
                break A;
              }
              o = M;
              break A;
            case 3:
              M.flags = (M.flags & -65537) | 128;
            case 0:
              if (
                ((M = T.payload),
                (I = typeof M === "function" ? M.call(V, o, I) : M),
                I === null || I === void 0)
              )
                break A;
              o = J({}, o, I);
              break A;
            case 2:
              BA = !0;
          }
        }
        p.callback !== null &&
          p.lane !== 0 &&
          ((A.flags |= 64),
          (I = t.effects),
          I === null ? (t.effects = [p]) : I.push(p));
      } else
        ((V = {
          eventTime: V,
          lane: I,
          tag: p.tag,
          payload: p.payload,
          callback: p.callback,
          next: null,
        }),
          Z === null ? ((c = Z = V), (i = o)) : (Z = Z.next = V),
          (r |= I));
      if (((p = p.next), p === null))
        if (((p = t.shared.pending), p === null)) break;
        else
          ((I = p),
            (p = I.next),
            (I.next = null),
            (t.lastBaseUpdate = I),
            (t.shared.pending = null));
    } while (1);
    if (
      (Z === null && (i = o),
      (t.baseState = i),
      (t.firstBaseUpdate = c),
      (t.lastBaseUpdate = Z),
      (e = t.shared.interleaved),
      e !== null)
    ) {
      t = e;
      do ((r |= t.lane), (t = t.next));
      while (t !== e);
    } else u === null && (t.shared.lanes = 0);
    ((Oe |= r), (A.lanes = r), (A.memoizedState = o));
  }
}
function ti(A, e, n) {
  if (((A = e.effects), (e.effects = null), A !== null))
    for (e = 0; e < A.length; e++) {
      var l = A[e],
        t = l.callback;
      if (t !== null) {
        if (((l.callback = null), (l = n), typeof t !== "function"))
          throw Error(d(191, t));
        t.call(l);
      }
    }
}
function Te(A) {
  if (A === rl) throw Error(d(174));
  return A;
}
function Pr(A, e) {
  switch ((S(_n, e), S(gn, A), S(GA, rl), (A = e.nodeType), A)) {
    case 9:
    case 11:
      e = (e = e.documentElement) ? e.namespaceURI : Tu(null, "");
      break;
    default:
      ((A = A === 8 ? e.parentNode : e),
        (e = A.namespaceURI || null),
        (A = A.tagName),
        (e = Tu(e, A)));
  }
  (D(GA), S(GA, e));
}
function tn() {
  (D(GA), D(gn), D(_n));
}
function Pq(A) {
  Te(_n.current);
  var e = Te(GA.current),
    n = Tu(e, A.type);
  e !== n && (S(gn, A), S(GA, n));
}
function Sr(A) {
  gn.current === A && (D(GA), D(gn));
}
function pt(A) {
  for (var e = A; e !== null; ) {
    if (e.tag === 13) {
      var n = e.memoizedState;
      if (
        n !== null &&
        ((n = n.dehydrated), n === null || n.data === "$?" || n.data === "$!")
      )
        return e;
    } else if (e.tag === 19 && e.memoizedProps.revealOrder !== void 0) {
      if ((e.flags & 128) !== 0) return e;
    } else if (e.child !== null) {
      ((e.child.return = e), (e = e.child));
      continue;
    }
    if (e === A) break;
    for (; e.sibling === null; ) {
      if (e.return === null || e.return === A) return null;
      e = e.return;
    }
    ((e.sibling.return = e.return), (e = e.sibling));
  }
  return null;
}
function jr() {
  for (var A = 0; A < uu.length; A++)
    uu[A]._workInProgressVersionPrimary = null;
  uu.length = 0;
}
function _() {
  throw Error(d(321));
}
function Dr(A, e) {
  if (e === null) return !1;
  for (var n = 0; n < e.length && n < A.length; n++)
    if (!kA(A[n], e[n])) return !1;
  return !0;
}
function Gr(A, e, n, l, t, u) {
  if (
    ((se = u),
    (X = e),
    (e.memoizedState = null),
    (e.updateQueue = null),
    (e.lanes = 0),
    (Jl.current = A === null || A.memoizedState === null ? gI : _I),
    (A = n(l, t)),
    Wn)
  ) {
    u = 0;
    do {
      if (((Wn = !1), ($n = 0), 25 <= u)) throw Error(d(301));
      ((u += 1),
        (K = x = null),
        (e.updateQueue = null),
        (Jl.current = $I),
        (A = n(l, t)));
    } while (Wn);
  }
  if (
    ((Jl.current = qt),
    (e = x !== null && x.next !== null),
    (se = 0),
    (K = x = X = null),
    (it = !1),
    e)
  )
    throw Error(d(300));
  return A;
}
function Wr() {
  var A = $n !== 0;
  return (($n = 0), A);
}
function SA() {
  var A = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null,
  };
  return (K === null ? (X.memoizedState = K = A) : (K = K.next = A), K);
}
function yA() {
  if (x === null) {
    var A = X.alternate;
    A = A !== null ? A.memoizedState : null;
  } else A = x.next;
  var e = K === null ? X.memoizedState : K.next;
  if (e !== null) ((K = e), (x = A));
  else {
    if (A === null) throw Error(d(310));
    ((x = A),
      (A = {
        memoizedState: x.memoizedState,
        baseState: x.baseState,
        baseQueue: x.baseQueue,
        queue: x.queue,
        next: null,
      }),
      K === null ? (X.memoizedState = K = A) : (K = K.next = A));
  }
  return K;
}
function Al(A, e) {
  return typeof e === "function" ? e(A) : e;
}
function pu(A) {
  var e = yA(),
    n = e.queue;
  if (n === null) throw Error(d(311));
  n.lastRenderedReducer = A;
  var l = x,
    t = l.baseQueue,
    u = n.pending;
  if (u !== null) {
    if (t !== null) {
      var r = t.next;
      ((t.next = u.next), (u.next = r));
    }
    ((l.baseQueue = t = u), (n.pending = null));
  }
  if (t !== null) {
    ((u = t.next), (l = l.baseState));
    var p = (r = null),
      i = null,
      c = u;
    do {
      var Z = c.lane;
      if ((se & Z) === Z)
        (i !== null &&
          (i = i.next =
            {
              lane: 0,
              action: c.action,
              hasEagerState: c.hasEagerState,
              eagerState: c.eagerState,
              next: null,
            }),
          (l = c.hasEagerState ? c.eagerState : A(l, c.action)));
      else {
        var o = {
          lane: Z,
          action: c.action,
          hasEagerState: c.hasEagerState,
          eagerState: c.eagerState,
          next: null,
        };
        (i === null ? ((p = i = o), (r = l)) : (i = i.next = o),
          (X.lanes |= Z),
          (Oe |= Z));
      }
      c = c.next;
    } while (c !== null && c !== u);
    (i === null ? (r = l) : (i.next = p),
      kA(l, e.memoizedState) || (pA = !0),
      (e.memoizedState = l),
      (e.baseState = r),
      (e.baseQueue = i),
      (n.lastRenderedState = l));
  }
  if (((A = n.interleaved), A !== null)) {
    t = A;
    do ((u = t.lane), (X.lanes |= u), (Oe |= u), (t = t.next));
    while (t !== A);
  } else t === null && (n.lanes = 0);
  return [e.memoizedState, n.dispatch];
}
function iu(A) {
  var e = yA(),
    n = e.queue;
  if (n === null) throw Error(d(311));
  n.lastRenderedReducer = A;
  var { dispatch: l, pending: t } = n,
    u = e.memoizedState;
  if (t !== null) {
    n.pending = null;
    var r = (t = t.next);
    do ((u = A(u, r.action)), (r = r.next));
    while (r !== t);
    (kA(u, e.memoizedState) || (pA = !0),
      (e.memoizedState = u),
      e.baseQueue === null && (e.baseState = u),
      (n.lastRenderedState = u));
  }
  return [u, l];
}
function Sq() {}
function jq(A, e) {
  var n = X,
    l = yA(),
    t = e(),
    u = !kA(l.memoizedState, t);
  if (
    (u && ((l.memoizedState = t), (pA = !0)),
    (l = l.queue),
    Hr(Wq.bind(null, n, l, A), [A]),
    l.getSnapshot !== e || u || (K !== null && K.memoizedState.tag & 1))
  ) {
    if (
      ((n.flags |= 2048),
      el(9, Gq.bind(null, n, l, t, e), void 0, null),
      Y === null)
    )
      throw Error(d(349));
    (se & 30) !== 0 || Dq(n, e, t);
  }
  return t;
}
function Dq(A, e, n) {
  ((A.flags |= 16384),
    (A = { getSnapshot: e, value: n }),
    (e = X.updateQueue),
    e === null
      ? ((e = { lastEffect: null, stores: null }),
        (X.updateQueue = e),
        (e.stores = [A]))
      : ((n = e.stores), n === null ? (e.stores = [A]) : n.push(A)));
}
function Gq(A, e, n, l) {
  ((e.value = n), (e.getSnapshot = l), Hq(e) && Xq(A));
}
function Wq(A, e, n) {
  return n(function () {
    Hq(e) && Xq(A);
  });
}
function Hq(A) {
  var e = A.getSnapshot;
  A = A.value;
  try {
    var n = e();
    return !kA(A, n);
  } catch (l) {
    return !0;
  }
}
function Xq(A) {
  var e = xA(A, 1);
  e !== null && OA(e, A, 1, -1);
}
function ui(A) {
  var e = SA();
  return (
    typeof A === "function" && (A = A()),
    (e.memoizedState = e.baseState = A),
    (A = {
      pending: null,
      interleaved: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Al,
      lastRenderedState: A,
    }),
    (e.queue = A),
    (A = A.dispatch = BI.bind(null, X, A)),
    [e.memoizedState, A]
  );
}
function el(A, e, n, l) {
  return (
    (A = { tag: A, create: e, destroy: n, deps: l, next: null }),
    (e = X.updateQueue),
    e === null
      ? ((e = { lastEffect: null, stores: null }),
        (X.updateQueue = e),
        (e.lastEffect = A.next = A))
      : ((n = e.lastEffect),
        n === null
          ? (e.lastEffect = A.next = A)
          : ((l = n.next), (n.next = A), (A.next = l), (e.lastEffect = A))),
    A
  );
}
function Jq() {
  return yA().memoizedState;
}
function Ql(A, e, n, l) {
  var t = SA();
  ((X.flags |= A),
    (t.memoizedState = el(1 | e, n, void 0, l === void 0 ? null : l)));
}
function yt(A, e, n, l) {
  var t = yA();
  l = l === void 0 ? null : l;
  var u = void 0;
  if (x !== null) {
    var r = x.memoizedState;
    if (((u = r.destroy), l !== null && Dr(l, r.deps))) {
      t.memoizedState = el(e, n, u, l);
      return;
    }
  }
  ((X.flags |= A), (t.memoizedState = el(1 | e, n, u, l)));
}
function ri(A, e) {
  return Ql(8390656, 8, A, e);
}
function Hr(A, e) {
  return yt(2048, 8, A, e);
}
function Qq(A, e) {
  return yt(4, 2, A, e);
}
function fq(A, e) {
  return yt(4, 4, A, e);
}
function Cq(A, e) {
  if (typeof e === "function")
    return (
      (A = A()),
      e(A),
      function () {
        e(null);
      }
    );
  if (e !== null && e !== void 0)
    return (
      (A = A()),
      (e.current = A),
      function () {
        e.current = null;
      }
    );
}
function xq(A, e, n) {
  return (
    (n = n !== null && n !== void 0 ? n.concat([A]) : null),
    yt(4, 4, Cq.bind(null, e, A), n)
  );
}
function Xr() {}
function Nq(A, e) {
  var n = yA();
  e = e === void 0 ? null : e;
  var l = n.memoizedState;
  if (l !== null && e !== null && Dr(e, l[1])) return l[0];
  return ((n.memoizedState = [A, e]), A);
}
function vq(A, e) {
  var n = yA();
  e = e === void 0 ? null : e;
  var l = n.memoizedState;
  if (l !== null && e !== null && Dr(e, l[1])) return l[0];
  return ((A = A()), (n.memoizedState = [A, e]), A);
}
function Kq(A, e, n) {
  if ((se & 21) === 0)
    return (
      A.baseState && ((A.baseState = !1), (pA = !0)),
      (A.memoizedState = n)
    );
  return (
    kA(n, e) || ((n = gi()), (X.lanes |= n), (Oe |= n), (A.baseState = !0)),
    e
  );
}
function FI(A, e) {
  var n = P;
  ((P = n !== 0 && 4 > n ? n : 4), A(!0));
  var l = ru.transition;
  ru.transition = {};
  try {
    (A(!1), e());
  } finally {
    ((P = n), (ru.transition = l));
  }
}
function Yq() {
  return yA().memoizedState;
}
function bI(A, e, n) {
  var l = pe(A);
  if (
    ((n = {
      lane: l,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
    Fq(A))
  )
    bq(e, n);
  else if (((n = kq(A, e, n, l)), n !== null)) {
    var t = tA();
    (OA(n, A, l, t), Bq(n, e, l));
  }
}
function BI(A, e, n) {
  var l = pe(A),
    t = { lane: l, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (Fq(A)) bq(e, t);
  else {
    var u = A.alternate;
    if (
      A.lanes === 0 &&
      (u === null || u.lanes === 0) &&
      ((u = e.lastRenderedReducer), u !== null)
    )
      try {
        var r = e.lastRenderedState,
          p = u(r, n);
        if (((t.hasEagerState = !0), (t.eagerState = p), kA(p, r))) {
          var i = e.interleaved;
          (i === null
            ? ((t.next = t), kr(e))
            : ((t.next = i.next), (i.next = t)),
            (e.interleaved = t));
          return;
        }
      } catch (c) {
      } finally {
      }
    ((n = kq(A, e, t, l)),
      n !== null && ((t = tA()), OA(n, A, l, t), Bq(n, e, l)));
  }
}
function Fq(A) {
  var e = A.alternate;
  return A === X || (e !== null && e === X);
}
function bq(A, e) {
  Wn = it = !0;
  var n = A.pending;
  (n === null ? (e.next = e) : ((e.next = n.next), (n.next = e)),
    (A.pending = e));
}
function Bq(A, e, n) {
  if ((n & 4194240) !== 0) {
    var l = e.lanes;
    ((l &= A.pendingLanes), (n |= l), (e.lanes = n), or(A, n));
  }
}
function zA(A, e) {
  if (A && A.defaultProps) {
    ((e = J({}, e)), (A = A.defaultProps));
    for (var n in A) e[n] === void 0 && (e[n] = A[n]);
    return e;
  }
  return e;
}
function vu(A, e, n, l) {
  ((e = A.memoizedState),
    (n = n(l, e)),
    (n = n === null || n === void 0 ? e : J({}, e, n)),
    (A.memoizedState = n),
    A.lanes === 0 && (A.updateQueue.baseState = n));
}
function pi(A, e, n, l, t, u, r) {
  return (
    (A = A.stateNode),
    typeof A.shouldComponentUpdate === "function"
      ? A.shouldComponentUpdate(l, u, r)
      : e.prototype && e.prototype.isPureReactComponent
        ? !Yn(n, l) || !Yn(t, u)
        : !0
  );
}
function gq(A, e, n) {
  var l = !1,
    t = ae,
    u = e.contextType;
  return (
    typeof u === "object" && u !== null
      ? (u = MA(u))
      : ((t = qA(e) ? Ee : eA.current),
        (l = e.contextTypes),
        (u = (l = l !== null && l !== void 0) ? en(A, t) : ae)),
    (e = new e(n, u)),
    (A.memoizedState = e.state !== null && e.state !== void 0 ? e.state : null),
    (e.updater = Tt),
    (A.stateNode = e),
    (e._reactInternals = A),
    l &&
      ((A = A.stateNode),
      (A.__reactInternalMemoizedUnmaskedChildContext = t),
      (A.__reactInternalMemoizedMaskedChildContext = u)),
    e
  );
}
function ii(A, e, n, l) {
  ((A = e.state),
    typeof e.componentWillReceiveProps === "function" &&
      e.componentWillReceiveProps(n, l),
    typeof e.UNSAFE_componentWillReceiveProps === "function" &&
      e.UNSAFE_componentWillReceiveProps(n, l),
    e.state !== A && Tt.enqueueReplaceState(e, e.state, null));
}
function Ku(A, e, n, l) {
  var t = A.stateNode;
  ((t.props = n), (t.state = A.memoizedState), (t.refs = {}), Ur(A));
  var u = e.contextType;
  (typeof u === "object" && u !== null
    ? (t.context = MA(u))
    : ((u = qA(e) ? Ee : eA.current), (t.context = en(A, u))),
    (t.state = A.memoizedState),
    (u = e.getDerivedStateFromProps),
    typeof u === "function" && (vu(A, e, u, n), (t.state = A.memoizedState)),
    typeof e.getDerivedStateFromProps === "function" ||
      typeof t.getSnapshotBeforeUpdate === "function" ||
      (typeof t.UNSAFE_componentWillMount !== "function" &&
        typeof t.componentWillMount !== "function") ||
      ((e = t.state),
      typeof t.componentWillMount === "function" && t.componentWillMount(),
      typeof t.UNSAFE_componentWillMount === "function" &&
        t.UNSAFE_componentWillMount(),
      e !== t.state && Tt.enqueueReplaceState(t, t.state, null),
      rt(A, n, t, l),
      (t.state = A.memoizedState)),
    typeof t.componentDidMount === "function" && (A.flags |= 4194308));
}
function un(A, e) {
  try {
    var n = "",
      l = e;
    do ((n += km(l)), (l = l.return));
    while (l);
    var t = n;
  } catch (u) {
    t =
      `
Error generating stack: ` +
      u.message +
      `
` +
      u.stack;
  }
  return { value: A, source: e, stack: t, digest: null };
}
function qu(A, e, n) {
  return {
    value: A,
    source: null,
    stack: n != null ? n : null,
    digest: e != null ? e : null,
  };
}
function Yu(A, e) {
  try {
    console.error(e.value);
  } catch (n) {
    setTimeout(function () {
      throw n;
    });
  }
}
function _q(A, e, n) {
  ((n = QA(-1, n)), (n.tag = 3), (n.payload = { element: null }));
  var l = e.value;
  return (
    (n.callback = function () {
      (ct || ((ct = !0), (lr = l)), Yu(A, e));
    }),
    n
  );
}
function $q(A, e, n) {
  ((n = QA(-1, n)), (n.tag = 3));
  var l = A.type.getDerivedStateFromError;
  if (typeof l === "function") {
    var t = e.value;
    ((n.payload = function () {
      return l(t);
    }),
      (n.callback = function () {
        Yu(A, e);
      }));
  }
  var u = A.stateNode;
  return (
    u !== null &&
      typeof u.componentDidCatch === "function" &&
      (n.callback = function () {
        (Yu(A, e),
          typeof l !== "function" &&
            (re === null ? (re = new Set([this])) : re.add(this)));
        var r = e.stack;
        this.componentDidCatch(e.value, {
          componentStack: r !== null ? r : "",
        });
      }),
    n
  );
}
function qi(A, e, n) {
  var l = A.pingCache;
  if (l === null) {
    l = A.pingCache = new AZ();
    var t = new Set();
    l.set(e, t);
  } else ((t = l.get(e)), t === void 0 && ((t = new Set()), l.set(e, t)));
  t.has(n) || (t.add(n), (A = ZZ.bind(null, A, e, n)), e.then(A, A));
}
function ai(A) {
  do {
    var e;
    if ((e = A.tag === 13))
      ((e = A.memoizedState),
        (e = e !== null ? (e.dehydrated !== null ? !0 : !1) : !0));
    if (e) return A;
    A = A.return;
  } while (A !== null);
  return null;
}
function ci(A, e, n, l, t) {
  if ((A.mode & 1) === 0)
    return (
      A === e
        ? (A.flags |= 65536)
        : ((A.flags |= 128),
          (n.flags |= 131072),
          (n.flags &= -52805),
          n.tag === 1 &&
            (n.alternate === null
              ? (n.tag = 17)
              : ((e = QA(-1, 1)), (e.tag = 2), ue(n, e, 1))),
          (n.lanes |= 1)),
      A
    );
  return ((A.flags |= 65536), (A.lanes = t), A);
}
function lA(A, e, n, l) {
  e.child = A === null ? Oq(e, null, n, l) : ln(e, A.child, n, l);
}
function mi(A, e, n, l, t) {
  n = n.render;
  var u = e.ref;
  if ((_e(e, t), (l = Gr(A, e, n, l, u, t)), (n = Wr()), A !== null && !pA))
    return (
      (e.updateQueue = A.updateQueue),
      (e.flags &= -2053),
      (A.lanes &= ~t),
      NA(A, e, t)
    );
  return (G && n && wr(e), (e.flags |= 1), lA(A, e, l, t), e.child);
}
function Ii(A, e, n, l, t) {
  if (A === null) {
    var u = n.type;
    if (
      typeof u === "function" &&
      !Kr(u) &&
      u.defaultProps === void 0 &&
      n.compare === null &&
      n.defaultProps === void 0
    )
      return ((e.tag = 15), (e.type = u), Aa(A, e, u, l, t));
    return (
      (A = Nl(n.type, null, l, e, e.mode, t)),
      (A.ref = e.ref),
      (A.return = e),
      (e.child = A)
    );
  }
  if (((u = A.child), (A.lanes & t) === 0)) {
    var r = u.memoizedProps;
    if (
      ((n = n.compare), (n = n !== null ? n : Yn), n(r, l) && A.ref === e.ref)
    )
      return NA(A, e, t);
  }
  return (
    (e.flags |= 1),
    (A = ie(u, l)),
    (A.ref = e.ref),
    (A.return = e),
    (e.child = A)
  );
}
function Aa(A, e, n, l, t) {
  if (A !== null) {
    var u = A.memoizedProps;
    if (Yn(u, l) && A.ref === e.ref)
      if (((pA = !1), (e.pendingProps = l = u), (A.lanes & t) !== 0))
        (A.flags & 131072) !== 0 && (pA = !0);
      else return ((e.lanes = A.lanes), NA(A, e, t));
  }
  return Fu(A, e, n, l, t);
}
function ea(A, e, n) {
  var l = e.pendingProps,
    t = l.children,
    u = A !== null ? A.memoizedState : null;
  if (l.mode === "hidden")
    if ((e.mode & 1) === 0)
      ((e.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        S(Ye, cA),
        (cA |= n));
    else {
      if ((n & 1073741824) === 0)
        return (
          (A = u !== null ? u.baseLanes | n : n),
          (e.lanes = e.childLanes = 1073741824),
          (e.memoizedState = {
            baseLanes: A,
            cachePool: null,
            transitions: null,
          }),
          (e.updateQueue = null),
          S(Ye, cA),
          (cA |= A),
          null
        );
      ((e.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        (l = u !== null ? u.baseLanes : n),
        S(Ye, cA),
        (cA |= l));
    }
  else
    (u !== null ? ((l = u.baseLanes | n), (e.memoizedState = null)) : (l = n),
      S(Ye, cA),
      (cA |= l));
  return (lA(A, e, t, n), e.child);
}
function na(A, e) {
  var n = e.ref;
  if ((A === null && n !== null) || (A !== null && A.ref !== n))
    ((e.flags |= 512), (e.flags |= 2097152));
}
function Fu(A, e, n, l, t) {
  var u = qA(n) ? Ee : eA.current;
  if (
    ((u = en(e, u)),
    _e(e, t),
    (n = Gr(A, e, n, l, u, t)),
    (l = Wr()),
    A !== null && !pA)
  )
    return (
      (e.updateQueue = A.updateQueue),
      (e.flags &= -2053),
      (A.lanes &= ~t),
      NA(A, e, t)
    );
  return (G && l && wr(e), (e.flags |= 1), lA(A, e, n, t), e.child);
}
function Zi(A, e, n, l, t) {
  if (qA(n)) {
    var u = !0;
    et(e);
  } else u = !1;
  if ((_e(e, t), e.stateNode === null))
    (fl(A, e), gq(e, n, l), Ku(e, n, l, t), (l = !0));
  else if (A === null) {
    var { stateNode: r, memoizedProps: p } = e;
    r.props = p;
    var i = r.context,
      c = n.contextType;
    typeof c === "object" && c !== null
      ? (c = MA(c))
      : ((c = qA(n) ? Ee : eA.current), (c = en(e, c)));
    var Z = n.getDerivedStateFromProps,
      o =
        typeof Z === "function" ||
        typeof r.getSnapshotBeforeUpdate === "function";
    (o ||
      (typeof r.UNSAFE_componentWillReceiveProps !== "function" &&
        typeof r.componentWillReceiveProps !== "function") ||
      ((p !== l || i !== c) && ii(e, r, l, c)),
      (BA = !1));
    var I = e.memoizedState;
    ((r.state = I),
      rt(e, l, r, t),
      (i = e.memoizedState),
      p !== l || I !== i || iA.current || BA
        ? (typeof Z === "function" && (vu(e, n, Z, l), (i = e.memoizedState)),
          (p = BA || pi(e, n, p, l, I, i, c))
            ? (o ||
                (typeof r.UNSAFE_componentWillMount !== "function" &&
                  typeof r.componentWillMount !== "function") ||
                (typeof r.componentWillMount === "function" &&
                  r.componentWillMount(),
                typeof r.UNSAFE_componentWillMount === "function" &&
                  r.UNSAFE_componentWillMount()),
              typeof r.componentDidMount === "function" && (e.flags |= 4194308))
            : (typeof r.componentDidMount === "function" &&
                (e.flags |= 4194308),
              (e.memoizedProps = l),
              (e.memoizedState = i)),
          (r.props = l),
          (r.state = i),
          (r.context = c),
          (l = p))
        : (typeof r.componentDidMount === "function" && (e.flags |= 4194308),
          (l = !1)));
  } else {
    ((r = e.stateNode),
      Uq(A, e),
      (p = e.memoizedProps),
      (c = e.type === e.elementType ? p : zA(e.type, p)),
      (r.props = c),
      (o = e.pendingProps),
      (I = r.context),
      (i = n.contextType),
      typeof i === "object" && i !== null
        ? (i = MA(i))
        : ((i = qA(n) ? Ee : eA.current), (i = en(e, i))));
    var V = n.getDerivedStateFromProps;
    ((Z =
      typeof V === "function" ||
      typeof r.getSnapshotBeforeUpdate === "function") ||
      (typeof r.UNSAFE_componentWillReceiveProps !== "function" &&
        typeof r.componentWillReceiveProps !== "function") ||
      ((p !== o || I !== i) && ii(e, r, l, i)),
      (BA = !1),
      (I = e.memoizedState),
      (r.state = I),
      rt(e, l, r, t));
    var M = e.memoizedState;
    p !== o || I !== M || iA.current || BA
      ? (typeof V === "function" && (vu(e, n, V, l), (M = e.memoizedState)),
        (c = BA || pi(e, n, c, l, I, M, i) || !1)
          ? (Z ||
              (typeof r.UNSAFE_componentWillUpdate !== "function" &&
                typeof r.componentWillUpdate !== "function") ||
              (typeof r.componentWillUpdate === "function" &&
                r.componentWillUpdate(l, M, i),
              typeof r.UNSAFE_componentWillUpdate === "function" &&
                r.UNSAFE_componentWillUpdate(l, M, i)),
            typeof r.componentDidUpdate === "function" && (e.flags |= 4),
            typeof r.getSnapshotBeforeUpdate === "function" &&
              (e.flags |= 1024))
          : (typeof r.componentDidUpdate !== "function" ||
              (p === A.memoizedProps && I === A.memoizedState) ||
              (e.flags |= 4),
            typeof r.getSnapshotBeforeUpdate !== "function" ||
              (p === A.memoizedProps && I === A.memoizedState) ||
              (e.flags |= 1024),
            (e.memoizedProps = l),
            (e.memoizedState = M)),
        (r.props = l),
        (r.state = M),
        (r.context = i),
        (l = c))
      : (typeof r.componentDidUpdate !== "function" ||
          (p === A.memoizedProps && I === A.memoizedState) ||
          (e.flags |= 4),
        typeof r.getSnapshotBeforeUpdate !== "function" ||
          (p === A.memoizedProps && I === A.memoizedState) ||
          (e.flags |= 1024),
        (l = !1));
  }
  return bu(A, e, n, l, u, t);
}
function bu(A, e, n, l, t, u) {
  na(A, e);
  var r = (e.flags & 128) !== 0;
  if (!l && !r) return (t && $p(e, n, !1), NA(A, e, u));
  ((l = e.stateNode), (eZ.current = e));
  var p =
    r && typeof n.getDerivedStateFromError !== "function" ? null : l.render();
  return (
    (e.flags |= 1),
    A !== null && r
      ? ((e.child = ln(e, A.child, null, u)), (e.child = ln(e, null, p, u)))
      : lA(A, e, p, u),
    (e.memoizedState = l.state),
    t && $p(e, n, !0),
    e.child
  );
}
function la(A) {
  var e = A.stateNode;
  (e.pendingContext
    ? _p(A, e.pendingContext, e.pendingContext !== e.context)
    : e.context && _p(A, e.context, !1),
    Pr(A, e.containerInfo));
}
function oi(A, e, n, l, t) {
  return (nn(), Er(t), (e.flags |= 256), lA(A, e, n, l), e.child);
}
function gu(A) {
  return { baseLanes: A, cachePool: null, transitions: null };
}
function ta(A, e, n) {
  var l = e.pendingProps,
    t = H.current,
    u = !1,
    r = (e.flags & 128) !== 0,
    p;
  if (
    ((p = r) ||
      (p = A !== null && A.memoizedState === null ? !1 : (t & 2) !== 0),
    p)
  )
    ((u = !0), (e.flags &= -129));
  else if (A === null || A.memoizedState !== null) t |= 1;
  if ((S(H, t & 1), A === null)) {
    if (
      (xu(e),
      (A = e.memoizedState),
      A !== null && ((A = A.dehydrated), A !== null))
    )
      return (
        (e.mode & 1) === 0
          ? (e.lanes = 1)
          : A.data === "$!"
            ? (e.lanes = 8)
            : (e.lanes = 1073741824),
        null
      );
    return (
      (r = l.children),
      (A = l.fallback),
      u
        ? ((l = e.mode),
          (u = e.child),
          (r = { mode: "hidden", children: r }),
          (l & 1) === 0 && u !== null
            ? ((u.childLanes = 0), (u.pendingProps = r))
            : (u = Et(r, l, 0, null)),
          (A = ze(A, l, n, null)),
          (u.return = e),
          (A.return = e),
          (u.sibling = A),
          (e.child = u),
          (e.child.memoizedState = gu(n)),
          (e.memoizedState = Bu),
          A)
        : Jr(e, r)
    );
  }
  if (((t = A.memoizedState), t !== null && ((p = t.dehydrated), p !== null)))
    return nZ(A, e, r, l, p, t, n);
  if (u) {
    ((u = l.fallback), (r = e.mode), (t = A.child), (p = t.sibling));
    var i = { mode: "hidden", children: l.children };
    return (
      (r & 1) === 0 && e.child !== t
        ? ((l = e.child),
          (l.childLanes = 0),
          (l.pendingProps = i),
          (e.deletions = null))
        : ((l = ie(t, i)), (l.subtreeFlags = t.subtreeFlags & 14680064)),
      p !== null ? (u = ie(p, u)) : ((u = ze(u, r, n, null)), (u.flags |= 2)),
      (u.return = e),
      (l.return = e),
      (l.sibling = u),
      (e.child = l),
      (l = u),
      (u = e.child),
      (r = A.child.memoizedState),
      (r =
        r === null
          ? gu(n)
          : {
              baseLanes: r.baseLanes | n,
              cachePool: null,
              transitions: r.transitions,
            }),
      (u.memoizedState = r),
      (u.childLanes = A.childLanes & ~n),
      (e.memoizedState = Bu),
      l
    );
  }
  return (
    (u = A.child),
    (A = u.sibling),
    (l = ie(u, { mode: "visible", children: l.children })),
    (e.mode & 1) === 0 && (l.lanes = n),
    (l.return = e),
    (l.sibling = null),
    A !== null &&
      ((n = e.deletions),
      n === null ? ((e.deletions = [A]), (e.flags |= 16)) : n.push(A)),
    (e.child = l),
    (e.memoizedState = null),
    l
  );
}
function Jr(A, e) {
  return (
    (e = Et({ mode: "visible", children: e }, A.mode, 0, null)),
    (e.return = A),
    (A.child = e)
  );
}
function Pl(A, e, n, l) {
  return (
    l !== null && Er(l),
    ln(e, A.child, null, n),
    (A = Jr(e, e.pendingProps.children)),
    (A.flags |= 2),
    (e.memoizedState = null),
    A
  );
}
function nZ(A, e, n, l, t, u, r) {
  if (n) {
    if (e.flags & 256)
      return ((e.flags &= -257), (l = qu(Error(d(422)))), Pl(A, e, r, l));
    if (e.memoizedState !== null)
      return ((e.child = A.child), (e.flags |= 128), null);
    return (
      (u = l.fallback),
      (t = e.mode),
      (l = Et({ mode: "visible", children: l.children }, t, 0, null)),
      (u = ze(u, t, r, null)),
      (u.flags |= 2),
      (l.return = e),
      (u.return = e),
      (l.sibling = u),
      (e.child = l),
      (e.mode & 1) !== 0 && ln(e, A.child, null, r),
      (e.child.memoizedState = gu(r)),
      (e.memoizedState = Bu),
      u
    );
  }
  if ((e.mode & 1) === 0) return Pl(A, e, r, null);
  if (t.data === "$!") {
    if (((l = t.nextSibling && t.nextSibling.dataset), l)) var p = l.dgst;
    return (
      (l = p),
      (u = Error(d(419))),
      (l = qu(u, l, void 0)),
      Pl(A, e, r, l)
    );
  }
  if (((p = (r & A.childLanes) !== 0), pA || p)) {
    if (((l = Y), l !== null)) {
      switch (r & -r) {
        case 4:
          t = 2;
          break;
        case 16:
          t = 8;
          break;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          t = 32;
          break;
        case 536870912:
          t = 268435456;
          break;
        default:
          t = 0;
      }
      ((t = (t & (l.suspendedLanes | r)) !== 0 ? 0 : t),
        t !== 0 &&
          t !== u.retryLane &&
          ((u.retryLane = t), xA(A, t), OA(l, A, t, -1)));
    }
    return (vr(), (l = qu(Error(d(421)))), Pl(A, e, r, l));
  }
  if (t.data === "$?")
    return (
      (e.flags |= 128),
      (e.child = A.child),
      (e = oZ.bind(null, A)),
      (t._reactRetry = e),
      null
    );
  return (
    (A = u.treeContext),
    (mA = te(t.nextSibling)),
    (IA = e),
    (G = !0),
    (LA = null),
    A !== null &&
      ((dA[hA++] = XA),
      (dA[hA++] = JA),
      (dA[hA++] = Le),
      (XA = A.id),
      (JA = A.overflow),
      (Le = e)),
    (e = Jr(e, l.children)),
    (e.flags |= 4096),
    e
  );
}
function di(A, e, n) {
  A.lanes |= e;
  var l = A.alternate;
  (l !== null && (l.lanes |= e), Nu(A.return, e, n));
}
function au(A, e, n, l, t) {
  var u = A.memoizedState;
  u === null
    ? (A.memoizedState = {
        isBackwards: e,
        rendering: null,
        renderingStartTime: 0,
        last: l,
        tail: n,
        tailMode: t,
      })
    : ((u.isBackwards = e),
      (u.rendering = null),
      (u.renderingStartTime = 0),
      (u.last = l),
      (u.tail = n),
      (u.tailMode = t));
}
function ua(A, e, n) {
  var l = e.pendingProps,
    t = l.revealOrder,
    u = l.tail;
  if ((lA(A, e, l.children, n), (l = H.current), (l & 2) !== 0))
    ((l = (l & 1) | 2), (e.flags |= 128));
  else {
    if (A !== null && (A.flags & 128) !== 0)
      A: for (A = e.child; A !== null; ) {
        if (A.tag === 13) A.memoizedState !== null && di(A, n, e);
        else if (A.tag === 19) di(A, n, e);
        else if (A.child !== null) {
          ((A.child.return = A), (A = A.child));
          continue;
        }
        if (A === e) break A;
        for (; A.sibling === null; ) {
          if (A.return === null || A.return === e) break A;
          A = A.return;
        }
        ((A.sibling.return = A.return), (A = A.sibling));
      }
    l &= 1;
  }
  if ((S(H, l), (e.mode & 1) === 0)) e.memoizedState = null;
  else
    switch (t) {
      case "forwards":
        n = e.child;
        for (t = null; n !== null; )
          ((A = n.alternate),
            A !== null && pt(A) === null && (t = n),
            (n = n.sibling));
        ((n = t),
          n === null
            ? ((t = e.child), (e.child = null))
            : ((t = n.sibling), (n.sibling = null)),
          au(e, !1, t, n, u));
        break;
      case "backwards":
        ((n = null), (t = e.child));
        for (e.child = null; t !== null; ) {
          if (((A = t.alternate), A !== null && pt(A) === null)) {
            e.child = t;
            break;
          }
          ((A = t.sibling), (t.sibling = n), (n = t), (t = A));
        }
        au(e, !0, n, null, u);
        break;
      case "together":
        au(e, !1, null, null, void 0);
        break;
      default:
        e.memoizedState = null;
    }
  return e.child;
}
function fl(A, e) {
  (e.mode & 1) === 0 &&
    A !== null &&
    ((A.alternate = null), (e.alternate = null), (e.flags |= 2));
}
function NA(A, e, n) {
  if (
    (A !== null && (e.dependencies = A.dependencies),
    (Oe |= e.lanes),
    (n & e.childLanes) === 0)
  )
    return null;
  if (A !== null && e.child !== A.child) throw Error(d(153));
  if (e.child !== null) {
    ((A = e.child), (n = ie(A, A.pendingProps)), (e.child = n));
    for (n.return = e; A.sibling !== null; )
      ((A = A.sibling),
        (n = n.sibling = ie(A, A.pendingProps)),
        (n.return = e));
    n.sibling = null;
  }
  return e.child;
}
function lZ(A, e, n) {
  switch (e.tag) {
    case 3:
      (la(e), nn());
      break;
    case 5:
      Pq(e);
      break;
    case 1:
      qA(e.type) && et(e);
      break;
    case 4:
      Pr(e, e.stateNode.containerInfo);
      break;
    case 10:
      var l = e.type._context,
        t = e.memoizedProps.value;
      (S(tt, l._currentValue), (l._currentValue = t));
      break;
    case 13:
      if (((l = e.memoizedState), l !== null)) {
        if (l.dehydrated !== null)
          return (S(H, H.current & 1), (e.flags |= 128), null);
        if ((n & e.child.childLanes) !== 0) return ta(A, e, n);
        return (
          S(H, H.current & 1),
          (A = NA(A, e, n)),
          A !== null ? A.sibling : null
        );
      }
      S(H, H.current & 1);
      break;
    case 19:
      if (((l = (n & e.childLanes) !== 0), (A.flags & 128) !== 0)) {
        if (l) return ua(A, e, n);
        e.flags |= 128;
      }
      if (
        ((t = e.memoizedState),
        t !== null &&
          ((t.rendering = null), (t.tail = null), (t.lastEffect = null)),
        S(H, H.current),
        l)
      )
        break;
      else return null;
    case 22:
    case 23:
      return ((e.lanes = 0), ea(A, e, n));
  }
  return NA(A, e, n);
}
function yn(A, e) {
  if (!G)
    switch (A.tailMode) {
      case "hidden":
        e = A.tail;
        for (var n = null; e !== null; )
          (e.alternate !== null && (n = e), (e = e.sibling));
        n === null ? (A.tail = null) : (n.sibling = null);
        break;
      case "collapsed":
        n = A.tail;
        for (var l = null; n !== null; )
          (n.alternate !== null && (l = n), (n = n.sibling));
        l === null
          ? e || A.tail === null
            ? (A.tail = null)
            : (A.tail.sibling = null)
          : (l.sibling = null);
    }
}
function $(A) {
  var e = A.alternate !== null && A.alternate.child === A.child,
    n = 0,
    l = 0;
  if (e)
    for (var t = A.child; t !== null; )
      ((n |= t.lanes | t.childLanes),
        (l |= t.subtreeFlags & 14680064),
        (l |= t.flags & 14680064),
        (t.return = A),
        (t = t.sibling));
  else
    for (t = A.child; t !== null; )
      ((n |= t.lanes | t.childLanes),
        (l |= t.subtreeFlags),
        (l |= t.flags),
        (t.return = A),
        (t = t.sibling));
  return ((A.subtreeFlags |= l), (A.childLanes = n), e);
}
function tZ(A, e, n) {
  var l = e.pendingProps;
  switch ((zr(e), e.tag)) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return ($(e), null);
    case 1:
      return (qA(e.type) && At(), $(e), null);
    case 3:
      if (
        ((l = e.stateNode),
        tn(),
        D(iA),
        D(eA),
        jr(),
        l.pendingContext &&
          ((l.context = l.pendingContext), (l.pendingContext = null)),
        A === null || A.child === null)
      )
        kl(e)
          ? (e.flags |= 4)
          : A === null ||
            (A.memoizedState.isDehydrated && (e.flags & 256) === 0) ||
            ((e.flags |= 1024), LA !== null && (rr(LA), (LA = null)));
      return (_u(A, e), $(e), null);
    case 5:
      Sr(e);
      var t = Te(_n.current);
      if (((n = e.type), A !== null && e.stateNode != null))
        (pa(A, e, n, l, t),
          A.ref !== e.ref && ((e.flags |= 512), (e.flags |= 2097152)));
      else {
        if (!l) {
          if (e.stateNode === null) throw Error(d(166));
          return ($(e), null);
        }
        if (((A = Te(GA.current)), kl(e))) {
          ((l = e.stateNode), (n = e.type));
          var u = e.memoizedProps;
          switch (((l[jA] = e), (l[Bn] = u), (A = (e.mode & 1) !== 0), n)) {
            case "dialog":
              (j("cancel", l), j("close", l));
              break;
            case "iframe":
            case "object":
            case "embed":
              j("load", l);
              break;
            case "video":
            case "audio":
              for (t = 0; t < Un.length; t++) j(Un[t], l);
              break;
            case "source":
              j("error", l);
              break;
            case "img":
            case "image":
            case "link":
              (j("error", l), j("load", l));
              break;
            case "details":
              j("toggle", l);
              break;
            case "input":
              (Lp(l, u), j("invalid", l));
              break;
            case "select":
              ((l._wrapperState = { wasMultiple: !!u.multiple }),
                j("invalid", l));
              break;
            case "textarea":
              (Op(l, u), j("invalid", l));
          }
          (wu(n, u), (t = null));
          for (var r in u)
            if (u.hasOwnProperty(r)) {
              var p = u[r];
              r === "children"
                ? typeof p === "string"
                  ? l.textContent !== p &&
                    (u.suppressHydrationWarning !== !0 &&
                      Ol(l.textContent, p, A),
                    (t = ["children", p]))
                  : typeof p === "number" &&
                    l.textContent !== "" + p &&
                    (u.suppressHydrationWarning !== !0 &&
                      Ol(l.textContent, p, A),
                    (t = ["children", "" + p]))
                : Qn.hasOwnProperty(r) &&
                  p != null &&
                  r === "onScroll" &&
                  j("scroll", l);
            }
          switch (n) {
            case "input":
              (Ml(l), sp(l, u, !0));
              break;
            case "textarea":
              (Ml(l), kp(l));
              break;
            case "select":
            case "option":
              break;
            default:
              typeof u.onClick === "function" && (l.onclick = $l);
          }
          ((l = t), (e.updateQueue = l), l !== null && (e.flags |= 4));
        } else {
          ((r = t.nodeType === 9 ? t : t.ownerDocument),
            A === "http://www.w3.org/1999/xhtml" && (A = Wi(n)),
            A === "http://www.w3.org/1999/xhtml"
              ? n === "script"
                ? ((A = r.createElement("div")),
                  (A.innerHTML = "<script><\/script>"),
                  (A = A.removeChild(A.firstChild)))
                : typeof l.is === "string"
                  ? (A = r.createElement(n, { is: l.is }))
                  : ((A = r.createElement(n)),
                    n === "select" &&
                      ((r = A),
                      l.multiple
                        ? (r.multiple = !0)
                        : l.size && (r.size = l.size)))
              : (A = r.createElementNS(A, n)),
            (A[jA] = e),
            (A[Bn] = l),
            ra(A, e, !1, !1),
            (e.stateNode = A));
          A: {
            switch (((r = zu(n, l)), n)) {
              case "dialog":
                (j("cancel", A), j("close", A), (t = l));
                break;
              case "iframe":
              case "object":
              case "embed":
                (j("load", A), (t = l));
                break;
              case "video":
              case "audio":
                for (t = 0; t < Un.length; t++) j(Un[t], A);
                t = l;
                break;
              case "source":
                (j("error", A), (t = l));
                break;
              case "img":
              case "image":
              case "link":
                (j("error", A), j("load", A), (t = l));
                break;
              case "details":
                (j("toggle", A), (t = l));
                break;
              case "input":
                (Lp(A, l), (t = Ru(A, l)), j("invalid", A));
                break;
              case "option":
                t = l;
                break;
              case "select":
                ((A._wrapperState = { wasMultiple: !!l.multiple }),
                  (t = J({}, l, { value: void 0 })),
                  j("invalid", A));
                break;
              case "textarea":
                (Op(A, l), (t = yu(A, l)), j("invalid", A));
                break;
              default:
                t = l;
            }
            (wu(n, t), (p = t));
            for (u in p)
              if (p.hasOwnProperty(u)) {
                var i = p[u];
                u === "style"
                  ? Ji(A, i)
                  : u === "dangerouslySetInnerHTML"
                    ? ((i = i ? i.__html : void 0), i != null && Hi(A, i))
                    : u === "children"
                      ? typeof i === "string"
                        ? (n !== "textarea" || i !== "") && fn(A, i)
                        : typeof i === "number" && fn(A, "" + i)
                      : u !== "suppressContentEditableWarning" &&
                        u !== "suppressHydrationWarning" &&
                        u !== "autoFocus" &&
                        (Qn.hasOwnProperty(u)
                          ? i != null && u === "onScroll" && j("scroll", A)
                          : i != null && qr(A, u, i, r));
              }
            switch (n) {
              case "input":
                (Ml(A), sp(A, l, !1));
                break;
              case "textarea":
                (Ml(A), kp(A));
                break;
              case "option":
                l.value != null && A.setAttribute("value", "" + qe(l.value));
                break;
              case "select":
                ((A.multiple = !!l.multiple),
                  (u = l.value),
                  u != null
                    ? Fe(A, !!l.multiple, u, !1)
                    : l.defaultValue != null &&
                      Fe(A, !!l.multiple, l.defaultValue, !0));
                break;
              default:
                typeof t.onClick === "function" && (A.onclick = $l);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                l = !!l.autoFocus;
                break A;
              case "img":
                l = !0;
                break A;
              default:
                l = !1;
            }
          }
          l && (e.flags |= 4);
        }
        e.ref !== null && ((e.flags |= 512), (e.flags |= 2097152));
      }
      return ($(e), null);
    case 6:
      if (A && e.stateNode != null) ia(A, e, A.memoizedProps, l);
      else {
        if (typeof l !== "string" && e.stateNode === null) throw Error(d(166));
        if (((n = Te(_n.current)), Te(GA.current), kl(e))) {
          if (
            ((l = e.stateNode),
            (n = e.memoizedProps),
            (l[jA] = e),
            (u = l.nodeValue !== n))
          ) {
            if (((A = IA), A !== null))
              switch (A.tag) {
                case 3:
                  Ol(l.nodeValue, n, (A.mode & 1) !== 0);
                  break;
                case 5:
                  A.memoizedProps.suppressHydrationWarning !== !0 &&
                    Ol(l.nodeValue, n, (A.mode & 1) !== 0);
              }
          }
          u && (e.flags |= 4);
        } else
          ((l = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(l)),
            (l[jA] = e),
            (e.stateNode = l));
      }
      return ($(e), null);
    case 13:
      if (
        (D(H),
        (l = e.memoizedState),
        A === null ||
          (A.memoizedState !== null && A.memoizedState.dehydrated !== null))
      ) {
        if (G && mA !== null && (e.mode & 1) !== 0 && (e.flags & 128) === 0)
          (Lq(), nn(), (e.flags |= 98560), (u = !1));
        else if (((u = kl(e)), l !== null && l.dehydrated !== null)) {
          if (A === null) {
            if (!u) throw Error(d(318));
            if (
              ((u = e.memoizedState),
              (u = u !== null ? u.dehydrated : null),
              !u)
            )
              throw Error(d(317));
            u[jA] = e;
          } else
            (nn(),
              (e.flags & 128) === 0 && (e.memoizedState = null),
              (e.flags |= 4));
          ($(e), (u = !1));
        } else (LA !== null && (rr(LA), (LA = null)), (u = !0));
        if (!u) return e.flags & 65536 ? e : null;
      }
      if ((e.flags & 128) !== 0) return ((e.lanes = n), e);
      return (
        (l = l !== null),
        l !== (A !== null && A.memoizedState !== null) &&
          l &&
          ((e.child.flags |= 8192),
          (e.mode & 1) !== 0 &&
            (A === null || (H.current & 1) !== 0 ? N === 0 && (N = 3) : vr())),
        e.updateQueue !== null && (e.flags |= 4),
        $(e),
        null
      );
    case 4:
      return (
        tn(),
        _u(A, e),
        A === null && Fn(e.stateNode.containerInfo),
        $(e),
        null
      );
    case 10:
      return (Or(e.type._context), $(e), null);
    case 17:
      return (qA(e.type) && At(), $(e), null);
    case 19:
      if ((D(H), (u = e.memoizedState), u === null)) return ($(e), null);
      if (((l = (e.flags & 128) !== 0), (r = u.rendering), r === null))
        if (l) yn(u, !1);
        else {
          if (N !== 0 || (A !== null && (A.flags & 128) !== 0))
            for (A = e.child; A !== null; ) {
              if (((r = pt(A)), r !== null)) {
                ((e.flags |= 128),
                  yn(u, !1),
                  (l = r.updateQueue),
                  l !== null && ((e.updateQueue = l), (e.flags |= 4)),
                  (e.subtreeFlags = 0),
                  (l = n));
                for (n = e.child; n !== null; )
                  ((u = n),
                    (A = l),
                    (u.flags &= 14680066),
                    (r = u.alternate),
                    r === null
                      ? ((u.childLanes = 0),
                        (u.lanes = A),
                        (u.child = null),
                        (u.subtreeFlags = 0),
                        (u.memoizedProps = null),
                        (u.memoizedState = null),
                        (u.updateQueue = null),
                        (u.dependencies = null),
                        (u.stateNode = null))
                      : ((u.childLanes = r.childLanes),
                        (u.lanes = r.lanes),
                        (u.child = r.child),
                        (u.subtreeFlags = 0),
                        (u.deletions = null),
                        (u.memoizedProps = r.memoizedProps),
                        (u.memoizedState = r.memoizedState),
                        (u.updateQueue = r.updateQueue),
                        (u.type = r.type),
                        (A = r.dependencies),
                        (u.dependencies =
                          A === null
                            ? null
                            : {
                                lanes: A.lanes,
                                firstContext: A.firstContext,
                              })),
                    (n = n.sibling));
                return (S(H, (H.current & 1) | 2), e.child);
              }
              A = A.sibling;
            }
          u.tail !== null &&
            f() > rn &&
            ((e.flags |= 128), (l = !0), yn(u, !1), (e.lanes = 4194304));
        }
      else {
        if (!l)
          if (((A = pt(r)), A !== null)) {
            if (
              ((e.flags |= 128),
              (l = !0),
              (n = A.updateQueue),
              n !== null && ((e.updateQueue = n), (e.flags |= 4)),
              yn(u, !0),
              u.tail === null && u.tailMode === "hidden" && !r.alternate && !G)
            )
              return ($(e), null);
          } else
            2 * f() - u.renderingStartTime > rn &&
              n !== 1073741824 &&
              ((e.flags |= 128), (l = !0), yn(u, !1), (e.lanes = 4194304));
        u.isBackwards
          ? ((r.sibling = e.child), (e.child = r))
          : ((n = u.last),
            n !== null ? (n.sibling = r) : (e.child = r),
            (u.last = r));
      }
      if (u.tail !== null)
        return (
          (e = u.tail),
          (u.rendering = e),
          (u.tail = e.sibling),
          (u.renderingStartTime = f()),
          (e.sibling = null),
          (n = H.current),
          S(H, l ? (n & 1) | 2 : n & 1),
          e
        );
      return ($(e), null);
    case 22:
    case 23:
      return (
        Nr(),
        (l = e.memoizedState !== null),
        A !== null && (A.memoizedState !== null) !== l && (e.flags |= 8192),
        l && (e.mode & 1) !== 0
          ? (cA & 1073741824) !== 0 &&
            ($(e), e.subtreeFlags & 6 && (e.flags |= 8192))
          : $(e),
        null
      );
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(d(156, e.tag));
}
function uZ(A, e) {
  switch ((zr(e), e.tag)) {
    case 1:
      return (
        qA(e.type) && At(),
        (A = e.flags),
        A & 65536 ? ((e.flags = (A & -65537) | 128), e) : null
      );
    case 3:
      return (
        tn(),
        D(iA),
        D(eA),
        jr(),
        (A = e.flags),
        (A & 65536) !== 0 && (A & 128) === 0
          ? ((e.flags = (A & -65537) | 128), e)
          : null
      );
    case 5:
      return (Sr(e), null);
    case 13:
      if ((D(H), (A = e.memoizedState), A !== null && A.dehydrated !== null)) {
        if (e.alternate === null) throw Error(d(340));
        nn();
      }
      return (
        (A = e.flags),
        A & 65536 ? ((e.flags = (A & -65537) | 128), e) : null
      );
    case 19:
      return (D(H), null);
    case 4:
      return (tn(), null);
    case 10:
      return (Or(e.type._context), null);
    case 22:
    case 23:
      return (Nr(), null);
    case 24:
      return null;
    default:
      return null;
  }
}
function Ke(A, e) {
  var n = A.ref;
  if (n !== null)
    if (typeof n === "function")
      try {
        n(null);
      } catch (l) {
        Q(A, e, l);
      }
    else n.current = null;
}
function $u(A, e, n) {
  try {
    n();
  } catch (l) {
    Q(A, e, l);
  }
}
function pZ(A, e) {
  if (((Wu = Bl), (A = Iq()), Tr(A))) {
    if ("selectionStart" in A)
      var n = { start: A.selectionStart, end: A.selectionEnd };
    else
      A: {
        n = ((n = A.ownerDocument) && n.defaultView) || window;
        var l = n.getSelection && n.getSelection();
        if (l && l.rangeCount !== 0) {
          n = l.anchorNode;
          var { anchorOffset: t, focusNode: u } = l;
          l = l.focusOffset;
          try {
            (n.nodeType, u.nodeType);
          } catch (h) {
            n = null;
            break A;
          }
          var r = 0,
            p = -1,
            i = -1,
            c = 0,
            Z = 0,
            o = A,
            I = null;
          e: for (;;) {
            for (var V; ; ) {
              if (
                (o !== n || (t !== 0 && o.nodeType !== 3) || (p = r + t),
                o !== u || (l !== 0 && o.nodeType !== 3) || (i = r + l),
                o.nodeType === 3 && (r += o.nodeValue.length),
                (V = o.firstChild) === null)
              )
                break;
              ((I = o), (o = V));
            }
            for (;;) {
              if (o === A) break e;
              if (
                (I === n && ++c === t && (p = r),
                I === u && ++Z === l && (i = r),
                (V = o.nextSibling) !== null)
              )
                break;
              ((o = I), (I = o.parentNode));
            }
            o = V;
          }
          n = p === -1 || i === -1 ? null : { start: p, end: i };
        } else n = null;
      }
    n = n || { start: 0, end: 0 };
  } else n = null;
  ((Hu = { focusedElem: A, selectionRange: n }), (Bl = !1));
  for (y = e; y !== null; )
    if (((e = y), (A = e.child), (e.subtreeFlags & 1028) !== 0 && A !== null))
      ((A.return = e), (y = A));
    else
      for (; y !== null; ) {
        e = y;
        try {
          var M = e.alternate;
          if ((e.flags & 1024) !== 0)
            switch (e.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (M !== null) {
                  var { memoizedProps: T, memoizedState: z } = M,
                    a = e.stateNode,
                    q = a.getSnapshotBeforeUpdate(
                      e.elementType === e.type ? T : zA(e.type, T),
                      z,
                    );
                  a.__reactInternalSnapshotBeforeUpdate = q;
                }
                break;
              case 3:
                var m = e.stateNode.containerInfo;
                m.nodeType === 1
                  ? (m.textContent = "")
                  : m.nodeType === 9 &&
                    m.documentElement &&
                    m.removeChild(m.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(d(163));
            }
        } catch (h) {
          Q(e, e.return, h);
        }
        if (((A = e.sibling), A !== null)) {
          ((A.return = e.return), (y = A));
          break;
        }
        y = e.return;
      }
  return ((M = hi), (hi = !1), M);
}
function Hn(A, e, n) {
  var l = e.updateQueue;
  if (((l = l !== null ? l.lastEffect : null), l !== null)) {
    var t = (l = l.next);
    do {
      if ((t.tag & A) === A) {
        var u = t.destroy;
        ((t.destroy = void 0), u !== void 0 && $u(e, n, u));
      }
      t = t.next;
    } while (t !== l);
  }
}
function wt(A, e) {
  if (
    ((e = e.updateQueue), (e = e !== null ? e.lastEffect : null), e !== null)
  ) {
    var n = (e = e.next);
    do {
      if ((n.tag & A) === A) {
        var l = n.create;
        n.destroy = l();
      }
      n = n.next;
    } while (n !== e);
  }
}
function Ar(A) {
  var e = A.ref;
  if (e !== null) {
    var n = A.stateNode;
    switch (A.tag) {
      case 5:
        A = n;
        break;
      default:
        A = n;
    }
    typeof e === "function" ? e(A) : (e.current = A);
  }
}
function qa(A) {
  var e = A.alternate;
  (e !== null && ((A.alternate = null), qa(e)),
    (A.child = null),
    (A.deletions = null),
    (A.sibling = null),
    A.tag === 5 &&
      ((e = A.stateNode),
      e !== null &&
        (delete e[jA], delete e[Bn], delete e[Qu], delete e[xI], delete e[NI])),
    (A.stateNode = null),
    (A.return = null),
    (A.dependencies = null),
    (A.memoizedProps = null),
    (A.memoizedState = null),
    (A.pendingProps = null),
    (A.stateNode = null),
    (A.updateQueue = null));
}
function aa(A) {
  return A.tag === 5 || A.tag === 3 || A.tag === 4;
}
function Ri(A) {
  A: for (;;) {
    for (; A.sibling === null; ) {
      if (A.return === null || aa(A.return)) return null;
      A = A.return;
    }
    A.sibling.return = A.return;
    for (A = A.sibling; A.tag !== 5 && A.tag !== 6 && A.tag !== 18; ) {
      if (A.flags & 2) continue A;
      if (A.child === null || A.tag === 4) continue A;
      else ((A.child.return = A), (A = A.child));
    }
    if (!(A.flags & 2)) return A.stateNode;
  }
}
function er(A, e, n) {
  var l = A.tag;
  if (l === 5 || l === 6)
    ((A = A.stateNode),
      e
        ? n.nodeType === 8
          ? n.parentNode.insertBefore(A, e)
          : n.insertBefore(A, e)
        : (n.nodeType === 8
            ? ((e = n.parentNode), e.insertBefore(A, n))
            : ((e = n), e.appendChild(A)),
          (n = n._reactRootContainer),
          (n !== null && n !== void 0) ||
            e.onclick !== null ||
            (e.onclick = $l)));
  else if (l !== 4 && ((A = A.child), A !== null))
    for (er(A, e, n), A = A.sibling; A !== null; )
      (er(A, e, n), (A = A.sibling));
}
function nr(A, e, n) {
  var l = A.tag;
  if (l === 5 || l === 6)
    ((A = A.stateNode), e ? n.insertBefore(A, e) : n.appendChild(A));
  else if (l !== 4 && ((A = A.child), A !== null))
    for (nr(A, e, n), A = A.sibling; A !== null; )
      (nr(A, e, n), (A = A.sibling));
}
function FA(A, e, n) {
  for (n = n.child; n !== null; ) (ca(A, e, n), (n = n.sibling));
}
function ca(A, e, n) {
  if (DA && typeof DA.onCommitFiberUnmount === "function")
    try {
      DA.onCommitFiberUnmount(ot, n);
    } catch (p) {}
  switch (n.tag) {
    case 5:
      AA || Ke(n, e);
    case 6:
      var l = F,
        t = EA;
      ((F = null),
        FA(A, e, n),
        (F = l),
        (EA = t),
        F !== null &&
          (EA
            ? ((A = F),
              (n = n.stateNode),
              A.nodeType === 8 ? A.parentNode.removeChild(n) : A.removeChild(n))
            : F.removeChild(n.stateNode)));
      break;
    case 18:
      F !== null &&
        (EA
          ? ((A = F),
            (n = n.stateNode),
            A.nodeType === 8
              ? lu(A.parentNode, n)
              : A.nodeType === 1 && lu(A, n),
            vn(A))
          : lu(F, n.stateNode));
      break;
    case 4:
      ((l = F),
        (t = EA),
        (F = n.stateNode.containerInfo),
        (EA = !0),
        FA(A, e, n),
        (F = l),
        (EA = t));
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (
        !AA &&
        ((l = n.updateQueue), l !== null && ((l = l.lastEffect), l !== null))
      ) {
        t = l = l.next;
        do {
          var u = t,
            r = u.destroy;
          ((u = u.tag),
            r !== void 0 &&
              ((u & 2) !== 0 ? $u(n, e, r) : (u & 4) !== 0 && $u(n, e, r)),
            (t = t.next));
        } while (t !== l);
      }
      FA(A, e, n);
      break;
    case 1:
      if (
        !AA &&
        (Ke(n, e),
        (l = n.stateNode),
        typeof l.componentWillUnmount === "function")
      )
        try {
          ((l.props = n.memoizedProps),
            (l.state = n.memoizedState),
            l.componentWillUnmount());
        } catch (p) {
          Q(n, e, p);
        }
      FA(A, e, n);
      break;
    case 21:
      FA(A, e, n);
      break;
    case 22:
      n.mode & 1
        ? ((AA = (l = AA) || n.memoizedState !== null), FA(A, e, n), (AA = l))
        : FA(A, e, n);
      break;
    default:
      FA(A, e, n);
  }
}
function Vi(A) {
  var e = A.updateQueue;
  if (e !== null) {
    A.updateQueue = null;
    var n = A.stateNode;
    (n === null && (n = A.stateNode = new rZ()),
      e.forEach(function (l) {
        var t = dZ.bind(null, A, l);
        n.has(l) || (n.add(l), l.then(t, t));
      }));
  }
}
function wA(A, e) {
  var n = e.deletions;
  if (n !== null)
    for (var l = 0; l < n.length; l++) {
      var t = n[l];
      try {
        var u = A,
          r = e,
          p = r;
        A: for (; p !== null; ) {
          switch (p.tag) {
            case 5:
              ((F = p.stateNode), (EA = !1));
              break A;
            case 3:
              ((F = p.stateNode.containerInfo), (EA = !0));
              break A;
            case 4:
              ((F = p.stateNode.containerInfo), (EA = !0));
              break A;
          }
          p = p.return;
        }
        if (F === null) throw Error(d(160));
        (ca(u, r, t), (F = null), (EA = !1));
        var i = t.alternate;
        (i !== null && (i.return = null), (t.return = null));
      } catch (c) {
        Q(t, e, c);
      }
    }
  if (e.subtreeFlags & 12854)
    for (e = e.child; e !== null; ) (ma(e, A), (e = e.sibling));
}
function ma(A, e) {
  var { alternate: n, flags: l } = A;
  switch (A.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if ((wA(e, A), PA(A), l & 4)) {
        try {
          (Hn(3, A, A.return), wt(3, A));
        } catch (T) {
          Q(A, A.return, T);
        }
        try {
          Hn(5, A, A.return);
        } catch (T) {
          Q(A, A.return, T);
        }
      }
      break;
    case 1:
      (wA(e, A), PA(A), l & 512 && n !== null && Ke(n, n.return));
      break;
    case 5:
      if (
        (wA(e, A),
        PA(A),
        l & 512 && n !== null && Ke(n, n.return),
        A.flags & 32)
      ) {
        var t = A.stateNode;
        try {
          fn(t, "");
        } catch (T) {
          Q(A, A.return, T);
        }
      }
      if (l & 4 && ((t = A.stateNode), t != null)) {
        var u = A.memoizedProps,
          r = n !== null ? n.memoizedProps : u,
          p = A.type,
          i = A.updateQueue;
        if (((A.updateQueue = null), i !== null))
          try {
            (p === "input" && u.type === "radio" && u.name != null && Di(t, u),
              zu(p, r));
            var c = zu(p, u);
            for (r = 0; r < i.length; r += 2) {
              var Z = i[r],
                o = i[r + 1];
              Z === "style"
                ? Ji(t, o)
                : Z === "dangerouslySetInnerHTML"
                  ? Hi(t, o)
                  : Z === "children"
                    ? fn(t, o)
                    : qr(t, Z, o, c);
            }
            switch (p) {
              case "input":
                Vu(t, u);
                break;
              case "textarea":
                Gi(t, u);
                break;
              case "select":
                var I = t._wrapperState.wasMultiple;
                t._wrapperState.wasMultiple = !!u.multiple;
                var V = u.value;
                V != null
                  ? Fe(t, !!u.multiple, V, !1)
                  : I !== !!u.multiple &&
                    (u.defaultValue != null
                      ? Fe(t, !!u.multiple, u.defaultValue, !0)
                      : Fe(t, !!u.multiple, u.multiple ? [] : "", !1));
            }
            t[Bn] = u;
          } catch (T) {
            Q(A, A.return, T);
          }
      }
      break;
    case 6:
      if ((wA(e, A), PA(A), l & 4)) {
        if (A.stateNode === null) throw Error(d(162));
        ((t = A.stateNode), (u = A.memoizedProps));
        try {
          t.nodeValue = u;
        } catch (T) {
          Q(A, A.return, T);
        }
      }
      break;
    case 3:
      if (
        (wA(e, A), PA(A), l & 4 && n !== null && n.memoizedState.isDehydrated)
      )
        try {
          vn(e.containerInfo);
        } catch (T) {
          Q(A, A.return, T);
        }
      break;
    case 4:
      (wA(e, A), PA(A));
      break;
    case 13:
      (wA(e, A),
        PA(A),
        (t = A.child),
        t.flags & 8192 &&
          ((u = t.memoizedState !== null),
          (t.stateNode.isHidden = u),
          !u ||
            (t.alternate !== null && t.alternate.memoizedState !== null) ||
            (Cr = f())),
        l & 4 && Vi(A));
      break;
    case 22:
      if (
        ((Z = n !== null && n.memoizedState !== null),
        A.mode & 1 ? ((AA = (c = AA) || Z), wA(e, A), (AA = c)) : wA(e, A),
        PA(A),
        l & 8192)
      ) {
        if (
          ((c = A.memoizedState !== null),
          (A.stateNode.isHidden = c) && !Z && (A.mode & 1) !== 0)
        )
          for (y = A, Z = A.child; Z !== null; ) {
            for (o = y = Z; y !== null; ) {
              switch (((I = y), (V = I.child), I.tag)) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Hn(4, I, I.return);
                  break;
                case 1:
                  Ke(I, I.return);
                  var M = I.stateNode;
                  if (typeof M.componentWillUnmount === "function") {
                    ((l = I), (n = I.return));
                    try {
                      ((e = l),
                        (M.props = e.memoizedProps),
                        (M.state = e.memoizedState),
                        M.componentWillUnmount());
                    } catch (T) {
                      Q(l, n, T);
                    }
                  }
                  break;
                case 5:
                  Ke(I, I.return);
                  break;
                case 22:
                  if (I.memoizedState !== null) {
                    yi(o);
                    continue;
                  }
              }
              V !== null ? ((V.return = I), (y = V)) : yi(o);
            }
            Z = Z.sibling;
          }
        A: for (Z = null, o = A; ; ) {
          if (o.tag === 5) {
            if (Z === null) {
              Z = o;
              try {
                ((t = o.stateNode),
                  c
                    ? ((u = t.style),
                      typeof u.setProperty === "function"
                        ? u.setProperty("display", "none", "important")
                        : (u.display = "none"))
                    : ((p = o.stateNode),
                      (i = o.memoizedProps.style),
                      (r =
                        i !== void 0 &&
                        i !== null &&
                        i.hasOwnProperty("display")
                          ? i.display
                          : null),
                      (p.style.display = Xi("display", r))));
              } catch (T) {
                Q(A, A.return, T);
              }
            }
          } else if (o.tag === 6) {
            if (Z === null)
              try {
                o.stateNode.nodeValue = c ? "" : o.memoizedProps;
              } catch (T) {
                Q(A, A.return, T);
              }
          } else if (
            ((o.tag !== 22 && o.tag !== 23) ||
              o.memoizedState === null ||
              o === A) &&
            o.child !== null
          ) {
            ((o.child.return = o), (o = o.child));
            continue;
          }
          if (o === A) break A;
          for (; o.sibling === null; ) {
            if (o.return === null || o.return === A) break A;
            (Z === o && (Z = null), (o = o.return));
          }
          (Z === o && (Z = null),
            (o.sibling.return = o.return),
            (o = o.sibling));
        }
      }
      break;
    case 19:
      (wA(e, A), PA(A), l & 4 && Vi(A));
      break;
    case 21:
      break;
    default:
      (wA(e, A), PA(A));
  }
}
function PA(A) {
  var e = A.flags;
  if (e & 2) {
    try {
      A: {
        for (var n = A.return; n !== null; ) {
          if (aa(n)) {
            var l = n;
            break A;
          }
          n = n.return;
        }
        throw Error(d(160));
      }
      switch (l.tag) {
        case 5:
          var t = l.stateNode;
          l.flags & 32 && (fn(t, ""), (l.flags &= -33));
          var u = Ri(A);
          nr(A, u, t);
          break;
        case 3:
        case 4:
          var r = l.stateNode.containerInfo,
            p = Ri(A);
          er(A, p, r);
          break;
        default:
          throw Error(d(161));
      }
    } catch (i) {
      Q(A, A.return, i);
    }
    A.flags &= -3;
  }
  e & 4096 && (A.flags &= -4097);
}
function iZ(A, e, n) {
  ((y = A), Ia(A, e, n));
}
function Ia(A, e, n) {
  for (var l = (A.mode & 1) !== 0; y !== null; ) {
    var t = y,
      u = t.child;
    if (t.tag === 22 && l) {
      var r = t.memoizedState !== null || Sl;
      if (!r) {
        var p = t.alternate,
          i = (p !== null && p.memoizedState !== null) || AA;
        p = Sl;
        var c = AA;
        if (((Sl = r), (AA = i) && !c))
          for (y = t; y !== null; )
            ((r = y),
              (i = r.child),
              r.tag === 22 && r.memoizedState !== null
                ? Ti(t)
                : i !== null
                  ? ((i.return = r), (y = i))
                  : Ti(t));
        for (; u !== null; ) ((y = u), Ia(u, e, n), (u = u.sibling));
        ((y = t), (Sl = p), (AA = c));
      }
      Mi(A, e, n);
    } else
      (t.subtreeFlags & 8772) !== 0 && u !== null
        ? ((u.return = t), (y = u))
        : Mi(A, e, n);
  }
}
function Mi(A) {
  for (; y !== null; ) {
    var e = y;
    if ((e.flags & 8772) !== 0) {
      var n = e.alternate;
      try {
        if ((e.flags & 8772) !== 0)
          switch (e.tag) {
            case 0:
            case 11:
            case 15:
              AA || wt(5, e);
              break;
            case 1:
              var l = e.stateNode;
              if (e.flags & 4 && !AA)
                if (n === null) l.componentDidMount();
                else {
                  var t =
                    e.elementType === e.type
                      ? n.memoizedProps
                      : zA(e.type, n.memoizedProps);
                  l.componentDidUpdate(
                    t,
                    n.memoizedState,
                    l.__reactInternalSnapshotBeforeUpdate,
                  );
                }
              var u = e.updateQueue;
              u !== null && ti(e, u, l);
              break;
            case 3:
              var r = e.updateQueue;
              if (r !== null) {
                if (((n = null), e.child !== null))
                  switch (e.child.tag) {
                    case 5:
                      n = e.child.stateNode;
                      break;
                    case 1:
                      n = e.child.stateNode;
                  }
                ti(e, r, n);
              }
              break;
            case 5:
              var p = e.stateNode;
              if (n === null && e.flags & 4) {
                n = p;
                var i = e.memoizedProps;
                switch (e.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    i.autoFocus && n.focus();
                    break;
                  case "img":
                    i.src && (n.src = i.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (e.memoizedState === null) {
                var c = e.alternate;
                if (c !== null) {
                  var Z = c.memoizedState;
                  if (Z !== null) {
                    var o = Z.dehydrated;
                    o !== null && vn(o);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(d(163));
          }
        AA || (e.flags & 512 && Ar(e));
      } catch (I) {
        Q(e, e.return, I);
      }
    }
    if (e === A) {
      y = null;
      break;
    }
    if (((n = e.sibling), n !== null)) {
      ((n.return = e.return), (y = n));
      break;
    }
    y = e.return;
  }
}
function yi(A) {
  for (; y !== null; ) {
    var e = y;
    if (e === A) {
      y = null;
      break;
    }
    var n = e.sibling;
    if (n !== null) {
      ((n.return = e.return), (y = n));
      break;
    }
    y = e.return;
  }
}
function Ti(A) {
  for (; y !== null; ) {
    var e = y;
    try {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          var n = e.return;
          try {
            wt(4, e);
          } catch (i) {
            Q(e, n, i);
          }
          break;
        case 1:
          var l = e.stateNode;
          if (typeof l.componentDidMount === "function") {
            var t = e.return;
            try {
              l.componentDidMount();
            } catch (i) {
              Q(e, t, i);
            }
          }
          var u = e.return;
          try {
            Ar(e);
          } catch (i) {
            Q(e, u, i);
          }
          break;
        case 5:
          var r = e.return;
          try {
            Ar(e);
          } catch (i) {
            Q(e, r, i);
          }
      }
    } catch (i) {
      Q(e, e.return, i);
    }
    if (e === A) {
      y = null;
      break;
    }
    var p = e.sibling;
    if (p !== null) {
      ((p.return = e.return), (y = p));
      break;
    }
    y = e.return;
  }
}
function tA() {
  return (k & 6) !== 0 ? f() : Cl !== -1 ? Cl : (Cl = f());
}
function pe(A) {
  if ((A.mode & 1) === 0) return 1;
  if ((k & 2) !== 0 && b !== 0) return b & -b;
  if (KI.transition !== null) return (xl === 0 && (xl = gi()), xl);
  if (((A = P), A !== 0)) return A;
  return ((A = window.event), (A = A === void 0 ? 16 : tq(A.type)), A);
}
function OA(A, e, n, l) {
  if (50 < Jn) throw ((Jn = 0), (tr = null), Error(d(185)));
  if ((ll(A, n, l), (k & 2) === 0 || A !== Y))
    (A === Y && ((k & 2) === 0 && (zt |= n), N === 4 && _A(A, b)),
      aA(A, l),
      n === 1 &&
        k === 0 &&
        (e.mode & 1) === 0 &&
        ((rn = f() + 500), Mt && Ie()));
}
function aA(A, e) {
  var n = A.callbackNode;
  Fm(A, e);
  var l = bl(A, A === Y ? b : 0);
  if (l === 0)
    (n !== null && Sp(n), (A.callbackNode = null), (A.callbackPriority = 0));
  else if (((e = l & -l), A.callbackPriority !== e)) {
    if ((n != null && Sp(n), e === 1))
      (A.tag === 0 ? vI(wi.bind(null, A)) : wq(wi.bind(null, A)),
        fI(function () {
          (k & 6) === 0 && Ie();
        }),
        (n = null));
    else {
      switch (_i(l)) {
        case 1:
          n = Zr;
          break;
        case 4:
          n = bi;
          break;
        case 16:
          n = Fl;
          break;
        case 536870912:
          n = Bi;
          break;
        default:
          n = Fl;
      }
      n = ya(n, Za.bind(null, A));
    }
    ((A.callbackPriority = e), (A.callbackNode = n));
  }
}
function Za(A, e) {
  if (((Cl = -1), (xl = 0), (k & 6) !== 0)) throw Error(d(327));
  var n = A.callbackNode;
  if ($e() && A.callbackNode !== n) return null;
  var l = bl(A, A === Y ? b : 0);
  if (l === 0) return null;
  if ((l & 30) !== 0 || (l & A.expiredLanes) !== 0 || e) e = It(A, l);
  else {
    e = l;
    var t = k;
    k |= 2;
    var u = da();
    if (Y !== A || b !== e) ((WA = null), (rn = f() + 500), we(A, e));
    do
      try {
        mZ();
        break;
      } catch (p) {
        oa(A, p);
      }
    while (1);
    (sr(),
      (at.current = u),
      (k = t),
      C !== null ? (e = 0) : ((Y = null), (b = 0), (e = N)));
  }
  if (e !== 0) {
    if (
      (e === 2 && ((t = ku(A)), t !== 0 && ((l = t), (e = ur(A, t)))), e === 1)
    )
      throw ((n = nl), we(A, 0), _A(A, l), aA(A, f()), n);
    if (e === 6) _A(A, l);
    else {
      if (
        ((t = A.current.alternate),
        (l & 30) === 0 &&
          !aZ(t) &&
          ((e = It(A, l)),
          e === 2 && ((u = ku(A)), u !== 0 && ((l = u), (e = ur(A, u)))),
          e === 1))
      )
        throw ((n = nl), we(A, 0), _A(A, l), aA(A, f()), n);
      switch (((A.finishedWork = t), (A.finishedLanes = l), e)) {
        case 0:
        case 1:
          throw Error(d(345));
        case 2:
          Ve(A, rA, WA);
          break;
        case 3:
          if (
            (_A(A, l), (l & 130023424) === l && ((e = Cr + 500 - f()), 10 < e))
          ) {
            if (bl(A, 0) !== 0) break;
            if (((t = A.suspendedLanes), (t & l) !== l)) {
              (tA(), (A.pingedLanes |= A.suspendedLanes & t));
              break;
            }
            A.timeoutHandle = Ju(Ve.bind(null, A, rA, WA), e);
            break;
          }
          Ve(A, rA, WA);
          break;
        case 4:
          if ((_A(A, l), (l & 4194240) === l)) break;
          e = A.eventTimes;
          for (t = -1; 0 < l; ) {
            var r = 31 - sA(l);
            ((u = 1 << r), (r = e[r]), r > t && (t = r), (l &= ~u));
          }
          if (
            ((l = t),
            (l = f() - l),
            (l =
              (120 > l
                ? 120
                : 480 > l
                  ? 480
                  : 1080 > l
                    ? 1080
                    : 1920 > l
                      ? 1920
                      : 3000 > l
                        ? 3000
                        : 4320 > l
                          ? 4320
                          : 1960 * qZ(l / 1960)) - l),
            10 < l)
          ) {
            A.timeoutHandle = Ju(Ve.bind(null, A, rA, WA), l);
            break;
          }
          Ve(A, rA, WA);
          break;
        case 5:
          Ve(A, rA, WA);
          break;
        default:
          throw Error(d(329));
      }
    }
  }
  return (aA(A, f()), A.callbackNode === n ? Za.bind(null, A) : null);
}
function ur(A, e) {
  var n = Xn;
  return (
    A.current.memoizedState.isDehydrated && (we(A, e).flags |= 256),
    (A = It(A, e)),
    A !== 2 && ((e = rA), (rA = n), e !== null && rr(e)),
    A
  );
}
function rr(A) {
  rA === null ? (rA = A) : rA.push.apply(rA, A);
}
function aZ(A) {
  for (var e = A; ; ) {
    if (e.flags & 16384) {
      var n = e.updateQueue;
      if (n !== null && ((n = n.stores), n !== null))
        for (var l = 0; l < n.length; l++) {
          var t = n[l],
            u = t.getSnapshot;
          t = t.value;
          try {
            if (!kA(u(), t)) return !1;
          } catch (r) {
            return !1;
          }
        }
    }
    if (((n = e.child), e.subtreeFlags & 16384 && n !== null))
      ((n.return = e), (e = n));
    else {
      if (e === A) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === A) return !0;
        e = e.return;
      }
      ((e.sibling.return = e.return), (e = e.sibling));
    }
  }
  return !0;
}
function _A(A, e) {
  ((e &= ~fr), (e &= ~zt), (A.suspendedLanes |= e), (A.pingedLanes &= ~e));
  for (A = A.expirationTimes; 0 < e; ) {
    var n = 31 - sA(e),
      l = 1 << n;
    ((A[n] = -1), (e &= ~l));
  }
}
function wi(A) {
  if ((k & 6) !== 0) throw Error(d(327));
  $e();
  var e = bl(A, 0);
  if ((e & 1) === 0) return (aA(A, f()), null);
  var n = It(A, e);
  if (A.tag !== 0 && n === 2) {
    var l = ku(A);
    l !== 0 && ((e = l), (n = ur(A, l)));
  }
  if (n === 1) throw ((n = nl), we(A, 0), _A(A, e), aA(A, f()), n);
  if (n === 6) throw Error(d(345));
  return (
    (A.finishedWork = A.current.alternate),
    (A.finishedLanes = e),
    Ve(A, rA, WA),
    aA(A, f()),
    null
  );
}
function xr(A, e) {
  var n = k;
  k |= 1;
  try {
    return A(e);
  } finally {
    ((k = n), k === 0 && ((rn = f() + 500), Mt && Ie()));
  }
}
function ke(A) {
  Ae !== null && Ae.tag === 0 && (k & 6) === 0 && $e();
  var e = k;
  k |= 1;
  var n = VA.transition,
    l = P;
  try {
    if (((VA.transition = null), (P = 1), A)) return A();
  } finally {
    ((P = l), (VA.transition = n), (k = e), (k & 6) === 0 && Ie());
  }
}
function Nr() {
  ((cA = Ye.current), D(Ye));
}
function we(A, e) {
  ((A.finishedWork = null), (A.finishedLanes = 0));
  var n = A.timeoutHandle;
  if ((n !== -1 && ((A.timeoutHandle = -1), QI(n)), C !== null))
    for (n = C.return; n !== null; ) {
      var l = n;
      switch ((zr(l), l.tag)) {
        case 1:
          ((l = l.type.childContextTypes), l !== null && l !== void 0 && At());
          break;
        case 3:
          (tn(), D(iA), D(eA), jr());
          break;
        case 5:
          Sr(l);
          break;
        case 4:
          tn();
          break;
        case 13:
          D(H);
          break;
        case 19:
          D(H);
          break;
        case 10:
          Or(l.type._context);
          break;
        case 22:
        case 23:
          Nr();
      }
      n = n.return;
    }
  if (
    ((Y = A),
    (C = A = ie(A.current, null)),
    (b = cA = e),
    (N = 0),
    (nl = null),
    (fr = zt = Oe = 0),
    (rA = Xn = null),
    ye !== null)
  ) {
    for (e = 0; e < ye.length; e++)
      if (((n = ye[e]), (l = n.interleaved), l !== null)) {
        n.interleaved = null;
        var t = l.next,
          u = n.pending;
        if (u !== null) {
          var r = u.next;
          ((u.next = t), (l.next = r));
        }
        n.pending = l;
      }
    ye = null;
  }
  return A;
}
function oa(A, e) {
  do {
    var n = C;
    try {
      if ((sr(), (Jl.current = qt), it)) {
        for (var l = X.memoizedState; l !== null; ) {
          var t = l.queue;
          (t !== null && (t.pending = null), (l = l.next));
        }
        it = !1;
      }
      if (
        ((se = 0),
        (K = x = X = null),
        (Wn = !1),
        ($n = 0),
        (Qr.current = null),
        n === null || n.return === null)
      ) {
        ((N = 1), (nl = e), (C = null));
        break;
      }
      A: {
        var u = A,
          r = n.return,
          p = n,
          i = e;
        if (
          ((e = b),
          (p.flags |= 32768),
          i !== null && typeof i === "object" && typeof i.then === "function")
        ) {
          var c = i,
            Z = p,
            o = Z.tag;
          if ((Z.mode & 1) === 0 && (o === 0 || o === 11 || o === 15)) {
            var I = Z.alternate;
            I
              ? ((Z.updateQueue = I.updateQueue),
                (Z.memoizedState = I.memoizedState),
                (Z.lanes = I.lanes))
              : ((Z.updateQueue = null), (Z.memoizedState = null));
          }
          var V = ai(r);
          if (V !== null) {
            ((V.flags &= -257),
              ci(V, r, p, u, e),
              V.mode & 1 && qi(u, c, e),
              (e = V),
              (i = c));
            var M = e.updateQueue;
            if (M === null) {
              var T = new Set();
              (T.add(i), (e.updateQueue = T));
            } else M.add(i);
            break A;
          } else {
            if ((e & 1) === 0) {
              (qi(u, c, e), vr());
              break A;
            }
            i = Error(d(426));
          }
        } else if (G && p.mode & 1) {
          var z = ai(r);
          if (z !== null) {
            ((z.flags & 65536) === 0 && (z.flags |= 256),
              ci(z, r, p, u, e),
              Er(un(i, p)));
            break A;
          }
        }
        ((u = i = un(i, p)),
          N !== 4 && (N = 2),
          Xn === null ? (Xn = [u]) : Xn.push(u),
          (u = r));
        do {
          switch (u.tag) {
            case 3:
              ((u.flags |= 65536), (e &= -e), (u.lanes |= e));
              var a = _q(u, i, e);
              li(u, a);
              break A;
            case 1:
              p = i;
              var { type: q, stateNode: m } = u;
              if (
                (u.flags & 128) === 0 &&
                (typeof q.getDerivedStateFromError === "function" ||
                  (m !== null &&
                    typeof m.componentDidCatch === "function" &&
                    (re === null || !re.has(m))))
              ) {
                ((u.flags |= 65536), (e &= -e), (u.lanes |= e));
                var h = $q(u, p, e);
                li(u, h);
                break A;
              }
          }
          u = u.return;
        } while (u !== null);
      }
      Ra(n);
    } catch (w) {
      ((e = w), C === n && n !== null && (C = n = n.return));
      continue;
    }
    break;
  } while (1);
}
function da() {
  var A = at.current;
  return ((at.current = qt), A === null ? qt : A);
}
function vr() {
  if (N === 0 || N === 3 || N === 2) N = 4;
  Y === null || ((Oe & 268435455) === 0 && (zt & 268435455) === 0) || _A(Y, b);
}
function It(A, e) {
  var n = k;
  k |= 2;
  var l = da();
  if (Y !== A || b !== e) ((WA = null), we(A, e));
  do
    try {
      cZ();
      break;
    } catch (t) {
      oa(A, t);
    }
  while (1);
  if ((sr(), (k = n), (at.current = l), C !== null)) throw Error(d(261));
  return ((Y = null), (b = 0), N);
}
function cZ() {
  for (; C !== null; ) ha(C);
}
function mZ() {
  for (; C !== null && !Jm(); ) ha(C);
}
function ha(A) {
  var e = Ma(A.alternate, A, cA);
  ((A.memoizedProps = A.pendingProps),
    e === null ? Ra(A) : (C = e),
    (Qr.current = null));
}
function Ra(A) {
  var e = A;
  do {
    var n = e.alternate;
    if (((A = e.return), (e.flags & 32768) === 0)) {
      if (((n = tZ(n, e, cA)), n !== null)) {
        C = n;
        return;
      }
    } else {
      if (((n = uZ(n, e)), n !== null)) {
        ((n.flags &= 32767), (C = n));
        return;
      }
      if (A !== null)
        ((A.flags |= 32768), (A.subtreeFlags = 0), (A.deletions = null));
      else {
        ((N = 6), (C = null));
        return;
      }
    }
    if (((e = e.sibling), e !== null)) {
      C = e;
      return;
    }
    C = e = A;
  } while (e !== null);
  N === 0 && (N = 5);
}
function Ve(A, e, n) {
  var l = P,
    t = VA.transition;
  try {
    ((VA.transition = null), (P = 1), IZ(A, e, n, l));
  } finally {
    ((VA.transition = t), (P = l));
  }
  return null;
}
function IZ(A, e, n, l) {
  do $e();
  while (Ae !== null);
  if ((k & 6) !== 0) throw Error(d(327));
  n = A.finishedWork;
  var t = A.finishedLanes;
  if (n === null) return null;
  if (((A.finishedWork = null), (A.finishedLanes = 0), n === A.current))
    throw Error(d(177));
  ((A.callbackNode = null), (A.callbackPriority = 0));
  var u = n.lanes | n.childLanes;
  if (
    (bm(A, u),
    A === Y && ((C = Y = null), (b = 0)),
    ((n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0) ||
      jl ||
      ((jl = !0),
      ya(Fl, function () {
        return ($e(), null);
      })),
    (u = (n.flags & 15990) !== 0),
    (n.subtreeFlags & 15990) !== 0 || u)
  ) {
    ((u = VA.transition), (VA.transition = null));
    var r = P;
    P = 1;
    var p = k;
    ((k |= 4),
      (Qr.current = null),
      pZ(A, n),
      ma(n, A),
      GI(Hu),
      (Bl = !!Wu),
      (Hu = Wu = null),
      (A.current = n),
      iZ(n, A, t),
      Qm(),
      (k = p),
      (P = r),
      (VA.transition = u));
  } else A.current = n;
  if (
    (jl && ((jl = !1), (Ae = A), (mt = t)),
    (u = A.pendingLanes),
    u === 0 && (re = null),
    xm(n.stateNode, l),
    aA(A, f()),
    e !== null)
  )
    for (l = A.onRecoverableError, n = 0; n < e.length; n++)
      ((t = e[n]), l(t.value, { componentStack: t.stack, digest: t.digest }));
  if (ct) throw ((ct = !1), (A = lr), (lr = null), A);
  return (
    (mt & 1) !== 0 && A.tag !== 0 && $e(),
    (u = A.pendingLanes),
    (u & 1) !== 0 ? (A === tr ? Jn++ : ((Jn = 0), (tr = A))) : (Jn = 0),
    Ie(),
    null
  );
}
function $e() {
  if (Ae !== null) {
    var A = _i(mt),
      e = VA.transition,
      n = P;
    try {
      if (((VA.transition = null), (P = 16 > A ? 16 : A), Ae === null))
        var l = !1;
      else {
        if (((A = Ae), (Ae = null), (mt = 0), (k & 6) !== 0))
          throw Error(d(331));
        var t = k;
        k |= 4;
        for (y = A.current; y !== null; ) {
          var u = y,
            r = u.child;
          if ((y.flags & 16) !== 0) {
            var p = u.deletions;
            if (p !== null) {
              for (var i = 0; i < p.length; i++) {
                var c = p[i];
                for (y = c; y !== null; ) {
                  var Z = y;
                  switch (Z.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Hn(8, Z, u);
                  }
                  var o = Z.child;
                  if (o !== null) ((o.return = Z), (y = o));
                  else
                    for (; y !== null; ) {
                      Z = y;
                      var { sibling: I, return: V } = Z;
                      if ((qa(Z), Z === c)) {
                        y = null;
                        break;
                      }
                      if (I !== null) {
                        ((I.return = V), (y = I));
                        break;
                      }
                      y = V;
                    }
                }
              }
              var M = u.alternate;
              if (M !== null) {
                var T = M.child;
                if (T !== null) {
                  M.child = null;
                  do {
                    var z = T.sibling;
                    ((T.sibling = null), (T = z));
                  } while (T !== null);
                }
              }
              y = u;
            }
          }
          if ((u.subtreeFlags & 2064) !== 0 && r !== null)
            ((r.return = u), (y = r));
          else
            A: for (; y !== null; ) {
              if (((u = y), (u.flags & 2048) !== 0))
                switch (u.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Hn(9, u, u.return);
                }
              var a = u.sibling;
              if (a !== null) {
                ((a.return = u.return), (y = a));
                break A;
              }
              y = u.return;
            }
        }
        var q = A.current;
        for (y = q; y !== null; ) {
          r = y;
          var m = r.child;
          if ((r.subtreeFlags & 2064) !== 0 && m !== null)
            ((m.return = r), (y = m));
          else
            A: for (r = q; y !== null; ) {
              if (((p = y), (p.flags & 2048) !== 0))
                try {
                  switch (p.tag) {
                    case 0:
                    case 11:
                    case 15:
                      wt(9, p);
                  }
                } catch (w) {
                  Q(p, p.return, w);
                }
              if (p === r) {
                y = null;
                break A;
              }
              var h = p.sibling;
              if (h !== null) {
                ((h.return = p.return), (y = h));
                break A;
              }
              y = p.return;
            }
        }
        if (
          ((k = t), Ie(), DA && typeof DA.onPostCommitFiberRoot === "function")
        )
          try {
            DA.onPostCommitFiberRoot(ot, A);
          } catch (w) {}
        l = !0;
      }
      return l;
    } finally {
      ((P = n), (VA.transition = e));
    }
  }
  return !1;
}
function zi(A, e, n) {
  ((e = un(n, e)),
    (e = _q(A, e, 1)),
    (A = ue(A, e, 1)),
    (e = tA()),
    A !== null && (ll(A, 1, e), aA(A, e)));
}
function Q(A, e, n) {
  if (A.tag === 3) zi(A, A, n);
  else
    for (; e !== null; ) {
      if (e.tag === 3) {
        zi(e, A, n);
        break;
      } else if (e.tag === 1) {
        var l = e.stateNode;
        if (
          typeof e.type.getDerivedStateFromError === "function" ||
          (typeof l.componentDidCatch === "function" &&
            (re === null || !re.has(l)))
        ) {
          ((A = un(n, A)),
            (A = $q(e, A, 1)),
            (e = ue(e, A, 1)),
            (A = tA()),
            e !== null && (ll(e, 1, A), aA(e, A)));
          break;
        }
      }
      e = e.return;
    }
}
function ZZ(A, e, n) {
  var l = A.pingCache;
  (l !== null && l.delete(e),
    (e = tA()),
    (A.pingedLanes |= A.suspendedLanes & n),
    Y === A &&
      (b & n) === n &&
      (N === 4 || (N === 3 && (b & 130023424) === b && 500 > f() - Cr)
        ? we(A, 0)
        : (fr |= n)),
    aA(A, e));
}
function Va(A, e) {
  e === 0 &&
    ((A.mode & 1) === 0
      ? (e = 1)
      : ((e = wl), (wl <<= 1), (wl & 130023424) === 0 && (wl = 4194304)));
  var n = tA();
  ((A = xA(A, e)), A !== null && (ll(A, e, n), aA(A, n)));
}
function oZ(A) {
  var e = A.memoizedState,
    n = 0;
  (e !== null && (n = e.retryLane), Va(A, n));
}
function dZ(A, e) {
  var n = 0;
  switch (A.tag) {
    case 13:
      var { stateNode: l, memoizedState: t } = A;
      t !== null && (n = t.retryLane);
      break;
    case 19:
      l = A.stateNode;
      break;
    default:
      throw Error(d(314));
  }
  (l !== null && l.delete(e), Va(A, n));
}
function ya(A, e) {
  return Fi(A, e);
}
function hZ(A, e, n, l) {
  ((this.tag = A),
    (this.key = n),
    (this.sibling =
      this.child =
      this.return =
      this.stateNode =
      this.type =
      this.elementType =
        null),
    (this.index = 0),
    (this.ref = null),
    (this.pendingProps = e),
    (this.dependencies =
      this.memoizedState =
      this.updateQueue =
      this.memoizedProps =
        null),
    (this.mode = l),
    (this.subtreeFlags = this.flags = 0),
    (this.deletions = null),
    (this.childLanes = this.lanes = 0),
    (this.alternate = null));
}
function RA(A, e, n, l) {
  return new hZ(A, e, n, l);
}
function Kr(A) {
  return ((A = A.prototype), !(!A || !A.isReactComponent));
}
function RZ(A) {
  if (typeof A === "function") return Kr(A) ? 1 : 0;
  if (A !== void 0 && A !== null) {
    if (((A = A.$$typeof), A === cr)) return 11;
    if (A === mr) return 14;
  }
  return 2;
}
function ie(A, e) {
  var n = A.alternate;
  return (
    n === null
      ? ((n = RA(A.tag, e, A.key, A.mode)),
        (n.elementType = A.elementType),
        (n.type = A.type),
        (n.stateNode = A.stateNode),
        (n.alternate = A),
        (A.alternate = n))
      : ((n.pendingProps = e),
        (n.type = A.type),
        (n.flags = 0),
        (n.subtreeFlags = 0),
        (n.deletions = null)),
    (n.flags = A.flags & 14680064),
    (n.childLanes = A.childLanes),
    (n.lanes = A.lanes),
    (n.child = A.child),
    (n.memoizedProps = A.memoizedProps),
    (n.memoizedState = A.memoizedState),
    (n.updateQueue = A.updateQueue),
    (e = A.dependencies),
    (n.dependencies =
      e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }),
    (n.sibling = A.sibling),
    (n.index = A.index),
    (n.ref = A.ref),
    n
  );
}
function Nl(A, e, n, l, t, u) {
  var r = 2;
  if (((l = A), typeof A === "function")) Kr(A) && (r = 1);
  else if (typeof A === "string") r = 5;
  else
    A: switch (A) {
      case He:
        return ze(n.children, t, u, e);
      case ar:
        ((r = 8), (t |= 8));
        break;
      case Zu:
        return (
          (A = RA(12, n, e, t | 2)),
          (A.elementType = Zu),
          (A.lanes = u),
          A
        );
      case ou:
        return ((A = RA(13, n, e, t)), (A.elementType = ou), (A.lanes = u), A);
      case du:
        return ((A = RA(19, n, e, t)), (A.elementType = du), (A.lanes = u), A);
      case Pi:
        return Et(n, t, u, e);
      default:
        if (typeof A === "object" && A !== null)
          switch (A.$$typeof) {
            case ki:
              r = 10;
              break A;
            case Ui:
              r = 9;
              break A;
            case cr:
              r = 11;
              break A;
            case mr:
              r = 14;
              break A;
            case bA:
              ((r = 16), (l = null));
              break A;
          }
        throw Error(d(130, A == null ? A : typeof A, ""));
    }
  return (
    (e = RA(r, n, e, t)),
    (e.elementType = A),
    (e.type = l),
    (e.lanes = u),
    e
  );
}
function ze(A, e, n, l) {
  return ((A = RA(7, A, l, e)), (A.lanes = n), A);
}
function Et(A, e, n, l) {
  return (
    (A = RA(22, A, l, e)),
    (A.elementType = Pi),
    (A.lanes = n),
    (A.stateNode = { isHidden: !1 }),
    A
  );
}
function cu(A, e, n) {
  return ((A = RA(6, A, null, e)), (A.lanes = n), A);
}
function mu(A, e, n) {
  return (
    (e = RA(4, A.children !== null ? A.children : [], A.key, e)),
    (e.lanes = n),
    (e.stateNode = {
      containerInfo: A.containerInfo,
      pendingChildren: null,
      implementation: A.implementation,
    }),
    e
  );
}
function VZ(A, e, n, l, t) {
  ((this.tag = e),
    (this.containerInfo = A),
    (this.finishedWork =
      this.pingCache =
      this.current =
      this.pendingChildren =
        null),
    (this.timeoutHandle = -1),
    (this.callbackNode = this.pendingContext = this.context = null),
    (this.callbackPriority = 0),
    (this.eventTimes = Bt(0)),
    (this.expirationTimes = Bt(-1)),
    (this.entangledLanes =
      this.finishedLanes =
      this.mutableReadLanes =
      this.expiredLanes =
      this.pingedLanes =
      this.suspendedLanes =
      this.pendingLanes =
        0),
    (this.entanglements = Bt(0)),
    (this.identifierPrefix = l),
    (this.onRecoverableError = t),
    (this.mutableSourceEagerHydrationData = null));
}
function Yr(A, e, n, l, t, u, r, p, i) {
  return (
    (A = new VZ(A, e, n, p, i)),
    e === 1 ? ((e = 1), u === !0 && (e |= 8)) : (e = 0),
    (u = RA(3, null, null, e)),
    (A.current = u),
    (u.stateNode = A),
    (u.memoizedState = {
      element: l,
      isDehydrated: n,
      cache: null,
      transitions: null,
      pendingSuspenseBoundaries: null,
    }),
    Ur(u),
    A
  );
}
function MZ(A, e, n) {
  var l = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return {
    $$typeof: We,
    key: l == null ? null : "" + l,
    children: A,
    containerInfo: e,
    implementation: n,
  };
}
function Ta(A) {
  if (!A) return ae;
  A = A._reactInternals;
  A: {
    if (Pe(A) !== A || A.tag !== 1) throw Error(d(170));
    var e = A;
    do {
      switch (e.tag) {
        case 3:
          e = e.stateNode.context;
          break A;
        case 1:
          if (qA(e.type)) {
            e = e.stateNode.__reactInternalMemoizedMergedChildContext;
            break A;
          }
      }
      e = e.return;
    } while (e !== null);
    throw Error(d(171));
  }
  if (A.tag === 1) {
    var n = A.type;
    if (qA(n)) return Tq(A, n, e);
  }
  return e;
}
function wa(A, e, n, l, t, u, r, p, i) {
  return (
    (A = Yr(n, l, !0, A, t, u, r, p, i)),
    (A.context = Ta(null)),
    (n = A.current),
    (l = tA()),
    (t = pe(n)),
    (u = QA(l, t)),
    (u.callback = e !== void 0 && e !== null ? e : null),
    ue(n, u, t),
    (A.current.lanes = t),
    ll(A, t, l),
    aA(A, l),
    A
  );
}
function Lt(A, e, n, l) {
  var t = e.current,
    u = tA(),
    r = pe(t);
  return (
    (n = Ta(n)),
    e.context === null ? (e.context = n) : (e.pendingContext = n),
    (e = QA(u, r)),
    (e.payload = { element: A }),
    (l = l === void 0 ? null : l),
    l !== null && (e.callback = l),
    (A = ue(t, e, r)),
    A !== null && (OA(A, t, r, u), Xl(A, t, r)),
    r
  );
}
function Zt(A) {
  if (((A = A.current), !A.child)) return null;
  switch (A.child.tag) {
    case 5:
      return A.child.stateNode;
    default:
      return A.child.stateNode;
  }
}
function Ei(A, e) {
  if (((A = A.memoizedState), A !== null && A.dehydrated !== null)) {
    var n = A.retryLane;
    A.retryLane = n !== 0 && n < e ? n : e;
  }
}
function Fr(A, e) {
  (Ei(A, e), (A = A.alternate) && Ei(A, e));
}
function yZ() {
  return null;
}
function br(A) {
  this._internalRoot = A;
}
function st(A) {
  this._internalRoot = A;
}
function Br(A) {
  return !(!A || (A.nodeType !== 1 && A.nodeType !== 9 && A.nodeType !== 11));
}
function Ot(A) {
  return !(
    !A ||
    (A.nodeType !== 1 &&
      A.nodeType !== 9 &&
      A.nodeType !== 11 &&
      (A.nodeType !== 8 || A.nodeValue !== " react-mount-point-unstable "))
  );
}
function Li() {}
function TZ(A, e, n, l, t) {
  if (t) {
    if (typeof l === "function") {
      var u = l;
      l = function () {
        var c = Zt(r);
        u.call(c);
      };
    }
    var r = wa(e, l, A, 0, null, !1, !1, "", Li);
    return (
      (A._reactRootContainer = r),
      (A[CA] = r.current),
      Fn(A.nodeType === 8 ? A.parentNode : A),
      ke(),
      r
    );
  }
  for (; (t = A.lastChild); ) A.removeChild(t);
  if (typeof l === "function") {
    var p = l;
    l = function () {
      var c = Zt(i);
      p.call(c);
    };
  }
  var i = Yr(A, 0, !1, null, null, !1, !1, "", Li);
  return (
    (A._reactRootContainer = i),
    (A[CA] = i.current),
    Fn(A.nodeType === 8 ? A.parentNode : A),
    ke(function () {
      Lt(e, i, n, l);
    }),
    i
  );
}
function kt(A, e, n, l, t) {
  var u = n._reactRootContainer;
  if (u) {
    var r = u;
    if (typeof t === "function") {
      var p = t;
      t = function () {
        var i = Zt(r);
        p.call(i);
      };
    }
    Lt(e, r, A, t);
  } else r = TZ(n, e, A, t, l);
  return Zt(r);
}
var si,
  W,
  Oi,
  Qn,
  fA,
  Iu,
  Em,
  wp,
  zp,
  B,
  pr,
  vA,
  Vl,
  We,
  He,
  ar,
  Zu,
  ki,
  Ui,
  cr,
  ou,
  du,
  mr,
  bA,
  Pi,
  Ep,
  J,
  Kt,
  Yt = !1,
  zn,
  yl,
  Hi,
  Pn,
  Sm,
  jm,
  Eu = null,
  Lu = null,
  be = null,
  Be = null,
  bt = !1,
  su = !1,
  he,
  Sn = !1,
  Kl = null,
  Yl = !1,
  Ou = null,
  Gm,
  Fi,
  Sp,
  Jm,
  Qm,
  f,
  fm,
  Zr,
  bi,
  Fl,
  Cm,
  Bi,
  ot = null,
  DA = null,
  sA,
  Nm,
  vm,
  Tl = 64,
  wl = 4194304,
  P = 0,
  $i,
  dr,
  Aq,
  eq,
  nq,
  Uu = !1,
  zl,
  ee = null,
  ne = null,
  le = null,
  xn,
  Nn,
  gA,
  Bm,
  ge,
  Bl = !0,
  gl = null,
  $A = null,
  Rr = null,
  Gl = null,
  pn,
  Vr,
  tl,
  eI,
  gt,
  _t,
  Vn,
  dt,
  Wp,
  nI,
  lI,
  tI,
  $t,
  uI,
  rI,
  pI,
  iI,
  qI,
  Hp,
  aI,
  cI,
  mI,
  ZI,
  oI,
  dI,
  Xp,
  hI,
  RI,
  VI,
  MI,
  yI,
  TI,
  wI,
  yr,
  jn = null,
  zI,
  rq,
  Jp,
  Qp = !1,
  Xe = !1,
  sI,
  Dn = null,
  Kn = null,
  aq = !1,
  Ln,
  sn,
  Hl,
  kA,
  WI,
  Je = null,
  Su = null,
  Gn = null,
  ju = !1,
  Qe,
  Au,
  Zq,
  oq,
  dq,
  hq,
  Rq,
  Vq,
  Kp,
  kn,
  Du,
  Gu,
  On,
  Un,
  HI,
  sl,
  XI,
  JI,
  Wu = null,
  Hu = null,
  Ju,
  QI,
  Bp,
  fI,
  qn,
  jA,
  Bn,
  CA,
  Qu,
  xI,
  NI,
  fu,
  Ce = -1,
  ae,
  eA,
  iA,
  Ee,
  HA = null,
  Mt = !1,
  tu = !1,
  xe,
  Ne = 0,
  nt = null,
  lt = 0,
  dA,
  hA = 0,
  Le = null,
  XA = 1,
  JA = "",
  IA = null,
  mA = null,
  G = !1,
  LA = null,
  KI,
  ln,
  Oq,
  tt,
  ut = null,
  ve = null,
  Lr = null,
  ye = null,
  BA = !1,
  rl,
  GA,
  gn,
  _n,
  H,
  uu,
  Jl,
  ru,
  se = 0,
  X = null,
  x = null,
  K = null,
  it = !1,
  Wn = !1,
  $n = 0,
  YI = 0,
  qt,
  gI,
  _I,
  $I,
  Tt,
  AZ,
  eZ,
  pA = !1,
  Bu,
  ra,
  _u,
  pa,
  ia,
  Sl = !1,
  AA = !1,
  rZ,
  y = null,
  hi = !1,
  F = null,
  EA = !1,
  qZ,
  at,
  Qr,
  VA,
  k = 0,
  Y = null,
  C = null,
  b = 0,
  cA = 0,
  Ye,
  N = 0,
  nl = null,
  Oe = 0,
  zt = 0,
  fr = 0,
  Xn = null,
  rA = null,
  Cr = 0,
  rn = 1 / 0,
  WA = null,
  ct = !1,
  lr = null,
  re = null,
  jl = !1,
  Ae = null,
  mt = 0,
  Jn = 0,
  tr = null,
  Cl = -1,
  xl = 0,
  Ma,
  za,
  wZ,
  Tn,
  zZ,
  Ge,
  Ea,
  La = function (A, e) {
    var n =
      2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Br(e)) throw Error(d(200));
    return MZ(A, e, null, n);
  },
  sa = function (A, e) {
    if (!Br(A)) throw Error(d(299));
    var n = !1,
      l = "",
      t = za;
    return (
      e !== null &&
        e !== void 0 &&
        (e.unstable_strictMode === !0 && (n = !0),
        e.identifierPrefix !== void 0 && (l = e.identifierPrefix),
        e.onRecoverableError !== void 0 && (t = e.onRecoverableError)),
      (e = Yr(A, 1, !1, null, null, n, !1, l, t)),
      (A[CA] = e.current),
      Fn(A.nodeType === 8 ? A.parentNode : A),
      new br(e)
    );
  },
  Oa = function (A) {
    if (A == null) return null;
    if (A.nodeType === 1) return A;
    var e = A._reactInternals;
    if (e === void 0) {
      if (typeof A.render === "function") throw Error(d(188));
      throw ((A = Object.keys(A).join(",")), Error(d(268, A)));
    }
    return ((A = Ki(e)), (A = A === null ? null : A.stateNode), A);
  },
  ka = function (A) {
    return ke(A);
  },
  Ua = function (A, e, n) {
    if (!Ot(e)) throw Error(d(200));
    return kt(null, A, e, !0, n);
  },
  Pa = function (A, e, n) {
    if (!Br(A)) throw Error(d(405));
    var l = (n != null && n.hydratedSources) || null,
      t = !1,
      u = "",
      r = za;
    if (
      (n !== null &&
        n !== void 0 &&
        (n.unstable_strictMode === !0 && (t = !0),
        n.identifierPrefix !== void 0 && (u = n.identifierPrefix),
        n.onRecoverableError !== void 0 && (r = n.onRecoverableError)),
      (e = wa(e, null, A, 1, n != null ? n : null, t, !1, u, r)),
      (A[CA] = e.current),
      Fn(A),
      l)
    )
      for (A = 0; A < l.length; A++)
        ((n = l[A]),
          (t = n._getVersion),
          (t = t(n._source)),
          e.mutableSourceEagerHydrationData == null
            ? (e.mutableSourceEagerHydrationData = [n, t])
            : e.mutableSourceEagerHydrationData.push(n, t));
    return new st(e);
  },
  Sa = function (A, e, n) {
    if (!Ot(e)) throw Error(d(200));
    return kt(null, A, e, !1, n);
  },
  ja = function (A) {
    if (!Ot(A)) throw Error(d(40));
    return A._reactRootContainer
      ? (ke(function () {
          kt(null, null, A, !1, function () {
            ((A._reactRootContainer = null), (A[CA] = null));
          });
        }),
        !0)
      : !1;
  },
  Da,
  Ga = function (A, e, n, l) {
    if (!Ot(n)) throw Error(d(200));
    if (A == null || A._reactInternals === void 0) throw Error(d(38));
    return kt(A, e, n, !1, l);
  },
  Wa = "18.3.1-next-f1338f8080-20240426";
var Ha = rc(() => {
  ((si = oe(mn(), 1)), (W = oe(Tp(), 1)));
  ((Oi = new Set()), (Qn = {}));
  ((fA = !(
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
  )),
    (Iu = Object.prototype.hasOwnProperty),
    (Em =
      /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/),
    (wp = {}),
    (zp = {}));
  B = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
    .split(" ")
    .forEach(function (A) {
      B[A] = new uA(A, 0, !1, A, null, !1, !1);
    });
  [
    ["acceptCharset", "accept-charset"],
    ["className", "class"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
  ].forEach(function (A) {
    var e = A[0];
    B[e] = new uA(e, 1, !1, A[1], null, !1, !1);
  });
  ["contentEditable", "draggable", "spellCheck", "value"].forEach(function (A) {
    B[A] = new uA(A, 2, !1, A.toLowerCase(), null, !1, !1);
  });
  [
    "autoReverse",
    "externalResourcesRequired",
    "focusable",
    "preserveAlpha",
  ].forEach(function (A) {
    B[A] = new uA(A, 2, !1, A, null, !1, !1);
  });
  "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
    .split(" ")
    .forEach(function (A) {
      B[A] = new uA(A, 3, !1, A.toLowerCase(), null, !1, !1);
    });
  ["checked", "multiple", "muted", "selected"].forEach(function (A) {
    B[A] = new uA(A, 3, !0, A, null, !1, !1);
  });
  ["capture", "download"].forEach(function (A) {
    B[A] = new uA(A, 4, !1, A, null, !1, !1);
  });
  ["cols", "rows", "size", "span"].forEach(function (A) {
    B[A] = new uA(A, 6, !1, A, null, !1, !1);
  });
  ["rowSpan", "start"].forEach(function (A) {
    B[A] = new uA(A, 5, !1, A.toLowerCase(), null, !1, !1);
  });
  pr = /[\-:]([a-z])/g;
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
    .split(" ")
    .forEach(function (A) {
      var e = A.replace(pr, ir);
      B[e] = new uA(e, 1, !1, A, null, !1, !1);
    });
  "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
    .split(" ")
    .forEach(function (A) {
      var e = A.replace(pr, ir);
      B[e] = new uA(e, 1, !1, A, "http://www.w3.org/1999/xlink", !1, !1);
    });
  ["xml:base", "xml:lang", "xml:space"].forEach(function (A) {
    var e = A.replace(pr, ir);
    B[e] = new uA(e, 1, !1, A, "http://www.w3.org/XML/1998/namespace", !1, !1);
  });
  ["tabIndex", "crossOrigin"].forEach(function (A) {
    B[A] = new uA(A, 1, !1, A.toLowerCase(), null, !1, !1);
  });
  B.xlinkHref = new uA(
    "xlinkHref",
    1,
    !1,
    "xlink:href",
    "http://www.w3.org/1999/xlink",
    !0,
    !1,
  );
  ["src", "href", "action", "formAction"].forEach(function (A) {
    B[A] = new uA(A, 1, !1, A.toLowerCase(), null, !0, !0);
  });
  ((vA = si.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED),
    (Vl = Symbol.for("react.element")),
    (We = Symbol.for("react.portal")),
    (He = Symbol.for("react.fragment")),
    (ar = Symbol.for("react.strict_mode")),
    (Zu = Symbol.for("react.profiler")),
    (ki = Symbol.for("react.provider")),
    (Ui = Symbol.for("react.context")),
    (cr = Symbol.for("react.forward_ref")),
    (ou = Symbol.for("react.suspense")),
    (du = Symbol.for("react.suspense_list")),
    (mr = Symbol.for("react.memo")),
    (bA = Symbol.for("react.lazy")),
    (Pi = Symbol.for("react.offscreen")),
    (Ep = Symbol.iterator));
  J = Object.assign;
  zn = Array.isArray;
  Hi = (function (A) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
      ? function (e, n, l, t) {
          MSApp.execUnsafeLocalFunction(function () {
            return A(e, n, l, t);
          });
        }
      : A;
  })(function (A, e) {
    if (A.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in A)
      A.innerHTML = e;
    else {
      ((yl = yl || document.createElement("div")),
        (yl.innerHTML = "<svg>" + e.valueOf().toString() + "</svg>"));
      for (e = yl.firstChild; A.firstChild; ) A.removeChild(A.firstChild);
      for (; e.firstChild; ) A.appendChild(e.firstChild);
    }
  });
  ((Pn = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0,
  }),
    (Sm = ["Webkit", "ms", "Moz", "O"]));
  Object.keys(Pn).forEach(function (A) {
    Sm.forEach(function (e) {
      ((e = e + A.charAt(0).toUpperCase() + A.substring(1)), (Pn[e] = Pn[A]));
    });
  });
  jm = J(
    { menuitem: !0 },
    {
      area: !0,
      base: !0,
      br: !0,
      col: !0,
      embed: !0,
      hr: !0,
      img: !0,
      input: !0,
      keygen: !0,
      link: !0,
      meta: !0,
      param: !0,
      source: !0,
      track: !0,
      wbr: !0,
    },
  );
  if (fA)
    try {
      ((he = {}),
        Object.defineProperty(he, "passive", {
          get: function () {
            su = !0;
          },
        }),
        window.addEventListener("test", he, he),
        window.removeEventListener("test", he, he));
    } catch (A) {
      su = !1;
    }
  Gm = {
    onError: function (A) {
      ((Sn = !0), (Kl = A));
    },
  };
  ((Fi = W.unstable_scheduleCallback),
    (Sp = W.unstable_cancelCallback),
    (Jm = W.unstable_shouldYield),
    (Qm = W.unstable_requestPaint),
    (f = W.unstable_now),
    (fm = W.unstable_getCurrentPriorityLevel),
    (Zr = W.unstable_ImmediatePriority),
    (bi = W.unstable_UserBlockingPriority),
    (Fl = W.unstable_NormalPriority),
    (Cm = W.unstable_LowPriority),
    (Bi = W.unstable_IdlePriority));
  ((sA = Math.clz32 ? Math.clz32 : Km), (Nm = Math.log), (vm = Math.LN2));
  ((zl = []),
    (xn = new Map()),
    (Nn = new Map()),
    (gA = []),
    (Bm =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
        " ",
      )));
  ge = vA.ReactCurrentBatchConfig;
  ((pn = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (A) {
      return A.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0,
  }),
    (Vr = ZA(pn)),
    (tl = J({}, pn, { view: 0, detail: 0 })),
    (eI = ZA(tl)),
    (dt = J({}, tl, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: Mr,
      button: 0,
      buttons: 0,
      relatedTarget: function (A) {
        return A.relatedTarget === void 0
          ? A.fromElement === A.srcElement
            ? A.toElement
            : A.fromElement
          : A.relatedTarget;
      },
      movementX: function (A) {
        if ("movementX" in A) return A.movementX;
        return (
          A !== Vn &&
            (Vn && A.type === "mousemove"
              ? ((gt = A.screenX - Vn.screenX), (_t = A.screenY - Vn.screenY))
              : (_t = gt = 0),
            (Vn = A)),
          gt
        );
      },
      movementY: function (A) {
        return "movementY" in A ? A.movementY : _t;
      },
    })),
    (Wp = ZA(dt)),
    (nI = J({}, dt, { dataTransfer: 0 })),
    (lI = ZA(nI)),
    (tI = J({}, tl, { relatedTarget: 0 })),
    ($t = ZA(tI)),
    (uI = J({}, pn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 })),
    (rI = ZA(uI)),
    (pI = J({}, pn, {
      clipboardData: function (A) {
        return "clipboardData" in A ? A.clipboardData : window.clipboardData;
      },
    })),
    (iI = ZA(pI)),
    (qI = J({}, pn, { data: 0 })),
    (Hp = ZA(qI)),
    (aI = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    }),
    (cI = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    }),
    (mI = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    }));
  ((ZI = J({}, tl, {
    key: function (A) {
      if (A.key) {
        var e = aI[A.key] || A.key;
        if (e !== "Unidentified") return e;
      }
      return A.type === "keypress"
        ? ((A = Wl(A)), A === 13 ? "Enter" : String.fromCharCode(A))
        : A.type === "keydown" || A.type === "keyup"
          ? cI[A.keyCode] || "Unidentified"
          : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Mr,
    charCode: function (A) {
      return A.type === "keypress" ? Wl(A) : 0;
    },
    keyCode: function (A) {
      return A.type === "keydown" || A.type === "keyup" ? A.keyCode : 0;
    },
    which: function (A) {
      return A.type === "keypress"
        ? Wl(A)
        : A.type === "keydown" || A.type === "keyup"
          ? A.keyCode
          : 0;
    },
  })),
    (oI = ZA(ZI)),
    (dI = J({}, dt, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    })),
    (Xp = ZA(dI)),
    (hI = J({}, tl, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Mr,
    })),
    (RI = ZA(hI)),
    (VI = J({}, pn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 })),
    (MI = ZA(VI)),
    (yI = J({}, dt, {
      deltaX: function (A) {
        return "deltaX" in A
          ? A.deltaX
          : "wheelDeltaX" in A
            ? -A.wheelDeltaX
            : 0;
      },
      deltaY: function (A) {
        return "deltaY" in A
          ? A.deltaY
          : "wheelDeltaY" in A
            ? -A.wheelDeltaY
            : "wheelDelta" in A
              ? -A.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    })),
    (TI = ZA(yI)),
    (wI = [9, 13, 27, 32]),
    (yr = fA && "CompositionEvent" in window));
  fA && "documentMode" in document && (jn = document.documentMode);
  ((zI = fA && "TextEvent" in window && !jn),
    (rq = fA && (!yr || (jn && 8 < jn && 11 >= jn))),
    (Jp = String.fromCharCode(32)));
  sI = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  if (fA) {
    if (fA) {
      if (((sn = "oninput" in document), !sn))
        ((Hl = document.createElement("div")),
          Hl.setAttribute("oninput", "return;"),
          (sn = typeof Hl.oninput === "function"));
      Ln = sn;
    } else Ln = !1;
    aq = Ln && (!document.documentMode || 9 < document.documentMode);
  }
  kA = typeof Object.is === "function" ? Object.is : DI;
  WI = fA && "documentMode" in document && 11 >= document.documentMode;
  ((Qe = {
    animationend: Ll("Animation", "AnimationEnd"),
    animationiteration: Ll("Animation", "AnimationIteration"),
    animationstart: Ll("Animation", "AnimationStart"),
    transitionend: Ll("Transition", "TransitionEnd"),
  }),
    (Au = {}),
    (Zq = {}));
  fA &&
    ((Zq = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete Qe.animationend.animation,
      delete Qe.animationiteration.animation,
      delete Qe.animationstart.animation),
    "TransitionEvent" in window || delete Qe.transitionend.transition);
  ((oq = Rt("animationend")),
    (dq = Rt("animationiteration")),
    (hq = Rt("animationstart")),
    (Rq = Rt("transitionend")),
    (Vq = new Map()),
    (Kp =
      "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      )));
  for (On = 0; On < Kp.length; On++)
    ((kn = Kp[On]),
      (Du = kn.toLowerCase()),
      (Gu = kn[0].toUpperCase() + kn.slice(1)),
      ce(Du, "on" + Gu));
  ce(oq, "onAnimationEnd");
  ce(dq, "onAnimationIteration");
  ce(hq, "onAnimationStart");
  ce("dblclick", "onDoubleClick");
  ce("focusin", "onFocus");
  ce("focusout", "onBlur");
  ce(Rq, "onTransitionEnd");
  An("onMouseEnter", ["mouseout", "mouseover"]);
  An("onMouseLeave", ["mouseout", "mouseover"]);
  An("onPointerEnter", ["pointerout", "pointerover"]);
  An("onPointerLeave", ["pointerout", "pointerover"]);
  Ue(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(
      " ",
    ),
  );
  Ue(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " ",
    ),
  );
  Ue("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
  Ue(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" "),
  );
  Ue(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" "),
  );
  Ue(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
  );
  ((Un =
    "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " ",
    )),
    (HI = new Set(
      "cancel close invalid load scroll toggle".split(" ").concat(Un),
    )));
  sl = "_reactListening" + Math.random().toString(36).slice(2);
  ((XI = /\r\n?/g), (JI = /\u0000|\uFFFD/g));
  ((Ju = typeof setTimeout === "function" ? setTimeout : void 0),
    (QI = typeof clearTimeout === "function" ? clearTimeout : void 0),
    (Bp = typeof Promise === "function" ? Promise : void 0),
    (fI =
      typeof queueMicrotask === "function"
        ? queueMicrotask
        : typeof Bp < "u"
          ? function (A) {
              return Bp.resolve(null).then(A).catch(CI);
            }
          : Ju));
  ((qn = Math.random().toString(36).slice(2)),
    (jA = "__reactFiber$" + qn),
    (Bn = "__reactProps$" + qn),
    (CA = "__reactContainer$" + qn),
    (Qu = "__reactEvents$" + qn),
    (xI = "__reactListeners$" + qn),
    (NI = "__reactHandles$" + qn));
  fu = [];
  ((ae = {}), (eA = me(ae)), (iA = me(!1)), (Ee = ae));
  ((xe = []), (dA = []));
  KI = vA.ReactCurrentBatchConfig;
  ((ln = sq(!0)), (Oq = sq(!1)), (tt = me(null)));
  ((rl = {}), (GA = me(rl)), (gn = me(rl)), (_n = me(rl)));
  H = me(0);
  uu = [];
  ((Jl = vA.ReactCurrentDispatcher), (ru = vA.ReactCurrentBatchConfig));
  ((qt = {
    readContext: MA,
    useCallback: _,
    useContext: _,
    useEffect: _,
    useImperativeHandle: _,
    useInsertionEffect: _,
    useLayoutEffect: _,
    useMemo: _,
    useReducer: _,
    useRef: _,
    useState: _,
    useDebugValue: _,
    useDeferredValue: _,
    useTransition: _,
    useMutableSource: _,
    useSyncExternalStore: _,
    useId: _,
    unstable_isNewReconciler: !1,
  }),
    (gI = {
      readContext: MA,
      useCallback: function (A, e) {
        return ((SA().memoizedState = [A, e === void 0 ? null : e]), A);
      },
      useContext: MA,
      useEffect: ri,
      useImperativeHandle: function (A, e, n) {
        return (
          (n = n !== null && n !== void 0 ? n.concat([A]) : null),
          Ql(4194308, 4, Cq.bind(null, e, A), n)
        );
      },
      useLayoutEffect: function (A, e) {
        return Ql(4194308, 4, A, e);
      },
      useInsertionEffect: function (A, e) {
        return Ql(4, 2, A, e);
      },
      useMemo: function (A, e) {
        var n = SA();
        return (
          (e = e === void 0 ? null : e),
          (A = A()),
          (n.memoizedState = [A, e]),
          A
        );
      },
      useReducer: function (A, e, n) {
        var l = SA();
        return (
          (e = n !== void 0 ? n(e) : e),
          (l.memoizedState = l.baseState = e),
          (A = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: A,
            lastRenderedState: e,
          }),
          (l.queue = A),
          (A = A.dispatch = bI.bind(null, X, A)),
          [l.memoizedState, A]
        );
      },
      useRef: function (A) {
        var e = SA();
        return ((A = { current: A }), (e.memoizedState = A));
      },
      useState: ui,
      useDebugValue: Xr,
      useDeferredValue: function (A) {
        return (SA().memoizedState = A);
      },
      useTransition: function () {
        var A = ui(!1),
          e = A[0];
        return ((A = FI.bind(null, A[1])), (SA().memoizedState = A), [e, A]);
      },
      useMutableSource: function () {},
      useSyncExternalStore: function (A, e, n) {
        var l = X,
          t = SA();
        if (G) {
          if (n === void 0) throw Error(d(407));
          n = n();
        } else {
          if (((n = e()), Y === null)) throw Error(d(349));
          (se & 30) !== 0 || Dq(l, e, n);
        }
        t.memoizedState = n;
        var u = { value: n, getSnapshot: e };
        return (
          (t.queue = u),
          ri(Wq.bind(null, l, u, A), [A]),
          (l.flags |= 2048),
          el(9, Gq.bind(null, l, u, n, e), void 0, null),
          n
        );
      },
      useId: function () {
        var A = SA(),
          e = Y.identifierPrefix;
        if (G) {
          var n = JA,
            l = XA;
          ((n = (l & ~(1 << (32 - sA(l) - 1))).toString(32) + n),
            (e = ":" + e + "R" + n),
            (n = $n++),
            0 < n && (e += "H" + n.toString(32)),
            (e += ":"));
        } else ((n = YI++), (e = ":" + e + "r" + n.toString(32) + ":"));
        return (A.memoizedState = e);
      },
      unstable_isNewReconciler: !1,
    }),
    (_I = {
      readContext: MA,
      useCallback: Nq,
      useContext: MA,
      useEffect: Hr,
      useImperativeHandle: xq,
      useInsertionEffect: Qq,
      useLayoutEffect: fq,
      useMemo: vq,
      useReducer: pu,
      useRef: Jq,
      useState: function () {
        return pu(Al);
      },
      useDebugValue: Xr,
      useDeferredValue: function (A) {
        var e = yA();
        return Kq(e, x.memoizedState, A);
      },
      useTransition: function () {
        var A = pu(Al)[0],
          e = yA().memoizedState;
        return [A, e];
      },
      useMutableSource: Sq,
      useSyncExternalStore: jq,
      useId: Yq,
      unstable_isNewReconciler: !1,
    }),
    ($I = {
      readContext: MA,
      useCallback: Nq,
      useContext: MA,
      useEffect: Hr,
      useImperativeHandle: xq,
      useInsertionEffect: Qq,
      useLayoutEffect: fq,
      useMemo: vq,
      useReducer: iu,
      useRef: Jq,
      useState: function () {
        return iu(Al);
      },
      useDebugValue: Xr,
      useDeferredValue: function (A) {
        var e = yA();
        return x === null ? (e.memoizedState = A) : Kq(e, x.memoizedState, A);
      },
      useTransition: function () {
        var A = iu(Al)[0],
          e = yA().memoizedState;
        return [A, e];
      },
      useMutableSource: Sq,
      useSyncExternalStore: jq,
      useId: Yq,
      unstable_isNewReconciler: !1,
    }));
  Tt = {
    isMounted: function (A) {
      return (A = A._reactInternals) ? Pe(A) === A : !1;
    },
    enqueueSetState: function (A, e, n) {
      A = A._reactInternals;
      var l = tA(),
        t = pe(A),
        u = QA(l, t);
      ((u.payload = e),
        n !== void 0 && n !== null && (u.callback = n),
        (e = ue(A, u, t)),
        e !== null && (OA(e, A, t, l), Xl(e, A, t)));
    },
    enqueueReplaceState: function (A, e, n) {
      A = A._reactInternals;
      var l = tA(),
        t = pe(A),
        u = QA(l, t);
      ((u.tag = 1),
        (u.payload = e),
        n !== void 0 && n !== null && (u.callback = n),
        (e = ue(A, u, t)),
        e !== null && (OA(e, A, t, l), Xl(e, A, t)));
    },
    enqueueForceUpdate: function (A, e) {
      A = A._reactInternals;
      var n = tA(),
        l = pe(A),
        t = QA(n, l);
      ((t.tag = 2),
        e !== void 0 && e !== null && (t.callback = e),
        (e = ue(A, t, l)),
        e !== null && (OA(e, A, l, n), Xl(e, A, l)));
    },
  };
  AZ = typeof WeakMap === "function" ? WeakMap : Map;
  eZ = vA.ReactCurrentOwner;
  Bu = { dehydrated: null, treeContext: null, retryLane: 0 };
  ra = function (A, e) {
    for (var n = e.child; n !== null; ) {
      if (n.tag === 5 || n.tag === 6) A.appendChild(n.stateNode);
      else if (n.tag !== 4 && n.child !== null) {
        ((n.child.return = n), (n = n.child));
        continue;
      }
      if (n === e) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === e) return;
        n = n.return;
      }
      ((n.sibling.return = n.return), (n = n.sibling));
    }
  };
  _u = function () {};
  pa = function (A, e, n, l) {
    var t = A.memoizedProps;
    if (t !== l) {
      ((A = e.stateNode), Te(GA.current));
      var u = null;
      switch (n) {
        case "input":
          ((t = Ru(A, t)), (l = Ru(A, l)), (u = []));
          break;
        case "select":
          ((t = J({}, t, { value: void 0 })),
            (l = J({}, l, { value: void 0 })),
            (u = []));
          break;
        case "textarea":
          ((t = yu(A, t)), (l = yu(A, l)), (u = []));
          break;
        default:
          typeof t.onClick !== "function" &&
            typeof l.onClick === "function" &&
            (A.onclick = $l);
      }
      wu(n, l);
      var r;
      n = null;
      for (c in t)
        if (!l.hasOwnProperty(c) && t.hasOwnProperty(c) && t[c] != null)
          if (c === "style") {
            var p = t[c];
            for (r in p) p.hasOwnProperty(r) && (n || (n = {}), (n[r] = ""));
          } else
            c !== "dangerouslySetInnerHTML" &&
              c !== "children" &&
              c !== "suppressContentEditableWarning" &&
              c !== "suppressHydrationWarning" &&
              c !== "autoFocus" &&
              (Qn.hasOwnProperty(c)
                ? u || (u = [])
                : (u = u || []).push(c, null));
      for (c in l) {
        var i = l[c];
        if (
          ((p = t != null ? t[c] : void 0),
          l.hasOwnProperty(c) && i !== p && (i != null || p != null))
        )
          if (c === "style")
            if (p) {
              for (r in p)
                !p.hasOwnProperty(r) ||
                  (i && i.hasOwnProperty(r)) ||
                  (n || (n = {}), (n[r] = ""));
              for (r in i)
                i.hasOwnProperty(r) &&
                  p[r] !== i[r] &&
                  (n || (n = {}), (n[r] = i[r]));
            } else (n || (u || (u = []), u.push(c, n)), (n = i));
          else
            c === "dangerouslySetInnerHTML"
              ? ((i = i ? i.__html : void 0),
                (p = p ? p.__html : void 0),
                i != null && p !== i && (u = u || []).push(c, i))
              : c === "children"
                ? (typeof i !== "string" && typeof i !== "number") ||
                  (u = u || []).push(c, "" + i)
                : c !== "suppressContentEditableWarning" &&
                  c !== "suppressHydrationWarning" &&
                  (Qn.hasOwnProperty(c)
                    ? (i != null && c === "onScroll" && j("scroll", A),
                      u || p === i || (u = []))
                    : (u = u || []).push(c, i));
      }
      n && (u = u || []).push("style", n);
      var c = u;
      if ((e.updateQueue = c)) e.flags |= 4;
    }
  };
  ia = function (A, e, n, l) {
    n !== l && (e.flags |= 4);
  };
  rZ = typeof WeakSet === "function" ? WeakSet : Set;
  ((qZ = Math.ceil),
    (at = vA.ReactCurrentDispatcher),
    (Qr = vA.ReactCurrentOwner),
    (VA = vA.ReactCurrentBatchConfig),
    (Ye = me(0)));
  Ma = function (A, e, n) {
    if (A !== null)
      if (A.memoizedProps !== e.pendingProps || iA.current) pA = !0;
      else {
        if ((A.lanes & n) === 0 && (e.flags & 128) === 0)
          return ((pA = !1), lZ(A, e, n));
        pA = (A.flags & 131072) !== 0 ? !0 : !1;
      }
    else ((pA = !1), G && (e.flags & 1048576) !== 0 && zq(e, lt, e.index));
    switch (((e.lanes = 0), e.tag)) {
      case 2:
        var l = e.type;
        (fl(A, e), (A = e.pendingProps));
        var t = en(e, eA.current);
        (_e(e, n), (t = Gr(null, e, l, A, t, n)));
        var u = Wr();
        return (
          (e.flags |= 1),
          typeof t === "object" &&
          t !== null &&
          typeof t.render === "function" &&
          t.$$typeof === void 0
            ? ((e.tag = 1),
              (e.memoizedState = null),
              (e.updateQueue = null),
              qA(l) ? ((u = !0), et(e)) : (u = !1),
              (e.memoizedState =
                t.state !== null && t.state !== void 0 ? t.state : null),
              Ur(e),
              (t.updater = Tt),
              (e.stateNode = t),
              (t._reactInternals = e),
              Ku(e, l, A, n),
              (e = bu(null, e, l, !0, u, n)))
            : ((e.tag = 0), G && u && wr(e), lA(null, e, t, n), (e = e.child)),
          e
        );
      case 16:
        l = e.elementType;
        A: {
          switch (
            (fl(A, e),
            (A = e.pendingProps),
            (t = l._init),
            (l = t(l._payload)),
            (e.type = l),
            (t = e.tag = RZ(l)),
            (A = zA(l, A)),
            t)
          ) {
            case 0:
              e = Fu(null, e, l, A, n);
              break A;
            case 1:
              e = Zi(null, e, l, A, n);
              break A;
            case 11:
              e = mi(null, e, l, A, n);
              break A;
            case 14:
              e = Ii(null, e, l, zA(l.type, A), n);
              break A;
          }
          throw Error(d(306, l, ""));
        }
        return e;
      case 0:
        return (
          (l = e.type),
          (t = e.pendingProps),
          (t = e.elementType === l ? t : zA(l, t)),
          Fu(A, e, l, t, n)
        );
      case 1:
        return (
          (l = e.type),
          (t = e.pendingProps),
          (t = e.elementType === l ? t : zA(l, t)),
          Zi(A, e, l, t, n)
        );
      case 3:
        A: {
          if ((la(e), A === null)) throw Error(d(387));
          ((l = e.pendingProps),
            (u = e.memoizedState),
            (t = u.element),
            Uq(A, e),
            rt(e, l, null, n));
          var r = e.memoizedState;
          if (((l = r.element), u.isDehydrated))
            if (
              ((u = {
                element: l,
                isDehydrated: !1,
                cache: r.cache,
                pendingSuspenseBoundaries: r.pendingSuspenseBoundaries,
                transitions: r.transitions,
              }),
              (e.updateQueue.baseState = u),
              (e.memoizedState = u),
              e.flags & 256)
            ) {
              ((t = un(Error(d(423)), e)), (e = oi(A, e, l, n, t)));
              break A;
            } else if (l !== t) {
              ((t = un(Error(d(424)), e)), (e = oi(A, e, l, n, t)));
              break A;
            } else
              for (
                mA = te(e.stateNode.containerInfo.firstChild),
                  IA = e,
                  G = !0,
                  LA = null,
                  n = Oq(e, null, l, n),
                  e.child = n;
                n;
              )
                ((n.flags = (n.flags & -3) | 4096), (n = n.sibling));
          else {
            if ((nn(), l === t)) {
              e = NA(A, e, n);
              break A;
            }
            lA(A, e, l, n);
          }
          e = e.child;
        }
        return e;
      case 5:
        return (
          Pq(e),
          A === null && xu(e),
          (l = e.type),
          (t = e.pendingProps),
          (u = A !== null ? A.memoizedProps : null),
          (r = t.children),
          Xu(l, t) ? (r = null) : u !== null && Xu(l, u) && (e.flags |= 32),
          na(A, e),
          lA(A, e, r, n),
          e.child
        );
      case 6:
        return (A === null && xu(e), null);
      case 13:
        return ta(A, e, n);
      case 4:
        return (
          Pr(e, e.stateNode.containerInfo),
          (l = e.pendingProps),
          A === null ? (e.child = ln(e, null, l, n)) : lA(A, e, l, n),
          e.child
        );
      case 11:
        return (
          (l = e.type),
          (t = e.pendingProps),
          (t = e.elementType === l ? t : zA(l, t)),
          mi(A, e, l, t, n)
        );
      case 7:
        return (lA(A, e, e.pendingProps, n), e.child);
      case 8:
        return (lA(A, e, e.pendingProps.children, n), e.child);
      case 12:
        return (lA(A, e, e.pendingProps.children, n), e.child);
      case 10:
        A: {
          if (
            ((l = e.type._context),
            (t = e.pendingProps),
            (u = e.memoizedProps),
            (r = t.value),
            S(tt, l._currentValue),
            (l._currentValue = r),
            u !== null)
          )
            if (kA(u.value, r)) {
              if (u.children === t.children && !iA.current) {
                e = NA(A, e, n);
                break A;
              }
            } else
              for (u = e.child, u !== null && (u.return = e); u !== null; ) {
                var p = u.dependencies;
                if (p !== null) {
                  r = u.child;
                  for (var i = p.firstContext; i !== null; ) {
                    if (i.context === l) {
                      if (u.tag === 1) {
                        ((i = QA(-1, n & -n)), (i.tag = 2));
                        var c = u.updateQueue;
                        if (c !== null) {
                          c = c.shared;
                          var Z = c.pending;
                          (Z === null
                            ? (i.next = i)
                            : ((i.next = Z.next), (Z.next = i)),
                            (c.pending = i));
                        }
                      }
                      ((u.lanes |= n),
                        (i = u.alternate),
                        i !== null && (i.lanes |= n),
                        Nu(u.return, n, e),
                        (p.lanes |= n));
                      break;
                    }
                    i = i.next;
                  }
                } else if (u.tag === 10) r = u.type === e.type ? null : u.child;
                else if (u.tag === 18) {
                  if (((r = u.return), r === null)) throw Error(d(341));
                  ((r.lanes |= n),
                    (p = r.alternate),
                    p !== null && (p.lanes |= n),
                    Nu(r, n, e),
                    (r = u.sibling));
                } else r = u.child;
                if (r !== null) r.return = u;
                else
                  for (r = u; r !== null; ) {
                    if (r === e) {
                      r = null;
                      break;
                    }
                    if (((u = r.sibling), u !== null)) {
                      ((u.return = r.return), (r = u));
                      break;
                    }
                    r = r.return;
                  }
                u = r;
              }
          (lA(A, e, t.children, n), (e = e.child));
        }
        return e;
      case 9:
        return (
          (t = e.type),
          (l = e.pendingProps.children),
          _e(e, n),
          (t = MA(t)),
          (l = l(t)),
          (e.flags |= 1),
          lA(A, e, l, n),
          e.child
        );
      case 14:
        return (
          (l = e.type),
          (t = zA(l, e.pendingProps)),
          (t = zA(l.type, t)),
          Ii(A, e, l, t, n)
        );
      case 15:
        return Aa(A, e, e.type, e.pendingProps, n);
      case 17:
        return (
          (l = e.type),
          (t = e.pendingProps),
          (t = e.elementType === l ? t : zA(l, t)),
          fl(A, e),
          (e.tag = 1),
          qA(l) ? ((A = !0), et(e)) : (A = !1),
          _e(e, n),
          gq(e, l, t),
          Ku(e, l, t, n),
          bu(null, e, l, !0, A, n)
        );
      case 19:
        return ua(A, e, n);
      case 22:
        return ea(A, e, n);
    }
    throw Error(d(156, e.tag));
  };
  za =
    typeof reportError === "function"
      ? reportError
      : function (A) {
          console.error(A);
        };
  st.prototype.render = br.prototype.render = function (A) {
    var e = this._internalRoot;
    if (e === null) throw Error(d(409));
    Lt(A, e, null, null);
  };
  st.prototype.unmount = br.prototype.unmount = function () {
    var A = this._internalRoot;
    if (A !== null) {
      this._internalRoot = null;
      var e = A.containerInfo;
      (ke(function () {
        Lt(null, A, null, null);
      }),
        (e[CA] = null));
    }
  };
  st.prototype.unstable_scheduleHydration = function (A) {
    if (A) {
      var e = eq();
      A = { blockedOn: null, target: A, priority: e };
      for (var n = 0; n < gA.length && e !== 0 && e < gA[n].priority; n++);
      (gA.splice(n, 0, A), n === 0 && lq(A));
    }
  };
  $i = function (A) {
    switch (A.tag) {
      case 3:
        var e = A.stateNode;
        if (e.current.memoizedState.isDehydrated) {
          var n = En(e.pendingLanes);
          n !== 0 &&
            (or(e, n | 1),
            aA(e, f()),
            (k & 6) === 0 && ((rn = f() + 500), Ie()));
        }
        break;
      case 13:
        (ke(function () {
          var l = xA(A, 1);
          if (l !== null) {
            var t = tA();
            OA(l, A, 1, t);
          }
        }),
          Fr(A, 1));
    }
  };
  dr = function (A) {
    if (A.tag === 13) {
      var e = xA(A, 134217728);
      if (e !== null) {
        var n = tA();
        OA(e, A, 134217728, n);
      }
      Fr(A, 134217728);
    }
  };
  Aq = function (A) {
    if (A.tag === 13) {
      var e = pe(A),
        n = xA(A, e);
      if (n !== null) {
        var l = tA();
        OA(n, A, e, l);
      }
      Fr(A, e);
    }
  };
  eq = function () {
    return P;
  };
  nq = function (A, e) {
    var n = P;
    try {
      return ((P = A), e());
    } finally {
      P = n;
    }
  };
  Lu = function (A, e, n) {
    switch (e) {
      case "input":
        if ((Vu(A, n), (e = n.name), n.type === "radio" && e != null)) {
          for (n = A; n.parentNode; ) n = n.parentNode;
          n = n.querySelectorAll(
            "input[name=" + JSON.stringify("" + e) + '][type="radio"]',
          );
          for (e = 0; e < n.length; e++) {
            var l = n[e];
            if (l !== A && l.form === A.form) {
              var t = Vt(l);
              if (!t) throw Error(d(90));
              (ji(l), Vu(l, t));
            }
          }
        }
        break;
      case "textarea":
        Gi(A, n);
        break;
      case "select":
        ((e = n.value), e != null && Fe(A, !!n.multiple, e, !1));
    }
  };
  Ci = xr;
  xi = ke;
  ((wZ = { usingClientEntryPoint: !1, Events: [ul, fe, Vt, Qi, fi, xr] }),
    (Tn = {
      findFiberByHostInstance: Me,
      bundleType: 0,
      version: "18.3.1",
      rendererPackageName: "react-dom",
    }),
    (zZ = {
      bundleType: Tn.bundleType,
      version: Tn.version,
      rendererPackageName: Tn.rendererPackageName,
      rendererConfig: Tn.rendererConfig,
      overrideHookState: null,
      overrideHookStateDeletePath: null,
      overrideHookStateRenamePath: null,
      overrideProps: null,
      overridePropsDeletePath: null,
      overridePropsRenamePath: null,
      setErrorHandler: null,
      setSuspenseHandler: null,
      scheduleUpdate: null,
      currentDispatcherRef: vA.ReactCurrentDispatcher,
      findHostInstanceByFiber: function (A) {
        return ((A = Ki(A)), A === null ? null : A.stateNode);
      },
      findFiberByHostInstance: Tn.findFiberByHostInstance || yZ,
      findHostInstancesForRefresh: null,
      scheduleRefresh: null,
      scheduleRoot: null,
      setRefreshHandler: null,
      getCurrentFiber: null,
      reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
    }));
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    if (
      ((Ge = __REACT_DEVTOOLS_GLOBAL_HOOK__),
      !Ge.isDisabled && Ge.supportsFiber)
    )
      try {
        ((ot = Ge.inject(zZ)), (DA = Ge));
      } catch (A) {}
  }
  ((Ea = wZ), (Da = xr));
});
var Qa = il((JZ, Ja) => {
  Ha();
  function Xa() {
    if (
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function"
    )
      return;
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Xa);
    } catch (A) {
      console.error(A);
    }
  }
  (Xa(), (Ja.exports = gr));
});
var fa = il((LZ) => {
  var pl = oe(Qa(), 1);
  ((LZ.createRoot = pl.createRoot), (LZ.hydrateRoot = pl.hydrateRoot));
  var EZ;
});
var _a = oe(mn(), 1),
  $a = oe(fa(), 1);
var Ze = oe(mn(), 1);
var _r = "public/images/logo/logo-xanh-vang.jpg";
var $r = "public/images/gallery/2be-ao-trang.jpg";
var Ap = "public/images/gallery/2be-dancer-ao-do.jpg";
var ep = "public/images/gallery/3be-vay-hong.jpg";
var Ca = "public/images/gallery/3dance-do-sankhau.jpg";
var xa = "public/images/gallery/ao-tim-cuoi.jpg";
var Na = "public/images/gallery/ban-tiec-nhom-dong.jpg";
var va = "public/images/gallery/dj-ao-den.jpg";
var Qa = "public/images/gallery/2dancer-nam-khach-nu.jpg";
var Ja = "public/images/gallery/4dancer-3nam-1nu.jpg";
var Sa = "public/images/gallery/dancer-nam-6mui.jpg";
var Ua = "public/images/gallery/dj-vayden-aotrang.jpg";
var Wa = "public/images/gallery/hpbd-tren-san-khau.jpg";
Ya = "public/images/gallery/2be-dancer-ao-hong.jpg";
var Fa = "public/images/gallery/3be-vay-hong.jpg";
var ba = "public/images/gallery/khach-vay-den-nhay.jpg";
var Ba = "public/images/gallery/4dancer-3nam-1nu.jpg";
var Ka = "public/images/gallery/be-ao-den-nhay.jpg";
var Oa = "public/images/gallery/khach-vayden-kinhden.jpg";
var Pa = "public/images/gallery/nhom-khach-nu-trang.jpg";
var Ka = "public/videos/be-ao-den-nhay.mp4";
var Ya = "public/videos/be-dancer-ao-hong.mp4";
var Qv="public/videos/fullvibe.mp4";
var Ba = oe(mn(), 1),
  sZ = Symbol.for("react.element"),
  OZ = Symbol.for("react.fragment"),
  kZ = Object.prototype.hasOwnProperty,
  UZ = Ba.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
  PZ = { key: !0, ref: !0, __self: !0, __source: !0 };
function ga(A, e, n) {
  var l,
    t = {},
    u = null,
    r = null;
  (n !== void 0 && (u = "" + n),
    e.key !== void 0 && (u = "" + e.key),
    e.ref !== void 0 && (r = e.ref));
  for (l in e) kZ.call(e, l) && !PZ.hasOwnProperty(l) && (t[l] = e[l]);
  if (A && A.defaultProps)
    for (l in ((e = A.defaultProps), e)) t[l] === void 0 && (t[l] = e[l]);
  return {
    $$typeof: sZ,
    type: A,
    key: u,
    ref: r,
    props: t,
    _owner: UZ.current,
  };
}
var np = OZ,
  R = ga,
  s = ga;
var SZ = window.__MENU__ || [],
  jZ = [
    { key: "ALL", label: "TẤT CẢ" },
    { key: "NEWSPACE", label: "NEWSPACE EMBER" },
    { key: "BEERGARDEN", label: "BEER GARDEN NGOÀI TRỜI" },
    { key: "COMBO", label: "COMBO BEER" },
    { key: "COCKTAIL", label: "COCKTAIL 3L" },
    { key: "DRINKS", label: "DRINKS" },
  ],
  DZ = [
    "BEST SELLER 303",
    "LAIZAI",
    "SALAD, GỎI, RAU",
    "SASHIMI",
    "COMBO",
    "SPEICAL",
    "HEO/PIG",
    "GÀ/NGAN",
    "BÒ/COW",
    "CÁ/FISH",
    "MỰC/SQUID",
    "TÔM/SHRIMP",
    "HẢI SẢN TƯƠI SỐNG",
    "ĐỒNG QUÊ",
    "CƠM – MÌ – MIẾN",
    "CHÁO – LẨU",
    "DRINKS",
    "RƯỢU",
    "COCKTAIL",
    "MENU RƯỢU",
    "COMBO VIP",
    "COCKTAIL COMBO",
    "RETAIL PRICES",
    "COMBO BEER",
    "All",
  ],
  GZ = [
    Ca,
    xa,
    Na,
    va,
    "public/videos/gallery-303-vibe.mp4",
    Ja,
    Sa,
    Ua,
    Wa,
    Oa,
    Pa,
    Qa,
  ],
  an = "https://onggialinhic5930.pinet.com";
// Session chat dùng chung cho cả phiên xem trang — để lưu lịch sử vào bảng chats.
var GardenSessionId =
  "web-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8);
// Mã trình duyệt riêng cho giới hạn chat (20 câu/ngày). Lưu ở sessionStorage để mỗi
// trình duyệt/tab có quota riêng — tránh chặn nhầm khi nhiều khách dùng chung WiFi quán.
// Không dùng localStorage (theo quy tắc Phase 1: dữ liệu ở Supabase, không ở trình duyệt).
function getChatCid() {
  try {
    var k = "chat_cid";
    var cid = sessionStorage.getItem(k);
    if (!cid) {
      cid = "cid-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
      sessionStorage.setItem(k, cid);
    }
    return cid;
  } catch (e) {
    return "cid-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
  }
}
function tp() {
  let [A, e] = Ze.useState(!1),
    [n, l] = Ze.useState("ALL"),
    [t, u] = Ze.useState("BEST SELLER 303"),
    [r, p] = Ze.useState(""),
    [i, c] = Ze.useState(!0),
    [Z, o] = Ze.useState([
      {
        from: "bot",
        text: 'Các bạn cần hỗ trợ gì ạ? Ẩm thực đa dạng món Á-Âu chuẩn vị. Gõ "menu" để xem thực đơn, "đặt bàn" để đặt VIP, "địa chỉ" để xem thông tin.\nHow can I help? Diverse Asian-European cuisine, authentic flavors. Type "menu" / "booking" / "address".\n需要什么帮助？亚欧美食，种类丰富，地道风味。输入"menu" / "booking" / "address"。',
      },
    ]),
    [I, V] = Ze.useState(""),
    [bkName, setBkName] = Ze.useState(""),
    [bkPhone, setBkPhone] = Ze.useState(""),
    [bkParty, setBkParty] = Ze.useState(2),
    [bkTime, setBkTime] = Ze.useState(""),
    [bkNote, setBkNote] = Ze.useState(""),
    [bkBusy, setBkBusy] = Ze.useState(!1),
    M = SZ.filter((z) => {
      if (n === "ALL");
      else if (n === "NEWSPACE") {
        if (!z.zone.includes("newspace")) return !1;
      } else if (n === "BEERGARDEN") {
        if (!z.zone.includes("beergarden")) return !1;
      } else if (n === "COMBO") {
        if (!z.zone.includes("combo")) return !1;
      } else if (n === "COCKTAIL") {
        if (!z.zone.includes("cocktail")) return !1;
      } else if (n === "DRINKS") {
        if (!z.zone.includes("drinks")) return !1;
      }
      if (t !== "All") {
        if (z.category !== t) return !1;
      }
      return !0;
    }),
    T = () => {
      if (!I.trim()) return;
      let z = I.trim();
      (o((m) => [...m, { from: "user", text: z }]), V(""));
      let a = z.toLowerCase(),
        q = "";
      // Nhận diện ngôn ngữ khách gõ: cn (chữ Hán), en (từ khóa tiếng Anh), vi (mặc định).
      let lang = "vi";
      if (/[\u4e00-\u9fff]/.test(z)) lang = "cn";
      else if (
        /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/.test(a) ||
        /\b(dat ban|dia chi|thuc don|mo cua|thanh toan|o dau)\b/.test(a)
      )
        lang = "vi";
      else if (
        /\b(menu|booking|book|address|open|hours|price|vip|hello|hi|hey|table|reservation|how|what|where|when|pay|payment)\b/.test(a)
      )
        lang = "en";
      // Nhánh Pi — GIỮ NGUYÊN BYTE (Nguyễn quyết định 2026-11-20). Kiểm tra TRƯỚC chatbot thông minh.
      if (a.includes("pi") || a.includes("thanh toán") || a.includes("pay"))
        q =
          "Dạ Pi Network Payment - PCT APPROVAL READY ạ. SDK LOADER IDLE, AUTH IDLE, BACKEND /api/pay_a2u. Thanh toán Pi chỉ cần khi PAY, còn chat tư vấn thì không cần đăng nhập Pi Browser ạ.";
      else if (window.ChatbotIntent) {
        // Chatbot thông minh (intent + tra menu thật). Build 1 lần từ window.MENU_ITEMS.
        if (!window.__GardenSmartBot) {
          var __mi = window.MENU_ITEMS || [];
          var __catCount = {};
          __mi.forEach(function (m) {
            __catCount[m.category] = (__catCount[m.category] || 0) + 1;
          });
          var __catNames = window.__MENU_CATEGORIES__ || [];
          if (!__catNames.length) {
            __catNames = Object.keys(__catCount);
          }
          var __cats = __catNames.map(function (c) {
            return { name: c, count: __catCount[c] || 0 };
          });
          window.__GardenSmartBot = window.ChatbotIntent.create({
            venueName: "303 Garden Station",
            contactName: "Mr Thành",
            hotline: "0971363121",
            address: "303 Phạm Văn Đồng, P. Hạnh Thông, Gò Vấp",
            hours: "17:00 - 03:00",
            totalDishes: __mi.length,
            categories: __cats,
            menu: __mi,
            piReply:
              "Dạ Pi Network Payment - PCT APPROVAL READY ạ. SDK LOADER IDLE, AUTH IDLE, BACKEND /api/pay_a2u. Thanh toán Pi chỉ cần khi PAY, còn chat tư vấn thì không cần đăng nhập Pi Browser ạ.",
            parkingReply: null,
            giftText: "tặng 200 Pi",
          });
        }
        q = window.__GardenSmartBot.reply(z);
      } else
        q =
          lang === "cn"
            ? '需要什么帮助？亚欧美食，种类丰富，地道风味。需要菜单、预订贵宾桌还是地址和营业时间？输入"menu"查看菜单，"booking"预订贵宾桌，"address"查看信息。'
            : lang === "en"
              ? 'How can I help? Diverse Asian-European cuisine, authentic flavors. Do you need the menu, VIP booking, or address & hours? Type "menu" for the menu, "booking" for VIP booking, "address" for info.'
              : "Dạ em hiểu rồi ạ. Các bạn cần hỗ trợ thêm về menu, đặt bàn VIP hay địa chỉ giờ mở cửa ạ? Quý khách cứ nói em hỗ trợ ngay nhé!";
      setTimeout(async () => {
        // Giới hạn 20 câu/ngày/người (theo trình duyệt, qua /api/chat-limit). Lỗi -> cho qua (fail open).
        let __allowed = true;
        try {
          const __r = await fetch("/api/chat-limit", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ venue: "garden303", cid: getChatCid() }),
          });
          if (__r.ok) {
            const __d = await __r.json();
            __allowed = __d.allowed !== false;
          }
        } catch (e) {}
        if (!__allowed) {
          q =
            lang === "cn"
              ? "您今天已经问了20个问题，请致电 Mr Thành 0971363121，工作人员会继续帮您。"
              : lang === "en"
                ? "You've asked 20 questions today. Please call Mr Thành 0971363121 and our staff will help you further."
                : "Dạ quý khách đã hỏi đủ 20 câu hôm nay rồi ạ. Quý khách gọi Mr Thành 0971363121 để nhân viên hỗ trợ tiếp nhé.";
        }
        o((m) => [...m, { from: "bot", text: q }]);
        // Lưu lịch sử chat vào Supabase để huấn luyện AI (fire-and-forget, không chờ).
        // Không lưu khi đã chạm giới hạn (tránh spam log).
        if (__allowed) {
          fetch("/api/chats", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              session_id: GardenSessionId,
              user_message: z,
              bot_reply: q,
            }),
          }).catch(() => {});
        }
      }, 400);
    },
    bkSubmit = (e) => {
      e.preventDefault();
      if (bkBusy) return;
      let nm = bkName.trim(),
        ph = bkPhone.trim(),
        pt = parseInt(bkParty, 10);
      if (!nm || !ph || !bkTime || !(pt >= 1)) {
        p(
          "Quý khách vui lòng nhập đủ tên, SĐT, số người (từ 1 trở lên) và giờ đến ạ.",
        );
        return;
      }
      setBkBusy(!0);
      fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: nm,
          phone: ph,
          time: bkTime,
          party_size: pt,
          note: bkNote.trim(),
        }),
      })
        .then((res) => res.json().then((d) => ({ ok: res.ok, d })))
        .then(({ ok, d }) => {
          setBkBusy(!1);
          if (ok && d.success) {
            let bk = d.booking || {},
              dt = new Date(bk.time || bkTime),
              hh = dt.getHours(),
              mm = dt.getMinutes(),
              ngayGio =
                dt.getDate() +
                "/" +
                (dt.getMonth() + 1) +
                "/" +
                dt.getFullYear() +
                " " +
                (hh < 10 ? "0" + hh : hh) +
                ":" +
                (mm < 10 ? "0" + mm : mm),
              nt = (bk.note || bkNote || "").trim();
            p(
              "Cảm ơn " +
                (bk.name || nm) +
                "! Đã ghi nhận đặt bàn.\n" +
                "• Số người: " +
                (bk.party_size || pt) +
                "\n• SĐT: " +
                (bk.phone || ph) +
                "\n• Ngày/giờ: " +
                ngayGio +
                (nt ? "\n• Ghi chú: " + nt : "") +
                "\nBạn được +10 điểm Pi. Mr Thành 0971363121 sẽ liên hệ xác nhận.",
            );
            setBkName("");
            setBkPhone("");
            setBkParty(2);
            setBkTime("");
            setBkNote("");
          } else {
            p(
              "Dạ xin lỗi, chưa ghi nhận được đặt bàn (" +
                (d.error || "lỗi hệ thống") +
                "). Quý khách vui lòng gọi Mr Thành 0971363121 để đặt bàn ạ.",
            );
          }
        })
        .catch(() => {
          setBkBusy(!1);
          p(
            "Dạ xin lỗi, mất kết nối máy chủ. Quý khách vui lòng gọi Mr Thành 0971363121 để đặt bàn ạ.",
          );
        });
    };
  // Micro-icons (Micro-Icon Design System): SVG nho, stroke 2, dong bo, dung ngu nghia.
  // Chi them icon trang tri, khong doi layout / logic / noi dung.
  var __ic = (a, b, c) =>
    R("svg", {
      width: b,
      height: b,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: c || "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      style: { flexShrink: 0, verticalAlign: "-2px" },
      "aria-hidden": "true",
      children: a,
    });
  var __icPin = (b, c) =>
    __ic(
      [
        R("path", { d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" }),
        R("circle", { cx: 12, cy: 10, r: 3 }),
      ],
      b,
      c,
    );
  var __icPhone = (b, c) =>
    __ic(
      [
        R("path", {
          d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
        }),
      ],
      b,
      c,
    );
  var __icClock = (b, c) =>
    __ic(
      [
        R("circle", { cx: 12, cy: 12, r: 10 }),
        R("path", { d: "M12 6v6l4 2" }),
      ],
      b,
      c,
    );
  var __icCal = (b, c) =>
    __ic(
      [
        R("rect", { x: 3, y: 4, width: 18, height: 18, rx: 2, ry: 2 }),
        R("path", { d: "M16 2v4" }),
        R("path", { d: "M8 2v4" }),
        R("path", { d: "M3 10h18" }),
      ],
      b,
      c,
    );
  var __icCam = (b, c) =>
    __ic(
      [
        R("path", {
          d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",
        }),
        R("circle", { cx: 12, cy: 13, r: 3 }),
      ],
      b,
      c,
    );
  return s("div", {
    style: {
      paddingTop: "var(--safe-area-inset-top)",
      boxSizing: "border-box",
    },
    className: "min-h-screen bg-[#05080f] text-white overflow-x-clip",
    children: [
      R("header", {
        className:
          "sticky z-30 bg-[#05080f] border-b border-white/[0.08] backdrop-blur-md",
        style: { top: "var(--safe-area-inset-top)" },
        children: s("div", {
          className:
            "max-w-[1280px] mx-auto h-[56px] px-4 flex items-center justify-between",
          children: [
            s("div", {
              className: "flex flex-col leading-none",
              children: [
                R("span", {
                  className: "text-white font-bold text-[1rem] tracking-wide",
                  children: "GARDEN STATION 303",
                }),
                R("span", {
                  className:
                    "text-[#9ca3af] text-[0.7rem] mt-[2px] flex items-center gap-1",
                  children: [__icPin(13), "303 Phạm Văn Đồng • Gò Vấp"],
                }),
              ],
            }),
            s("div", {
              className: "flex items-center gap-3",
              children: [
                s("div", {
                  className:
                    "hidden sm:flex items-center gap-2 text-[0.8rem] text-white",
                  children: [
                    __icClock(13),
                    R("span", {
                      className:
                        "w-2 h-2 rounded-full bg-[#22c55e] inline-block animate-pulse",
                    }),
                    "OPEN 17:00-03:00",
                  ],
                }),
                R("div", {
                  className:
                    "bg-white text-black font-bold rounded-full px-4 py-2 text-[0.85rem] tracking-wide flex items-center gap-2",
                  children: [__icPhone(14), "Mr Thành 0971363121"],
                }),
              ],
            }),
          ],
        }),
      }),
      R("section", {
        className: "max-w-[1280px] mx-auto p-4",
        children: s("div", {
          className: "flex flex-col lg:flex-row gap-3",
          children: [
            s("div", {
              className: "lg:w-[60%]",
              children: [
                R("img", {
                  src: _r,
                  alt: "Garden Station 303 Logo",
                  className:
                    "w-full h-[360px] object-cover rounded-[20px] border border-white/[0.08] shadow-[0_0_40px_rgba(212,175,55,0.2)]",
                  style: { filter: "brightness(0.85)" },
                }),
                s("div", {
                  className:
                    "mt-3 inline-flex items-center gap-2 bg-[#0a0a0a] border border-[#22c55e] text-white text-[0.7rem] px-3 py-[6px] rounded-full",
                  children: [
                    R("span", {
                      className: "w-2 h-2 rounded-full bg-[#22c55e]",
                    }),
                    "BEER GARDEN - VIP LOUNGE - HOT DJ & DANCER - PR PRO",
                    R("span", {
                      className: "w-2 h-2 rounded-full bg-[#facc15]",
                    }),
                  ],
                }),
                s("p", {
  className: "mt-2 text-[0.9rem] leading-[1.5] text-white",
  children: [
    R("span", {
      className: "font-bold",
      style: { display: "block" },
      children: "TỔ HỢP GIẢI TRÍ VỀ ĐÊM ĐẲNG CẤP NHẤT GÒ VẤP",
    }),
    R("span", {
      className: "text-[#d4af37]",
      style: { display: "block" },
      children: "GÒ VẤP最顶级的夜间娱乐综合体",
    }),
    R("span", {
      style: { display: "block" },
      children: "THE PREMIER NIGHTLIFE ENTERTAINMENT COMPLEX IN GÒ VẤP",
    }),
  ],
}),
                R("button", {
                  onClick: () => e(!0),
                  className:
                    "mt-3 flex items-center gap-2 rounded-full text-white font-bold",
                  style: {
                    background:
                      "linear-gradient(135deg,#d4af37,#22c55e)",
                    boxShadow: "0 4px 20px rgba(212,175,55,0.4)",
                    padding: "10px 18px",
                    fontSize: "0.9rem",
                  },
                  "aria-label": "Open chatbot",
                  children: "\uD83D\uDCAC AI Tư vấn và đặt bàn",
                }),


                s("div", {
                  className: "mt-3 flex flex-wrap gap-2",
                  children: [
                    s("div", {
                      className:
                        "flex items-center gap-1.5 bg-[#0a0a0a] border border-[#22c55e] text-white text-[0.7rem] font-bold px-3 py-[6px] rounded-full",
                      children: [
                        R("span", {
                          className: "w-2 h-2 rounded-full bg-[#22c55e]",
                        }),
                        " LIVE GARDEN",
                      ],
                    }),
                    s("div", {
                      className:
                        "flex items-center gap-1.5 bg-[#0a0a0a] border border-[#facc15] text-white text-[0.7rem] font-bold px-3 py-[6px] rounded-full",
                      children: [
                        R("span", {
                          className: "w-2 h-2 rounded-full bg-[#facc15]",
                        }),
                        " BEER TOWER",
                      ],
                    }),
                    s("div", {
                      className:
                        "flex items-center gap-1.5 bg-[#0a0a0a] border border-[#ef4444] text-white text-[0.7rem] font-bold px-3 py-[6px] rounded-full",
                      children: [
                        R("span", {
                          className: "w-2 h-2 rounded-full bg-[#ef4444]",
                        }),
                        " OPEN",
                      ],
                    }),
                  ],
                }),
              ],
            }),
            s("div",{className:"lg:w-[40%] flex flex-col gap-2",children:[R("video",{src:Qv,autoPlay:!0,muted:!0,loop:!0,playsInline:!0,preload:"metadata",className:"w-full h-[360px] object-cover rounded-[16px] border border-white/[0.08] bg-[#111]",style:{filter:"brightness(0.85)"}})]})

          ],
        }),
      }),
      s("section", {
        className: "max-w-[1280px] mx-auto p-4",
        children: [
          R("h2", {
            className:
              "text-[#d4af37] text-[1.15rem] font-bold tracking-wide flex items-center gap-2",
            children: [__icCam(18, "#d4af37"), "GARDEN STATION 303 • GALLERY"],
          }),
          R("div", {
            className:
              "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 mt-3",
            children: GZ.map((z, a) => {
              const isFly = (a + 1) % 2 === 0;
              const isVideo =
                typeof z === "string" &&
                z.toLowerCase().endsWith(".mp4");
              const media = isVideo
                ? R(
                    "video",
                    {
                      src: z,
                      autoPlay: !0,
                      muted: !0,
                      loop: !0,
                      playsInline: !0,
                      preload: "metadata",
                      className: isFly
                        ? "w-full h-[320px] object-cover"
                        : "w-full h-[320px] object-cover rounded-[12px] border border-white/[0.08]",
                      style: {
                        filter: "brightness(0.85) contrast(1.1)",
                      },
                    },
                    a,
                  )
                : R(
                    "img",
                    {
                      src: z,
                      alt: `Gallery ${a + 1}`,
                      className: isFly
                        ? "w-full h-[320px] object-cover"
                        : "w-full h-[320px] object-cover rounded-[12px] border border-white/[0.08]",
                      style: {
                        filter: "brightness(0.85) contrast(1.1)",
                      },
                    },
                    a,
                  );
              if (!isFly) return media;
              return R(
                "div",
                {
                  className:
                    "overflow-hidden rounded-[12px] border border-white/[0.08]",
                  children: media,
                },
                a,
              );
            }),
          }),
        ],
      }),
      s("section", {
        className: "max-w-[1280px] mx-auto p-4",
        children: [
          R("h2", {
            className: "text-[#d4af37] text-[1.15rem] font-bold tracking-wide",
            children: "KHOẢNH KHẮC SÔI ĐỘNG",
          }),
          R("div", {
            className: "grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3",
            children: [Ka, Ya].map((z, a) =>
              R(
                "video",
                {
                  src: z,
                  autoPlay: !0,
                  muted: !0,
                  loop: !0,
                  playsInline: !0,
                  preload: "metadata",
                  className:
                    "w-full h-[280px] object-cover rounded-[12px] border border-white/[0.08] bg-[#111]",
                  style: { filter: "brightness(0.85)" },
                },
                a,
              ),
            ),
          }),
        ],
      }),
      s("section", {
        className: "max-w-[1280px] mx-auto p-4",
        children: [
          s("div", {
            className:
              "flex flex-col md:flex-row md:items-start justify-between gap-3",
            children: [
              R("div", {
                className:
                  "text-[0.8rem] italic text-white bg-white/[0.05] border border-dashed border-white/20 rounded-[8px] px-2.5 py-1.5 max-w-[420px]",
                children:
                  "Giá món có thể sai lệch 1 chút với diễn biến thị trường - GIÁ CHƯA GỒM THUẾ VAT + Phí dịch vụ",
              }),
            ],
          }),
          R("div", {
            className: "mt-3 flex flex-wrap gap-1.5",
            children: jZ.map((z) =>
              R(
                "button",
                {
                  onClick: () => l(z.key),
                  className: `px-3 py-1.5 rounded-full text-[0.85rem] font-semibold border transition-all ${n === z.key ? "bg-[#d4af37] text-black border-[#d4af37]" : "bg-[#111827] text-white border-white/10 hover:border-[#d4af37]/50"}`,
                  children: z.label,
                },
                z.key,
              ),
            ),
          }),
          R("div", {
            className: "mt-3 flex flex-wrap gap-1.5",
            children: DZ.map((z) =>
              R(
                "button",
                {
                  onClick: () => u(z),
                  className: `px-2.5 py-1 rounded-full text-[0.75rem] border transition-all ${t === z ? "bg-white text-black border-white font-bold" : "bg-[#0f172a] text-[#9ca3af] border-white/10 hover:text-white"}`,
                  children: z,
                },
                z,
              ),
            ),
          }),
          s("div", {
            className: "mt-3 grid grid-cols-1 md:grid-cols-2 gap-2",
            children: [
              M.map((z) =>
                s(
                  "div",
                  {
                    className:
                      "bg-[#0f172a] border border-white/[0.08] rounded-[12px] p-3 flex justify-between items-start gap-2",
                    children: [
                      s("div", {
                        className: "flex-1",
                        children: [
                          R("div", {
                            className:
                              "text-white text-[0.9rem] font-medium leading-tight",
                            children: z.name,
                          }),
                          s("div", {
                            className: "flex items-center gap-2 mt-1",
                            children: [
                              R("span", {
                                className:
                                  "text-[0.6rem] bg-[#1f2937] text-[#9ca3af] px-1.5 py-0.5 rounded",
                                children: "CHƯA VAT",
                              }),
                              s("span", {
                                className: "text-[0.65rem] text-[#6b7280]",
                                children: [z.category, " • ", z.zone.join("/")],
                              }),
                            ],
                          }),
                        ],
                      }),
                      R("div", {
                        className:
                          "text-[#d4af37] font-bold text-[0.85rem] shrink-0",
                        children: z.price,
                      }),
                    ],
                  },
                  z.id,
                ),
              ),
              M.length === 0 &&
                R("div", {
                  className:
                    "col-span-2 text-center py-8 text-[#9ca3af] text-[0.9rem]",
                  children:
                    "Không có món trong khu vực này, quý khách vui lòng chọn khu khác ạ.",
                }),
            ],
          }),
        ],
      }),
      R("section", {
        className: "max-w-[1280px] mx-auto p-4",
        children: s("div", {
          className:
            "bg-[#0f172a] border border-white/[0.08] rounded-[16px] p-4 garden-banner-border",
          children: [
            R("h3", {
              className: "text-[1rem] font-bold flex items-center gap-2",
              style: {
                background: "linear-gradient(90deg,#d4af37,#22c55e)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              },
              children: [__icCal(18, "#d4af37"), "ĐẶT BÀN VIP - Tặng 200 Pi"],
            }),
            R("p", {
              className:
                "mt-1 text-[0.85rem] text-[#d4af37] font-semibold flex items-center gap-2",
              children: [
                __icPhone(14),
                "Hotline đặt bàn: Mr Thành 0971363121",
              ],
            }),
            R("form", {
              onSubmit: bkSubmit,
              className: "mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2",
              children: [
                R("input", {
                  value: bkName,
                  onChange: (z) => setBkName(z.target.value),
                  placeholder: "Tên quý khách",
                  className:
                    "bg-[#111827] border border-white/10 rounded-lg px-3 py-2 text-[0.85rem] text-white outline-none focus:border-[#d4af37]/50",
                }),
                R("input", {
                  value: bkPhone,
                  onChange: (z) => setBkPhone(z.target.value),
                  placeholder: "SĐT (vd 0971363121)",
                  type: "tel",
                  className:
                    "bg-[#111827] border border-white/10 rounded-lg px-3 py-2 text-[0.85rem] text-white outline-none focus:border-[#d4af37]/50",
                }),
                R("input", {
                  value: bkParty,
                  onChange: (z) => setBkParty(z.target.value),
                  placeholder: "Số người",
                  type: "number",
                  min: 1,
                  className:
                    "bg-[#111827] border border-white/10 rounded-lg px-3 py-2 text-[0.85rem] text-white outline-none focus:border-[#d4af37]/50",
                }),
                R("input", {
                  value: bkTime,
                  onChange: (z) => setBkTime(z.target.value),
                  type: "datetime-local",
                  className:
                    "bg-[#111827] border border-white/10 rounded-lg px-3 py-2 text-[0.85rem] text-white outline-none focus:border-[#d4af37]/50",
                }),
                R("textarea", {
                  value: bkNote,
                  onChange: (z) => setBkNote(z.target.value),
                  placeholder: "Ghi chú (không bắt buộc)",
                  rows: 2,
                  className:
                    "sm:col-span-2 bg-[#111827] border border-white/10 rounded-lg px-3 py-2 text-[0.85rem] text-white outline-none focus:border-[#d4af37]/50",
                }),
                R("button", {
                  type: "submit",
                  disabled: bkBusy,
                  className:
                    "sm:col-span-2 mt-1 px-5 py-2.5 rounded-full font-bold text-white text-[0.85rem]",
                  style: {
                    background: "linear-gradient(90deg,#ef4444,#22c55e)",
                  },
                  children: bkBusy ? "ĐANG GỬI..." : "ĐẶT BÀN NGAY",
                }),
              ],
            }),
            r &&
              R("div", {
                className:
                  "mt-3 text-[0.85rem] text-white bg-white/10 border border-white/10 rounded-lg p-3",
                style: { whiteSpace: "pre-line" },
                children: r,
              }),
            s("div", {
              className:
                "mt-5 bg-[#05080f] border border-white/[0.08] rounded-[12px] p-3",
              children: [
                s("div", {
                  className:
                    "text-[0.85rem] font-bold text-white flex items-center gap-2",
                  children: [
                    R("span", {
                      className: "w-2 h-2 bg-[#a855f7] rounded-full",
                    }),
                    " Pi Network Payment - PCT APPROVAL READY",
                  ],
                }),
                s("div", {
                  className: "mt-2 grid grid-cols-3 gap-2 text-[0.7rem]",
                  children: [
                    s("div", {
                      className:
                        "bg-[#111827] border border-white/10 rounded-lg p-2",
                      children: [
                        R("div", {
                          className: "text-[#9ca3af]",
                          children: "SDK LOADER",
                        }),
                        R("div", {
                          className: "text-[#22c55e] font-bold",
                          children: "IDLE",
                        }),
                      ],
                    }),
                    s("div", {
                      className:
                        "bg-[#111827] border border-white/10 rounded-lg p-2",
                      children: [
                        R("div", {
                          className: "text-[#9ca3af]",
                          children: "AUTH",
                        }),
                        R("div", {
                          className: "text-[#facc15] font-bold",
                          children: "IDLE",
                        }),
                      ],
                    }),
                    s("div", {
                      className:
                        "bg-[#111827] border border-white/10 rounded-lg p-2",
                      children: [
                        R("div", {
                          className: "text-[#9ca3af]",
                          children: "BACKEND",
                        }),
                        R("div", {
                          className: "text-[#d4af37] font-mono",
                          children: "/api/pay_a2u",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
      R("footer", {
        className:
          "max-w-[1280px] mx-auto p-4 mt-4 border-t border-white/[0.08]",
        children: s("div", {
          className: "text-[0.7rem] text-white leading-relaxed",
          children: [
            R("span", {
              className: "text-white font-bold",
              children: [__icPhone(12), " Mr Thành 0971363121"],
            }),
            " • ",
            R("span", {
              className: "text-white",
              children: [
                __icPin(12),
                " 303 Phạm Văn Đồng, P. Hạnh Thông, Gò Vấp",
              ],
            }),
            " • ",
            R("a", {
              href: "https://www.google.com/maps/search/?api=1&query=303+Ph%E1%BA%A1m+V%C4%83n+%C4%90%E1%BB%93ng+G%C3%B2+V%E1%BA%A5p+TP.HCM",
              target: "_blank",
              rel: "noopener noreferrer",
              className: "text-[#9ca3af] hover:text-white underline ml-1",
              children: "Chỉ đường ↗",
            }),
            " • ",
            R("a", {
              href: "privacy.html",
              className: "text-[#9ca3af] hover:text-white underline ml-2",
              children: "Privacy",
            }),
            " • ",
            R("a", {
              href: "terms.html",
              className: "text-[#9ca3af] hover:text-white underline ml-1",
              children: "Terms",
            }),
          ],
        }),
      }),
      A &&
        R("div", {
          className:
            "fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4",
          children: s("div", {
            className:
              "w-[400px] h-[600px] max-w-[90%] max-h-[80%] rounded-[20px] border border-[#d4af37]/30 bg-[#0f172a] flex flex-col overflow-hidden",
            children: [
              s("div", {
                className:
                  "h-[60px] px-4 flex items-center justify-between border-b border-white/10 shrink-0",
                children: [
                  R("span", {
                    className: "text-[#d4af37] font-bold text-[0.95rem]",
                    children: "Garden Station 303 - Chatbot AI",
                  }),
                  R("button", {
                    onClick: () => e(!1),
                    className:
                      "w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20",
                    children: "✕",
                  }),
                ],
              }),
              s("div", {
                className:
                  "px-3 py-2 bg-[#05080f] border-b border-white/5 text-[0.7rem] text-[#9ca3af] shrink-0",
                children: [
                  s("div", {
                    className: "flex gap-1.5",
                    children: [
                      R("button", {
                        onClick: () => c(!0),
                        className: `px-2 py-1 rounded-full text-[0.65rem] border ${i ? "bg-[#d4af37] text-black border-[#d4af37] font-bold" : "bg-[#111827] text-white border-white/10"}`,
                        children: "Nội bộ 3 tầng",
                      }),
                      R("button", {
                        onClick: () => c(!1),
                        className: `px-2 py-1 rounded-full text-[0.65rem] border ${!i ? "bg-[#d4af37] text-black border-[#d4af37] font-bold" : "bg-[#111827] text-white border-white/10"}`,
                        children: "AI Iframe",
                      }),
                    ],
                  }),
                ],
              }),
              R("div", {
                className: "flex-1 relative overflow-hidden bg-[#0f172a]",
                children: !i
                  ? s(np, {
                      children: [
                        R("iframe", {
                          src: an,
                          title: "Garden Station Chatbot",
                          className: "w-full h-full border-0 rounded-b-[20px]",
                          style: { height: "100%" },
                        }),
                      ],
                    })
                  : s("div", {
                      className: "flex flex-col h-full",
                      children: [
                        R("div", {
                          className:
                            "p-2 flex flex-col gap-1.5 bg-[#05080f] border-b border-white/5 shrink-0",
                          children: s("div", {
                            className: "flex gap-1.5 flex-wrap",
                            children: [
                              R("div", {
                                className:
                                  "text-[0.65rem] bg-[#111827] border border-[#facc15]/30 text-white px-2 py-1 rounded-full",
                                children: "Tầng 2 Menu",
                              }),
                              R("div", {
                                className:
                                  "text-[0.65rem] bg-[#111827] border border-[#ef4444]/30 text-white px-2 py-1 rounded-full",
                                children:
                                  "Tầng 3 Đặt bàn VIP - Tặng 200 Pi",
                              }),
                            ],
                          }),
                        }),
                        R("div", {
                          className: "flex-1 overflow-y-auto p-3 space-y-2",
                          children: Z.map((z, a) =>
                            R(
                              "div",
                              {
                                className: `max-w-[85%] px-3 py-2 rounded-[12px] text-[0.8rem] leading-[1.4] ${z.from === "bot" ? "bg-[#111827] text-white border border-white/10 self-start" : "bg-[#d4af37] text-black font-medium self-end ml-auto"}`,
                                children: z.text,
                              },
                              a,
                            ),
                          ),
                        }),
                        s("div", {
                          className:
                            "p-2 border-t border-white/10 bg-[#05080f] flex gap-2 shrink-0",
                          children: [
                            R("input", {
                              value: I,
                              onChange: (z) => V(z.target.value),
                              onKeyDown: (z) => {
                                if (z.key === "Enter") T();
                              },
                              placeholder:
                                "Nhập tin nhắn cho các bạn/quý khách...",
                              className:
                                "flex-1 bg-[#111827] border border-white/10 rounded-full px-3 py-2 text-[0.8rem] text-white outline-none focus:border-[#d4af37]/50",
                            }),
                            R("button", {
                              onClick: T,
                              className:
                                "bg-[#d4af37] text-black font-bold px-4 py-2 rounded-full text-[0.8rem]",
                              children: "Gửi",
                            }),
                          ],
                        }),
                      ],
                    }),
              }),
            ],
          }),
        }),
    ],
  });
}
$a.createRoot(document.getElementById("root")).render(
  R(_a.default.StrictMode, { children: R(tp, {}) }),
);
