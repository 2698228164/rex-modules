let e, t, n, r, i, a, o, l, s, u, c, d, p, f, m, h, g;
var b, y, v, E, A, S, I, _, N, k, V, Z, R, T, w, O, F, W, C, U, X, B, Y, G, x, z, D, L, P, J, $, K, j, M, Q, H, q, ee, et, en, er, ei, ea, eo, el, es, eu, ec, ed, ep, ef, em, eh, eg, eb, ey, ev, eE, eA, eS, eI, e_, eN, ek, eV, eZ = {}, eR = {};
function eT(e) {
    var t = eR[e];
    if (void 0 !== t) return t.exports;
    var n = eR[e] = {
        exports: {}
    };
    return eZ[e](n, n.exports, eT), n.exports;
}
function ew(e, t, n) {
    return t in e ? Object.defineProperty(e, t, {
        value: n,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = n, e;
}
eT.m = eZ, eT.add = function(e) {
    Object.assign(eT.m, e);
}, eT.add({
    6682 (e, t) {
        var n, r = Object.prototype.hasOwnProperty;
        function i(e) {
            try {
                return encodeURIComponent(e);
            } catch (e) {
                return null;
            }
        }
        t.A = function(e, t) {
            var a, o, l = [];
            for(o in 'string' != typeof (t = t || '') && (t = '?'), e)if (r.call(e, o)) {
                if (!(a = e[o]) && (null === a || a === n || isNaN(a)) && (a = ''), o = i(o), a = i(a), null === o || null === a) continue;
                l.push(o + '=' + a);
            }
            return l.length ? t + l.join('&') : '';
        };
    }
});
let eO = globalThis;
function eF(e) {
    if (!e || "object" != typeof e) return !1;
    let t = Object.getPrototypeOf(e);
    return (null === t || t === Object.prototype || null === Object.getPrototypeOf(t)) && "[object Object]" === Object.prototype.toString.call(e);
}
function eW(e) {
    return eF(e) || Array.isArray(e);
}
function eC(e, t) {
    let n = Object.keys(t);
    for(let r = 0; r < n.length; r++){
        let i = n[r];
        if ("__proto__" === i) continue;
        let a = t[i], o = e[i];
        eW(a) && eW(o) ? e[i] = eC(o, a) : Array.isArray(a) ? e[i] = eC([], a) : eF(a) ? e[i] = eC({}, a) : (void 0 === o || void 0 !== a) && (e[i] = a);
    }
    return e;
}
function eU(e) {
    let t = Object.values(e).filter((e)=>"number" == typeof e);
    return Object.entries(e).filter(([e, n])=>-1 === t.indexOf(+e)).map(([e, t])=>t);
}
function eX(e, t = "|") {
    return e.map((e)=>e3(e)).join(t);
}
function eB(e, t) {
    return "bigint" == typeof t ? t.toString() : t;
}
"function" != typeof eO.TextEncoder && (eO.TextEncoder = class {
    encode(e = "") {
        let t = [];
        for(let n = 0; n < e.length; n += 1){
            let r = e.charCodeAt(n);
            if (r >= 0xd800 && r <= 0xdbff && n + 1 < e.length) {
                let t = e.charCodeAt(n + 1);
                t >= 0xdc00 && t <= 0xdfff && (r = 0x10000 + (r - 0xd800 << 10) + (t - 0xdc00), n += 1);
            }
            r >= 0xd800 && r <= 0xdfff && (r = 0xfffd), r < 0x80 ? t.push(r) : r < 0x800 ? t.push(0xc0 | r >> 6, 0x80 | 0x3f & r) : r < 0x10000 ? t.push(0xe0 | r >> 12, 0x80 | r >> 6 & 0x3f, 0x80 | 0x3f & r) : t.push(0xf0 | r >> 18, 0x80 | r >> 12 & 0x3f, 0x80 | r >> 6 & 0x3f, 0x80 | 0x3f & r);
        }
        return new Uint8Array(t);
    }
    encodeInto(e, t) {
        let n = this.encode(e);
        if (n.length > t.length) throw RangeError("encodeInto: destination too small");
        return t.set(n), {
            read: e.length,
            written: n.length
        };
    }
    constructor(){
        ew(this, "encoding", "utf-8");
    }
}), "function" != typeof eO.TextDecoder && (eO.TextDecoder = class {
    decode(e) {
        if (!e) return "";
        let t = ArrayBuffer.isView(e) ? new Uint8Array(e.buffer, e.byteOffset, e.byteLength) : new Uint8Array(e), n = "", r = 0;
        this.ignoreBOM || 0xef !== t[0] || 0xbb !== t[1] || 0xbf !== t[2] || (r = 3);
        let i = ()=>{
            if (this.fatal) throw TypeError("The encoded data was not valid utf-8");
            return 0xfffd;
        };
        for(; r < t.length;){
            let e, a = t[r], o = 0, l = 0;
            if (a < 0x80) e = a;
            else if (a >= 0xc2 && a < 0xe0) e = 0x1f & a, o = 1, l = 0x80;
            else if (a >= 0xe0 && a < 0xf0) e = 0x0f & a, o = 2, l = 0x800;
            else if (a >= 0xf0 && a < 0xf5) e = 0x07 & a, o = 3, l = 0x10000;
            else {
                n += String.fromCharCode(i()), r += 1;
                continue;
            }
            let s = 1;
            for(; s <= o; s += 1){
                let n = t[r + s];
                if (void 0 === n || (0xc0 & n) != 0x80) break;
                e = e << 6 | 0x3f & n;
            }
            if (s <= o || e < l || e > 0x10ffff || e >= 0xd800 && e <= 0xdfff) {
                n += String.fromCharCode(i()), r += Math.max(1, s);
                continue;
            }
            r += o + 1, n += String.fromCodePoint(e);
        }
        return n;
    }
    constructor(e = "utf-8", t = {}){
        if (ew(this, "encoding", "utf-8"), ew(this, "fatal", void 0), ew(this, "ignoreBOM", void 0), !/^utf-?8$/i.test(e.trim())) throw RangeError(`Unsupported encoding: ${e}`);
        this.fatal = !0 === t.fatal, this.ignoreBOM = !0 === t.ignoreBOM;
    }
});
class eY {
    constructor(e){
        this._getter = e, this._value = void 0;
    }
    get value() {
        let e = this._getter;
        return void 0 !== e && (this._value = e(), this._getter = void 0), this._value;
    }
}
function eG(e) {
    let t = +!!e.startsWith("^"), n = e.endsWith("$") ? e.length - 1 : e.length;
    return e.slice(t, n);
}
function ex(e, t, n) {
    Object.defineProperty(e, t, {
        value: n,
        writable: !0,
        enumerable: !0,
        configurable: !0
    });
}
function ez(e) {
    let t = Object.getOwnPropertyDescriptor(e, "shape");
    return t?.get ? t.get.raw : t?.value;
}
function eD(e) {
    return ez(e._zod.def) ?? e._zod.def.shape;
}
function eL(e, t, n) {
    Object.defineProperty(e, t, {
        get () {
            let e = n();
            return ex(this, t, e), e;
        },
        enumerable: !0,
        configurable: !0
    });
}
function eP(e, t, n) {
    t in e ? ex(e, t, n) : e[t] = n;
}
function eJ(e, t, n, r) {
    let i = eD(t);
    for (let a of n){
        let n = Object.getOwnPropertyDescriptor(i, a);
        n.enumerable && (n.get ? eL(e, a, ()=>{
            let e = t._zod.def.shape[a];
            return r ? r(e, a) : e;
        }) : eP(e, a, r ? r(n.value, a) : n.value));
    }
}
function e$(...e) {
    let t = {};
    for (let n of e)Object.assign(t, Object.getOwnPropertyDescriptors(n));
    return Object.defineProperties({}, t);
}
let eK = "captureStackTrace" in Error ? Error.captureStackTrace : (...e)=>{};
function ej(e) {
    return "object" == typeof e && null !== e && !Array.isArray(e);
}
let eM = new eY(()=>{
    if (tE.jitless || "u" > typeof navigator && navigator?.userAgent?.includes("Cloudflare")) return !1;
    try {
        return Function(""), !0;
    } catch (e) {
        return !1;
    }
});
function eQ(e) {
    if (!1 === ej(e)) return !1;
    let t = e.constructor;
    if (void 0 === t || "function" != typeof t) return !0;
    let n = t.prototype;
    return !1 !== ej(n) && !1 !== Object.prototype.hasOwnProperty.call(n, "isPrototypeOf");
}
function eH(e) {
    return eQ(e) ? {
        ...e
    } : Array.isArray(e) ? [
        ...e
    ] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
let eq = new Set([
    "string",
    "number",
    "symbol"
]);
function e0(e) {
    return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function e1(e, t, n) {
    let r = new e._zod.constr(t ?? e._zod.def);
    return (!t || n?.parent) && (r._zod.parent = e), r;
}
function e2(e) {
    if (!e) return {};
    if ("string" == typeof e) return {
        error: ()=>e
    };
    if (e?.message !== void 0) {
        if (e?.error !== void 0) throw Error("Cannot specify both `message` and `error` params");
        e.error = e.message;
    }
    return (delete e.message, "string" == typeof e.error) ? {
        ...e,
        error: ()=>e.error
    } : e;
}
function e3(e) {
    return "bigint" == typeof e ? e.toString() + "n" : "string" == typeof e ? `"${e}"` : `${e}`;
}
let e9 = {
    safeint: [
        Number.MIN_SAFE_INTEGER,
        Number.MAX_SAFE_INTEGER
    ],
    int32: [
        -2147483648,
        2147483647
    ],
    uint32: [
        0,
        4294967295
    ],
    float32: [
        -3.4028234663852886e+38,
        3.4028234663852886e38
    ],
    float64: [
        -Number.MAX_VALUE,
        Number.MAX_VALUE
    ]
}, e5 = {
    int64: [
        BigInt("-9223372036854775808"),
        BigInt("9223372036854775807")
    ],
    uint64: [
        BigInt(0),
        BigInt("18446744073709551615")
    ]
};
function e4(e, t) {
    let n = eD(e), r = [];
    for (let e of Reflect.ownKeys(t)){
        if (!Object.getOwnPropertyDescriptor(n, e)?.enumerable) throw Error(`Unrecognized key: "${String(e)}"`);
        t[e] && r.push(e);
    }
    return r;
}
function e6(e, t) {
    let n = {};
    eJ(n, e, Reflect.ownKeys(eD(e)));
    for (let e of Reflect.ownKeys(t)){
        let r = Object.getOwnPropertyDescriptor(t, e);
        r.enumerable && (r.get ? eL(n, e, ()=>t[e]) : eP(n, e, r.value));
    }
    return n;
}
function e8(e, t, n, r = "partial") {
    let i = t._zod.def.checks;
    if (i && i.length > 0) throw Error(`.${r}() cannot be used on object schemas containing refinements`);
    let a = n ? new Set(e4(t, n)) : void 0, o = {};
    return eJ(o, t, Reflect.ownKeys(eD(t)), e && ((t, n)=>a && !a.has(n) ? t : new e({
            type: "optional",
            innerType: t
        }))), e1(t, e$(t._zod.def, {
        shape: o,
        checks: []
    }));
}
function e7(e, t = 0) {
    if (!0 === e.aborted) return !0;
    for(let n = t; n < e.issues.length; n++)if (e.issues[n]?.continue !== !0) return !0;
    return !1;
}
function te(e, t) {
    return t.map((t)=>(t.path ?? (t.path = []), t.path.unshift(e), t));
}
function tt(e) {
    return "string" == typeof e ? e : e?.message;
}
function tn(e) {
    let t = [];
    for (let n of e ?? []){
        let e = n._zod.def;
        if (!/_(length|size)$|_equals$/.test(e.check)) break;
        let r = e.maximum ?? e.length ?? e.size;
        r >= 0 && t.push([
            r,
            n
        ]);
    }
    return t;
}
function tr(e, t, n) {
    var r;
    for(let i = t; i < e.length; i++)(r = e[i]).schema ?? (r.schema = n);
}
function ti(e, t, n) {
    let r = e.inst?._zod?.traits;
    r?.has("$ZodType") && (r.has("$ZodCheck") ? e.schema ?? (e.schema = e.inst) : e.schema = e.inst);
    let i = e.schema !== e.inst ? e.schema?._zod.def?.error : void 0, a = e.message ? e.message : tt(e.inst?._zod.def?.error?.(e)) ?? tt(i?.(e)) ?? tt(t?.error?.(e)) ?? tt(n.customError?.(e)) ?? tt(n.localeError?.(e)) ?? "Invalid input", o = {};
    for (let t of Object.keys(e))"inst" !== t && "schema" !== t && "continue" !== t && "input" !== t && "__proto__" !== t && (o[t] = e[t]);
    return o.path ?? (o.path = []), o.message = a, t?.reportInput && (o.input = e.input), o;
}
let ta = /[\uD800-\uDBFF]/;
function to(e) {
    let t = e.length;
    if (!ta.test(e)) return t;
    let n = t;
    for(let r = 0; r < t - 1; r++)(0xfc00 & e.charCodeAt(r)) == 0xd800 && (0xfc00 & e.charCodeAt(r + 1)) == 0xdc00 && (n--, r++);
    return n;
}
function tl(e) {
    return Array.isArray(e) ? "array" : "string" == typeof e ? "string" : "unknown";
}
function ts(e) {
    let t = typeof e;
    switch(t){
        case "number":
            return Number.isNaN(e) ? "nan" : "number";
        case "object":
            if (null === e) return "null";
            if (Array.isArray(e)) return "array";
            if (e && Object.getPrototypeOf(e) !== Object.prototype && "constructor" in e && e.constructor) return e.constructor.name;
    }
    return t;
}
function tu(...e) {
    let [t, n, r] = e;
    return "string" == typeof t ? {
        message: t,
        code: "custom",
        input: n,
        inst: r
    } : {
        ...t
    };
}
function tc(e, t, n, r = !0) {
    return Object.defineProperty(e, t, {
        configurable: !0,
        writable: !0,
        enumerable: r,
        value: n
    }), n;
}
function td(e, t) {
    for(let n in e){
        let r = e[n];
        Object.defineProperty(t, n, {
            configurable: !0,
            enumerable: !0,
            get () {
                return tc(this, n, r(this));
            },
            set (e) {
                tc(this, n, e);
            }
        });
    }
    return t;
}
let tp = !1, tf = {
    configurable: !0,
    get () {
        tp = !0;
    }
};
function tm(t, n, r) {
    let i = Object.getPrototypeOf(t._zod);
    if (n in i && e !== t._zod) {
        e = void 0;
        return;
    }
    e = t._zod, Object.defineProperty(i, n, {
        configurable: !0,
        get () {
            Object.defineProperty(this, n, tf);
            let e = tp;
            tp = !1;
            try {
                let t = r(this);
                return tp ? delete this[n] : Object.defineProperty(this, n, {
                    configurable: !0,
                    writable: !0,
                    value: t
                }), tp = tp || e, t;
            } catch (t) {
                throw delete this[n], tp = tp || e, t;
            }
        },
        set (e) {
            Object.defineProperty(this, n, {
                configurable: !0,
                writable: !0,
                value: e
            });
        }
    });
}
let th = {
    value: void 0,
    enumerable: !1
}, tg = "captureStackTrace" in Error ? Error : null;
function tb(e, t, n, r) {
    function i(e) {
        this.def = e, this.constr = u, this.traits = new Set();
    }
    i.prototype = {};
    let a = n && new WeakSet();
    function o(r, o) {
        if (r._zod) {
            if (r._zod.traits.has(e)) return;
        } else {
            th.value = new i(o);
            try {
                Object.defineProperty(r, "_zod", th);
            } finally{
                th.value = void 0;
            }
        }
        if (r._zod.traits.add(e), t(r, o), a) {
            let e = Object.getPrototypeOf(r), t = r._zod.constr.prototype, i = e;
            for(; i && i !== t;)i = Object.getPrototypeOf(i);
            let o = i ?? e;
            if (!a.has(o)) {
                a.add(o);
                for(let e in n){
                    let t = Object.getOwnPropertyDescriptor(n, e);
                    t.get ? Object.defineProperty(o, e, {
                        ...t,
                        enumerable: !1
                    }) : function(e, t, n) {
                        Object.defineProperty(e, t, {
                            configurable: !0,
                            get () {
                                return this == null ? n : tc(this, t, n.bind(this));
                            },
                            set (e) {
                                tc(this, t, e);
                            }
                        });
                    }(o, e, t.value);
                }
            }
        }
        let l = u.prototype;
        for(let e in l)Object.prototype.hasOwnProperty.call(l, e) && (e in r || (r[e] = l[e].bind(r)));
    }
    let l = r?.Parent ?? Object;
    class s extends l {
    }
    function u(e) {
        let t = r?.Parent ? function(e) {
            let t = tg;
            if (t) {
                let n = t.stackTraceLimit;
                if ("number" == typeof n) {
                    try {
                        t.stackTraceLimit = 0;
                    } catch  {
                        return tg = null, new e();
                    }
                    try {
                        return new e();
                    } finally{
                        t.stackTraceLimit = n;
                    }
                }
            }
            return new e();
        }(s) : this;
        o(t, e);
        let n = t._zod.deferred;
        if (n) {
            for (let e of n)e();
            t._zod.deferred = void 0;
        }
        let i = globalThis.__zod_globalConfig?.postProcessor;
        return i && i(t), t;
    }
    return Object.defineProperty(s, "name", {
        value: e
    }), Object.defineProperty(u, "init", {
        value: o
    }), Object.defineProperty(u, Symbol.hasInstance, {
        value: (t)=>!!r?.Parent && t instanceof r.Parent || t?._zod?.traits?.has(e)
    }), Object.defineProperty(u, "name", {
        value: e
    }), u;
}
class ty extends Error {
    constructor(){
        super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
    }
}
class tv extends Error {
    constructor(e){
        super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
    }
}
(en = globalThis).__zod_globalConfig ?? (en.__zod_globalConfig = {});
let tE = globalThis.__zod_globalConfig;
function tA(e) {
    return e && Object.assign(tE, e), tE;
}
let tS = {
    get: function() {
        let e = this._zod;
        return e.message ?? (e.message = JSON.stringify(e.def, eB, 2)), e.message;
    },
    set: function(e) {
        this._zod.message = e;
    },
    enumerable: !0,
    configurable: !0
}, tI = {
    value: void 0,
    enumerable: !1
}, t_ = new WeakSet([
    Object.prototype,
    Error.prototype
]), tN = (e, t)=>{
    e.name = "$ZodError", tI.value = t, Object.defineProperty(e, "issues", tI), tI.value = void 0, Object.defineProperty(e, "message", tS);
    let n = Object.getPrototypeOf(e);
    t_.has(n) || (t_.add(n), Object.defineProperty(n, "toString", {
        configurable: !0,
        enumerable: !1,
        get () {
            let e = ()=>this.message;
            return Object.defineProperty(this, "toString", {
                value: e,
                configurable: !0,
                writable: !0
            }), e;
        },
        set (e) {
            Object.defineProperty(this, "toString", {
                value: e,
                configurable: !0,
                writable: !0
            });
        }
    }));
}, tk = tb("$ZodError", tN);
function tV(e) {
    let t = [];
    for (let n of [
        ...e.issues
    ].sort((e, t)=>(e.path ?? []).length - (t.path ?? []).length))t.push(`✖ ${n.message}`), n.path?.length && t.push(`  → at ${function(e) {
        let t = [];
        for (let n of e.map((e)=>"object" == typeof e ? e.key : e))"number" == typeof n ? t.push(`[${n}]`) : "symbol" == typeof n ? t.push(`[${JSON.stringify(String(n))}]`) : /[^\w$]/.test(n) ? t.push(`[${JSON.stringify(n)}]`) : (t.length && t.push("."), t.push(n));
        return t.join("");
    }(n.path)}`);
    return t.join("\n");
}
tb("$ZodError", tN, void 0, {
    Parent: Error
});
let tZ = eT("6682");
function tR(e, t, n, r, i, a, o) {
    try {
        var l = e[a](o), s = l.value;
    } catch (e) {
        n(e);
        return;
    }
    l.done ? t(s) : Promise.resolve(s).then(r, i);
}
function tT(e) {
    return function() {
        var t = this, n = arguments;
        return new Promise(function(r, i) {
            var a = e.apply(t, n);
            function o(e) {
                tR(a, r, i, o, l, "next", e);
            }
            function l(e) {
                tR(a, r, i, o, l, "throw", e);
            }
            o(void 0);
        });
    };
}
function tw(e, t, n) {
    return t in e ? Object.defineProperty(e, t, {
        value: n,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = n, e;
}
function tO(e) {
    for(var t = 1; t < arguments.length; t++){
        var n = null != arguments[t] ? arguments[t] : {}, r = Object.keys(n);
        "function" == typeof Object.getOwnPropertySymbols && (r = r.concat(Object.getOwnPropertySymbols(n).filter(function(e) {
            return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }))), r.forEach(function(t) {
            tw(e, t, n[t]);
        });
    }
    return e;
}
function tF(e, t) {
    if (null == e) return {};
    var n, r, i, a = {};
    if ("u" > typeof Reflect && Reflect.ownKeys) {
        for(n = Reflect.ownKeys(Object(e)), i = 0; i < n.length; i++)r = n[i], !(t.indexOf(r) >= 0) && Object.prototype.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
        return a;
    }
    if (a = function(e, t) {
        if (null == e) return {};
        var n, r, i = {}, a = Object.getOwnPropertyNames(e);
        for(r = 0; r < a.length; r++)n = a[r], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
        return i;
    }(e, t), Object.getOwnPropertySymbols) for(n = Object.getOwnPropertySymbols(e), i = 0; i < n.length; i++)r = n[i], !(t.indexOf(r) >= 0) && Object.prototype.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
    return a;
}
let tW = new Set([
    "x-api-key",
    "authorization",
    "cookie"
]), tC = (e)=>{
    var t, n;
    let { schema: r, successStatus: i } = e, a = tF(e, [
        "schema",
        "successStatus"
    ]);
    return a.headers ? (t = tO({}, a), n = n = {
        headers: Object.fromEntries(Object.entries(a.headers).map(([e, t])=>[
                e,
                tW.has(e.toLowerCase()) ? "[redacted]" : t
            ]))
    }, Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : (function(e) {
        var t = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
            var n = Object.getOwnPropertySymbols(e);
            t.push.apply(t, n);
        }
        return t;
    })(Object(n)).forEach(function(e) {
        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e));
    }), t) : a;
};
class tU extends Error {
    constructor(e, t, n, r){
        super(`HTTP ${e} - Expected: [${t.join(", ")}] - ${n.method} ${n.url}`), tw(this, "statusCode", void 0), tw(this, "expectedStatus", void 0), tw(this, "context", void 0), tw(this, "response", void 0), this.statusCode = e, this.expectedStatus = t, this.context = n, this.response = r, this.name = "HttpStatusError", console.error(`🚫 HTTP Request Failed: ${n.method} ${n.url}`, "Status", e), n.body && console.error("Request Body:", JSON.stringify(n.body)), n.options && console.error("Request Options:", tC(n.options)), console.error("Response:", {
            headers: r.headers,
            data: r.data
        });
    }
}
class tX extends Error {
    constructor(e, t, n){
        super(`Failed to parse response with schema: ${tV(n)}`), tw(this, "context", void 0), tw(this, "response", void 0), tw(this, "error", void 0), this.context = e, this.response = t, this.error = n, this.name = "HttpSchemaError", console.error(`🚫 HTTP Request Failed Failed to parse response with schema: ${tV(n)}: ${e.method} ${e.url}`), e.options && console.error("Request Options:", tC(e.options)), console.error("Response:", {
            headers: t.headers,
            data: t.data
        });
    }
}
class tB {
    static initializeAdapter(e) {
        tB.adapter = e;
    }
    static initializeStorageAdapter(e) {
        tB.storageAdapter = e;
    }
    static getAdapter() {
        if (!tB.adapter) throw Error("@rexnow/libs-fetch: fetch adapter has not been initialized");
        return tB.adapter;
    }
    setCookie(e) {
        this.cookie = eC(this.cookie, e);
    }
    getCookie(e) {
        return this.cookie[e];
    }
    setHeaders(e) {
        this.headers = eC(this.headers, e);
    }
    get(e, t) {
        return tT(function*() {
            var n;
            null != t || (t = {}), null != (n = t).headers || (n.headers = {}), t.headers = this.buildHeaders(t.headers);
            let r = yield this.executeRequest("GET", e, t), i = {
                url: e,
                method: "GET",
                options: t
            };
            return this.handleResponse(r, i, t);
        }).call(this);
    }
    post(e, t, n) {
        return tT(function*() {
            var r;
            null != n || (n = {}), null != (r = n).headers || (r.headers = {}), n.headers = this.buildHeaders(n.headers);
            let i = yield this.executeRequest("POST", e, t, n), a = {
                url: e,
                method: "POST",
                body: t,
                options: n
            };
            return this.handleResponse(i, a, n);
        }).call(this);
    }
    buildHeaders(e) {
        let t = Object.entries(this.cookie).map(([e, t])=>`${e}=${t}`).join("; ");
        return tO({}, this.headers, t && {
            Cookie: t
        }, e);
    }
    executeRequest(e, t, n, r) {
        return tT(function*() {
            var i, a, o;
            let l = "GET" === e, s = null != (i = l ? n : r) ? i : {}, u = this.getCacheConfig(s), c = null != (a = this.storageAdapter) ? a : tB.storageAdapter;
            if ((null == u ? void 0 : u.cacheKey) && c) {
                let e = yield c.getJson(u.cacheKey);
                if (e) return console.debug("♻️ fetch cache hit", u.cacheKey), {
                    data: e,
                    statusCode: 200,
                    headers: {},
                    fromCache: !0
                };
            }
            let d = l ? void 0 : n, { schema: p, params: f } = s, m = tF(s, [
                "schema",
                "params"
            ]), h = t;
            f && (h = `${t}?${(0, tZ.A)(f)}`), console.debug("⬆️ fetch", h, null != d ? d : "", tC(m));
            let g = null != (o = this.adapter) ? o : tB.getAdapter();
            return l ? g.get(h, m) : g.post(h, d, m);
        }).call(this);
    }
    getCacheConfig(e) {
        return "string" == typeof (null == e ? void 0 : e.cache) ? {
            cacheKey: e.cache,
            ttl: void 0
        } : null == e ? void 0 : e.cache;
    }
    constructor(e = {}){
        var t, n;
        tw(this, "cookie", void 0), tw(this, "headers", void 0), tw(this, "adapter", void 0), tw(this, "storageAdapter", void 0), tw(this, "handleResponse", (e, t, n)=>{
            var r, i;
            if (e.fromCache) return e;
            if ((null == n || null == (i = n.successStatus) ? void 0 : i.length) && !n.successStatus.includes(e.statusCode)) throw new tU(e.statusCode, n.successStatus, t, e);
            if (null == n ? void 0 : n.schema) {
                let r = n.schema.safeParse(e.data);
                if (!r.success) throw new tX(t, e, r.error);
                e.data = r.data;
            }
            let a = e.headers["set-cookie"] || e.headers["Set-Cookie"];
            if (a) {
                let e = a.split(",").reduce((e, t)=>{
                    if (!t) return e;
                    let [n] = t.split(";"), [r, ...i] = n.split("=");
                    return r && i.length > 0 && (e[r.trim()] = i.join("=").trim()), e;
                }, {});
                this.setCookie(e);
            }
            let o = this.getCacheConfig(n), l = null != (r = this.storageAdapter) ? r : tB.storageAdapter;
            return (null == o ? void 0 : o.cacheKey) && l && l.setJson(o.cacheKey, e.data, {
                ttl: o.ttl
            }), e;
        }), this.cookie = null != (t = e.cookie) ? t : {}, this.headers = null != (n = e.headers) ? n : {}, this.adapter = e.adapter, this.storageAdapter = e.storageAdapter;
    }
}
function tY(e) {
    try {
        if (!e) return null;
        return JSON.parse(e);
    } catch (e) {
        return null;
    }
}
tw(tB, "adapter", void 0), tw(tB, "storageAdapter", void 0);
class tG extends Error {
    constructor(){
        super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
    }
}
let tx = "~memo", tz = [];
function tD(e) {
    return null !== e && "object" == typeof e;
}
function tL(e) {
    return e.map((e)=>e.path ? {
            ...e,
            path: e.path.slice()
        } : {
            ...e
        });
}
let tP = new WeakMap(), tJ = [], t$ = {
    alloc (e, n, r) {
        let i = t;
        if (!i) return r;
        t = void 0;
        let a = {
            value: r,
            issues: null
        };
        return i.set(n.value, a), tJ.push(a), r;
    },
    guard (e) {
        var t;
        (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(()=>{
            let t = e._zod.parse, n = (e, n)=>{
                var r, i;
                let a;
                if ("backward" !== n.direction && (r = n, i = e.value, void 0 !== (a = r[tx]?.backEdges) && tD(i) && a.has(i))) throw new tG();
                return t(e, n);
            };
            e._zod.parse = n, e._zod.run === t && (e._zod.run = n);
        });
    },
    attach (e) {
        var n;
        let r, i, a, o = !1;
        (n = e._zod).deferred ?? (n.deferred = []), e._zod.deferred.push(()=>{
            let n = e._zod.parse, l = (s, u)=>{
                let c;
                if (void 0 === r) {
                    let t = function e(t, n, r) {
                        var i, a;
                        let o = tP.get(t);
                        if (void 0 !== o) return 2 * !!o;
                        if (n.has(t)) return 2;
                        n.add(t);
                        let l = 0, s = (t)=>{
                            if (2 !== l && t?._zod) {
                                let i = e(t, n, r);
                                i > l && (l = i);
                            }
                        }, u = (e)=>{
                            e > l && (l = e);
                        }, c = t._zod.def;
                        switch(c.type){
                            case "object":
                                {
                                    let t = ez(c);
                                    u(t ? ((t, i)=>{
                                        let a = 0;
                                        for (let o of Reflect.ownKeys(t)){
                                            let l = Object.getOwnPropertyDescriptor(t, o);
                                            if (i && !l.enumerable) continue;
                                            let s = l.get ? 1 : l.value?._zod ? e(l.value, n, r) : 0;
                                            s > a && (a = s);
                                        }
                                        return a;
                                    })(t, !0) : 1), s(c.catchall);
                                    break;
                                }
                            case "array":
                                s(c.element);
                                break;
                            case "tuple":
                                for (let e of c.items)s(e);
                                s(c.rest);
                                break;
                            case "record":
                            case "map":
                                s(c.keyType), s(c.valueType);
                                break;
                            case "set":
                                s(c.valueType);
                                break;
                            case "union":
                                for (let e of c.options)s(e);
                                break;
                            case "intersection":
                                s(c.left), s(c.right);
                                break;
                            case "optional":
                            case "nullable":
                            case "default":
                            case "prefault":
                            case "catch":
                            case "readonly":
                            case "nonoptional":
                            case "promise":
                            case "success":
                                s(c.innerType);
                                break;
                            case "pipe":
                                s(c.in), s(c.out);
                                break;
                            case "function":
                                s(c.input), s(c.output);
                                break;
                            case "lazy":
                                {
                                    let i = c._cachedInner ?? (r ? t._zod.innerType : void 0);
                                    u(i ? e(i, n, !1) : 1);
                                    break;
                                }
                            case "template_literal":
                            case "string":
                            case "number":
                            case "int":
                            case "boolean":
                            case "bigint":
                            case "symbol":
                            case "undefined":
                            case "null":
                            case "void":
                            case "never":
                            case "any":
                            case "unknown":
                            case "date":
                            case "nan":
                            case "enum":
                            case "literal":
                            case "file":
                            case "transform":
                            case "custom":
                                break;
                            default:
                                for(let e in c){
                                    let t = Object.getOwnPropertyDescriptor(c, e);
                                    if (!t || t.get) continue;
                                    let n = t.value;
                                    if (n && "object" == typeof n) {
                                        if (n._zod) s(n);
                                        else if (Array.isArray(n)) for (let e of n)s(e);
                                    }
                                }
                        }
                        return n.delete(t), i = t, 1 !== (a = l) && tP.set(i, 2 === a), a;
                    }(e, new Set(), !1);
                    if (0 === t) return e._zod.parse = n, e._zod.run === l && (e._zod.run = n), n(s, u);
                    2 === t || o ? r = !0 : o = !0;
                }
                let d = s.value;
                if (!tD(d)) return n(s, u);
                let p = u[tx];
                if (p || (p = {
                    buckets: new WeakMap(),
                    backEdges: void 0
                }, u[tx] = p), i === u) c = a;
                else {
                    var f;
                    let t;
                    (t = (f = p).buckets.get(e)) || (t = new WeakMap(), f.buckets.set(e, t)), c = t, i = u, a = c;
                }
                let m = c.get(d);
                if (m) return s.value = m.value, m.issues ? m.issues.length && s.issues.push(...tL(m.issues)) : (s.memo = !0, p.backEdges ?? (p.backEdges = new WeakSet()), p.backEdges.add(m.value)), s;
                t = c;
                let h = tJ.length, g = n(s, u);
                t = void 0;
                let b = tJ.length > h ? tJ.pop() : void 0;
                return g instanceof Promise ? g.then((e)=>(b && (b.issues = e.issues.length ? tL(e.issues) : tz), e)) : (b && (b.issues = g.issues.length ? tL(g.issues) : tz), g);
            };
            e._zod.parse = l, e._zod.run === n && (e._zod.run = l);
        });
    }
}, tK = /^[cC][0-9a-z]{6,}$/, tj = /^[0-9a-z]+$/, tM = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, tQ = /^[0-9a-vA-V]{20}$/, tH = /^[A-Za-z0-9]{27}$/, tq = /^[a-zA-Z0-9_-]{21}$/, t0 = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, t1 = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, t2 = (e)=>e ? RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, t3 = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, t9 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, t5 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, t4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, t6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, t8 = /^https?$/, t7 = /^\+[1-9]\d{6,14}$/, ne = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))", nt = RegExp(`^${ne}$`);
function nn(e) {
    let t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
    return "number" == typeof e.precision ? -1 === e.precision ? `${t}` : 0 === e.precision ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
let nr = /^[\s\S]{0,}$/, ni = /^-?\d+$/, na = /^-?\d+(?:\.\d+)?$/, no = /^(?:true|false)$/i, nl = /^[^A-Z]*$/, ns = /^[^a-z]*$/, nu = tb("$ZodCheck", (e, t)=>{
    var n;
    e._zod ?? (e._zod = {}), e._zod.def = t, (n = e._zod).onattach ?? (n.onattach = []);
}), nc = (e)=>{
    let t = e.value;
    return null != t && void 0 !== t.length;
}, nd = {
    number: "number",
    bigint: "bigint",
    object: "date"
}, np = tb("$ZodCheckLessThan", (e, t)=>{
    nu.init(e, t);
    let n = nd[typeof t.value];
    e._zod.check = (r)=>{
        (t.inclusive ? r.value <= t.value : r.value < t.value) || r.issues.push({
            origin: nd[typeof r.value] ?? n,
            code: "too_big",
            maximum: "object" == typeof t.value ? t.value.getTime() : t.value,
            input: r.value,
            inclusive: t.inclusive,
            inst: e,
            continue: !t.abort
        });
    };
}), nf = tb("$ZodCheckGreaterThan", (e, t)=>{
    nu.init(e, t);
    let n = nd[typeof t.value];
    e._zod.check = (r)=>{
        (t.inclusive ? r.value >= t.value : r.value > t.value) || r.issues.push({
            origin: nd[typeof r.value] ?? n,
            code: "too_small",
            minimum: "object" == typeof t.value ? t.value.getTime() : t.value,
            input: r.value,
            inclusive: t.inclusive,
            inst: e,
            continue: !t.abort
        });
    };
}), nm = tb("$ZodCheckMultipleOf", (e, t)=>{
    nu.init(e, t), e._zod.check = (n)=>{
        let r, i, a;
        if (typeof n.value != typeof t.value) throw Error("Cannot mix number and bigint in multiple_of check.");
        ("bigint" == typeof n.value ? t.value !== BigInt(0) && n.value % t.value === BigInt(0) : 0 == (i = Math.round(r = n.value / t.value), a = 4 * Number.EPSILON * Math.max(Math.abs(r), 1), Math.abs(r - i) < a ? 0 : r - i)) || n.issues.push({
            origin: typeof n.value,
            code: "not_multiple_of",
            divisor: t.value,
            input: n.value,
            inst: e,
            continue: !t.abort
        });
    };
}), nh = tb("$ZodCheckNumberFormat", (e, t)=>{
    nu.init(e, t), t.format = t.format || "float64";
    let n = t.format?.includes("int"), r = n ? "int" : "number", [i, a] = e9[t.format];
    e._zod.check = (o)=>{
        let l = o.value;
        if (n) {
            if (!Number.isInteger(l)) return void o.issues.push({
                expected: r,
                format: t.format,
                code: "invalid_type",
                continue: !1,
                input: l,
                inst: e
            });
            if (!Number.isSafeInteger(l)) return void (l > 0 ? o.issues.push({
                input: l,
                code: "too_big",
                maximum: Number.MAX_SAFE_INTEGER,
                note: "Integers must be within the safe integer range.",
                inst: e,
                origin: r,
                inclusive: !0,
                continue: !t.abort
            }) : o.issues.push({
                input: l,
                code: "too_small",
                minimum: Number.MIN_SAFE_INTEGER,
                note: "Integers must be within the safe integer range.",
                inst: e,
                origin: r,
                inclusive: !0,
                continue: !t.abort
            }));
        }
        l < i && o.issues.push({
            origin: "number",
            input: l,
            code: "too_small",
            minimum: i,
            inclusive: !0,
            inst: e,
            continue: !t.abort
        }), l > a && o.issues.push({
            origin: "number",
            input: l,
            code: "too_big",
            maximum: a,
            inclusive: !0,
            inst: e,
            continue: !t.abort
        });
    };
}), ng = tb("$ZodCheckMaxLength", (e, t)=>{
    var n;
    nu.init(e, t), (n = e._zod.def).when ?? (n.when = nc), e._zod.check = (n)=>{
        let r = n.value, i = r.length;
        if (("string" == typeof r && i > t.maximum ? to(r) : i) <= t.maximum) return;
        let a = tl(r);
        n.issues.push({
            origin: a,
            code: "too_big",
            maximum: t.maximum,
            inclusive: !0,
            input: r,
            inst: e,
            continue: !t.abort
        });
    };
}), nb = tb("$ZodCheckMinLength", (e, t)=>{
    var n;
    nu.init(e, t), (n = e._zod.def).when ?? (n.when = nc), e._zod.check = (n)=>{
        let r = n.value, i = r.length;
        if (("string" == typeof r && i >= t.minimum && i < 2 * t.minimum ? to(r) : i) >= t.minimum) return;
        let a = tl(r);
        n.issues.push({
            origin: a,
            code: "too_small",
            minimum: t.minimum,
            inclusive: !0,
            input: r,
            inst: e,
            continue: !t.abort
        });
    };
}), ny = tb("$ZodCheckLengthEquals", (e, t)=>{
    var n;
    nu.init(e, t), (n = e._zod.def).when ?? (n.when = nc), e._zod.check = (n)=>{
        let r = n.value, i = r.length, a = "string" == typeof r && i >= t.length && i <= 2 * t.length ? to(r) : i;
        if (a === t.length) return;
        let o = tl(r), l = a > t.length;
        n.issues.push({
            origin: o,
            ...l ? {
                code: "too_big",
                maximum: t.length
            } : {
                code: "too_small",
                minimum: t.length
            },
            inclusive: !0,
            exact: !0,
            input: n.value,
            inst: e,
            continue: !t.abort
        });
    };
}), nv = tb("$ZodCheckStringFormat", (e, t)=>{
    var n, r;
    nu.init(e, t), t.pattern ? (n = e._zod).check ?? (n.check = (n)=>{
        t.pattern.lastIndex = 0, t.pattern.test(n.value) || n.issues.push({
            origin: "string",
            code: "invalid_format",
            format: t.format,
            input: n.value,
            ...t.pattern ? {
                pattern: t.pattern.toString()
            } : {},
            inst: e,
            continue: !t.abort
        });
    }) : (r = e._zod).check ?? (r.check = ()=>{});
}), nE = tb("$ZodCheckRegex", (e, t)=>{
    nv.init(e, t), e._zod.check = (n)=>{
        t.pattern.lastIndex = 0, t.pattern.test(n.value) || n.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "regex",
            input: n.value,
            pattern: t.pattern.toString(),
            inst: e,
            continue: !t.abort
        });
    };
}), nA = tb("$ZodCheckLowerCase", (e, t)=>{
    t.pattern ?? (t.pattern = nl), nv.init(e, t);
}), nS = tb("$ZodCheckUpperCase", (e, t)=>{
    t.pattern ?? (t.pattern = ns), nv.init(e, t);
}), nI = tb("$ZodCheckIncludes", (e, t)=>{
    nu.init(e, t);
    let n = e0(t.includes), r = new RegExp("number" == typeof t.position ? `^.{${t.position},}${n}` : n);
    t.pattern = r, e._zod.check = (n)=>{
        n.value.includes(t.includes, t.position) || n.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "includes",
            includes: t.includes,
            input: n.value,
            inst: e,
            continue: !t.abort
        });
    };
}), n_ = tb("$ZodCheckStartsWith", (e, t)=>{
    nu.init(e, t);
    let n = RegExp(`^${e0(t.prefix)}.*`);
    t.pattern ?? (t.pattern = n), e._zod.check = (n)=>{
        n.value.startsWith(t.prefix) || n.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "starts_with",
            prefix: t.prefix,
            input: n.value,
            inst: e,
            continue: !t.abort
        });
    };
}), nN = tb("$ZodCheckEndsWith", (e, t)=>{
    nu.init(e, t);
    let n = RegExp(`.*${e0(t.suffix)}$`);
    t.pattern ?? (t.pattern = n), e._zod.check = (n)=>{
        n.value.endsWith(t.suffix) || n.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "ends_with",
            suffix: t.suffix,
            input: n.value,
            inst: e,
            continue: !t.abort
        });
    };
}), nk = tb("$ZodCheckOverwrite", (e, t)=>{
    nu.init(e, t), e._zod.check = (e)=>{
        e.value = t.tx(e.value);
    };
});
class nV {
    constructor(e = [], t = {}){
        this.content = [], this.indent = 0, this.args = e, this.closed = t;
    }
    indented(e) {
        this.indent += 1;
        try {
            e(this);
        } finally{
            this.indent -= 1;
        }
    }
    write(e) {
        if ("function" == typeof e) {
            e(this, {
                execution: "sync"
            }), e(this, {
                execution: "async"
            });
            return;
        }
        let t = e.split("\n").filter((e)=>e), n = Math.min(...t.map((e)=>e.length - e.trimStart().length));
        for (let e of t.map((e)=>e.slice(n)).map((e)=>" ".repeat(2 * this.indent) + e))this.content.push(e);
    }
    compile() {
        let e = Function, t = this?.content ?? [
            ""
        ];
        return new e(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {\n${t.join("\n")}\n};`)(...Object.values(this.closed));
    }
}
let nZ = {
    major: 4,
    minor: 6,
    patch: 7
}, nR = tb("$ZodType", (e, t)=>{
    var n;
    e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = nZ;
    let r = e._zod.def.checks, i = e._zod.traits.has("$ZodCheck") ? [
        e,
        ...r ?? []
    ] : r?.length ? [
        ...r
    ] : [];
    for (let t of i)for (let n of t._zod.onattach)n(e);
    if (0 === i.length) (n = e._zod).deferred ?? (n.deferred = []), e._zod.deferred?.push(()=>{
        e._zod.run = e._zod.parse;
    });
    else {
        let t = (t, n, r)=>{
            let i;
            if (t.memo) return t;
            let a = e7(t);
            for (let o of n){
                if (o._zod.def.when) {
                    if (function(e, t = 0) {
                        if (!0 === e.aborted) return !0;
                        for(let n = t; n < e.issues.length; n++)if (e.issues[n]?.continue === !1) return !0;
                        return !1;
                    }(t) || !o._zod.def.when(t)) continue;
                } else if (a) continue;
                let n = t.issues.length, l = o._zod.check(t);
                if (l instanceof Promise && r?.async === !1) throw new ty();
                if (i || l instanceof Promise) i = (i ?? Promise.resolve()).then(async ()=>{
                    await l, t.issues.length !== n && (tr(t.issues, n, e), a || (a = e7(t, n)));
                });
                else {
                    if (t.issues.length === n) continue;
                    tr(t.issues, n, e), a || (a = e7(t, n));
                }
            }
            return i ? i.then(()=>t) : t;
        }, n = (n, r, a)=>{
            if (e7(n)) return n.aborted = !0, n;
            let o = t(r, i, a);
            if (o instanceof Promise) {
                if (!1 === a.async) throw new ty();
                return o.then((t)=>e._zod.parse(t, a));
            }
            return e._zod.parse(o, a);
        };
        e._zod.run = (r, a)=>{
            if (a.skipChecks) return e._zod.parse(r, a);
            if ("backward" === a.direction) {
                let t = e._zod.parse({
                    value: r.value,
                    issues: []
                }, {
                    ...a,
                    skipChecks: !0
                });
                return t instanceof Promise ? t.then((e)=>n(e, r, a)) : n(t, r, a);
            }
            let o = e._zod.parse(r, a);
            if (o instanceof Promise) {
                if (!1 === a.async) throw new ty();
                return o.then((e)=>t(e, i, a));
            }
            return t(o, i, a);
        };
    }
}, {
    get "~standard" () {
        return tc(this, "~standard", nw(this), !1);
    },
    set "~standard" (e){
        tc(this, "~standard", e);
    }
}), nT = (e, t)=>e.issues.length ? {
        issues: e.issues.map((e)=>ti(e, t, tA()))
    } : {
        value: e.value
    };
function nw(e) {
    return {
        validate: (t)=>{
            let n = {
                async: !1
            };
            try {
                let r = e._zod.run({
                    value: t,
                    issues: []
                }, n);
                if (!(r instanceof Promise)) return nT(r, n);
            } catch (e) {}
            return async function(e, t) {
                let n = {
                    async: !0
                };
                return nT(await e._zod.run({
                    value: t,
                    issues: []
                }, n), n);
            }(e, t);
        },
        vendor: "zod",
        version: 1
    };
}
let nO = tb("$ZodString", (e, t)=>{
    nR.init(e, t), e._zod.pattern = t.pattern ?? nr, e._zod.parse = (n, r)=>{
        if (t.coerce) try {
            n.value = String(n.value);
        } catch (e) {}
        return "string" == typeof n.value || n.issues.push({
            expected: "string",
            code: "invalid_type",
            input: n.value,
            inst: e
        }), n;
    };
}), nF = tb("$ZodStringFormat", (e, t)=>{
    nv.init(e, t), nO.init(e, t);
}), nW = tb("$ZodGUID", (e, t)=>{
    t.pattern ?? (t.pattern = t1), nF.init(e, t);
}), nC = tb("$ZodUUID", (e, t)=>{
    if (t.version) {
        let e = {
            v1: 1,
            v2: 2,
            v3: 3,
            v4: 4,
            v5: 5,
            v6: 6,
            v7: 7,
            v8: 8
        }[t.version];
        if (void 0 === e) throw Error(`Invalid UUID version: "${t.version}"`);
        t.pattern ?? (t.pattern = t2(e));
    } else t.pattern ?? (t.pattern = t2());
    nF.init(e, t);
}), nU = tb("$ZodEmail", (e, t)=>{
    t.pattern ?? (t.pattern = t3), nF.init(e, t);
});
function nX(e) {
    try {
        if ("u" > typeof URL && "function" == typeof URL.canParse) return URL.canParse(e);
        return new URL(e), !0;
    } catch  {
        return !1;
    }
}
let nB = /[\t\n\r]/g;
function nY(e) {
    return e.replace(nB, "");
}
let nG = tb("$ZodURL", (e, t)=>{
    nF.init(e, t), e._zod.check = (n)=>{
        try {
            var r, i;
            let a = n.value.trim(), o = "normalize" in t || "hostname" in t || "protocol" in t ? function(e, t) {
                if (!t.normalize && t.protocol?.source === t8.source && !/^https?:\/\//i.test(e)) return 1;
                try {
                    if ("u" > typeof URL) {
                        let t = URL;
                        if ("function" == typeof t.parse) return t.parse(e) ?? 2;
                    }
                    return new URL(e);
                } catch  {
                    return 2;
                }
            }(a, t) : nX(a) || 2;
            if (1 === o) return void n.issues.push({
                code: "invalid_format",
                format: "url",
                note: "Invalid URL format",
                input: n.value,
                inst: e,
                continue: !t.abort
            });
            if (2 === o) return void n.issues.push({
                code: "invalid_format",
                format: "url",
                input: n.value,
                inst: e,
                continue: !t.abort
            });
            if (!0 === o) {
                n.value = nY(a);
                return;
            }
            t.hostname && ((r = t.hostname).lastIndex = 0, !r.test(o.hostname)) && n.issues.push({
                code: "invalid_format",
                format: "url",
                note: "Invalid hostname",
                pattern: t.hostname.source,
                input: n.value,
                inst: e,
                continue: !t.abort
            }), t.protocol && ((i = t.protocol).lastIndex = 0, !i.test(o.protocol.endsWith(":") ? o.protocol.slice(0, -1) : o.protocol)) && n.issues.push({
                code: "invalid_format",
                format: "url",
                note: "Invalid protocol",
                pattern: t.protocol.source,
                input: n.value,
                inst: e,
                continue: !t.abort
            }), n.value = t.normalize ? o.href : nY(a);
            return;
        } catch (r) {
            n.issues.push({
                code: "invalid_format",
                format: "url",
                input: n.value,
                inst: e,
                continue: !t.abort
            });
        }
    };
}), nx = tb("$ZodEmoji", (e, t)=>{
    t.pattern ?? (t.pattern = RegExp("^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$", "u")), nF.init(e, t);
}), nz = tb("$ZodNanoID", (e, t)=>{
    var n;
    if (void 0 !== t.length && (!Number.isInteger(t.length) || t.length < 1)) throw Error(`Invalid nanoid length: ${t.length}`);
    t.pattern ?? (t.pattern = void 0 === t.length ? tq : (n = t.length, RegExp(`^[a-zA-Z0-9_-]{${n}}$`))), nF.init(e, t);
}), nD = tb("$ZodCUID", (e, t)=>{
    t.pattern ?? (t.pattern = tK), nF.init(e, t);
}), nL = tb("$ZodCUID2", (e, t)=>{
    t.pattern ?? (t.pattern = tj), nF.init(e, t);
}), nP = tb("$ZodULID", (e, t)=>{
    t.pattern ?? (t.pattern = tM), nF.init(e, t);
}), nJ = tb("$ZodXID", (e, t)=>{
    t.pattern ?? (t.pattern = tQ), nF.init(e, t);
}), n$ = tb("$ZodKSUID", (e, t)=>{
    t.pattern ?? (t.pattern = tH), nF.init(e, t);
}), nK = tb("$ZodISODateTime", (e, t)=>{
    let n, r, i;
    t.pattern ?? (n = [
        "Z"
    ], t.offset && n.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)"), r = `${nn({
        precision: t.precision,
        seconds: !0
    })}(?:${n.join("|")})`, i = t.local ? `${r}|${nn({
        precision: t.precision
    })}` : r, t.pattern = RegExp(`^${ne}T(?:${i})$`)), nF.init(e, t);
}), nj = tb("$ZodISODate", (e, t)=>{
    t.pattern ?? (t.pattern = nt), nF.init(e, t);
}), nM = tb("$ZodISOTime", (e, t)=>{
    t.pattern ?? (t.pattern = RegExp(`^${nn(t)}$`)), nF.init(e, t);
}), nQ = tb("$ZodISODuration", (e, t)=>{
    t.pattern ?? (t.pattern = t0), nF.init(e, t);
}), nH = tb("$ZodIPv4", (e, t)=>{
    t.pattern ?? (t.pattern = t9), nF.init(e, t);
}), nq = /^[0-9a-fA-F:.]+$/;
function n0(e) {
    return !!nq.test(e) && nX(`http://[${e}]`);
}
let n1 = tb("$ZodIPv6", (e, t)=>{
    t.pattern ?? (t.pattern = t5), nF.init(e, t), e._zod.check = (n)=>{
        n0(n.value) || n.issues.push({
            code: "invalid_format",
            format: "ipv6",
            input: n.value,
            inst: e,
            continue: !t.abort
        });
    };
}), n2 = tb("$ZodCIDRv4", (e, t)=>{
    t.pattern ?? (t.pattern = t4), nF.init(e, t);
}), n3 = tb("$ZodCIDRv6", (e, t)=>{
    t.pattern ?? (t.pattern = t6), nF.init(e, t), e._zod.check = (n)=>{
        !function(e) {
            let t = e.split("/");
            if (2 !== t.length) return !1;
            let [n, r] = t;
            if (!r) return !1;
            let i = Number(r);
            return `${i}` === r && !(i < 0) && !(i > 128) && n0(n);
        }(n.value) && n.issues.push({
            code: "invalid_format",
            format: "cidrv6",
            input: n.value,
            inst: e,
            continue: !t.abort
        });
    };
});
function n9(e) {
    if ("" === e) return !0;
    if (/\s/.test(e) || e.length % 4 != 0) return !1;
    try {
        return atob(e), !0;
    } catch  {
        return !1;
    }
}
let n5 = /^[0-9a-zA-Z+/]*={0,2}$/, n4 = tb("$ZodBase64", (e, t)=>{
    t.pattern ?? (t.pattern = n5), nF.init(e, t), e._zod.check = (n)=>{
        n9(n.value) || n.issues.push({
            code: "invalid_format",
            format: "base64",
            input: n.value,
            inst: e,
            continue: !t.abort
        });
    };
}), n6 = /^[A-Za-z0-9_-]*$/, n8 = tb("$ZodBase64URL", (e, t)=>{
    t.pattern ?? (t.pattern = n6), nF.init(e, t), e._zod.check = (n)=>{
        !function(e) {
            if (!n6.test(e)) return !1;
            let t = e.replace(/[-_]/g, (e)=>"-" === e ? "+" : "/");
            return n9(t.padEnd(4 * Math.ceil(t.length / 4), "="));
        }(n.value) && n.issues.push({
            code: "invalid_format",
            format: "base64url",
            input: n.value,
            inst: e,
            continue: !t.abort
        });
    };
}), n7 = tb("$ZodE164", (e, t)=>{
    t.pattern ?? (t.pattern = t7), nF.init(e, t);
}), re = tb("$ZodJWT", (e, t)=>{
    nF.init(e, t), e._zod.check = (n)=>{
        !function(e, t = null) {
            try {
                let n = e.split(".");
                if (3 !== n.length) return !1;
                let [r] = n;
                if (!r) return !1;
                let i = JSON.parse(atob(r));
                if ("typ" in i && i?.typ !== "JWT" || !i.alg || t && (!("alg" in i) || i.alg !== t)) return !1;
                return !0;
            } catch  {
                return !1;
            }
        }(n.value, t.alg) && n.issues.push({
            code: "invalid_format",
            format: "jwt",
            input: n.value,
            inst: e,
            continue: !t.abort
        });
    };
}), rt = tb("$ZodNumber", (e, t)=>{
    nR.init(e, t), e._zod.pattern = na, e._zod.parse = (n, r)=>{
        if (t.coerce) try {
            n.value = Number(n.value);
        } catch (e) {}
        let i = n.value;
        if ("number" == typeof i && !Number.isNaN(i) && Number.isFinite(i)) return n;
        let a = "number" == typeof i ? Number.isNaN(i) ? "NaN" : Number.isFinite(i) ? void 0 : String(i) : void 0;
        return n.issues.push({
            expected: "number",
            code: "invalid_type",
            input: i,
            inst: e,
            ...a ? {
                received: a
            } : {}
        }), n;
    };
}), rn = tb("$ZodNumberFormat", (e, t)=>{
    nh.init(e, t), rt.init(e, t);
}), rr = tb("$ZodBoolean", (e, t)=>{
    nR.init(e, t), e._zod.pattern = no, e._zod.parse = (n, r)=>{
        if (t.coerce) try {
            n.value = !!n.value;
        } catch (e) {}
        let i = n.value;
        return "boolean" == typeof i || n.issues.push({
            expected: "boolean",
            code: "invalid_type",
            input: i,
            inst: e
        }), n;
    };
}), ri = tb("$ZodUnknown", (e, t)=>{
    nR.init(e, t), e._zod.parse = (e)=>e;
}), ra = tb("$ZodNever", (e, t)=>{
    nR.init(e, t), e._zod.parse = (t, n)=>(t.issues.push({
            expected: "never",
            code: "invalid_type",
            input: t.value,
            inst: e
        }), t);
}), ro = (e)=>Array.isArray(e) ? e.length : -1;
function rl(e, t, n) {
    e.issues.length && t.issues.push(...te(n, e.issues)), t.value[n] = e.value;
}
let rs = tb("$ZodArray", (e, t)=>{
    nR.init(e, t);
    let n = tE.memoizer;
    n?.attach(e), e._zod.parse = (r, i)=>{
        let a = r.value;
        if (!Array.isArray(a)) return r.issues.push({
            expected: "array",
            code: "invalid_type",
            input: a,
            inst: e
        }), r;
        r.value = n ? n.alloc(e, r, Array(a.length), i) : Array(a.length);
        let o = [], l = i?.abortEarly;
        for(let e = 0; e < a.length; e++){
            let n = a[e], s = t.element._zod.run({
                value: n,
                issues: []
            }, i);
            if (s instanceof Promise) o.push(s.then((t)=>rl(t, r, e)));
            else if (rl(s, r, e), l && 0 !== s.issues.length && e7(s)) break;
        }
        return o.length ? Promise.all(o).then(()=>r) : r;
    }, function(e, t) {
        let n = tn(e._zod.def.checks);
        if (!n.length) return;
        let r = Math.min(...n.map((e)=>e[0])), i = e._zod.parse;
        e._zod.parse = (n, a)=>{
            let o = t(n.value);
            if (o > r && !a?.skipChecks && a?.direction !== "backward") {
                for (let [t, r] of tn(e._zod.def.checks))if (o > t && r._zod.def.when(n)) {
                    let t = n.issues.length;
                    return r._zod.check(n), n.issues[t].continue = !1, tr(n.issues, t, e), n;
                }
            }
            return i(n, a);
        };
    }(e, ro);
});
function ru(e, t, n, r, i, a) {
    let o = n in r, l = "optional" === a;
    if (o || !l || "optional" !== i) {
        if (e.issues.length) {
            if (void 0 !== i && l && !o) return;
            t.issues.push(...te(n, e.issues));
        }
        if (!o && void 0 === i) {
            e.issues.length || t.issues.push({
                code: "invalid_type",
                expected: "nonoptional",
                input: void 0,
                path: [
                    n
                ]
            });
            return;
        }
        void 0 === e.value ? (o || "defaulted" === i && !l) && (t.value[n] = void 0) : t.value[n] = e.value;
    }
}
let rc = [];
function rd(e) {
    var t;
    let n = Object.keys(e.shape), r = Object.getOwnPropertySymbols(e.shape), i = r.length ? r : rc, a = i.length ? [
        ...n,
        ...i
    ] : n;
    for (let t of a)if (!e.shape?.[t]?._zod?.traits?.has("$ZodType")) throw Error(`Invalid element at key "${String(t)}": expected a Zod schema`);
    let o = Object.keys(t = e.shape).filter((e)=>void 0 !== t[e]._zod.optin && "optional" === t[e]._zod.optout);
    return {
        ...e,
        allKeys: a,
        symbolKeys: i,
        keySet: new Set(n),
        numKeys: n.length,
        optionalKeys: new Set(o)
    };
}
function rp(e, t, n, r, i, a, o) {
    let l = [], s = i.keySet, u = i.catchall._zod, c = u.def.type, d = u.optin, p = u.optout, f = 0;
    for(let i in t){
        if (o && n.issues.length !== f) {
            if (e7(n, f)) break;
            f = n.issues.length;
        }
        if (s.has(i)) continue;
        if ("__proto__" === i) {
            "never" === c && l.push(i);
            continue;
        }
        if ("never" === c) {
            l.push(i);
            continue;
        }
        let a = u.run({
            value: t[i],
            issues: []
        }, r);
        a instanceof Promise ? e.push(a.then((e)=>ru(e, n, i, t, d, p))) : ru(a, n, i, t, d, p);
    }
    return (l.length && n.issues.push({
        code: "unrecognized_keys",
        keys: l,
        input: t,
        inst: a,
        continue: !0
    }), e.length) ? Promise.all(e).then(()=>n) : n;
}
let rf = tb("$ZodObject", (e, t)=>{
    let n;
    nR.init(e, t);
    let r = Object.getOwnPropertyDescriptor(t, "shape"), i = r?.get ? r.get.raw : t.shape ?? {};
    if (i) {
        let e = ()=>{
            let n = {
                ...i
            };
            return Object.defineProperty(t, "shape", {
                value: n
            }), e.raw = n, n;
        };
        e.raw = i, Object.defineProperty(t, "shape", {
            get: e
        });
    }
    let a = new eY(()=>rd(t));
    tm(e, "propValues", (e)=>{
        let t = e.def.shape, n = {};
        for(let e in t){
            let r = t[e]._zod;
            if (r.values) {
                for (let t of (Object.prototype.hasOwnProperty.call(n, e) || ex(n, e, new Set()), r.values))n[e].add(t);
                void 0 !== r.optin && n[e].add(void 0);
            }
        }
        return n;
    });
    let o = t.catchall, l = tE.memoizer;
    l?.attach(e), e._zod.parse = (t, r)=>{
        n ?? (n = a.value);
        let i = t.value;
        if (!ej(i)) return t.issues.push({
            expected: "object",
            code: "invalid_type",
            input: i,
            inst: e
        }), t;
        t.value = l ? l.alloc(e, t, {}, r) : {};
        let s = [], u = n.shape, c = r?.abortEarly, d = t.issues.length;
        for (let e of n.allKeys){
            if (c && t.issues.length !== d) {
                if (e7(t, d)) break;
                d = t.issues.length;
            }
            if ("__proto__" === e) continue;
            let n = u[e], a = n._zod.optin, o = n._zod.optout, l = n._zod.run({
                value: i[e],
                issues: []
            }, r);
            l instanceof Promise ? s.push(l.then((n)=>ru(n, t, e, i, a, o))) : ru(l, t, e, i, a, o);
        }
        return o ? rp(s, i, t, r, a.value, e, !0 === c) : s.length ? Promise.all(s).then(()=>t) : t;
    };
}), rm = tb("$ZodObjectJIT", (e, t)=>{
    let n, r;
    rf.init(e, t);
    let i = e._zod.parse, a = new eY(()=>rd(t)), o = tE.memoizer, l = !tE.jitless, s = l && eM.value, u = t.catchall;
    e._zod.parse = (c, d)=>{
        r ?? (r = a.value);
        let p = c.value;
        return ej(p) ? l && s && d?.async === !1 && !0 !== d.jitless ? (n || (n = ((t)=>{
            let n = a.value, r = n.symbolKeys, i = new nV([
                "payload",
                "ctx"
            ], {
                shape: t,
                inst: e,
                memo: o,
                syms: r
            }), l = (e)=>`shape[${e}]._zod.run({ value: input[${e}], issues: [] }, ctx)`, s = (e, t)=>`
          let ${e}_ab = false;
          for (let i = 0; i < ${e}.issues.length; i++) {
            const iss = ${e}.issues[i];
            iss.path = iss.path ? [${t}, ...iss.path] : [${t}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${e}_ab = true;
          }
          if (${e}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
            i.write("const input = payload.value;");
            let u = Object.create(null), c = 0;
            for (let e of n.allKeys)u[e] = `key_${c++}`;
            for (let e of (i.write(o ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};"), n.allKeys)){
                if ("__proto__" === e) continue;
                let n = u[e], a = "symbol" == typeof e ? `syms[${r.indexOf(e)}]` : JSON.stringify(e), o = `${a} in input`, c = t[e], d = c?._zod?.optin, p = void 0 !== d, f = c?._zod?.optout === "optional";
                if (i.write(`const ${n} = ${l(a)};`), p && f) {
                    let e = "optional" === d ? `${n}_present` : `${n}.value !== undefined || ${n}_present`;
                    i.write(`
        const ${n}_present = ${o};
        if (!${n}.issues.length || ${n}_present) {
          if (${n}.issues.length) {${s(n, a)}
          }

          if (${e}) {
            newResult[${a}] = ${n}.value;
          }
        }

      `);
                } else p ? (i.write(`
        if (${n}.issues.length) {${s(n, a)}
        }
      `), "defaulted" === d ? i.write(`newResult[${a}] = ${n}.value;`) : i.write(`
        if (${n}.value !== undefined || ${o}) {
          newResult[${a}] = ${n}.value;
        }
      `)) : i.write(`
        const ${n}_present = ${o};
        if (${n}.issues.length) {${s(n, a)}
        }
        if (!${n}_present && !${n}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${a}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${n}_present) {
          newResult[${a}] = ${n}.value;
        }

      `);
            }
            return i.write("payload.value = newResult;"), i.write("return payload;"), i.compile();
        })(t.shape)), c = n(c, d), u) ? rp([], p, c, d, r, e, d?.abortEarly === !0) : c : i(c, d) : (c.issues.push({
            expected: "object",
            code: "invalid_type",
            input: p,
            inst: e
        }), c);
    };
});
function rh(e, t, n, r) {
    for (let n of e)if (0 === n.issues.length) return t.value = n.value, t;
    let i = e.filter((e)=>!e7(e));
    return 1 === i.length ? (t.value = i[0].value, i[0]) : (t.issues.push({
        code: "invalid_union",
        input: t.value,
        inst: n,
        errors: e.map((e)=>e.issues.map((e)=>ti(e, r, tA())))
    }), t);
}
let rg = tb("$ZodUnion", (e, t)=>{
    nR.init(e, t), tm(e, "optin", (e)=>e.def.options.some((e)=>"defaulted" === e._zod.optin) ? "defaulted" : e.def.options.some((e)=>void 0 !== e._zod.optin) ? "optional" : void 0), tm(e, "optout", (e)=>e.def.options.some((e)=>"optional" === e._zod.optout) ? "optional" : void 0), tm(e, "values", (e)=>{
        if (e.def.options.every((e)=>e._zod.values)) return new Set(e.def.options.flatMap((e)=>Array.from(e._zod.values)));
    }), tm(e, "pattern", (e)=>{
        if (e.def.options.every((e)=>e._zod.pattern)) {
            let t = e.def.options.map((e)=>e._zod.pattern);
            return RegExp(`^(${t.map((e)=>eG(e.source)).join("|")})$`);
        }
    });
    let n = 1 === t.options.length ? t.options[0]._zod.run : null;
    e._zod.parse = (r, i)=>{
        if (n) return n(r, i);
        let a = !1, o = [];
        for (let e of t.options){
            let t = e._zod.run({
                value: r.value,
                issues: []
            }, i);
            if (t instanceof Promise) o.push(t), a = !0;
            else {
                if (0 === t.issues.length) return t;
                o.push(t);
            }
        }
        return a ? Promise.all(o).then((t)=>rh(t, r, e, i)) : rh(o, r, e, i);
    };
}), rb = tb("$ZodIntersection", (e, t)=>{
    nR.init(e, t), e._zod.parse = (e, n)=>{
        let r = e.value, i = t.left._zod.run({
            value: r,
            issues: []
        }, n), a = t.right._zod.run({
            value: r,
            issues: []
        }, n);
        return i instanceof Promise || a instanceof Promise ? Promise.all([
            i,
            a
        ]).then(([t, n])=>ry(e, t, n)) : ry(e, i, a);
    };
});
function ry(e, t, n) {
    let r, i = new Map(), a = new Map(), o = (e, t)=>{
        let n;
        if ("unrecognized_keys" !== e.code || e.path?.length) if ("invalid_key" !== e.code || "record" !== e.origin || e.path?.length !== 1) return !1;
        else {
            let t = String(e.path[0]);
            a.has(t) || a.set(t, e), n = [
                t
            ];
        }
        else r ?? (r = e), n = e.keys;
        for (let e of n)i.has(e) || i.set(e, {}), i.get(e)[t] = !0;
        return !0;
    };
    for (let n of t.issues)o(n, "l") || e.issues.push(n);
    for (let t of n.issues)o(t, "r") || e.issues.push(t);
    let l = [
        ...i
    ].filter(([, e])=>e.l && e.r).map(([e])=>e);
    if (l.length) {
        let t = r ? l.filter((e)=>r.keys.includes(e)) : [];
        for (let n of (t.length && e.issues.push({
            ...r,
            keys: t
        }), l))!t.includes(n) && a.has(n) && e.issues.push(a.get(n));
    }
    let s = function e(t, n) {
        if (t === n || t instanceof Date && n instanceof Date && +t == +n) return {
            valid: !0,
            data: t
        };
        if (eQ(t) && eQ(n)) {
            let r = Object.keys(n), i = Object.keys(t).filter((e)=>-1 !== r.indexOf(e)), a = {
                ...t,
                ...n
            };
            for (let r of (Object.prototype.hasOwnProperty.call(a, "__proto__") && delete a.__proto__, i)){
                if ("__proto__" === r) continue;
                let i = e(t[r], n[r]);
                if (!i.valid) return {
                    valid: !1,
                    mergeErrorPath: [
                        r,
                        ...i.mergeErrorPath
                    ]
                };
                a[r] = i.data;
            }
            return {
                valid: !0,
                data: a
            };
        }
        if (Array.isArray(t) && Array.isArray(n)) {
            if (t.length !== n.length) return {
                valid: !1,
                mergeErrorPath: []
            };
            let r = [];
            for(let i = 0; i < t.length; i++){
                let a = e(t[i], n[i]);
                if (!a.valid) return {
                    valid: !1,
                    mergeErrorPath: [
                        i,
                        ...a.mergeErrorPath
                    ]
                };
                r.push(a.data);
            }
            return {
                valid: !0,
                data: r
            };
        }
        return {
            valid: !1,
            mergeErrorPath: []
        };
    }(t.value, n.value);
    if (!s.valid) {
        if (e7(e)) return e;
        throw Error(`Unmergable intersection. Error path: ${JSON.stringify(s.mergeErrorPath)}`);
    }
    return e.value = s.data, e;
}
let rv = tb("$ZodRecord", (e, t)=>{
    nR.init(e, t);
    let n = tE.memoizer;
    n?.attach(e), e._zod.parse = (r, i)=>{
        let a = r.value;
        if (!eQ(a)) return r.issues.push({
            expected: "record",
            code: "invalid_type",
            input: a,
            inst: e
        }), r;
        let o = [], l = t.keyType._zod.values;
        if (l && !t.partial) {
            let s;
            r.value = n ? n.alloc(e, r, {}, i) : {};
            let u = new Set();
            for (let n of l)if ("string" == typeof n || "number" == typeof n || "symbol" == typeof n) {
                if (u.add("number" == typeof n ? n.toString() : n), "__proto__" === n) continue;
                let l = t.keyType._zod.run({
                    value: n,
                    issues: []
                }, i);
                if (l instanceof Promise) throw Error("Async schemas not supported in object keys currently");
                if (l.issues.length) {
                    r.issues.push({
                        code: "invalid_key",
                        origin: "record",
                        issues: l.issues.map((e)=>ti(e, i, tA())),
                        input: n,
                        path: [
                            n
                        ],
                        inst: e
                    });
                    continue;
                }
                let s = l.value;
                if ("__proto__" === s) continue;
                let c = t.valueType._zod.run({
                    value: a[n],
                    issues: []
                }, i);
                c instanceof Promise ? o.push(c.then((e)=>{
                    e.issues.length && r.issues.push(...te(n, e.issues)), r.value[s] = e.value;
                })) : (c.issues.length && r.issues.push(...te(n, c.issues)), r.value[s] = c.value);
            }
            for(let e in a)if (!u.has(e)) if ("loose" === t.mode) {
                if ("__proto__" === e) continue;
                r.value[e] = a[e];
            } else (s = s ?? []).push(e);
            s && s.length > 0 && r.issues.push({
                code: "unrecognized_keys",
                input: a,
                inst: e,
                keys: s,
                continue: !0
            });
        } else {
            let s;
            for (let u of (r.value = n ? n.alloc(e, r, {}, i) : {}, Reflect.ownKeys(a))){
                if ("__proto__" === u || !Object.prototype.propertyIsEnumerable.call(a, u)) continue;
                let n = t.keyType._zod.run({
                    value: u,
                    issues: []
                }, i);
                if (n instanceof Promise) throw Error("Async schemas not supported in object keys currently");
                if ("string" == typeof u && na.test(u) && n.issues.length) {
                    let e = t.keyType._zod.run({
                        value: Number(u),
                        issues: []
                    }, i);
                    if (e instanceof Promise) throw Error("Async schemas not supported in object keys currently");
                    0 === e.issues.length && (n = e);
                }
                if (n.issues.length) {
                    "loose" === t.mode ? r.value[u] = a[u] : l ? (s = s ?? []).push(u) : r.issues.push({
                        code: "invalid_key",
                        origin: "record",
                        issues: n.issues.map((e)=>ti(e, i, tA())),
                        input: u,
                        path: [
                            u
                        ],
                        inst: e
                    });
                    continue;
                }
                let c = n.value;
                if ("__proto__" === c) continue;
                let d = t.valueType._zod.run({
                    value: a[u],
                    issues: []
                }, i);
                d instanceof Promise ? o.push(d.then((e)=>{
                    e.issues.length && r.issues.push(...te(u, e.issues)), r.value[c] = e.value;
                })) : (d.issues.length && r.issues.push(...te(u, d.issues)), r.value[c] = d.value);
            }
            s && s.length > 0 && r.issues.push({
                code: "unrecognized_keys",
                input: a,
                inst: e,
                keys: s,
                continue: !0
            });
        }
        return o.length ? Promise.all(o).then(()=>r) : r;
    };
}), rE = tb("$ZodEnum", (e, t)=>{
    nR.init(e, t);
    let n = eU(t.entries), r = new Set(n);
    e._zod.values = r, tm(e, "pattern", (e)=>{
        let t = eU(e.def.entries).filter((e)=>eq.has(typeof e));
        return new RegExp(t.length ? `^(${t.map((e)=>e0(e.toString())).join("|")})$` : "^[^\\s\\S]$");
    }), e._zod.parse = (t, i)=>{
        let a = t.value;
        return r.has(a) || t.issues.push({
            code: "invalid_value",
            values: n,
            input: a,
            inst: e
        }), t;
    };
}), rA = tb("$ZodTransform", (e, t)=>{
    nR.init(e, t), e._zod.optin = "optional", tE.memoizer?.guard(e), e._zod.parse = (n, r)=>{
        if ("backward" === r.direction) throw new tv(e.constructor.name);
        let i = t.transform(n.value, n);
        if (r.async) return (i instanceof Promise ? i : Promise.resolve(i)).then((e)=>(n.value = e, n));
        if (i instanceof Promise) throw new ty();
        return n.value = i, n;
    };
});
function rS(e, t) {
    return e.value = t.issues.length ? void 0 : t.value, e;
}
let rI = tb("$ZodOptional", (e, t)=>{
    nR.init(e, t), tm(e, "optin", (e)=>"defaulted" === e.def.innerType._zod.optin ? "defaulted" : "optional"), e._zod.optout = "optional", tm(e, "values", (e)=>{
        let t = e.def.innerType._zod.values;
        return t ? new Set([
            ...t,
            void 0
        ]) : void 0;
    }), tm(e, "pattern", (e)=>{
        let t = e.def.innerType._zod.pattern;
        return t ? RegExp(`^(${eG(t.source)})?$`) : void 0;
    }), e._zod.parse = (e, n)=>{
        if (void 0 === e.value) {
            if ("defaulted" !== t.innerType._zod.optin) return e;
            let r = t.innerType._zod.run({
                value: e.value,
                issues: []
            }, n);
            return r instanceof Promise ? r.then((t)=>rS(e, t)) : rS(e, r);
        }
        return t.innerType._zod.run(e, n);
    };
}), r_ = tb("$ZodExactOptional", (e, t)=>{
    rI.init(e, t), tm(e, "values", (e)=>e.def.innerType._zod.values), tm(e, "pattern", (e)=>e.def.innerType._zod.pattern), e._zod.parse = (e, n)=>t.innerType._zod.run(e, n);
}), rN = tb("$ZodNullable", (e, t)=>{
    nR.init(e, t), tm(e, "optin", (e)=>e.def.innerType._zod.optin), tm(e, "optout", (e)=>e.def.innerType._zod.optout), tm(e, "pattern", (e)=>{
        let t = e.def.innerType._zod.pattern;
        return t ? RegExp(`^(${eG(t.source)}|null)$`) : void 0;
    }), tm(e, "values", (e)=>e.def.innerType._zod.values ? new Set([
            ...e.def.innerType._zod.values,
            null
        ]) : void 0), e._zod.parse = (e, n)=>null === e.value ? e : t.innerType._zod.run(e, n);
}), rk = tb("$ZodDefault", (e, t)=>{
    nR.init(e, t), e._zod.optin = "defaulted", tm(e, "values", (e)=>e.def.innerType._zod.values), e._zod.parse = (e, n)=>{
        if ("backward" === n.direction) return t.innerType._zod.run(e, n);
        if (void 0 === e.value) return e.value = t.defaultValue, e;
        let r = t.innerType._zod.run(e, n);
        return r instanceof Promise ? r.then((e)=>rV(e, t)) : rV(r, t);
    };
});
function rV(e, t) {
    return void 0 === e.value && (e.value = t.defaultValue), e;
}
let rZ = tb("$ZodPrefault", (e, t)=>{
    nR.init(e, t), e._zod.optin = "defaulted", tm(e, "values", (e)=>e.def.innerType._zod.values), e._zod.parse = (e, n)=>("backward" === n.direction || void 0 === e.value && (e.value = t.defaultValue), t.innerType._zod.run(e, n));
}), rR = tb("$ZodNonOptional", (e, t)=>{
    nR.init(e, t), tm(e, "values", (e)=>{
        let t = e.def.innerType._zod.values;
        return t ? new Set([
            ...t
        ].filter((e)=>void 0 !== e)) : void 0;
    }), e._zod.parse = (n, r)=>{
        let i = t.innerType._zod.run(n, r);
        return i instanceof Promise ? i.then((t)=>rT(t, e)) : rT(i, e);
    };
});
function rT(e, t) {
    return e.issues.length || void 0 !== e.value || e.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: e.value,
        inst: t
    }), e;
}
function rw(e, t, n, r) {
    return t.issues.length ? e.value = n.catchValue({
        ...t,
        value: e.value,
        error: {
            issues: t.issues.map((e)=>ti(e, r, tA()))
        },
        input: e.value
    }) : (e.value = t.value, t.memo && (e.memo = !0)), e;
}
let rO = tb("$ZodCatch", (e, t)=>{
    nR.init(e, t), tm(e, "optin", (e)=>"defaulted" === e.def.innerType._zod.optin ? "defaulted" : "optional"), tm(e, "optout", (e)=>e.def.innerType._zod.optout), tm(e, "values", (e)=>e.def.innerType._zod.values), e._zod.parse = (e, n)=>{
        if ("backward" === n.direction) return t.innerType._zod.run(e, n);
        let r = t.innerType._zod.run({
            value: e.value,
            issues: []
        }, n);
        return r instanceof Promise ? r.then((r)=>rw(e, r, t, n)) : rw(e, r, t, n);
    };
}), rF = tb("$ZodPipe", (e, t)=>{
    nR.init(e, t), tm(e, "values", (e)=>e.def.in._zod.values), tm(e, "optin", (e)=>e.def.in._zod.optin), tm(e, "optout", (e)=>e.def.out._zod.optout), tm(e, "propValues", (e)=>e.def.in._zod.propValues), e._zod.parse = (e, n)=>{
        if ("backward" === n.direction) {
            let r = t.out._zod.run(e, n);
            return r instanceof Promise ? r.then((e)=>rW(e, t.in, n)) : rW(r, t.in, n);
        }
        let r = t.in._zod.run(e, n);
        return r instanceof Promise ? r.then((e)=>rW(e, t.out, n)) : rW(r, t.out, n);
    };
});
function rW(e, t, n) {
    return e.issues.some((e)=>"unrecognized_keys" !== e.code) ? (e.aborted = !0, e) : t._zod.run({
        value: e.value,
        issues: e.issues
    }, n);
}
let rC = tb("$ZodReadonly", (e, t)=>{
    nR.init(e, t), tm(e, "propValues", (e)=>e.def.innerType._zod.propValues), tm(e, "values", (e)=>e.def.innerType._zod.values), tm(e, "optin", (e)=>e.def.innerType?._zod?.optin), tm(e, "optout", (e)=>e.def.innerType?._zod?.optout), e._zod.parse = (e, n)=>{
        if ("backward" === n.direction) return t.innerType._zod.run(e, n);
        let r = t.innerType._zod.run(e, n);
        return r instanceof Promise ? r.then(rU) : rU(r);
    };
});
function rU(e) {
    return e.memo || (e.value = Object.freeze(e.value)), e;
}
let rX = tb("$ZodCustom", (e, t)=>{
    nu.init(e, t), nR.init(e, t), e._zod.parse = (e, t)=>e, e._zod.check = (n)=>{
        let r = n.value, i = t.fn(r);
        if (i instanceof Promise) return i.then((t)=>rB(t, n, r, e));
        rB(i, n, r, e);
    };
});
function rB(e, t, n, r) {
    if (!e) {
        let e = {
            code: "custom",
            input: n,
            inst: r,
            path: [
                ...r._zod.def.path ?? []
            ],
            continue: !r._zod.def.abort
        };
        r._zod.def.params && (e.params = r._zod.def.params), t.issues.push(tu(e));
    }
}
(er = globalThis).__zod_globalRegistry ?? (er.__zod_globalRegistry = new class e {
    constructor(){
        this._map = new WeakMap(), this._idmap = new Map();
    }
    add(e, ...t) {
        let n = t[0];
        return this._map.set(e, n), n && "object" == typeof n && "id" in n && this._idmap.set(n.id, e), this;
    }
    clear() {
        return this._map = new WeakMap(), this._idmap = new Map(), this;
    }
    remove(e) {
        let t = this._map.get(e);
        return t && "object" == typeof t && "id" in t && this._idmap.delete(t.id), this._map.delete(e), this;
    }
    get(e) {
        let t = e._zod.parent;
        if (t) {
            let n = {
                ...this.get(t) ?? {}
            };
            delete n.id;
            let r = {
                ...n,
                ...this._map.get(e)
            };
            return Object.keys(r).length ? r : void 0;
        }
        return this._map.get(e);
    }
    has(e) {
        return this._map.has(e);
    }
}());
let rY = globalThis.__zod_globalRegistry;
function rG(e) {
    return e.checks && (e.checks = [
        ...e.checks
    ]), e;
}
function rx(e, t) {
    return new np({
        check: "less_than",
        ...e2(t),
        value: e,
        inclusive: !1
    });
}
function rz(e, t) {
    return new np({
        check: "less_than",
        ...e2(t),
        value: e,
        inclusive: !0
    });
}
function rD(e, t) {
    return new nf({
        check: "greater_than",
        ...e2(t),
        value: e,
        inclusive: !1
    });
}
function rL(e, t) {
    return new nf({
        check: "greater_than",
        ...e2(t),
        value: e,
        inclusive: !0
    });
}
function rP(e, t) {
    return new nm({
        check: "multiple_of",
        ...e2(t),
        value: e
    });
}
function rJ(e, t) {
    return new ng({
        check: "max_length",
        ...e2(t),
        maximum: e
    });
}
function r$(e, t) {
    return new nb({
        check: "min_length",
        ...e2(t),
        minimum: e
    });
}
function rK(e, t) {
    return new ny({
        check: "length_equals",
        ...e2(t),
        length: e
    });
}
function rj(e) {
    return new nk({
        check: "overwrite",
        tx: e
    });
}
function rM(e, ...t) {
    for (let n of t)for (let t of Reflect.ownKeys(n))Object.prototype.propertyIsEnumerable.call(n, t) && ex(e, t, n[t]);
    return e;
}
function rQ(e) {
    let t = e?.target ?? "draft-2020-12";
    return "draft-4" === t && (t = "draft-04"), "draft-7" === t && (t = "draft-07"), {
        processors: e.processors ?? {},
        metadataRegistry: e?.metadata ?? rY,
        target: t,
        unrepresentable: e?.unrepresentable ?? "throw",
        override: e?.override ?? (()=>{}),
        io: e?.io ?? "output",
        counter: 0,
        seen: new Map(),
        sharedDefsExtractedFor: void 0,
        sharedEmitDoneFor: void 0,
        cycles: e?.cycles ?? "ref",
        reused: e?.reused ?? "inline",
        intersections: [],
        deferred: [],
        external: e?.external ?? void 0
    };
}
function rH(e, t, n, r, i) {
    let a = "function" == typeof t.unrepresentable ? t.unrepresentable({
        zodSchema: e,
        path: r.path,
        message: i
    }) : t.unrepresentable;
    if ("any" === a) return !1;
    if (void 0 === a || "throw" === a) throw Error(i);
    return Object.assign(n, a), !0;
}
function rq(e, t, n = {
    path: [],
    schemaPath: []
}) {
    var r;
    let i = e._zod.def, a = t.seen.get(e);
    if (a) return a.count++, n.schemaPath.includes(e) && (a.cycle = n.path), a.schema;
    let o = {
        schema: {},
        count: 1,
        cycle: void 0,
        path: n.path
    };
    t.seen.set(e, o), t.sharedDefsExtractedFor = void 0, t.sharedEmitDoneFor = void 0;
    let l = e._zod.toJSONSchema?.();
    if (l) o.schema = l;
    else {
        let r = {
            ...n,
            schemaPath: [
                ...n.schemaPath,
                e
            ],
            path: n.path
        };
        if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, o.schema, r);
        else {
            let n = o.schema, a = t.processors[i.type];
            if (!a) throw Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);
            a(e, t, n, r);
        }
        let a = e._zod.parent;
        a && (o.ref || (o.ref = a), rq(a, t, r), t.seen.get(a).isParent = !0);
    }
    let s = t.metadataRegistry.get(e);
    return s && rM(o.schema, s), "input" === t.io && function e(t, n) {
        let r = n ?? {
            seen: new Set()
        };
        if (r.seen.has(t)) return !1;
        r.seen.add(t);
        let i = t._zod.def;
        if ("transform" === i.type) return !0;
        if ("array" === i.type) return e(i.element, r);
        if ("set" === i.type) return e(i.valueType, r);
        if ("lazy" === i.type) return e(i.getter(), r);
        if ("promise" === i.type || "optional" === i.type || "nonoptional" === i.type || "nullable" === i.type || "readonly" === i.type || "default" === i.type || "prefault" === i.type || "catch" === i.type) return e(i.innerType, r);
        if ("intersection" === i.type) return e(i.left, r) || e(i.right, r);
        if ("record" === i.type || "map" === i.type) return e(i.keyType, r) || e(i.valueType, r);
        if ("pipe" === i.type) return !!t._zod.traits.has("$ZodCodec") || e(i.in, r) || e(i.out, r);
        if ("object" === i.type) {
            for(let t in i.shape)if (e(i.shape[t], r)) return !0;
            return !1;
        }
        if ("union" === i.type) {
            for (let t of i.options)if (e(t, r)) return !0;
            return !1;
        }
        if ("tuple" === i.type) {
            for (let t of i.items)if (e(t, r)) return !0;
            if (i.rest && e(i.rest, r)) return !0;
        }
        return !1;
    }(e) && (delete o.schema.examples, delete o.schema.default), "input" === t.io && "_prefault" in o.schema && ((r = o.schema).default ?? (r.default = o.schema._prefault)), delete o.schema._prefault, t.seen.get(e).schema;
}
function r0(e) {
    return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function r1(e, t) {
    let n = e.seen.get(t);
    if (!n) throw Error("Unprocessed schema. This is a bug in Zod.");
    if (e.external && e.sharedDefsExtractedFor === e.external) return;
    let r = new Map();
    for (let t of e.seen.entries()){
        let n = e.metadataRegistry.get(t[0])?.id;
        if (n) {
            let e = r.get(n);
            if (e && e !== t[0]) throw Error(`Duplicate schema id "${n}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
            r.set(n, t[0]);
        }
    }
    let i = (t)=>{
        if (t[1].schema.$ref) return;
        let r = t[1], { ref: i, defId: a } = ((t)=>{
            let r = "draft-2020-12" === e.target ? "$defs" : "definitions";
            if (e.external) {
                let n = e.external.registry.get(t[0])?.id, i = e.external.uri ?? ((e)=>e);
                if (n) return {
                    ref: i(n)
                };
                let a = t[1].defId ?? t[1].schema.id ?? `schema${e.counter++}`;
                return t[1].defId = a, {
                    defId: a,
                    ref: `${i("__shared")}#/${r}/${r0(a)}`
                };
            }
            let i = `#/${r}/`;
            if (t[1] === n && !t[1].schema.id) return {
                ref: "#"
            };
            let a = t[1].schema.id ?? `__schema${e.counter++}`;
            return {
                defId: a,
                ref: i + r0(a)
            };
        })(t);
        r.def = {
            ...r.schema
        }, a && (r.defId = a);
        let o = r.schema;
        for(let e in o)delete o[e];
        o.$ref = i;
    };
    if ("throw" === e.cycles) for (let t of e.seen.entries()){
        let e = t[1];
        if (e.cycle) throw Error(`Cycle detected: #/${e.cycle?.join("/")}/<root>\n\nSet the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
    }
    for (let n of e.seen.entries()){
        let r = n[1];
        if (t === n[0]) {
            i(n);
            continue;
        }
        if (e.external) {
            let r = e.external.registry.get(n[0])?.id;
            if (t !== n[0] && r) {
                i(n);
                continue;
            }
        }
        if (e.metadataRegistry.get(n[0])?.id || r.cycle) {
            i(n);
            continue;
        }
        r.count > 1 && "ref" === e.reused && i(n);
    }
    e.external && (e.sharedDefsExtractedFor = e.external);
}
let r2 = new Set([
    "type",
    "properties",
    "required",
    "additionalProperties"
]), r3 = [
    "oneOf",
    "anyOf"
];
function r9(e) {
    let t = e.additionalProperties;
    return void 0 === t || !1 === t || "object" != typeof t || null === t ? null : Object.keys(t).length ? t : null;
}
function r5(e) {
    let t = [];
    for (let n of e){
        if ("object" != typeof n || "object" !== n.type) return null;
        for(let e in n)if (!r2.has(e)) return null;
        t.push(n);
    }
    let n = {}, r = new Set();
    for (let e of t){
        for(let r in e.properties){
            if (Object.prototype.hasOwnProperty.call(n, r)) continue;
            let e = [];
            for (let n of t){
                let t = n.properties?.[r] ?? r9(n);
                null != t && (e.some((e)=>JSON.stringify(e) === JSON.stringify(t)) || e.push(t));
            }
            ex(n, r, 1 === e.length ? e[0] : r5(e) ?? {
                allOf: e
            });
        }
        for (let t of e.required ?? [])r.add(t);
    }
    let i = {
        type: "object",
        properties: n
    };
    if (r.size && (i.required = [
        ...r
    ]), t.every((e)=>!1 === e.additionalProperties)) i.additionalProperties = !1;
    else {
        let e = [];
        for (let n of t){
            let t = r9(n);
            t && !e.some((e)=>JSON.stringify(e) === JSON.stringify(t)) && e.push(t);
        }
        1 === e.length ? i.additionalProperties = e[0] : e.length > 1 && (i.additionalProperties = {
            allOf: e
        });
    }
    return i;
}
function r4(e, t) {
    let n = e.seen.get(t);
    if (!n) throw Error("Unprocessed schema. This is a bug in Zod.");
    let r = (t)=>{
        let n = e.seen.get(t);
        if (null === n.ref) return;
        let i = n.def ?? n.schema, a = {
            ...i
        }, o = n.ref;
        if (n.ref = null, o) {
            r(o);
            let n = e.seen.get(o), l = n.schema;
            if (l.$ref && ("draft-07" === e.target || "draft-04" === e.target || "openapi-3.0" === e.target) ? (i.allOf = i.allOf ?? [], i.allOf.push(l)) : rM(i, l), rM(i, a), t._zod.parent === o) for(let e in i)"$ref" !== e && "allOf" !== e && (e in a || delete i[e]);
            if (l.$ref && n.def) for(let e in i)"$ref" !== e && "allOf" !== e && e in n.def && JSON.stringify(i[e]) === JSON.stringify(n.def[e]) && delete i[e];
        }
        let l = t._zod.parent;
        if (l && l !== o) {
            r(l);
            let t = e.seen.get(l);
            if (t?.schema.$ref && (i.$ref = t.schema.$ref, t.def)) for(let e in i)"$ref" !== e && "allOf" !== e && e in t.def && JSON.stringify(i[e]) === JSON.stringify(t.def[e]) && delete i[e];
        }
        e.override({
            zodSchema: t,
            jsonSchema: i,
            path: n.path ?? []
        });
    };
    if (!e.external || e.sharedEmitDoneFor !== e.external) {
        for (let t of [
            ...e.seen.entries()
        ].reverse())r(t[0]);
        if ("openapi-3.0" !== e.target) for (let t of e.seen.entries())!function e(t) {
            let n = t.anyOf;
            if (!Array.isArray(n) || 0 === n.length || void 0 !== t.type) return;
            let r = [];
            for (let t of n){
                if (!t || "object" != typeof t) return;
                e(t);
                let n = Object.keys(t);
                if (1 !== n.length || "type" !== n[0]) return;
                let i = t.type;
                for (let e of Array.isArray(i) ? i : [
                    i
                ]){
                    if ("string" != typeof e) return;
                    r.includes(e) || r.push(e);
                }
            }
            delete t.anyOf, t.type = 1 === r.length ? r[0] : r;
        }(t[1].def ?? t[1].schema);
        for (let t of e.deferred)t();
        if (e.intersections.length) {
            let t = new Map();
            for (let n of e.seen.values())for (let e of [
                n.schema,
                n.def
            ]){
                let n = e?.allOf;
                if (!Array.isArray(n)) continue;
                let r = t.get(n);
                r ? r.push(e) : t.set(n, [
                    e
                ]);
            }
            for (let n of e.intersections)for (let e of t.get(n) ?? [])!function(e) {
                let t = e.allOf;
                if (!Array.isArray(t) || t.length < 2) return;
                for (let t of r2)if (t in e) return;
                let n = t.filter((e)=>r3.some((t)=>Array.isArray(e[t]))), r = null;
                if (n.length) {
                    let e = n[0], i = r3.find((t)=>Array.isArray(e[t]));
                    if (1 !== Object.keys(e).length) return;
                    let a = t.filter((t)=>t !== e), o = e[i].map((e)=>r5([
                            ...a,
                            e
                        ]));
                    if (o.some((e)=>!e)) return;
                    r = {
                        [i]: o
                    };
                } else r = r5(t);
                r && (delete e.allOf, rM(e, r));
            }(e);
        }
    }
    let i = {};
    if ("draft-2020-12" === e.target ? i.$schema = "https://json-schema.org/draft/2020-12/schema" : "draft-07" === e.target ? i.$schema = "http://json-schema.org/draft-07/schema#" : "draft-04" === e.target ? i.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri) {
        let n = e.external.registry.get(t)?.id;
        if (!n) throw Error("Schema is missing an `id` property");
        i.$id = e.external.uri(n);
    }
    rM(i, n.defId ? n.schema : n.def ?? n.schema);
    let a = e.metadataRegistry.get(t)?.id;
    void 0 !== a && i.id === a && delete i.id;
    let o = e.external?.defs ?? {};
    if (!e.external || e.sharedEmitDoneFor !== e.external) for (let t of e.seen.entries()){
        let e = t[1];
        e.def && e.defId && (e.def.id === e.defId && delete e.def.id, ex(o, e.defId, e.def));
    }
    e.external && (e.sharedEmitDoneFor = e.external), e.external || Object.keys(o).length > 0 && ("draft-2020-12" === e.target ? i.$defs = o : i.definitions = o);
    try {
        let n = JSON.parse(JSON.stringify(i));
        return Object.defineProperty(n, "~standard", {
            value: {
                ...t["~standard"],
                jsonSchema: {
                    input: r6(t, "input", e.processors),
                    output: r6(t, "output", e.processors)
                }
            },
            enumerable: !1,
            writable: !1
        }), n;
    } catch (e) {
        throw Error("Error converting schema to JSON.");
    }
}
let r6 = (e, t, n = {})=>(r)=>{
        let { libraryOptions: i, target: a } = r ?? {}, o = rQ({
            ...i ?? {},
            target: a,
            io: t,
            processors: n
        });
        return rq(e, o), r1(o, e), r4(o, e);
    }, r8 = (e, t, n)=>{
    (void 0 === e[t] || n > e[t]) && (e[t] = n);
}, r7 = (e, t, n)=>{
    (void 0 === e[t] || n < e[t]) && (e[t] = n);
}, ie = (e, t)=>{
    r8(e, "minimum", t), r7(e, "maximum", t);
}, it = (e, t)=>{
    e.multipleOf ?? (e.multipleOf = []), e.multipleOf.includes(t) || e.multipleOf.push(t);
}, ir = (e, t)=>{
    e.patterns ?? (e.patterns = new Set()), e.patterns.add(t);
}, ii = (e, t)=>{
    e.mime = e.mime ? e.mime.filter((e)=>t.includes(e)) : [
        ...t
    ];
}, ia = (e, t)=>{
    e.format = t, t.includes("int") && (e.isInt = !0);
}, io = (e, t)=>r8(e, "minimum", t.minimum), il = (e, t)=>r7(e, "maximum", t.maximum), is = (e)=>(t, n)=>{
        ia(t, n.format);
        let [r, i] = e[n.format];
        r8(t, "minimum", r), r7(t, "maximum", i);
    }, iu = {
    greater_than: (e, t)=>r8(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
    less_than: (e, t)=>r7(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
    multiple_of: (e, t)=>it(e, t.value),
    number_format: is(e9),
    bigint_format: is(e5),
    min_length: io,
    max_length: il,
    length_equals: (e, t)=>ie(e, t.length),
    min_size: io,
    max_size: il,
    size_equals: (e, t)=>ie(e, t.size),
    string_format: (e, t)=>{
        ia(e, t.format), t.pattern && ir(e, t.pattern), ("base64" === t.format || "base64url" === t.format) && (e.contentEncoding = t.format), (t.local || -1 === t.precision) && (e.laxFormat = !0);
    },
    mime_type: (e, t)=>ii(e, t.mime)
};
function ic(e) {
    let t = {}, n = e._zod.def;
    for (let r of e._zod.traits.has("$ZodCheck") ? [
        e,
        ...n.checks ?? []
    ] : n.checks ?? [])iu[r._zod.def.check]?.(t, r._zod.def);
    let r = e._zod.bag;
    for (let e of (void 0 !== r.minimum && r8(t, "minimum", r.minimum), void 0 !== r.exclusiveMinimum && r8(t, "exclusiveMinimum", r.exclusiveMinimum), void 0 !== r.maximum && r7(t, "maximum", r.maximum), void 0 !== r.exclusiveMaximum && r7(t, "exclusiveMaximum", r.exclusiveMaximum), void 0 !== r.multipleOf && it(t, r.multipleOf), void 0 !== r.format && (t.format ?? (t.format = r.format), r.format.includes("int") && (t.isInt = !0)), r.mime && ii(t, r.mime), r.patterns ?? []))ir(t, e);
    return t;
}
let id = {
    guid: "uuid",
    url: "uri",
    datetime: "date-time",
    json_string: "json-string",
    regex: ""
}, ip = new Map([
    [
        n5,
        /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/
    ],
    [
        n6,
        /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/
    ]
]), im = (e)=>ip.get(e) ?? e;
function ih(e) {
    let t = e._zod.def;
    return "pipe" === t.type && t.in._zod.traits.has("$ZodTransform") ? ih(t.out) : "catch" === t.type ? ih(t.innerType) : e._zod.optin;
}
let ig = new WeakMap(), ib = Symbol();
function iy(e, t, n, r, i) {
    let a = !1, o = JSON.stringify(e, (e, t)=>"bigint" != typeof t ? t : (a = !0, null));
    return a ? (rH(t, n, r, i, "BigInt defaults cannot be represented in JSON Schema"), ib) : JSON.parse(o);
}
let iv = (e, t, n, r)=>{
    let i = e._zod.def;
    rq(i.innerType, t, r), t.seen.get(e).ref = i.innerType;
};
function iE(e, t) {
    return {
        callee: t?.callee ?? e,
        Err: t?.Err
    };
}
let iA = (e)=>{
    let t = (n, r, i, a)=>{
        let o = i ? {
            ...i,
            async: !1
        } : {
            async: !1
        }, l = n._zod.run({
            value: r,
            issues: []
        }, o);
        if (l instanceof Promise) throw new ty();
        if (l.issues.length) {
            let n = new (a?.Err ?? e)(l.issues.map((e)=>ti(e, o, tA())));
            throw eK(n, a?.callee ?? t), n;
        }
        return l.value;
    };
    return t;
}, iS = (e)=>{
    let t = async (n, r, i, a)=>{
        let o = i ? {
            ...i,
            async: !0
        } : {
            async: !0
        }, l = n._zod.run({
            value: r,
            issues: []
        }, o);
        if (l instanceof Promise && (l = await l), l.issues.length) {
            let n = new (a?.Err ?? e)(l.issues.map((e)=>ti(e, o, tA())));
            throw eK(n, a?.callee ?? t), n;
        }
        return l.value;
    };
    return t;
}, iI = (e)=>(t, n, r)=>{
        let i = r ? {
            ...r,
            async: !1
        } : {
            async: !1
        }, a = t._zod.run({
            value: n,
            issues: []
        }, i);
        if (a instanceof Promise) throw new ty();
        return a.issues.length ? i_(e, a.issues, i) : {
            success: !0,
            data: a.value
        };
    };
function i_(e, t, n) {
    let r;
    return {
        success: !1,
        get error () {
            return r || (r = new e(t.map((e)=>ti(e, n, tA()))), t = void 0, n = void 0), r;
        },
        set error (e){
            r = e, t = void 0, n = void 0;
        }
    };
}
let iN = (e)=>async (t, n, r)=>{
        let i = r ? {
            ...r,
            async: !0
        } : {
            async: !0
        }, a = t._zod.run({
            value: n,
            issues: []
        }, i);
        return a instanceof Promise && (a = await a), a.issues.length ? i_(e, a.issues, i) : {
            success: !0,
            data: a.value
        };
    }, ik = Symbol.for("zod.compile.invalid"), iV = Symbol.for("zod.compile.fallback"), iZ = new WeakSet([
    Object.prototype,
    Error.prototype
]);
function iR(e, t, n) {
    Object.defineProperty(e, t, {
        configurable: !0,
        enumerable: !1,
        get () {
            let e = n(this);
            return Object.defineProperty(this, t, {
                value: e,
                configurable: !0,
                writable: !0
            }), e;
        },
        set (e) {
            Object.defineProperty(this, t, {
                value: e,
                configurable: !0,
                writable: !0
            });
        }
    });
}
let iT = tb("ZodError", (e, t)=>{
    tk.init(e, t), e.name = "ZodError";
    let n = Object.getPrototypeOf(e);
    iZ.has(n) || (iZ.add(n), iR(n, "format", (e)=>(t)=>(function(e, t = (e)=>e.message) {
                let n = {
                    _errors: []
                }, r = (e, i = [])=>{
                    for (let a of e.issues)if ("invalid_union" === a.code && a.errors.length) a.errors.map((e)=>r({
                            issues: e
                        }, [
                            ...i,
                            ...a.path
                        ]));
                    else if ("invalid_key" === a.code) r({
                        issues: a.issues
                    }, [
                        ...i,
                        ...a.path
                    ]);
                    else if ("invalid_element" === a.code) r({
                        issues: a.issues
                    }, [
                        ...i,
                        ...a.path
                    ]);
                    else {
                        let e = [
                            ...i,
                            ...a.path
                        ];
                        if (0 === e.length) n._errors.push(t(a));
                        else {
                            let r = n, i = 0;
                            for(; i < e.length;){
                                let n = e[i], o = i === e.length - 1;
                                if ("_errors" === n) {
                                    o && r._errors.push(t(a)), i++;
                                    continue;
                                }
                                Object.prototype.hasOwnProperty.call(r, n) || Object.defineProperty(r, n, {
                                    value: {
                                        _errors: []
                                    },
                                    enumerable: !0,
                                    writable: !0,
                                    configurable: !0
                                });
                                let l = r[n];
                                o && l._errors.push(t(a)), r = l, i++;
                            }
                        }
                    }
                };
                return r(e), n;
            })(e, t)), iR(n, "flatten", (e)=>(t)=>(function(e, t = (e)=>e.message) {
                let n = {}, r = [];
                for (let o of e.issues)if (o.path.length > 0) {
                    var i, a;
                    (i = o.path[0], a = ()=>[], !Object.prototype.hasOwnProperty.call(n, i) && ("__proto__" === i ? Object.defineProperty(n, i, {
                        value: a(),
                        writable: !0,
                        enumerable: !0,
                        configurable: !0
                    }) : n[i] = a()), n[i]).push(t(o));
                } else r.push(t(o));
                return {
                    formErrors: r,
                    fieldErrors: n
                };
            })(e, t)), iR(n, "addIssue", (e)=>(t)=>{
            e.issues.push(t), e.message = JSON.stringify(e.issues, eB, 2);
        }), iR(n, "addIssues", (e)=>(t)=>{
            e.issues.push(...t), e.message = JSON.stringify(e.issues, eB, 2);
        }), Object.defineProperty(n, "isEmpty", {
        configurable: !0,
        enumerable: !1,
        get () {
            return 0 === this.issues.length;
        }
    }));
}, void 0, {
    Parent: Error
}), iw = iA(iT), iO = iS(iT), iF = iI(iT), iW = iN(iT), iC = (a = iA(iT), o = (e, t, n, r)=>a(e, t, n ? {
        ...n,
        direction: "backward"
    } : {
        direction: "backward"
    }, iE(o, r))), iU = (l = iA(iT), s = (e, t, n, r)=>l(e, t, n, iE(s, r))), iX = (u = iS(iT), c = async (e, t, n, r)=>{
    let i = n ? {
        ...n,
        direction: "backward"
    } : {
        direction: "backward"
    };
    return await u(e, t, i, iE(c, r));
}), iB = (d = iS(iT), p = async (e, t, n, r)=>await d(e, t, n, iE(p, r))), iY = (e, t, n)=>{
    let r = n ? {
        ...n,
        direction: "backward"
    } : {
        direction: "backward"
    };
    return iI(iT)(e, t, r);
}, iG = (e, t, n)=>iI(iT)(e, t, n), ix = async (e, t, n)=>{
    let r = n ? {
        ...n,
        direction: "backward"
    } : {
        direction: "backward"
    };
    return iN(iT)(e, t, r);
}, iz = async (e, t, n)=>iN(iT)(e, t, n);
function iD() {
    tE.memoizer || tA({
        memoizer: t$
    });
}
let iL = tb("ZodType", (e, t)=>(tE.localeError || tA({
        localeError: (()=>{
            let e = {
                string: {
                    unit: "characters",
                    verb: "to have"
                },
                file: {
                    unit: "bytes",
                    verb: "to have"
                },
                array: {
                    unit: "items",
                    verb: "to have"
                },
                set: {
                    unit: "items",
                    verb: "to have"
                },
                map: {
                    unit: "entries",
                    verb: "to have"
                }
            }, t = {
                regex: "input",
                email: "email address",
                url: "URL",
                emoji: "emoji",
                uuid: "UUID",
                uuidv4: "UUIDv4",
                uuidv6: "UUIDv6",
                nanoid: "nanoid",
                guid: "GUID",
                cuid: "cuid",
                cuid2: "cuid2",
                ulid: "ULID",
                xid: "XID",
                ksuid: "KSUID",
                datetime: "ISO datetime",
                date: "ISO date",
                time: "ISO time",
                duration: "ISO duration",
                ipv4: "IPv4 address",
                ipv6: "IPv6 address",
                mac: "MAC address",
                cidrv4: "IPv4 range",
                cidrv6: "IPv6 range",
                base64: "base64-encoded string",
                base64url: "base64url-encoded string",
                json_string: "JSON string",
                e164: "E.164 number",
                currency_code: "currency code",
                credit_card: "credit card number",
                iban: "IBAN",
                jwt: "JWT",
                template_literal: "input"
            }, n = {
                nan: "NaN"
            };
            function r(e, t) {
                return "number" !== e || "number" != typeof t || Number.isFinite(t) ? n[e] ?? e : String(t);
            }
            return (n)=>{
                switch(n.code){
                    case "invalid_type":
                        {
                            let e = r(n.expected), t = r(ts(n.input), n.input);
                            return `Invalid input: expected ${e}, received ${t}`;
                        }
                    case "invalid_value":
                        if (1 === n.values.length) return `Invalid input: expected ${e3(n.values[0])}`;
                        return `Invalid option: expected one of ${eX(n.values, "|")}`;
                    case "too_big":
                        {
                            let t = n.exact ? "exactly " : n.inclusive ? "<=" : "<", r = e[n.origin] ?? null;
                            if (r) return `Too big: expected ${n.origin ?? "value"} to have ${t}${n.maximum.toString()} ${r.unit ?? "elements"}`;
                            return `Too big: expected ${n.origin ?? "value"} to be ${t}${n.maximum.toString()}`;
                        }
                    case "too_small":
                        {
                            let t = n.exact ? "exactly " : n.inclusive ? ">=" : ">", r = e[n.origin] ?? null;
                            if (r) return `Too small: expected ${n.origin} to have ${t}${n.minimum.toString()} ${r.unit}`;
                            return `Too small: expected ${n.origin} to be ${t}${n.minimum.toString()}`;
                        }
                    case "invalid_format":
                        if ("starts_with" === n.format) return `Invalid string: must start with "${n.prefix}"`;
                        if ("ends_with" === n.format) return `Invalid string: must end with "${n.suffix}"`;
                        if ("includes" === n.format) return `Invalid string: must include "${n.includes}"`;
                        if ("regex" === n.format) return `Invalid string: must match pattern ${n.pattern}`;
                        return `Invalid ${t[n.format] ?? n.format}`;
                    case "not_multiple_of":
                        return `Invalid number: must be a multiple of ${n.divisor}`;
                    case "unrecognized_keys":
                        return `Unrecognized key${n.keys.length > 1 ? "s" : ""}: ${eX(n.keys, ", ")}`;
                    case "invalid_key":
                        return `Invalid key in ${n.origin}`;
                    case "invalid_union":
                        if (n.options && Array.isArray(n.options) && n.options.length > 0) {
                            let e = n.options.map((e)=>`'${e}'`).join(" | ");
                            return `Invalid discriminator value. Expected ${e}`;
                        }
                        if (!1 === n.inclusive) return "Invalid input: more than one option matched";
                        return "Invalid input";
                    case "invalid_element":
                        return `Invalid value in ${n.origin}`;
                    default:
                        return "Invalid input";
                }
            };
        })()
    }), nR.init(e, t), e.def = t, e.type = t.type, e), {
    check (...e) {
        let t = this.def;
        return this.clone(e$(t, {
            checks: [
                ...t.checks ?? [],
                ...e.map((e)=>"function" == typeof e ? {
                        _zod: {
                            check: e,
                            def: {
                                check: "custom"
                            },
                            onattach: []
                        }
                    } : e)
            ]
        }), {
            parent: !0
        });
    },
    with (...e) {
        return this.check(...e);
    },
    clone (e, t) {
        return e1(this, e, t);
    },
    brand () {
        return this;
    },
    register (e, t) {
        return e.add(this, t), this;
    },
    refine (e, t) {
        return this.check(function(e, t = {}) {
            return new az({
                type: "custom",
                check: "custom",
                fn: e,
                ...e2(t)
            });
        }(e, t));
    },
    superRefine (e, t) {
        return this.check(function(e, t) {
            var n;
            let r, i;
            return n = (t)=>(t.addIssue = (e)=>{
                    "string" == typeof e ? t.issues.push(tu(e, t.value, r._zod.def)) : (e.fatal && (e.continue = !1), e.code ?? (e.code = "custom"), "input" in e || (e.input = t.value), e.inst ?? (e.inst = r), e.continue ?? (e.continue = !r._zod.def.abort), t.issues.push(tu(e)));
                }, e(t.value, t)), (i = new nu({
                check: "custom",
                ...e2(t)
            }))._zod.check = n, r = i;
        }(e, t));
    },
    overwrite (e) {
        return this.check(rj(e));
    },
    optional () {
        return aw(this);
    },
    exactOptional () {
        var e;
        return e = this, new aO({
            type: "optional",
            innerType: e
        });
    },
    nullable () {
        return aW(this);
    },
    nullish () {
        return aw(aW(this));
    },
    nonoptional (e) {
        var t;
        return t = this, new aX({
            type: "nonoptional",
            innerType: t,
            ...e2(e)
        });
    },
    array () {
        return ay(this);
    },
    or (e) {
        return aI([
            this,
            e
        ]);
    },
    and (e) {
        var t;
        return t = this, new a_({
            type: "intersection",
            left: t,
            right: e
        });
    },
    transform (e) {
        return aG(this, new aR({
            type: "transform",
            transform: e
        }));
    },
    default (e) {
        var t, n;
        return t = this, n = e, new aC({
            type: "default",
            innerType: t,
            get defaultValue () {
                return "function" == typeof n ? n() : eH(n);
            }
        });
    },
    prefault (e) {
        var t, n;
        return t = this, n = e, new aU({
            type: "prefault",
            innerType: t,
            get defaultValue () {
                return "function" == typeof n ? n() : eH(n);
            }
        });
    },
    catch (e) {
        return function(e, t) {
            let n;
            return new aB({
                type: "catch",
                innerType: e,
                catchValue: "function" == typeof t ? t : ((n = ()=>t)["~constantCatch"] = !0, n)
            });
        }(this, e);
    },
    pipe (e) {
        return aG(this, e);
    },
    readonly () {
        var e;
        return e = this, new ax({
            type: "readonly",
            innerType: e
        });
    },
    describe (e) {
        let t = this.clone();
        return rY.add(t, {
            description: e
        }), t;
    },
    meta (...e) {
        if (0 === e.length) return rY.get(this);
        let t = this.clone();
        return rY.add(t, e[0]), t;
    },
    isOptional () {
        return this.safeParse(void 0).success;
    },
    isNullable () {
        return this.safeParse(null).success;
    },
    apply (e, ...t) {
        return 0 === t.length ? e(this) : e(this, ...t);
    },
    get "~standard" () {
        return tc(this, "~standard", {
            ...nw(this),
            jsonSchema: {
                input: r6(this, "input"),
                output: r6(this, "output")
            }
        }, !1);
    },
    set "~standard" (e){
        tc(this, "~standard", e);
    },
    parse: function e(t, n) {
        return iw(this, t, n, {
            callee: e
        });
    },
    parseAsync: async function e(t, n) {
        return await iO(this, t, n, {
            callee: e
        });
    },
    safeParse (e, t) {
        return iF(this, e, t);
    },
    async safeParseAsync (e, t) {
        return iW(this, e, t);
    },
    get spa () {
        return this?.safeParseAsync;
    },
    set spa (e){
        tc(this, "spa", e);
    },
    validate (e, t) {
        let n = this._zod.bag.validator;
        if (void 0 !== n) {
            if (n(e) !== ik) return !0;
            if (!0 === n.definite && void 0 === t) return !1;
        }
        return function(e, t, n) {
            let r, i = n ? {
                ...n,
                async: !1,
                abortEarly: !0
            } : {
                async: !1,
                abortEarly: !0
            }, a = e._zod.bag.fallbackRun;
            if (a ? (i[iV] = !0, r = a({
                value: t,
                issues: []
            }, i)) : r = e._zod.run({
                value: t,
                issues: []
            }, i), r instanceof Promise) throw new ty();
            return 0 === r.issues.length;
        }(this, e, t);
    },
    validateAsync (e, t) {
        return (async (e, t, n)=>{
            let r = n ? {
                ...n,
                async: !0,
                abortEarly: !0
            } : {
                async: !0,
                abortEarly: !0
            }, i = e._zod.run({
                value: t,
                issues: []
            }, r);
            return i instanceof Promise && (i = await i), 0 === i.issues.length;
        })(this, e, t);
    },
    encode: function e(t, n) {
        return iC(this, t, n, {
            callee: e
        });
    },
    decode: function e(t, n) {
        return iU(this, t, n, {
            callee: e
        });
    },
    encodeAsync: async function e(t, n) {
        return await iX(this, t, n, {
            callee: e
        });
    },
    decodeAsync: async function e(t, n) {
        return await iB(this, t, n, {
            callee: e
        });
    },
    safeEncode (e, t) {
        return iY(this, e, t);
    },
    safeDecode (e, t) {
        return iG(this, e, t);
    },
    async safeEncodeAsync (e, t) {
        return ix(this, e, t);
    },
    async safeDecodeAsync (e, t) {
        return iz(this, e, t);
    },
    toJSONSchema (e) {
        return ((e, t = {})=>(n)=>{
                let r = rQ({
                    ...n,
                    processors: t
                });
                return rq(e, r), r1(r, e), r4(r, e);
            })(this, {})(e);
    },
    get description () {
        return rY.get(this)?.description;
    },
    get _def () {
        return this._zod.def;
    }
}), iP = tb("_ZodString", (e, t)=>{
    nO.init(e, t), iL.init(e, t), e._zod.processJSONSchema = (t, n, r)=>((e, t, n)=>{
            n.type = "string";
            let { minimum: r, maximum: i, format: a, patterns: o, contentEncoding: l, laxFormat: s } = ic(e);
            if ("number" == typeof r && (n.minLength = r), "number" == typeof i && (n.maxLength = i), a && (n.format = id[a] ?? a, "" === n.format && delete n.format, ("time" === a || s) && delete n.format), l && (n.contentEncoding = l), o && o.size > 0) {
                let e = [
                    ...o
                ].map(im);
                1 === e.length ? n.pattern = e[0].source : e.length > 1 && (n.allOf = [
                    ...e.map((e)=>({
                            ..."draft-07" === t.target || "draft-04" === t.target || "openapi-3.0" === t.target ? {
                                type: "string"
                            } : {},
                            pattern: e.source
                        }))
                ]);
            }
        })(e, t, n);
}, td({
    format: (e)=>ic(e).format ?? null,
    minLength: (e)=>ic(e).minimum ?? null,
    maxLength: (e)=>ic(e).maximum ?? null
}, {
    regex (...e) {
        return this.check(function(e, t) {
            return new nE({
                check: "string_format",
                format: "regex",
                ...e2(t),
                pattern: e
            });
        }(...e));
    },
    includes (...e) {
        return this.check(function(e, t) {
            return new nI({
                check: "string_format",
                format: "includes",
                ...e2(t),
                includes: e
            });
        }(...e));
    },
    startsWith (...e) {
        return this.check(function(e, t) {
            return new n_({
                check: "string_format",
                format: "starts_with",
                ...e2(t),
                prefix: e
            });
        }(...e));
    },
    endsWith (...e) {
        return this.check(function(e, t) {
            return new nN({
                check: "string_format",
                format: "ends_with",
                ...e2(t),
                suffix: e
            });
        }(...e));
    },
    min (...e) {
        return this.check(r$(...e));
    },
    max (...e) {
        return this.check(rJ(...e));
    },
    length (...e) {
        return this.check(rK(...e));
    },
    nonempty (...e) {
        return this.check(r$(1, ...e));
    },
    lowercase (e) {
        return this.check(new nA({
            check: "string_format",
            format: "lowercase",
            ...e2(e)
        }));
    },
    uppercase (e) {
        return this.check(new nS({
            check: "string_format",
            format: "uppercase",
            ...e2(e)
        }));
    },
    trim () {
        return this.check(rj((e)=>e.trim()));
    },
    normalize (...e) {
        return this.check(function(e) {
            return rj((t)=>t.normalize(e));
        }(...e));
    },
    toLowerCase () {
        return this.check(rj((e)=>e.toLowerCase()));
    },
    toUpperCase () {
        return this.check(rj((e)=>e.toUpperCase()));
    },
    slugify () {
        return this.check(rj((e)=>e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "")));
    }
})), iJ = tb("ZodString", (e, t)=>{
    nO.init(e, t), iP.init(e, t);
}, {
    email (e) {
        return this.check(new iq({
            type: "string",
            format: "email",
            check: "string_format",
            abort: !1,
            ...e2(e)
        }));
    },
    url (e) {
        return this.check(new i2({
            type: "string",
            format: "url",
            check: "string_format",
            abort: !1,
            ...e2(e)
        }));
    },
    jwt (e) {
        return this.check(new al({
            type: "string",
            format: "jwt",
            check: "string_format",
            abort: !1,
            ...e2(e)
        }));
    },
    emoji (e) {
        return this.check(new i3({
            type: "string",
            format: "emoji",
            check: "string_format",
            abort: !1,
            ...e2(e)
        }));
    },
    guid (e) {
        return this.check(new i0({
            type: "string",
            format: "guid",
            check: "string_format",
            abort: !1,
            ...e2(e)
        }));
    },
    uuid (e) {
        return this.check(new i1({
            type: "string",
            format: "uuid",
            check: "string_format",
            abort: !1,
            ...e2(e)
        }));
    },
    uuidv4 (e) {
        return this.check(new i1({
            type: "string",
            format: "uuid",
            check: "string_format",
            abort: !1,
            version: "v4",
            ...e2(e)
        }));
    },
    uuidv6 (e) {
        return this.check(new i1({
            type: "string",
            format: "uuid",
            check: "string_format",
            abort: !1,
            version: "v6",
            ...e2(e)
        }));
    },
    uuidv7 (e) {
        return this.check(new i1({
            type: "string",
            format: "uuid",
            check: "string_format",
            abort: !1,
            version: "v7",
            ...e2(e)
        }));
    },
    nanoid (e) {
        return this.check(new i9({
            type: "string",
            format: "nanoid",
            check: "string_format",
            abort: !1,
            ...e2(e)
        }));
    },
    cuid (e) {
        return this.check(new i5({
            type: "string",
            format: "cuid",
            check: "string_format",
            abort: !1,
            ...e2(e)
        }));
    },
    cuid2 (e) {
        return this.check(new i4({
            type: "string",
            format: "cuid2",
            check: "string_format",
            abort: !1,
            ...e2(e)
        }));
    },
    ulid (e) {
        return this.check(new i6({
            type: "string",
            format: "ulid",
            check: "string_format",
            abort: !1,
            ...e2(e)
        }));
    },
    base64 (e) {
        return this.check(new ai({
            type: "string",
            format: "base64",
            check: "string_format",
            abort: !1,
            ...e2(e)
        }));
    },
    base64url (e) {
        return this.check(new aa({
            type: "string",
            format: "base64url",
            check: "string_format",
            abort: !1,
            ...e2(e)
        }));
    },
    xid (e) {
        return this.check(new i8({
            type: "string",
            format: "xid",
            check: "string_format",
            abort: !1,
            ...e2(e)
        }));
    },
    ksuid (e) {
        return this.check(new i7({
            type: "string",
            format: "ksuid",
            check: "string_format",
            abort: !1,
            ...e2(e)
        }));
    },
    ipv4 (e) {
        return this.check(new ae({
            type: "string",
            format: "ipv4",
            check: "string_format",
            abort: !1,
            ...e2(e)
        }));
    },
    ipv6 (e) {
        return this.check(new at({
            type: "string",
            format: "ipv6",
            check: "string_format",
            abort: !1,
            ...e2(e)
        }));
    },
    cidrv4 (e) {
        return this.check(new an({
            type: "string",
            format: "cidrv4",
            check: "string_format",
            abort: !1,
            ...e2(e)
        }));
    },
    cidrv6 (e) {
        return this.check(new ar({
            type: "string",
            format: "cidrv6",
            check: "string_format",
            abort: !1,
            ...e2(e)
        }));
    },
    e164 (e) {
        return this.check(new ao({
            type: "string",
            format: "e164",
            check: "string_format",
            abort: !1,
            ...e2(e)
        }));
    },
    datetime (e) {
        return this.check(new ij({
            type: "string",
            format: "datetime",
            check: "string_format",
            offset: !1,
            local: !1,
            precision: null,
            ...e2(e)
        }));
    },
    date (e) {
        return this.check(new iM({
            type: "string",
            format: "date",
            check: "string_format",
            ...e2(e)
        }));
    },
    time (e) {
        return this.check(new iQ({
            type: "string",
            format: "time",
            check: "string_format",
            precision: null,
            ...e2(e)
        }));
    },
    duration (e) {
        return this.check(new iH({
            type: "string",
            format: "duration",
            check: "string_format",
            ...e2(e)
        }));
    }
});
function i$(e) {
    return new iJ(rG({
        type: "string",
        ...e2(e)
    }));
}
let iK = tb("ZodStringFormat", (e, t)=>{
    nF.init(e, t), iP.init(e, t);
}), ij = tb("ZodISODateTime", (e, t)=>{
    nK.init(e, t), iK.init(e, t);
}), iM = tb("ZodISODate", (e, t)=>{
    nj.init(e, t), iK.init(e, t);
}), iQ = tb("ZodISOTime", (e, t)=>{
    nM.init(e, t), iK.init(e, t);
}), iH = tb("ZodISODuration", (e, t)=>{
    nQ.init(e, t), iK.init(e, t);
}), iq = tb("ZodEmail", (e, t)=>{
    nU.init(e, t), iK.init(e, t);
}), i0 = tb("ZodGUID", (e, t)=>{
    nW.init(e, t), iK.init(e, t);
}), i1 = tb("ZodUUID", (e, t)=>{
    nC.init(e, t), iK.init(e, t);
}), i2 = tb("ZodURL", (e, t)=>{
    nG.init(e, t), iK.init(e, t);
}), i3 = tb("ZodEmoji", (e, t)=>{
    nx.init(e, t), iK.init(e, t);
}), i9 = tb("ZodNanoID", (e, t)=>{
    nz.init(e, t), iK.init(e, t);
}), i5 = tb("ZodCUID", (e, t)=>{
    nD.init(e, t), iK.init(e, t);
}), i4 = tb("ZodCUID2", (e, t)=>{
    nL.init(e, t), iK.init(e, t);
}), i6 = tb("ZodULID", (e, t)=>{
    nP.init(e, t), iK.init(e, t);
}), i8 = tb("ZodXID", (e, t)=>{
    nJ.init(e, t), iK.init(e, t);
}), i7 = tb("ZodKSUID", (e, t)=>{
    n$.init(e, t), iK.init(e, t);
}), ae = tb("ZodIPv4", (e, t)=>{
    nH.init(e, t), iK.init(e, t);
}), at = tb("ZodIPv6", (e, t)=>{
    n1.init(e, t), iK.init(e, t);
}), an = tb("ZodCIDRv4", (e, t)=>{
    n2.init(e, t), iK.init(e, t);
}), ar = tb("ZodCIDRv6", (e, t)=>{
    n3.init(e, t), iK.init(e, t);
}), ai = tb("ZodBase64", (e, t)=>{
    n4.init(e, t), iK.init(e, t);
}), aa = tb("ZodBase64URL", (e, t)=>{
    n8.init(e, t), iK.init(e, t);
}), ao = tb("ZodE164", (e, t)=>{
    n7.init(e, t), iK.init(e, t);
}), al = tb("ZodJWT", (e, t)=>{
    re.init(e, t), iK.init(e, t);
}), as = tb("ZodNumber", (e, t)=>{
    rt.init(e, t), iL.init(e, t), e._zod.processJSONSchema = (t, n, r)=>((e, t, n, r)=>{
            let { minimum: i, maximum: a, multipleOf: o, exclusiveMaximum: l, exclusiveMinimum: s, isInt: u } = ic(e);
            n.type = u ? "integer" : "number";
            let c = "number" == typeof s && s >= (i ?? -1 / 0), d = "number" == typeof l && l <= (a ?? 1 / 0), p = "draft-04" === t.target || "openapi-3.0" === t.target;
            if (c ? p ? (n.minimum = s, n.exclusiveMinimum = !0) : n.exclusiveMinimum = s : "number" == typeof i && (n.minimum = i), d ? p ? (n.maximum = l, n.exclusiveMaximum = !0) : n.exclusiveMaximum = l : "number" == typeof a && (n.maximum = a), o) {
                let i = new Set();
                for (let a of o)Number.isFinite(a) && 0 !== a ? i.add(Math.abs(a)) : rH(e, t, n, r, `A multipleOf divisor of ${a} cannot be represented in JSON Schema`);
                let [a, ...l] = i;
                void 0 !== a && (n.multipleOf = a), l.length && (n.allOf = [
                    ...n.allOf ?? [],
                    ...l.map((e)=>({
                            multipleOf: e
                        }))
                ]);
            }
        })(e, t, n, r), e.isFinite = !0;
}, td({
    minValue: (e)=>{
        let { minimum: t, exclusiveMinimum: n } = ic(e);
        return Math.max(t ?? -1 / 0, n ?? -1 / 0);
    },
    maxValue: (e)=>{
        let { maximum: t, exclusiveMaximum: n } = ic(e);
        return Math.min(t ?? 1 / 0, n ?? 1 / 0);
    },
    isInt: (e)=>{
        let { isInt: t, multipleOf: n } = ic(e);
        return !!t || !!n?.some(Number.isSafeInteger);
    },
    format: (e)=>ic(e).format ?? null
}, {
    gt (e, t) {
        return this.check(rD(e, t));
    },
    gte (e, t) {
        return this.check(rL(e, t));
    },
    min (e, t) {
        return this.check(rL(e, t));
    },
    lt (e, t) {
        return this.check(rx(e, t));
    },
    lte (e, t) {
        return this.check(rz(e, t));
    },
    max (e, t) {
        return this.check(rz(e, t));
    },
    int (e) {
        return this.check(ad(e));
    },
    safe (e) {
        return this.check(ad(e));
    },
    positive (e) {
        return this.check(rD(0, e));
    },
    nonnegative (e) {
        return this.check(rL(0, e));
    },
    negative (e) {
        return this.check(rx(0, e));
    },
    nonpositive (e) {
        return this.check(rz(0, e));
    },
    multipleOf (e, t) {
        return this.check(rP(e, t));
    },
    step (e, t) {
        return this.check(rP(e, t));
    },
    finite () {
        return this;
    }
}));
function au(e) {
    return new as(rG({
        type: "number",
        checks: [],
        ...e2(e)
    }));
}
let ac = tb("ZodNumberFormat", (e, t)=>{
    rn.init(e, t), as.init(e, t);
});
function ad(e) {
    return new ac({
        type: "number",
        check: "number_format",
        abort: !1,
        format: "safeint",
        ...e2(e)
    });
}
let ap = tb("ZodBoolean", (e, t)=>{
    rr.init(e, t), iL.init(e, t), e._zod.processJSONSchema = (e, t, n)=>{
        t.type = "boolean";
    };
});
function af(e) {
    return new ap({
        type: "boolean",
        ...e2(e)
    });
}
let am = tb("ZodUnknown", (e, t)=>{
    ri.init(e, t), iL.init(e, t), e._zod.processJSONSchema = (e, t, n)=>void 0;
});
function ah() {
    return new am({
        type: "unknown"
    });
}
let ag = tb("ZodNever", (e, t)=>{
    ra.init(e, t), iL.init(e, t), e._zod.processJSONSchema = (e, t, n)=>{
        t.not = {};
    };
}), ab = tb("ZodArray", (e, t)=>{
    iD(), rs.init(e, t), iL.init(e, t), e._zod.processJSONSchema = (t, n, r)=>((e, t, n, r)=>{
            let i = e._zod.def, { minimum: a, maximum: o } = ic(e);
            "number" == typeof a && (n.minItems = a), "number" == typeof o && (n.maxItems = o), n.type = "array", n.items = rq(i.element, t, {
                ...r,
                path: [
                    ...r.path,
                    "items"
                ]
            });
        })(e, t, n, r), e.element = t.element;
}, {
    min (e, t) {
        return this.check(r$(e, t));
    },
    nonempty (e) {
        return this.check(r$(1, e));
    },
    max (e, t) {
        return this.check(rJ(e, t));
    },
    length (e, t) {
        return this.check(rK(e, t));
    },
    unwrap () {
        return this.element;
    }
});
function ay(e, t) {
    return new ab({
        type: "array",
        element: e,
        ...e2(t)
    });
}
let av = tb("ZodObject", (e, t)=>{
    var n;
    let r, i;
    iD(), rm.init(e, t), iL.init(e, t), e._zod.processJSONSchema = (t, n, r)=>((e, t, n, r)=>{
            let i = e._zod.def, a = i.shape;
            if (Object.getOwnPropertySymbols(a).length && rH(e, t, n, r, "Symbol keys cannot be represented in JSON Schema")) return;
            for(let e in n.type = "object", n.properties = {}, a)ex(n.properties, e, rq(a[e], t, {
                ...r,
                path: [
                    ...r.path,
                    "properties",
                    e
                ]
            }));
            let o = [];
            for (let e of Object.keys(a)){
                let n = i.shape[e];
                ("input" === t.io ? void 0 === ih(n) : void 0 === n._zod.optout) && o.push(e);
            }
            o.length > 0 && (n.required = o), i.catchall?._zod.def.type === "never" ? n.additionalProperties = !1 : i.catchall ? i.catchall && (n.additionalProperties = rq(i.catchall, t, {
                ...r,
                path: [
                    ...r.path,
                    "additionalProperties"
                ]
            })) : "output" === t.io && (n.additionalProperties = !1);
        })(e, t, n, r), n = "shape", (i = n in (r = Object.getPrototypeOf(e)) ? void 0 : r) && Object.defineProperty(i, n, {
        configurable: !0,
        get () {
            let e = {
                configurable: !0,
                writable: !0,
                enumerable: !1,
                value: void 0
            };
            return Object.defineProperty(this, n, e), e.value = ((e)=>e._zod.def.shape)(this), Object.defineProperty(this, n, e), e.value;
        },
        set (e) {
            Object.defineProperty(this, n, {
                configurable: !0,
                writable: !0,
                enumerable: !1,
                value: e
            });
        }
    });
}, {
    keyof () {
        return aZ(Object.keys(this._zod.def.shape));
    },
    catchall (e) {
        return this.clone(e$(this._zod.def, {
            catchall: e
        }));
    },
    passthrough () {
        return this.clone(e$(this._zod.def, {
            catchall: ah()
        }));
    },
    loose () {
        return this.clone(e$(this._zod.def, {
            catchall: ah()
        }));
    },
    strict () {
        return this.clone(e$(this._zod.def, {
            catchall: new ag({
                type: "never",
                ...e2(void 0)
            })
        }));
    },
    strip () {
        return this.clone(e$(this._zod.def, {
            catchall: void 0
        }));
    },
    extend (e) {
        if (!eQ(e)) throw Error("Invalid input to extend: expected a plain object");
        let t = this._zod.def.checks;
        if (t && t.length > 0) {
            let t = eD(this);
            for (let n of Reflect.ownKeys(e))if (void 0 !== Object.getOwnPropertyDescriptor(t, n)) throw Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
        }
        return e1(this, e$(this._zod.def, {
            shape: e6(this, e)
        }));
    },
    safeExtend (e) {
        if (!eQ(e)) throw Error("Invalid input to safeExtend: expected a plain object");
        return e1(this, e$(this._zod.def, {
            shape: e6(this, e)
        }));
    },
    merge (e) {
        if (!e?._zod?.def) throw Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
        if (this._zod.def.checks?.length) throw Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
        let t = {};
        return eJ(t, this, Reflect.ownKeys(eD(this))), eJ(t, e, Reflect.ownKeys(eD(e))), e1(this, e$(this._zod.def, {
            shape: t,
            get catchall () {
                return e._zod.def.catchall;
            },
            checks: e._zod.def.checks ?? []
        }));
    },
    pick (e) {
        return function(e, t) {
            let n = e._zod.def, r = n.checks;
            if (r && r.length > 0) throw Error(".pick() cannot be used on object schemas containing refinements");
            let i = {};
            return eJ(i, e, e4(e, t)), e1(e, e$(n, {
                shape: i,
                checks: []
            }));
        }(this, e);
    },
    omit (e) {
        return function(e, t) {
            let n = e._zod.def, r = n.checks;
            if (r && r.length > 0) throw Error(".omit() cannot be used on object schemas containing refinements");
            let i = new Set(e4(e, t)), a = {};
            return eJ(a, e, Reflect.ownKeys(eD(e)).filter((e)=>!i.has(e))), e1(e, e$(n, {
                shape: a,
                checks: []
            }));
        }(this, e);
    },
    partial (...e) {
        return e8(aT, this, e[0]);
    },
    exactPartial (...e) {
        return e8(aO, this, e[0], "exactPartial");
    },
    required (...e) {
        var t;
        let n, r;
        return n = (t = e[0]) ? new Set(e4(this, t)) : void 0, eJ(r = {}, this, Reflect.ownKeys(eD(this)), (e, t)=>n && !n.has(t) ? e : new aX({
                type: "nonoptional",
                innerType: e
            })), e1(this, e$(this._zod.def, {
            shape: r
        }));
    }
});
function aE(e, t) {
    return new av({
        type: "object",
        shape: e ?? {},
        ...e2(t)
    });
}
function aA(e, t) {
    return new av({
        type: "object",
        shape: e,
        catchall: ah(),
        ...e2(t)
    });
}
let aS = tb("ZodUnion", (e, t)=>{
    rg.init(e, t), iL.init(e, t), e._zod.processJSONSchema = (t, n, r)=>{
        let i, a, o;
        a = !1 === (i = e._zod.def).inclusive, o = i.options.map((e, n)=>rq(e, t, {
                ...r,
                path: [
                    ...r.path,
                    a ? "oneOf" : "anyOf",
                    n
                ]
            })), a ? n.oneOf = o : n.anyOf = o;
    }, e.options = t.options;
});
function aI(e, t) {
    return new aS({
        type: "union",
        options: e,
        ...e2(t)
    });
}
let a_ = tb("ZodIntersection", (e, t)=>{
    rb.init(e, t), iL.init(e, t), e._zod.processJSONSchema = (t, n, r)=>{
        let i, a, o, l, s;
        a = rq((i = e._zod.def).left, t, {
            ...r,
            path: [
                ...r.path,
                "allOf",
                0
            ]
        }), o = rq(i.right, t, {
            ...r,
            path: [
                ...r.path,
                "allOf",
                1
            ]
        }), n.allOf = s = [
            ...(l = (e)=>"allOf" in e && 1 === Object.keys(e).length)(a) ? a.allOf : [
                a
            ],
            ...l(o) ? o.allOf : [
                o
            ]
        ], t.intersections.push(s);
    };
}), aN = tb("ZodRecord", (e, t)=>{
    iD(), rv.init(e, t), iL.init(e, t), e._zod.processJSONSchema = (t, n, r)=>((e, t, n, r)=>{
            let i = e._zod.def;
            n.type = "object";
            let a = i.keyType, o = ic(a).patterns;
            if ("loose" === i.mode && o && o.size > 0) {
                let e = rq(i.valueType, t, {
                    ...r,
                    path: [
                        ...r.path,
                        "patternProperties",
                        "*"
                    ]
                });
                for (let t of (n.patternProperties = {}, o))ex(n.patternProperties, im(t).source, e);
            } else {
                if ("draft-07" === t.target || "draft-2020-12" === t.target) {
                    n.propertyNames = rq(i.keyType, t, {
                        ...r,
                        path: [
                            ...r.path,
                            "propertyNames"
                        ]
                    });
                    let a = ig.get(t);
                    a || (a = [], ig.set(t, a), t.deferred.push(()=>(function(e) {
                            let t = new Map();
                            for (let n of e.seen.values())n.def && !t.has(n.schema) && t.set(n.schema, n);
                            let n = new Map();
                            for (let r of ig.get(e) ?? []){
                                let i = e.seen.get(r), a = (i?.def ?? i?.schema)?.propertyNames;
                                if (!a || !0 === a || n.has(a)) continue;
                                let o = function e(t, n, r) {
                                    if (n.$ref) {
                                        if (r.has(n)) return n;
                                        r.add(n);
                                        let i = t.get(n)?.def;
                                        if (!i) return n;
                                        let a = e(t, i, r);
                                        return a === i ? n : a;
                                    }
                                    for (let i of [
                                        "anyOf",
                                        "oneOf"
                                    ]){
                                        let a = n[i];
                                        if (!Array.isArray(a)) continue;
                                        let o = a.map((n)=>e(t, n, r));
                                        o.some((e, t)=>e !== a[t]) && (n = {
                                            ...n,
                                            [i]: o
                                        });
                                    }
                                    let i = Array.isArray(n.type) ? n.type : [
                                        n.type
                                    ], a = !i.includes("string") && i.some((e)=>"number" === e || "integer" === e), o = n.enum ?? (void 0 !== n.const ? [
                                        n.const
                                    ] : void 0);
                                    if (!a && !o?.some((e)=>"number" == typeof e)) return n;
                                    let { minimum: l, maximum: s, exclusiveMinimum: u, exclusiveMaximum: c, multipleOf: d, format: p, id: f, ...m } = n;
                                    return m.enum ? m.enum = m.enum.map((e)=>"number" == typeof e ? String(e) : e) : "number" == typeof m.const && (m.const = String(m.const)), a && (m.type = "string", o || (m.pattern = (i.includes("number") ? na : ni).source)), m;
                                }(t, a, new Set());
                                o !== a && n.set(a, o);
                            }
                            if (n.size) for (let t of e.seen.values())for (let e of [
                                t.schema,
                                t.def
                            ]){
                                let t = e && n.get(e.propertyNames);
                                t && (e.propertyNames = t);
                            }
                        })(t))), a.push(e);
                }
                n.additionalProperties = rq(i.valueType, t, {
                    ...r,
                    path: [
                        ...r.path,
                        "additionalProperties"
                    ]
                });
            }
            let l = a._zod.values, s = "input" === t.io && void 0 !== ih(i.valueType);
            if (l && !i.partial && !s) {
                let e = [
                    ...l
                ].filter((e)=>"string" == typeof e || "number" == typeof e);
                e.length > 0 && (n.required = e.map(String));
            }
        })(e, t, n, r), e.keyType = t.keyType, e.valueType = t.valueType;
});
function ak(e, t, n) {
    return new aN(t && t._zod ? {
        type: "record",
        keyType: e,
        valueType: t,
        ...e2(n)
    } : {
        type: "record",
        keyType: i$(),
        valueType: e,
        ...e2(t)
    });
}
let aV = tb("ZodEnum", (e, t)=>{
    rE.init(e, t), iL.init(e, t), e._zod.processJSONSchema = (t, n, r)=>((e, t)=>{
            let n = eU(e._zod.def.entries);
            if (0 === n.length) {
                t.not = {};
                return;
            }
            n.every((e)=>"number" == typeof e) && (t.type = "number"), n.every((e)=>"string" == typeof e) && (t.type = "string"), t.enum = n;
        })(e, n), e.enum = t.entries, e.options = [
        ...e._zod.values
    ];
    let n = new Set(Object.keys(t.entries));
    e.extract = (e, r)=>{
        let i = {};
        for (let r of e)if (n.has(r)) i[r] = t.entries[r];
        else throw Error(`Key ${r} not found in enum`);
        return new aV({
            ...t,
            checks: [],
            ...e2(r),
            entries: i
        });
    }, e.exclude = (e, r)=>{
        let i = {
            ...t.entries
        };
        for (let t of e)if (n.has(t)) delete i[t];
        else throw Error(`Key ${t} not found in enum`);
        return new aV({
            ...t,
            checks: [],
            ...e2(r),
            entries: i
        });
    };
});
function aZ(e, t) {
    return new aV({
        type: "enum",
        entries: Array.isArray(e) ? Object.fromEntries(e.map((e)=>[
                e,
                e
            ])) : e,
        ...e2(t)
    });
}
let aR = tb("ZodTransform", (e, t)=>{
    iD(), rA.init(e, t), iL.init(e, t), e._zod.processJSONSchema = (t, n, r)=>{
        rH(e, t, n, r, "Transforms cannot be represented in JSON Schema");
    }, e._zod.parse = (n, r)=>{
        if ("backward" === r.direction) throw new tv(e.constructor.name);
        n.addIssue = (r)=>{
            "string" == typeof r ? n.issues.push(tu(r, n.value, t)) : (r.fatal && (r.continue = !1), r.code ?? (r.code = "custom"), "input" in r || (r.input = n.value), r.inst ?? (r.inst = e), n.issues.push(tu(r)));
        };
        let i = t.transform(n.value, n);
        return i instanceof Promise ? i.then((e)=>(n.value = e, n)) : (n.value = i, n);
    };
}), aT = tb("ZodOptional", (e, t)=>{
    rI.init(e, t), iL.init(e, t), e._zod.processJSONSchema = (t, n, r)=>iv(e, t, n, r), e.unwrap = ()=>e._zod.def.innerType;
});
function aw(e) {
    return new aT({
        type: "optional",
        innerType: e
    });
}
let aO = tb("ZodExactOptional", (e, t)=>{
    r_.init(e, t), iL.init(e, t), e._zod.processJSONSchema = (t, n, r)=>iv(e, t, n, r), e.unwrap = ()=>e._zod.def.innerType;
}), aF = tb("ZodNullable", (e, t)=>{
    rN.init(e, t), iL.init(e, t), e._zod.processJSONSchema = (t, n, r)=>{
        let i, a, o;
        a = rq((i = e._zod.def).innerType, t, r), o = t.seen.get(e), "openapi-3.0" === t.target ? (o.ref = i.innerType, n.nullable = !0) : n.anyOf = [
            a,
            {
                type: "null"
            }
        ];
    }, e.unwrap = ()=>e._zod.def.innerType;
});
function aW(e) {
    return new aF({
        type: "nullable",
        innerType: e
    });
}
let aC = tb("ZodDefault", (e, t)=>{
    rk.init(e, t), iL.init(e, t), e._zod.processJSONSchema = (t, n, r)=>{
        let i, a;
        rq((i = e._zod.def).innerType, t, r), t.seen.get(e).ref = i.innerType, (a = iy(i.defaultValue, e, t, n, r)) !== ib && (n.default = a);
    }, e.unwrap = ()=>e._zod.def.innerType, e.removeDefault = e.unwrap;
}), aU = tb("ZodPrefault", (e, t)=>{
    rZ.init(e, t), iL.init(e, t), e._zod.processJSONSchema = (t, n, r)=>((e, t, n, r)=>{
            let i = e._zod.def;
            if (rq(i.innerType, t, r), t.seen.get(e).ref = i.innerType, "input" !== t.io) return;
            let a = iy(i.defaultValue, e, t, n, r);
            a !== ib && (n._prefault = a);
        })(e, t, n, r), e.unwrap = ()=>e._zod.def.innerType;
}), aX = tb("ZodNonOptional", (e, t)=>{
    rR.init(e, t), iL.init(e, t), e._zod.processJSONSchema = (t, n, r)=>{
        let i;
        rq((i = e._zod.def).innerType, t, r), t.seen.get(e).ref = i.innerType;
    }, e.unwrap = ()=>e._zod.def.innerType;
}), aB = tb("ZodCatch", (e, t)=>{
    rO.init(e, t), iL.init(e, t), e._zod.processJSONSchema = (t, n, r)=>((e, t, n, r)=>{
            let i, a = e._zod.def;
            rq(a.innerType, t, r), t.seen.get(e).ref = a.innerType;
            try {
                i = a.catchValue(void 0);
            } catch  {
                rH(e, t, n, r, "Dynamic catch values are not supported in JSON Schema");
                return;
            }
            n.default = i;
        })(e, t, n, r), e.unwrap = ()=>e._zod.def.innerType, e.removeCatch = e.unwrap;
}), aY = tb("ZodPipe", (e, t)=>{
    rF.init(e, t), iL.init(e, t), e._zod.processJSONSchema = (t, n, r)=>{
        let i, a, o;
        a = (i = e._zod.def).in._zod.traits.has("$ZodTransform"), rq(o = "input" === t.io ? a ? i.out : i.in : i.out, t, r), t.seen.get(e).ref = o;
    }, e.in = t.in, e.out = t.out;
});
function aG(e, t) {
    return new aY({
        type: "pipe",
        in: e,
        out: t
    });
}
let ax = tb("ZodReadonly", (e, t)=>{
    rC.init(e, t), iL.init(e, t), e._zod.processJSONSchema = (t, n, r)=>{
        let i;
        rq((i = e._zod.def).innerType, t, r), t.seen.get(e).ref = i.innerType, n.readOnly = !0;
    }, e.unwrap = ()=>e._zod.def.innerType;
}), az = tb("ZodCustom", (e, t)=>{
    rX.init(e, t), iL.init(e, t), e._zod.processJSONSchema = (t, n, r)=>{
        rH(e, t, n, r, "Custom types cannot be represented in JSON Schema");
    };
});
function aD(e, t, n, r, i, a, o) {
    try {
        var l = e[a](o), s = l.value;
    } catch (e) {
        n(e);
        return;
    }
    l.done ? t(s) : Promise.resolve(s).then(r, i);
}
function aL(e) {
    return function() {
        var t = this, n = arguments;
        return new Promise(function(r, i) {
            var a = e.apply(t, n);
            function o(e) {
                aD(a, r, i, o, l, "next", e);
            }
            function l(e) {
                aD(a, r, i, o, l, "throw", e);
            }
            o(void 0);
        });
    };
}
let aP = aE({
    value: i$(),
    expiresAt: au()
}), aJ = new class {
    get(e) {
        return aL(function*() {
            let t, n = yield Widget.storage.get(e);
            if (!n) return null;
            let r = "string" == typeof n ? function(e, t) {
                let n = tY(e);
                if (!n) return null;
                let { success: r, data: i, error: a } = t.safeParse(n);
                return r ? i : (console.warn(`Failed to parse JSON with Zod: ${e}`, a), null);
            }(n, aP) : (t = aP.safeParse(n)).success ? t.data : null;
            return r ? r.expiresAt < Date.now() ? (console.warn(`Storage value for key: ${e} has expired`), this.remove(e), null) : r.value : (console.warn(`Failed to parse storage value for key: ${e}`), this.remove(e), null);
        }).call(this);
    }
    set(e, t, n) {
        var r;
        let i = null != (r = null == n ? void 0 : n.ttl) ? r : this.defaultTTL, a = Date.now() + i, o = aP.parse({
            value: t,
            expiresAt: a
        });
        return Widget.storage.set(e, JSON.stringify(o));
    }
    remove(e) {
        return Widget.storage.remove(e);
    }
    clear() {
        return Widget.storage.clear();
    }
    getJson(e) {
        return aL(function*() {
            let t = yield this.get(e);
            return t ? tY(t) : null;
        }).call(this);
    }
    setJson(e, t, n) {
        return this.set(e, JSON.stringify(t), n);
    }
    constructor(){
        var e;
        (e = "defaultTTL") in this ? Object.defineProperty(this, e, {
            value: 300000,
            enumerable: !0,
            configurable: !0,
            writable: !0
        }) : this[e] = 300000;
    }
}();
function a$() {
    let e = this.buf, t = this.pos, n = 0, r = 0;
    for(let i = 0; i < 28; i += 7){
        let a = e[t++];
        if (n |= (0x7f & a) << i, (0x80 & a) == 0) {
            this.pos = t, this.assertBounds(), this.varint64Lo = n, this.varint64Hi = r;
            return;
        }
    }
    let i = e[t++];
    if (n |= (0x0f & i) << 28, r = (0x70 & i) >> 4, (0x80 & i) == 0) {
        this.pos = t, this.assertBounds(), this.varint64Lo = n, this.varint64Hi = r;
        return;
    }
    for(let i = 3; i <= 31; i += 7){
        let a = e[t++];
        if (r |= (0x7f & a) << i, (0x80 & a) == 0) {
            this.pos = t, this.assertBounds(), this.varint64Lo = n, this.varint64Hi = r;
            return;
        }
    }
    throw Error("invalid varint");
}
function aK(e) {
    let t = "-" === e[0];
    t && (e = e.slice(1));
    let n = 0, r = 0;
    function i(t, i) {
        let a = Number(e.slice(t, i));
        r *= 1e6, (n = 1e6 * n + a) >= 0x100000000 && (r += n / 0x100000000 | 0, n %= 0x100000000);
    }
    return i(-24, -18), i(-18, -12), i(-12, -6), i(-6), t ? aQ(n, r) : aM(n, r);
}
function aj(e, t) {
    if ({ lo: e, hi: t } = {
        lo: e >>> 0,
        hi: t >>> 0
    }, t <= 0x1fffff) return String(0x100000000 * t + e);
    let n = 0xffffff & e, r = (e >>> 24 | t << 8) & 0xffffff, i = t >> 16 & 0xffff, a = n + 6777216 * r + 6710656 * i, o = r + 8147497 * i, l = 2 * i;
    return a >= 10000000 && (o += Math.floor(a / 10000000), a %= 10000000), o >= 10000000 && (l += Math.floor(o / 10000000), o %= 10000000), l.toString() + aH(o) + aH(a);
}
function aM(e, t) {
    return {
        lo: 0 | e,
        hi: 0 | t
    };
}
function aQ(e, t) {
    return t = ~t, e ? e = ~e + 1 : t += 1, aM(e, t);
}
y = {
    get: Widget.http.get.bind(Widget.http),
    post: Widget.http.post.bind(Widget.http)
}, tB.initializeAdapter(y), tB.initializeStorageAdapter(aJ), (v = ei || (ei = {}))[v.DOUBLE = 1] = "DOUBLE", v[v.FLOAT = 2] = "FLOAT", v[v.INT64 = 3] = "INT64", v[v.UINT64 = 4] = "UINT64", v[v.INT32 = 5] = "INT32", v[v.FIXED64 = 6] = "FIXED64", v[v.FIXED32 = 7] = "FIXED32", v[v.BOOL = 8] = "BOOL", v[v.STRING = 9] = "STRING", v[v.BYTES = 12] = "BYTES", v[v.UINT32 = 13] = "UINT32", v[v.SFIXED32 = 15] = "SFIXED32", v[v.SFIXED64 = 16] = "SFIXED64", v[v.SINT32 = 17] = "SINT32", v[v.SINT64 = 18] = "SINT64";
let aH = (e)=>{
    let t = String(e);
    return "0000000".slice(t.length) + t;
};
function aq() {
    let e = this.buf[this.pos++];
    if ((0x80 & e) == 0) return this.assertBounds(), e;
    let t = 0x7f & e;
    if (t |= (0x7f & (e = this.buf[this.pos++])) << 7, (0x80 & e) == 0 || (t |= (0x7f & (e = this.buf[this.pos++])) << 14, (0x80 & e) == 0) || (t |= (0x7f & (e = this.buf[this.pos++])) << 21, (0x80 & e) == 0)) return this.assertBounds(), t;
    t |= (0x0f & (e = this.buf[this.pos++])) << 28;
    for(let t = 5; (0x80 & e) != 0 && t < 10; t++)e = this.buf[this.pos++];
    if ((0x80 & e) != 0) throw Error("invalid varint");
    return this.assertBounds(), t >>> 0;
}
let a0 = function() {
    let e = new DataView(new ArrayBuffer(8));
    if ("function" == typeof BigInt && "function" == typeof e.getBigInt64 && "function" == typeof e.getBigUint64 && "function" == typeof e.setBigInt64 && "function" == typeof e.setBigUint64 && (globalThis.Deno || globalThis.Bun || "object" != typeof process || "object" != typeof process.env || "1" !== process.env.BUF_BIGINT_DISABLE)) {
        let t = BigInt("-9223372036854775808"), n = BigInt("9223372036854775807"), r = BigInt("0"), i = BigInt("18446744073709551615");
        return {
            zero: BigInt(0),
            supported: !0,
            parse (e) {
                let r = "bigint" == typeof e ? e : BigInt(e);
                if (r > n || r < t) throw Error(`invalid int64: ${e}`);
                return r;
            },
            uParse (e) {
                let t = "bigint" == typeof e ? e : BigInt(e);
                if (t > i || t < r) throw Error(`invalid uint64: ${e}`);
                return t;
            },
            enc (t) {
                return e.setBigInt64(0, this.parse(t), !0), {
                    lo: e.getInt32(0, !0),
                    hi: e.getInt32(4, !0)
                };
            },
            uEnc (t) {
                return e.setBigInt64(0, this.uParse(t), !0), {
                    lo: e.getInt32(0, !0),
                    hi: e.getInt32(4, !0)
                };
            },
            dec: (t, n)=>(e.setInt32(0, t, !0), e.setInt32(4, n, !0), e.getBigInt64(0, !0)),
            uDec: (t, n)=>(e.setInt32(0, t, !0), e.setInt32(4, n, !0), e.getBigUint64(0, !0))
        };
    }
    return {
        zero: "0",
        supported: !1,
        parse: (e)=>("string" != typeof e && (e = e.toString()), a1(e), e),
        uParse: (e)=>("string" != typeof e && (e = e.toString()), a2(e), e),
        enc: (e)=>("string" != typeof e && (e = e.toString()), a1(e), aK(e)),
        uEnc: (e)=>("string" != typeof e && (e = e.toString()), a2(e), aK(e)),
        dec: (e, t)=>{
            let n, r, i;
            return (r = 0x80000000 & (n = aM(e, t)).hi) && (n = aQ(n.lo, n.hi)), i = aj(n.lo, n.hi), r ? "-" + i : i;
        },
        uDec: (e, t)=>aj(e, t)
    };
}();
function a1(e) {
    if (!/^-?[0-9]+$/.test(e)) throw Error("invalid int64: " + e);
}
function a2(e) {
    if (!/^[0-9]+$/.test(e)) throw Error("invalid uint64: " + e);
}
function a3(e, t) {
    return !!(null !== e && "object" == typeof e && "$typeName" in e && "string" == typeof e.$typeName) && (void 0 === t || t.typeName === e.$typeName);
}
function a9(e, t) {
    switch(e){
        case ei.STRING:
            return "";
        case ei.BOOL:
            return !1;
        case ei.DOUBLE:
        case ei.FLOAT:
            return 0.0;
        case ei.INT64:
        case ei.UINT64:
        case ei.SFIXED64:
        case ei.FIXED64:
        case ei.SINT64:
            return t ? "0" : a0.zero;
        case ei.BYTES:
            return new Uint8Array(0);
        default:
            return 0;
    }
}
let a5 = Symbol.for("reflect unsafe local");
function a4(e, t) {
    return Object.prototype.hasOwnProperty.call(e, t) && void 0 !== e[t];
}
function a6(e, t, n) {
    "__proto__" === t ? Object.defineProperty(e, "__proto__", {
        value: n,
        writable: !0,
        enumerable: !0,
        configurable: !0
    }) : e[t] = n;
}
function a8(e) {
    return null !== e && "object" == typeof e && !Array.isArray(e);
}
function a7(e, t) {
    var n, r, i, a;
    if (a8(e) && a5 in e && "add" in e && "field" in e && "function" == typeof e.field) {
        if (void 0 !== t) {
            let o = e.field();
            return t.listKind == o.listKind && t.scalar === o.scalar && (null == (n = t.message) ? void 0 : n.typeName) === (null == (r = o.message) ? void 0 : r.typeName) && (null == (i = t.enum) ? void 0 : i.typeName) === (null == (a = o.enum) ? void 0 : a.typeName);
        }
        return !0;
    }
    return !1;
}
function oe(e, t) {
    var n, r, i, a;
    if (a8(e) && a5 in e && "has" in e && "field" in e && "function" == typeof e.field) {
        if (void 0 !== t) {
            let o = e.field();
            return t.mapKey === o.mapKey && t.mapKind == o.mapKind && t.scalar === o.scalar && (null == (n = t.message) ? void 0 : n.typeName) === (null == (r = o.message) ? void 0 : r.typeName) && (null == (i = t.enum) ? void 0 : i.typeName) === (null == (a = o.enum) ? void 0 : a.typeName);
        }
        return !0;
    }
    return !1;
}
function ot(e, t) {
    return a8(e) && a5 in e && "desc" in e && a8(e.desc) && "message" === e.desc.kind && (void 0 === t || e.desc.typeName == t.typeName);
}
function on(e) {
    var t;
    let n = e.fields[0];
    return t = e.typeName, or.has(t) && void 0 !== n && "scalar" == n.fieldKind && "value" == n.name && 1 == n.number;
}
let or = new Set([
    "google.protobuf.DoubleValue",
    "google.protobuf.FloatValue",
    "google.protobuf.Int64Value",
    "google.protobuf.UInt64Value",
    "google.protobuf.Int32Value",
    "google.protobuf.UInt32Value",
    "google.protobuf.BoolValue",
    "google.protobuf.StringValue",
    "google.protobuf.BytesValue"
]);
function oi(e, t) {
    return a3(t, e) ? t : oo(e)(t);
}
let oa = new WeakMap();
function oo(e) {
    let t = oa.get(e);
    return void 0 === t && (t = function(e) {
        let t = e.typeName, { properties: n, prototype: r } = function(e) {
            var t, n;
            let r = [], i = {}, a = function(e) {
                switch(e.file.edition){
                    case 999:
                        return !1;
                    case 998:
                        return !0;
                    default:
                        return e.fields.some((e)=>2 != e.presence && "message" != e.fieldKind && !e.oneof);
                }
            }(e);
            for (let o of e.members){
                let e = o.localName;
                if ("oneof" == o.kind) {
                    r.push({
                        name: e,
                        kind: 3,
                        constant: void 0,
                        convert: function(e) {
                            let t = new Map();
                            for (let n of e.fields){
                                let e;
                                "message" == n.fieldKind ? e = ol(n) : "scalar" == n.fieldKind && n.scalar == ei.BYTES && (e = os), t.set(n.localName, null != e ? e : (e)=>e);
                            }
                            return t;
                        }(o)
                    });
                    continue;
                }
                switch(o.fieldKind){
                    case "message":
                        r.push({
                            name: e,
                            kind: 0,
                            constant: void 0,
                            convert: ol(o)
                        });
                        break;
                    case "list":
                        r.push({
                            name: e,
                            kind: 1,
                            constant: void 0,
                            convert: "message" == o.listKind ? null != (t = ol(o)) ? t : (e)=>e : o.scalar == ei.BYTES ? os : void 0
                        });
                        break;
                    case "map":
                        r.push({
                            name: e,
                            kind: 2,
                            constant: void 0,
                            convert: "message" == o.mapKind ? null != (n = ol(o)) ? n : (e)=>e : o.scalar == ei.BYTES ? os : void 0
                        });
                        break;
                    default:
                        {
                            let t = function(e) {
                                let t = e.getDefaultValue();
                                return void 0 !== t ? "scalar" == e.fieldKind && e.longAsString ? t.toString() : t : "scalar" == e.fieldKind ? a9(e.scalar, e.longAsString) : e.enum.values[0].number;
                            }(o);
                            r.push({
                                name: e,
                                kind: 0,
                                constant: 2 == o.presence ? t : void 0,
                                convert: "scalar" == o.fieldKind && o.scalar == ei.BYTES ? os : void 0
                            }), a && (i[e] = t);
                        }
                }
            }
            return {
                properties: r,
                prototype: a ? i : void 0
            };
        }(e);
        return (e)=>{
            let i;
            void 0 !== r ? (i = Object.create(r)).$typeName = t : i = {
                $typeName: t
            };
            for(let t = 0; t < n.length; t++){
                let r = n[t], a = r.name, o = null == e ? void 0 : e[a];
                switch(r.kind){
                    case 0:
                        null != o ? i[a] = void 0 !== r.convert ? r.convert(o) : o : void 0 !== r.constant && (i[a] = r.constant);
                        break;
                    case 1:
                        i[a] = void 0 !== r.convert && Array.isArray(o) ? o.map(r.convert) : null != o ? o : [];
                        break;
                    case 2:
                        if (void 0 !== r.convert && a8(o)) {
                            let e = {}, t = Object.keys(o);
                            for(let n = 0; n < t.length; n++)a6(e, t[n], r.convert(o[t[n]]));
                            i[a] = e;
                        } else i[a] = null != o ? o : {};
                        break;
                    case 3:
                        if ((null == o ? void 0 : o.case) != null) {
                            let e = r.convert.get(o.case);
                            if (void 0 !== e) {
                                i[a] = {
                                    case: o.case,
                                    value: e(o.value)
                                };
                                break;
                            }
                        }
                        i[a] = {
                            case: void 0
                        };
                }
            }
            return i;
        };
    }(e), oa.set(e, t)), t;
}
function ol(e) {
    let t;
    if ("message" == e.fieldKind && !e.oneof && on(e.message)) return e.message.fields[0].scalar == ei.BYTES ? os : void 0;
    if ("google.protobuf.Struct" == e.message.typeName && "google.protobuf.Value" !== e.parent.typeName) return;
    let n = e.message;
    return (e)=>!a8(e) || a3(e, n) ? e : (null != t || (t = oo(n)), t(e));
}
function os(e) {
    return Array.isArray(e) ? new Uint8Array(e) : e;
}
let ou = [
    "FieldValueInvalidError",
    "FieldListRangeError",
    "ForeignFieldError"
];
class oc extends Error {
    constructor(e, t, n = "FieldValueInvalidError"){
        super(t), this.name = n, this.field = ()=>e;
    }
}
function od() {
    if (!n) {
        var e;
        let t, r = globalThis;
        if (!r.TextEncoder || !r.TextDecoder) throw Error("encoding API missing: install TextEncoder and TextDecoder on globalThis");
        let i = new r.TextEncoder(), a = new r.TextDecoder("utf-8", {
            ignoreBOM: !0
        }), o = {
            encodeUtf8: (e)=>i.encode(e),
            decodeUtf8: (e, n)=>n ? (t || (t = new r.TextDecoder("utf-8", {
                    fatal: !0,
                    ignoreBOM: !0
                })), t.decode(e)) : a.decode(e),
            checkUtf8 (e) {
                try {
                    return encodeURIComponent(e), !0;
                } catch (e) {
                    return !1;
                }
            }
        };
        i.encodeInto && (o.encodeUtf8Into = i.encodeInto.bind(i));
        let l = String.prototype.isWellFormed;
        l && (o.checkUtf8 = (e)=>l.call(e)), n = Object.assign(Object.assign({}, o), {
            encodeUtf8Into: null != (e = o.encodeUtf8Into) ? e : op(o.encodeUtf8.bind(o))
        });
    }
    return n;
}
function op(e) {
    return (t, n)=>{
        let r = e(t);
        return n.set(r), {
            written: r.byteLength
        };
    };
}
(E = ea || (ea = {}))[E.Varint = 0] = "Varint", E[E.Bit64 = 1] = "Bit64", E[E.LengthDelimited = 2] = "LengthDelimited", E[E.StartGroup = 3] = "StartGroup", E[E.EndGroup = 4] = "EndGroup", E[E.Bit32 = 5] = "Bit32";
class of {
    constructor(e){
        this.stackPos = [], this.encodeUtf8Into = e ? op(e) : od().encodeUtf8Into, this.buffer = og, this.viewCache = ob, this.pos = 0;
    }
    ensureCapacity(e) {
        let t = this.pos + e;
        if (t > this.buffer.length) {
            let e = this.buffer.length || om;
            for(; e < t;)e *= 2;
            let n = new Uint8Array(e);
            this.pos > 0 && n.set(this.buffer), this.buffer = n;
        }
    }
    view() {
        let e = this.buffer, t = this.viewCache;
        if (t.byteLength === e.byteLength) return t;
        let n = new DataView(e.buffer);
        return this.viewCache = n, n;
    }
    finish() {
        let e = this.buffer.slice(0, this.pos);
        return this.pos = 0, this.stackPos = [], e;
    }
    fork() {
        return this.stackPos.push(this.pos), this.ensureCapacity(oh), this.buffer[this.pos++] = 0, this;
    }
    join() {
        let e = this.stackPos.pop();
        if (void 0 === e) throw Error("invalid state, fork stack empty");
        let t = this.pos - e - oh, n = ov(t);
        return n > oh && (this.ensureCapacity(n - oh), this.buffer.copyWithin(e + n, e + oh, this.pos)), this.pos = e, this.uint32(t), this.pos += t, this;
    }
    tag(e, t) {
        return this.uint32((e << 3 | t) >>> 0);
    }
    raw(e) {
        return this.ensureCapacity(e.length), this.buffer.set(e, this.pos), this.pos += e.length, this;
    }
    uint32(e) {
        if (oS(e), this.ensureCapacity(5), e < 0x80) return this.buffer[this.pos++] = e, this;
        for(; e > 0x7f;)this.buffer[this.pos++] = 0x7f & e | 0x80, e >>>= 7;
        return this.buffer[this.pos++] = e, this;
    }
    int32(e) {
        if (oA(e), e >= 0) return this.uint32(e);
        this.ensureCapacity(10);
        for(let t = 0; t < 9; t++)this.buffer[this.pos++] = 0x7f & e | 0x80, e >>= 7;
        return this.buffer[this.pos++] = 1, this;
    }
    bool(e) {
        return this.ensureCapacity(1), this.buffer[this.pos++] = +!!e, this;
    }
    bytes(e) {
        return this.uint32(e.byteLength), this.raw(e);
    }
    string(e) {
        "string" != typeof e && (e = String(e));
        let t = e.length;
        if (t <= oy) {
            this.ensureCapacity(t + 1);
            let n = this.buffer, r = this.pos;
            n[r++] = t;
            let i = 0;
            for(; i < t; i++){
                let t = e.charCodeAt(i);
                if (t > 0x7f) break;
                n[r++] = t;
            }
            if (i == t) return this.pos = r, this;
        }
        this.ensureCapacity(3 * t + 5);
        let n = ov(t), r = this.buffer, i = this.pos, { written: a } = this.encodeUtf8Into(e, r.subarray(i + n)), o = ov(a);
        return o != n && r.copyWithin(i + o, i + n, i + n + a), this.uint32(a), this.pos += a, this;
    }
    float(e) {
        return function(e) {
            if ("string" == typeof e) {
                let t = e;
                if (Number.isNaN(e = Number(e)) && "NaN" !== t) throw Error("invalid float32: " + t);
            } else if ("number" != typeof e) throw Error("invalid float32: " + typeof e);
            if (!Number.isFinite(Math.fround(e)) && Number.isFinite(e)) throw Error("invalid float32: " + e);
        }(e), this.ensureCapacity(4), this.view().setFloat32(this.pos, e, !0), this.pos += 4, this;
    }
    double(e) {
        return this.ensureCapacity(8), this.view().setFloat64(this.pos, e, !0), this.pos += 8, this;
    }
    fixed32(e) {
        return oS(e), this.ensureCapacity(4), this.view().setUint32(this.pos, e, !0), this.pos += 4, this;
    }
    sfixed32(e) {
        return oA(e), this.ensureCapacity(4), this.view().setInt32(this.pos, e, !0), this.pos += 4, this;
    }
    sint32(e) {
        return oA(e), this.uint32((e << 1 ^ e >> 31) >>> 0);
    }
    sfixed64(e) {
        let t = a0.enc(e);
        this.ensureCapacity(8);
        let n = this.view();
        return n.setInt32(this.pos, t.lo, !0), n.setInt32(this.pos + 4, t.hi, !0), this.pos += 8, this;
    }
    fixed64(e) {
        let t = a0.uEnc(e);
        this.ensureCapacity(8);
        let n = this.view();
        return n.setInt32(this.pos, t.lo, !0), n.setInt32(this.pos + 4, t.hi, !0), this.pos += 8, this;
    }
    int64(e) {
        let t = a0.enc(e);
        return this.writeVarint64(t.lo, t.hi);
    }
    sint64(e) {
        let t = a0.enc(e), n = t.hi >> 31, r = t.lo << 1 ^ n, i = (t.hi << 1 | t.lo >>> 31) ^ n;
        return this.writeVarint64(r, i);
    }
    uint64(e) {
        let t = a0.uEnc(e);
        return this.writeVarint64(t.lo, t.hi);
    }
    writeVarint64(e, t) {
        this.ensureCapacity(10);
        let n = this.buffer, r = this.pos;
        for(let i = 0; i < 28; i += 7){
            let a = e >>> i, o = a >>> 7 != 0 || 0 != t;
            if (n[r++] = (o ? 0x80 | a : a) & 0xff, !o) return this.pos = r, this;
        }
        let i = e >>> 28 & 0x0f | (0x07 & t) << 4, a = t >> 3 != 0;
        if (n[r++] = (a ? 0x80 | i : i) & 0xff, !a) return this.pos = r, this;
        for(let e = 3; e < 31; e += 7){
            let i = t >>> e, a = i >>> 7 != 0;
            if (n[r++] = (a ? 0x80 | i : i) & 0xff, !a) return this.pos = r, this;
        }
        return n[r++] = t >>> 31 & 0x01, this.pos = r, this;
    }
}
let om = 128, oh = 1, og = new Uint8Array(0), ob = new DataView(og.buffer), oy = 32;
function ov(e) {
    return e < 0x80 ? 1 : e < 0x4000 ? 2 : e < 0x200000 ? 3 : e < 0x10000000 ? 4 : 5;
}
class oE {
    constructor(e, t = od().decodeUtf8){
        this.decodeUtf8 = t, this.varint64Lo = 0, this.varint64Hi = 0, this.varint64 = a$, this.uint32 = aq, this.buf = e, this.len = e.length, this.pos = 0, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength);
    }
    tag() {
        let e = this.pos, t = this.uint32(), n = this.pos - e;
        if (n > 5 || 5 == n && this.buf[this.pos - 1] > 0x0f) throw Error("illegal tag: varint overflows uint32");
        let r = t >>> 3, i = 7 & t;
        if (r <= 0 || i > 5) throw Error("illegal tag: field no " + r + " wire type " + i);
        return [
            r,
            i
        ];
    }
    skip(e, t, n = 100) {
        let r = this.pos;
        switch(e){
            case ea.Varint:
                for(; 0x80 & this.buf[this.pos++];);
                break;
            case ea.Bit64:
                this.pos += 4;
            case ea.Bit32:
                this.pos += 4;
                break;
            case ea.LengthDelimited:
                let i = this.uint32();
                this.pos += i;
                break;
            case ea.StartGroup:
                if (n <= 0) throw Error("maximum recursion depth reached");
                for(;;){
                    let [e, r] = this.tag();
                    if (r === ea.EndGroup) {
                        if (void 0 !== t && e !== t) throw Error("invalid end group tag");
                        break;
                    }
                    this.skip(r, e, n - 1);
                }
                break;
            default:
                throw Error("cant skip wire type " + e);
        }
        return this.assertBounds(), this.buf.subarray(r, this.pos);
    }
    assertBounds() {
        if (this.pos > this.len) throw RangeError("premature EOF");
    }
    int32() {
        return 0 | this.uint32();
    }
    sint32() {
        let e = this.uint32();
        return e >>> 1 ^ -(1 & e);
    }
    int64() {
        return this.varint64(), a0.dec(this.varint64Lo, this.varint64Hi);
    }
    uint64() {
        return this.varint64(), a0.uDec(this.varint64Lo, this.varint64Hi);
    }
    sint64() {
        this.varint64();
        let e = this.varint64Lo, t = this.varint64Hi, n = -(1 & e);
        return e = (e >>> 1 | (1 & t) << 31) ^ n, t = t >>> 1 ^ n, a0.dec(e, t);
    }
    bool() {
        let e = this.buf[this.pos];
        return e < 0x80 ? (this.pos++, 0 !== e) : (this.varint64(), 0 !== this.varint64Lo || 0 !== this.varint64Hi);
    }
    fixed32() {
        return this.view.getUint32((this.pos += 4) - 4, !0);
    }
    sfixed32() {
        return this.view.getInt32((this.pos += 4) - 4, !0);
    }
    fixed64() {
        return a0.uDec(this.sfixed32(), this.sfixed32());
    }
    sfixed64() {
        return a0.dec(this.sfixed32(), this.sfixed32());
    }
    float() {
        return this.view.getFloat32((this.pos += 4) - 4, !0);
    }
    double() {
        return this.view.getFloat64((this.pos += 8) - 8, !0);
    }
    bytes() {
        let e = this.uint32(), t = this.pos;
        return this.pos += e, this.assertBounds(), this.buf.subarray(t, t + e);
    }
    string(e) {
        let t = this.uint32(), n = this.pos;
        this.pos += t, this.assertBounds();
        let r = this.buf;
        if (t <= oy) {
            let i = Array(t);
            for(let a = 0; a < t; a++){
                let t = r[n + a];
                if (t > 0x7f) return this.decodeUtf8(r.subarray(n, this.pos), e);
                i[a] = t;
            }
            return String.fromCharCode.apply(String, i);
        }
        return this.decodeUtf8(r.subarray(n, this.pos), e);
    }
}
function oA(e) {
    if ("string" == typeof e) e = Number(e);
    else if ("number" != typeof e) throw Error("invalid int32: " + typeof e);
    if (!Number.isInteger(e) || e > 0x7fffffff || e < -2147483648) throw Error("invalid int32: " + e);
}
function oS(e) {
    if ("string" == typeof e) e = Number(e);
    else if ("number" != typeof e) throw Error("invalid uint32: " + typeof e);
    if (!Number.isInteger(e) || e > 0xffffffff || e < 0) throw Error("invalid uint32: " + e);
}
function oI(e, t, n) {
    let r = o_(e, n);
    if (!0 !== r) return new oc(e, `list item #${t + 1}: ${ok(e, n, r)}`);
}
function o_(e, t) {
    return void 0 !== e.scalar ? oN(e.scalar)(t) : void 0 !== e.enum ? e.enum.open ? oN(ei.INT32)(t) : e.enum.values.some((e)=>e.number === t) : ot(t, e.message);
}
function oN(e) {
    switch(e){
        case ei.DOUBLE:
            return (e)=>"number" == typeof e;
        case ei.FLOAT:
            return (e)=>"number" == typeof e && (!(!Number.isFinite(Math.fround(e)) && Number.isFinite(e)) || `${e.toFixed()} out of range`);
        case ei.INT32:
        case ei.SFIXED32:
        case ei.SINT32:
            return (e)=>"number" == typeof e && !!Number.isInteger(e) && (!(e > 0x7fffffff) && !(e < -2147483648) || `${e.toFixed()} out of range`);
        case ei.FIXED32:
        case ei.UINT32:
            return (e)=>"number" == typeof e && !!Number.isInteger(e) && (!(e > 0xffffffff) && !(e < 0) || `${e.toFixed()} out of range`);
        case ei.BOOL:
            return (e)=>"boolean" == typeof e;
        case ei.STRING:
            return (e)=>"string" == typeof e && (od().checkUtf8(e) || "invalid UTF8");
        case ei.BYTES:
            return (e)=>e instanceof Uint8Array;
        case ei.INT64:
        case ei.SFIXED64:
        case ei.SINT64:
            return (e)=>{
                if ("bigint" == typeof e || "number" == typeof e || "string" == typeof e && e.length > 0) try {
                    return a0.parse(e), !0;
                } catch (t) {
                    return `${e} out of range`;
                }
                return !1;
            };
        case ei.FIXED64:
        case ei.UINT64:
            return (e)=>{
                if ("bigint" == typeof e || "number" == typeof e || "string" == typeof e && e.length > 0) try {
                    return a0.uParse(e), !0;
                } catch (t) {
                    return `${e} out of range`;
                }
                return !1;
            };
    }
}
function ok(e, t, n) {
    return (n = "string" == typeof n ? `: ${n}` : `, got ${oV(t)}`, void 0 !== e.scalar) ? `expected ${function(e) {
        switch(e){
            case ei.STRING:
                return "string";
            case ei.BOOL:
                return "boolean";
            case ei.INT64:
            case ei.SINT64:
            case ei.SFIXED64:
                return "bigint (int64)";
            case ei.UINT64:
            case ei.FIXED64:
                return "bigint (uint64)";
            case ei.BYTES:
                return "Uint8Array";
            case ei.DOUBLE:
                return "number (float64)";
            case ei.FLOAT:
                return "number (float32)";
            case ei.FIXED32:
            case ei.UINT32:
                return "number (uint32)";
            case ei.INT32:
            case ei.SFIXED32:
            case ei.SINT32:
                return "number (int32)";
        }
    }(e.scalar)}` + n : void 0 !== e.enum ? `expected ${e.enum.toString()}` + n : `expected ${oZ(e.message)}` + n;
}
function oV(e) {
    switch(typeof e){
        case "object":
            if (null === e) return "null";
            if (e instanceof Uint8Array) return `Uint8Array(${e.length})`;
            if (Array.isArray(e)) return `Array(${e.length})`;
            if (a7(e)) return oR(e.field());
            if (oe(e)) return oT(e.field());
            if (ot(e)) return oZ(e.desc);
            if (a3(e)) return `message ${e.$typeName}`;
            return "object";
        case "string":
            return e.length > 30 ? "string" : `"${e.split('"').join('\\"')}"`;
        case "boolean":
        case "number":
            return String(e);
        case "bigint":
            return String(e) + "n";
        default:
            return typeof e;
    }
}
function oZ(e) {
    return `ReflectMessage (${e.typeName})`;
}
function oR(e) {
    switch(e.listKind){
        case "message":
            return `ReflectList (${e.message.toString()})`;
        case "enum":
            return `ReflectList (${e.enum.toString()})`;
        case "scalar":
            return `ReflectList (${ei[e.scalar]})`;
    }
}
function oT(e) {
    switch(e.mapKind){
        case "message":
            return `ReflectMap (${ei[e.mapKey]}, ${e.message.toString()})`;
        case "enum":
            return `ReflectMap (${ei[e.mapKey]}, ${e.enum.toString()})`;
        case "scalar":
            return `ReflectMap (${ei[e.mapKey]}, ${ei[e.scalar]})`;
    }
}
function ow(e) {
    let t = !1, n = [];
    for(let r = 0; r < e.length; r++){
        let i = e.charAt(r);
        switch(i){
            case "_":
                t = !0;
                break;
            case "0":
            case "1":
            case "2":
            case "3":
            case "4":
            case "5":
            case "6":
            case "7":
            case "8":
            case "9":
                n.push(i), t = !1;
                break;
            default:
                t && (t = !1, i = i.toUpperCase()), n.push(i);
        }
    }
    return n.join("");
}
let oO = new Set([
    "constructor",
    "toString",
    "toJSON",
    "valueOf"
]);
function oF(e) {
    return oO.has(e) ? e + "$" : e;
}
function oW(e) {
    var t;
    if ("google.protobuf.Struct" == (t = e).message.typeName && "google.protobuf.Value" != t.parent.typeName) return {
        toMessage: (e)=>oC(e),
        toLocal: (e)=>oU(e)
    };
    if ("message" == e.fieldKind && !e.oneof && on(e.message)) {
        let t = e.message, n = t.fields[0].localName;
        return {
            toMessage: (e)=>{
                let r = oi(t);
                return void 0 !== e && (r[n] = e), r;
            },
            toLocal: (e)=>e[n]
        };
    }
    let n = e.message;
    return {
        toMessage: (e)=>void 0 === e ? oi(n) : e,
        toLocal: (e)=>e
    };
}
function oC(e) {
    let t = {
        $typeName: "google.protobuf.Struct",
        fields: {}
    };
    if (a8(e)) for (let n of Object.keys(e))a6(t.fields, n, function e(t) {
        let n = {
            $typeName: "google.protobuf.Value",
            kind: {
                case: void 0
            }
        };
        switch(typeof t){
            case "number":
                n.kind = {
                    case: "numberValue",
                    value: t
                };
                break;
            case "string":
                n.kind = {
                    case: "stringValue",
                    value: t
                };
                break;
            case "boolean":
                n.kind = {
                    case: "boolValue",
                    value: t
                };
                break;
            case "object":
                if (null === t) n.kind = {
                    case: "nullValue",
                    value: 0
                };
                else if (Array.isArray(t)) {
                    let r = {
                        $typeName: "google.protobuf.ListValue",
                        values: []
                    };
                    if (Array.isArray(t)) for (let n of t)r.values.push(e(n));
                    n.kind = {
                        case: "listValue",
                        value: r
                    };
                } else n.kind = {
                    case: "structValue",
                    value: oC(t)
                };
        }
        return n;
    }(e[n]));
    return t;
}
function oU(e) {
    let t = {};
    for (let n of Object.keys(e.fields))a6(t, n, function e(t) {
        switch(t.kind.case){
            case "structValue":
                return oU(t.kind.value);
            case "listValue":
                return t.kind.value.values.map(e);
            case "nullValue":
            case void 0:
                return null;
            default:
                return t.kind.value;
        }
    }(e.fields[n]));
    return t;
}
let oX = Uint8Array.prototype.setFromBase64;
function oB(e) {
    let t = e.length, n = t - (t + 3 >> 2);
    (3 & t) == 0 && "=" == e[t - 1] && (n -= "=" == e[t - 2] ? 2 : 1);
    let a = new Uint8Array(n), o = -1;
    if (oX) try {
        let n = oX.call(a, e);
        n.read == t && (o = n.written);
    } catch (e) {}
    return o < 0 && (o = function(e, t) {
        let n = function() {
            if (!i) {
                i = [];
                let e = (r || (r = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split("")).slice(0, -2).concat("-", "_"), r);
                for(let t = 0; t < e.length; t++)i[e[t].charCodeAt(0)] = t;
                i[45] = e.indexOf("+"), i[95] = e.indexOf("/");
            }
            return i;
        }(), a = 0, o = 0, l, s = 0;
        for(let r = 0; r < t.length; r++){
            if (void 0 === (l = n[t.charCodeAt(r)])) switch(t[r]){
                case "=":
                    o = 0;
                case "\n":
                case "\r":
                case "\t":
                case " ":
                    continue;
                default:
                    throw Error("invalid base64 string");
            }
            switch(o){
                case 0:
                    s = l, o = 1;
                    break;
                case 1:
                    e[a++] = s << 2 | (48 & l) >> 4, s = l, o = 2;
                    break;
                case 2:
                    e[a++] = (15 & s) << 4 | (60 & l) >> 2, s = l, o = 3;
                    break;
                case 3:
                    e[a++] = (3 & s) << 6 | l, o = 0;
            }
        }
        if (1 == o) throw Error("invalid base64 string");
        return a;
    }(a, e)), o == n ? a : a.subarray(0, o);
}
function oY(e) {
    for (let t of e.field)a4(t, "jsonName") || (t.jsonName = ow(t.name));
    e.nestedType.forEach(oY);
}
Uint8Array.prototype.toBase64;
function oG(e, t) {
    let n, r, i, a = (n = new Map(), r = new Map(), i = new Map(), {
        kind: "registry",
        types: n,
        extendees: r,
        [Symbol.iterator]: ()=>n.values(),
        get files () {
            return i.values();
        },
        addFile (e, t, n) {
            if (i.set(e.proto.name, e), !t) for (let t of function* e(t) {
                switch(t.kind){
                    case "file":
                        for (let n of t.messages)yield n, yield* e(n);
                        yield* t.enums, yield* t.services, yield* t.extensions;
                        break;
                    case "message":
                        for (let n of t.nestedMessages)yield n, yield* e(n);
                        yield* t.nestedEnums, yield* t.nestedExtensions;
                }
            }(e))this.add(t);
            if (n) for (let r of e.dependencies)this.addFile(r, t, n);
        },
        add (e) {
            if ("extension" == e.kind) {
                let t = r.get(e.extendee.typeName);
                t || r.set(e.extendee.typeName, t = new Map()), t.set(e.number, e);
            }
            n.set(e.typeName, e);
        },
        get: (e)=>n.get(e),
        getFile: (e)=>i.get(e),
        getMessage (e) {
            let t = n.get(e);
            return (null == t ? void 0 : t.kind) == "message" ? t : void 0;
        },
        getEnum (e) {
            let t = n.get(e);
            return (null == t ? void 0 : t.kind) == "enum" ? t : void 0;
        },
        getExtension (e) {
            let t = n.get(e);
            return (null == t ? void 0 : t.kind) == "extension" ? t : void 0;
        },
        getExtensionFor (e, t) {
            var n;
            return null == (n = r.get(e.typeName)) ? void 0 : n.get(t);
        },
        getService (e) {
            let t = n.get(e);
            return (null == t ? void 0 : t.kind) == "service" ? t : void 0;
        }
    });
    if (!e.length) return a;
    if ("$typeName" in e[0] && "google.protobuf.FileDescriptorSet" == e[0].$typeName) {
        for (let n of e[0].file)null == t || t(n), oz(n, a);
        return a;
    }
    if ("$typeName" in e[0]) {
        let n = e[0], r = e[1], i = new Set();
        for (let e of [
            n,
            ...function e(t) {
                let n = [];
                for (let e of t.dependency){
                    if (void 0 != a.getFile(e) || i.has(e)) continue;
                    let o = r(e);
                    if (!o) throw Error(`Unable to resolve ${e}, imported by ${t.name}`);
                    "kind" in o ? a.addFile(o, !1, !0) : (i.add(o.name), n.push(o));
                }
                return n.concat(...n.map(e));
            }(n)
        ].reverse())null == t || t(e), oz(e, a);
    } else for (let t of e)for (let e of t.files)a.addFile(e);
    return a;
}
let ox = {
    998: {
        fieldPresence: 1,
        enumType: 2,
        repeatedFieldEncoding: 2,
        utf8Validation: 3,
        messageEncoding: 1,
        jsonFormat: 2,
        enforceNamingStyle: 2,
        defaultSymbolVisibility: 1,
        enforceProtoLimits: 1
    },
    999: {
        fieldPresence: 2,
        enumType: 1,
        repeatedFieldEncoding: 1,
        utf8Validation: 2,
        messageEncoding: 1,
        jsonFormat: 1,
        enforceNamingStyle: 2,
        defaultSymbolVisibility: 1,
        enforceProtoLimits: 1
    },
    1000: {
        fieldPresence: 1,
        enumType: 1,
        repeatedFieldEncoding: 1,
        utf8Validation: 2,
        messageEncoding: 1,
        jsonFormat: 1,
        enforceNamingStyle: 2,
        defaultSymbolVisibility: 1,
        enforceProtoLimits: 1
    },
    1001: {
        fieldPresence: 1,
        enumType: 1,
        repeatedFieldEncoding: 1,
        utf8Validation: 2,
        messageEncoding: 1,
        jsonFormat: 1,
        enforceNamingStyle: 1,
        defaultSymbolVisibility: 2,
        enforceProtoLimits: 1
    },
    1002: {
        fieldPresence: 1,
        enumType: 1,
        repeatedFieldEncoding: 1,
        utf8Validation: 2,
        messageEncoding: 1,
        jsonFormat: 1,
        enforceNamingStyle: 3,
        defaultSymbolVisibility: 4,
        enforceProtoLimits: 2
    }
};
function oz(e, t) {
    var n, r, i, a;
    let o = {
        kind: "file",
        proto: e,
        deprecated: null != (r = null == (n = e.options) ? void 0 : n.deprecated) && r,
        edition: function(e) {
            switch(e.syntax){
                case "":
                case "proto2":
                    return 998;
                case "proto3":
                    return 999;
                case "editions":
                    if (9999 === e.edition) return 1002;
                    if (e.edition in ox) return e.edition;
                    throw Error(`${e.name}: unsupported edition`);
                default:
                    throw Error(`${e.name}: unsupported syntax "${e.syntax}"`);
            }
        }(e),
        name: e.name.replace(/\.proto$/, ""),
        dependencies: (i = e, a = t, i.dependency.map((e)=>{
            let t = a.getFile(e);
            if (!t) throw Error(`Cannot find ${e}, imported by ${i.name}`);
            return t;
        })),
        enums: [],
        messages: [],
        extensions: [],
        services: [],
        toString: ()=>`file ${e.name}`
    }, l = new Map(), s = {
        get: (e)=>l.get(e),
        add (e) {
            var t;
            oQ((null == (t = e.proto.options) ? void 0 : t.mapEntry) === !0), l.set(e.typeName, e);
        }
    };
    for (let n of e.enumType)oP(n, o, void 0, t);
    for (let n of e.messageType)!function e(t, n, r, i, a) {
        var o, l, s, u;
        let c = {
            kind: "message",
            proto: t,
            deprecated: null != (l = null == (o = t.options) ? void 0 : o.deprecated) && l,
            file: n,
            parent: r,
            name: t.name,
            typeName: o$(t, r, n),
            fields: [],
            field: {},
            oneofs: [],
            members: [],
            nestedEnums: [],
            nestedMessages: [],
            nestedExtensions: [],
            toString () {
                return `message ${this.typeName}`;
            }
        };
        for (let e of ((null == (s = t.options) ? void 0 : s.mapEntry) === !0 ? a.add(c) : ((null != (u = null == r ? void 0 : r.nestedMessages) ? u : n.messages).push(c), i.add(c)), t.enumType))oP(e, n, c, i);
        for (let r of t.nestedType)e(r, n, c, i, a);
    }(n, o, void 0, t, s);
    for (let n of e.service)!function(e, t, n) {
        var r, i;
        let a = {
            kind: "service",
            proto: e,
            deprecated: null != (i = null == (r = e.options) ? void 0 : r.deprecated) && i,
            file: t,
            name: e.name,
            typeName: o$(e, void 0, t),
            methods: [],
            method: {},
            toString () {
                return `service ${this.typeName}`;
            }
        };
        for (let r of (t.services.push(a), n.add(a), e.method)){
            let e = function(e, t, n) {
                var r, i, a, o;
                let l;
                l = e.clientStreaming && e.serverStreaming ? "bidi_streaming" : e.clientStreaming ? "client_streaming" : e.serverStreaming ? "server_streaming" : "unary";
                let s = n.getMessage(oK(e.inputType)), u = n.getMessage(oK(e.outputType));
                oQ(s, `invalid MethodDescriptorProto: input_type ${e.inputType} not found`), oQ(u, `invalid MethodDescriptorProto: output_type ${e.inputType} not found`);
                let c = e.name;
                return {
                    kind: "rpc",
                    proto: e,
                    deprecated: null != (i = null == (r = e.options) ? void 0 : r.deprecated) && i,
                    parent: t,
                    name: c,
                    localName: oF(c.length ? oF(c[0].toLowerCase() + c.substring(1)) : c),
                    methodKind: l,
                    input: s,
                    output: u,
                    idempotency: null != (o = null == (a = e.options) ? void 0 : a.idempotencyLevel) ? o : 0,
                    toString: ()=>`rpc ${t.typeName}.${c}`
                };
            }(r, a, n);
            a.methods.push(e), a.method[e.localName] = e;
        }
    }(n, o, t);
    for (let e of (oD(o, t), l.values()))oL(e, t, s);
    for (let e of o.messages)oL(e, t, s), oD(e, t);
    t.addFile(o, !0);
}
function oD(e, t) {
    switch(e.kind){
        case "file":
            for (let n of e.proto.extension){
                let r = oJ(n, e, t);
                e.extensions.push(r), t.add(r);
            }
            break;
        case "message":
            for (let n of e.proto.extension){
                let r = oJ(n, e, t);
                e.nestedExtensions.push(r), t.add(r);
            }
            for (let n of e.nestedMessages)oD(n, t);
    }
}
function oL(e, t, n) {
    let r = e.proto.oneofDecl.map((t)=>{
        var n, r;
        return n = t, {
            kind: "oneof",
            proto: n,
            deprecated: !1,
            parent: r = e,
            fields: [],
            name: n.name,
            localName: oF(ow(n.name)),
            toString () {
                return `oneof ${r.typeName}.${this.name}`;
            }
        };
    }), i = new Set();
    for (let a of e.proto.field){
        let o = function(e, t) {
            if (!a4(e, "oneofIndex") || e.proto3Optional) return;
            let n = t[e.oneofIndex];
            return oQ(n, `invalid FieldDescriptorProto: oneof #${e.oneofIndex} for field #${e.number} not found`), n;
        }(a, r), l = oJ(a, e, t, o, n);
        e.fields.push(l), e.field[l.localName] = l, void 0 === o ? e.members.push(l) : (o.fields.push(l), i.has(o) || (i.add(o), e.members.push(o)));
    }
    for (let t of r.filter((e)=>i.has(e)))e.oneofs.push(t);
    for (let r of e.nestedMessages)oL(r, t, n);
}
function oP(e, t, n, r) {
    var i, a, o, l, s, u, c, d, p, f;
    let m = function(e, t) {
        var n;
        let r = ((n = e).substring(0, 1) + n.substring(1).replace(/[A-Z]/g, (e)=>"_" + e)).toLowerCase() + "_";
        for (let e of t){
            if (!e.name.toLowerCase().startsWith(r)) return;
            let t = e.name.substring(r.length);
            if (0 == t.length || /^\d/.test(t)) return;
        }
        return r;
    }(e.name, e.value), h = {
        kind: "enum",
        proto: e,
        deprecated: null != (a = null == (i = e.options) ? void 0 : i.deprecated) && a,
        file: t,
        parent: n,
        open: !0,
        name: e.name,
        typeName: o$(e, n, t),
        value: {},
        values: [],
        sharedPrefix: m,
        toString () {
            return `enum ${this.typeName}`;
        }
    };
    for (let t of (h.open = 1 == oM("enumType", {
        proto: (p = h).proto,
        parent: null != (f = p.parent) ? f : p.file
    }), r.add(h), e.value)){
        let e = t.name, n = {
            kind: "enum_value",
            proto: t,
            deprecated: null != (l = null == (o = t.options) ? void 0 : o.deprecated) && l,
            parent: h,
            name: e,
            localName: oF(void 0 == m ? e : e.substring(m.length)),
            number: t.number,
            jsonName: null != (s = function(e) {
                var t, n;
                let r;
                for (let i of null != (n = null == (t = e.options) ? void 0 : t.$unknown) ? n : []){
                    if (998 !== i.no || i.wireType !== ea.LengthDelimited) continue;
                    let e = new oE(new oE(i.data).bytes());
                    for(; e.pos < e.len;){
                        let [t, n] = e.tag();
                        1 === t && n === ea.LengthDelimited ? r = e.string() : e.skip(n, t);
                    }
                }
                return r;
            }(t)) ? s : e,
            toString: ()=>`enum value ${h.typeName}.${e}`
        };
        h.values.push(n), null != (c = h.value)[d = t.number] || (c[d] = n);
    }
    (null != (u = null == n ? void 0 : n.nestedEnums) ? u : t.enums).push(h);
}
function oJ(e, t, n, r, i) {
    var a, o, l, s, u;
    let c, d = void 0 === i, p = {
        kind: "field",
        proto: e,
        deprecated: null != (o = null == (a = e.options) ? void 0 : a.deprecated) && o,
        name: e.name,
        number: e.number,
        scalar: void 0,
        message: void 0,
        enum: void 0,
        presence: function(e, t, n, r) {
            if (2 == e.label) return 3;
            if (3 == e.label) return 2;
            if (t || e.proto3Optional || n) return 1;
            let i = oM("fieldPresence", {
                proto: e,
                parent: r
            });
            return 2 == i && (11 == e.type || 10 == e.type) ? 1 : i;
        }(e, r, d, t),
        utf8Validation: (s = e, 2 == oM("utf8Validation", {
            proto: s,
            parent: t
        })),
        listKind: void 0,
        mapKind: void 0,
        mapKey: void 0,
        delimitedEncoding: void 0,
        packed: void 0,
        longAsString: !1,
        getDefaultValue: void 0
    };
    if (d) {
        let r = "file" == t.kind ? t : t.file, i = "file" == t.kind ? void 0 : t, a = o$(e, i, r);
        p.kind = "extension", p.file = r, p.parent = i, p.oneof = void 0, p.typeName = a, p.jsonName = `[${a}]`, c = ()=>`extension ${a}`;
        let o = n.getMessage(oK(e.extendee));
        oQ(o, `invalid FieldDescriptorProto: extendee ${e.extendee} not found`), p.extendee = o;
    } else oQ("message" == t.kind), p.parent = t, p.oneof = r, p.localName = r ? ow(e.name) : oF(ow(e.name)), p.jsonName = e.jsonName, c = ()=>`field ${t.typeName}.${e.name}`;
    Object.defineProperty(p, "toString", {
        value: c,
        writable: !0,
        enumerable: !0,
        configurable: !0
    });
    let f = e.label, m = e.type, h = null == (l = e.options) ? void 0 : l.jstype;
    if (3 === f) {
        let r = 11 == m ? null == i ? void 0 : i.get(oK(e.typeName)) : void 0;
        if (r) {
            let e, t;
            p.fieldKind = "map";
            let { key: n, value: i } = (e = (u = r).fields.find((e)=>1 === e.number), t = u.fields.find((e)=>2 === e.number), oQ(e && "scalar" == e.fieldKind && e.scalar != ei.BYTES && e.scalar != ei.FLOAT && e.scalar != ei.DOUBLE && t && "list" != t.fieldKind && "map" != t.fieldKind), {
                key: e,
                value: t
            });
            return p.mapKey = n.scalar, p.mapKind = i.fieldKind, p.message = i.message, p.delimitedEncoding = !1, p.enum = i.enum, p.scalar = i.scalar, p;
        }
        switch(p.fieldKind = "list", m){
            case 11:
            case 10:
                p.listKind = "message", p.message = n.getMessage(oK(e.typeName)), oQ(p.message), p.delimitedEncoding = oj(e, t);
                break;
            case 14:
                p.listKind = "enum", p.enum = n.getEnum(oK(e.typeName)), oQ(p.enum);
                break;
            default:
                p.listKind = "scalar", p.scalar = m, p.longAsString = 1 == h;
        }
        return p.packed = function(e, t) {
            if (3 != e.label) return !1;
            switch(e.type){
                case 9:
                case 12:
                case 10:
                case 11:
                    return !1;
            }
            let n = e.options;
            return n && a4(n, "packed") ? n.packed : 1 == oM("repeatedFieldEncoding", {
                proto: e,
                parent: t
            });
        }(e, t), p;
    }
    switch(m){
        case 11:
        case 10:
            p.fieldKind = "message", p.message = n.getMessage(oK(e.typeName)), oQ(p.message, `invalid FieldDescriptorProto: type_name ${e.typeName} not found`), p.delimitedEncoding = oj(e, t), p.getDefaultValue = ()=>void 0;
            break;
        case 14:
            {
                let t = n.getEnum(oK(e.typeName));
                oQ(void 0 !== t, `invalid FieldDescriptorProto: type_name ${e.typeName} not found`), p.fieldKind = "enum", p.enum = n.getEnum(oK(e.typeName)), p.getDefaultValue = ()=>a4(e, "defaultValue") ? function(e, t) {
                        let n = e.values.find((e)=>e.name === t);
                        if (!n) throw Error(`cannot parse ${e} default value: ${t}`);
                        return n.number;
                    }(t, e.defaultValue) : void 0;
                break;
            }
        default:
            p.fieldKind = "scalar", p.scalar = m, p.longAsString = 1 == h, p.getDefaultValue = ()=>a4(e, "defaultValue") ? function(e, t) {
                    switch(e){
                        case ei.STRING:
                            return t;
                        case ei.BYTES:
                            {
                                let n = function(e) {
                                    let t = [], n = {
                                        tail: e,
                                        c: "",
                                        next () {
                                            return 0 != this.tail.length && (this.c = this.tail[0], this.tail = this.tail.substring(1), !0);
                                        },
                                        take (e) {
                                            if (this.tail.length >= e) {
                                                let t = this.tail.substring(0, e);
                                                return this.tail = this.tail.substring(e), t;
                                            }
                                            return !1;
                                        }
                                    };
                                    for(; n.next();)if ("\\" === n.c) {
                                        if (n.next()) switch(n.c){
                                            case "\\":
                                                t.push(n.c.charCodeAt(0));
                                                break;
                                            case "b":
                                                t.push(0x08);
                                                break;
                                            case "f":
                                                t.push(0x0c);
                                                break;
                                            case "n":
                                                t.push(0x0a);
                                                break;
                                            case "r":
                                                t.push(0x0d);
                                                break;
                                            case "t":
                                                t.push(0x09);
                                                break;
                                            case "v":
                                                t.push(0x0b);
                                                break;
                                            case "0":
                                            case "1":
                                            case "2":
                                            case "3":
                                            case "4":
                                            case "5":
                                            case "6":
                                            case "7":
                                                {
                                                    let e = n.c, r = n.take(2);
                                                    if (!1 === r) return !1;
                                                    let i = parseInt(e + r, 8);
                                                    if (Number.isNaN(i)) return !1;
                                                    t.push(i);
                                                    break;
                                                }
                                            case "x":
                                                {
                                                    let e = n.c, r = n.take(2);
                                                    if (!1 === r) return !1;
                                                    let i = parseInt(e + r, 16);
                                                    if (Number.isNaN(i)) return !1;
                                                    t.push(i);
                                                    break;
                                                }
                                            case "u":
                                                {
                                                    let e = n.c, r = n.take(4);
                                                    if (!1 === r) return !1;
                                                    let i = parseInt(e + r, 16);
                                                    if (Number.isNaN(i)) return !1;
                                                    let a = new Uint8Array(4);
                                                    new DataView(a.buffer).setInt32(0, i, !0), t.push(a[0], a[1], a[2], a[3]);
                                                    break;
                                                }
                                            case "U":
                                                {
                                                    let e = n.c, r = n.take(8);
                                                    if (!1 === r) return !1;
                                                    let i = a0.uEnc(e + r), a = new Uint8Array(8), o = new DataView(a.buffer);
                                                    o.setInt32(0, i.lo, !0), o.setInt32(4, i.hi, !0), t.push(a[0], a[1], a[2], a[3], a[4], a[5], a[6], a[7]);
                                                }
                                        }
                                    } else t.push(n.c.charCodeAt(0));
                                    return new Uint8Array(t);
                                }(t);
                                if (!1 === n) throw Error(`cannot parse ${ei[e]} default value: ${t}`);
                                return n;
                            }
                        case ei.INT64:
                        case ei.SFIXED64:
                        case ei.SINT64:
                            return a0.parse(t);
                        case ei.UINT64:
                        case ei.FIXED64:
                            return a0.uParse(t);
                        case ei.DOUBLE:
                        case ei.FLOAT:
                            switch(t){
                                case "inf":
                                    return 1 / 0;
                                case "-inf":
                                    return -1 / 0;
                                case "nan":
                                    return 0 / 0;
                                default:
                                    return parseFloat(t);
                            }
                        case ei.BOOL:
                            return "true" === t;
                        case ei.INT32:
                        case ei.UINT32:
                        case ei.SINT32:
                        case ei.FIXED32:
                        case ei.SFIXED32:
                            return parseInt(t, 10);
                    }
                }(m, e.defaultValue) : void 0;
    }
    return p;
}
function o$(e, t, n) {
    return t ? `${t.typeName}.${e.name}` : n.proto.package.length > 0 ? `${n.proto.package}.${e.name}` : `${e.name}`;
}
function oK(e) {
    return e.startsWith(".") ? e.substring(1) : e;
}
function oj(e, t) {
    return 10 == e.type || 2 == oM("messageEncoding", {
        proto: e,
        parent: t
    });
}
function oM(e, t) {
    var n, r;
    let i = null == (n = t.proto.options) ? void 0 : n.features;
    if (i) {
        let t = i[e];
        if (0 != t) return t;
    }
    if ("kind" in t) {
        if ("message" == t.kind) return oM(e, null != (r = t.parent) ? r : t.file);
        let n = ox[t.edition];
        if (!n) throw Error(`feature default for edition ${t.edition} not found`);
        return n[e];
    }
    return oM(e, t.parent);
}
function oQ(e, t) {
    if (!e) throw Error(t);
}
function oH(e) {
    var t, n, r, i, a, o, l, s;
    return Object.assign(Object.create({
        visibility: 0
    }), {
        $typeName: "google.protobuf.DescriptorProto",
        name: e.name,
        field: null != (n = null == (t = e.field) ? void 0 : t.map(oq)) ? n : [],
        extension: [],
        nestedType: null != (i = null == (r = e.nestedType) ? void 0 : r.map(oH)) ? i : [],
        enumType: null != (o = null == (a = e.enumType) ? void 0 : a.map(o0)) ? o : [],
        extensionRange: null != (s = null == (l = e.extensionRange) ? void 0 : l.map((e)=>Object.assign({
                $typeName: "google.protobuf.DescriptorProto.ExtensionRange"
            }, e))) ? s : [],
        oneofDecl: [],
        reservedRange: [],
        reservedName: []
    });
}
function oq(e) {
    var t, n, r, i;
    return Object.assign(Object.create({
        label: 1,
        typeName: "",
        extendee: "",
        defaultValue: "",
        oneofIndex: 0,
        jsonName: "",
        proto3Optional: !1
    }), Object.assign(Object.assign({
        $typeName: "google.protobuf.FieldDescriptorProto"
    }, e), {
        options: e.options ? (t = e.options, Object.assign(Object.create({
            ctype: 0,
            packed: !1,
            jstype: 0,
            lazy: !1,
            unverifiedLazy: !1,
            deprecated: !1,
            weak: !1,
            debugRedact: !1,
            retention: 0
        }), Object.assign(Object.assign({
            $typeName: "google.protobuf.FieldOptions"
        }, t), {
            targets: null != (n = t.targets) ? n : [],
            editionDefaults: null != (i = null == (r = t.editionDefaults) ? void 0 : r.map((e)=>Object.assign({
                    $typeName: "google.protobuf.FieldOptions.EditionDefault"
                }, e))) ? i : [],
            uninterpretedOption: []
        }))) : void 0
    }));
}
function o0(e) {
    return Object.assign(Object.create({
        visibility: 0
    }), {
        $typeName: "google.protobuf.EnumDescriptorProto",
        name: e.name,
        reservedName: [],
        reservedRange: [],
        value: e.value.map((e)=>Object.assign({
                $typeName: "google.protobuf.EnumValueDescriptorProto"
            }, e))
    });
}
function o1(e, t, ...n) {
    return n.reduce((e, t)=>e.nestedMessages[t], e.messages[t]);
}
let o2 = o1(((f = (b = {
    name: "google/protobuf/descriptor.proto",
    package: "google.protobuf",
    messageType: [
        {
            name: "FileDescriptorSet",
            field: [
                {
                    name: "file",
                    number: 1,
                    type: 11,
                    label: 3,
                    typeName: ".google.protobuf.FileDescriptorProto"
                }
            ],
            extensionRange: [
                {
                    start: 536000000,
                    end: 536000001
                }
            ]
        },
        {
            name: "FileDescriptorProto",
            field: [
                {
                    name: "name",
                    number: 1,
                    type: 9,
                    label: 1
                },
                {
                    name: "package",
                    number: 2,
                    type: 9,
                    label: 1
                },
                {
                    name: "dependency",
                    number: 3,
                    type: 9,
                    label: 3
                },
                {
                    name: "public_dependency",
                    number: 10,
                    type: 5,
                    label: 3
                },
                {
                    name: "weak_dependency",
                    number: 11,
                    type: 5,
                    label: 3
                },
                {
                    name: "option_dependency",
                    number: 15,
                    type: 9,
                    label: 3
                },
                {
                    name: "message_type",
                    number: 4,
                    type: 11,
                    label: 3,
                    typeName: ".google.protobuf.DescriptorProto"
                },
                {
                    name: "enum_type",
                    number: 5,
                    type: 11,
                    label: 3,
                    typeName: ".google.protobuf.EnumDescriptorProto"
                },
                {
                    name: "service",
                    number: 6,
                    type: 11,
                    label: 3,
                    typeName: ".google.protobuf.ServiceDescriptorProto"
                },
                {
                    name: "extension",
                    number: 7,
                    type: 11,
                    label: 3,
                    typeName: ".google.protobuf.FieldDescriptorProto"
                },
                {
                    name: "options",
                    number: 8,
                    type: 11,
                    label: 1,
                    typeName: ".google.protobuf.FileOptions"
                },
                {
                    name: "source_code_info",
                    number: 9,
                    type: 11,
                    label: 1,
                    typeName: ".google.protobuf.SourceCodeInfo"
                },
                {
                    name: "syntax",
                    number: 12,
                    type: 9,
                    label: 1
                },
                {
                    name: "edition",
                    number: 14,
                    type: 14,
                    label: 1,
                    typeName: ".google.protobuf.Edition"
                }
            ]
        },
        {
            name: "DescriptorProto",
            field: [
                {
                    name: "name",
                    number: 1,
                    type: 9,
                    label: 1
                },
                {
                    name: "field",
                    number: 2,
                    type: 11,
                    label: 3,
                    typeName: ".google.protobuf.FieldDescriptorProto"
                },
                {
                    name: "extension",
                    number: 6,
                    type: 11,
                    label: 3,
                    typeName: ".google.protobuf.FieldDescriptorProto"
                },
                {
                    name: "nested_type",
                    number: 3,
                    type: 11,
                    label: 3,
                    typeName: ".google.protobuf.DescriptorProto"
                },
                {
                    name: "enum_type",
                    number: 4,
                    type: 11,
                    label: 3,
                    typeName: ".google.protobuf.EnumDescriptorProto"
                },
                {
                    name: "extension_range",
                    number: 5,
                    type: 11,
                    label: 3,
                    typeName: ".google.protobuf.DescriptorProto.ExtensionRange"
                },
                {
                    name: "oneof_decl",
                    number: 8,
                    type: 11,
                    label: 3,
                    typeName: ".google.protobuf.OneofDescriptorProto"
                },
                {
                    name: "options",
                    number: 7,
                    type: 11,
                    label: 1,
                    typeName: ".google.protobuf.MessageOptions"
                },
                {
                    name: "reserved_range",
                    number: 9,
                    type: 11,
                    label: 3,
                    typeName: ".google.protobuf.DescriptorProto.ReservedRange"
                },
                {
                    name: "reserved_name",
                    number: 10,
                    type: 9,
                    label: 3
                },
                {
                    name: "visibility",
                    number: 11,
                    type: 14,
                    label: 1,
                    typeName: ".google.protobuf.SymbolVisibility"
                }
            ],
            nestedType: [
                {
                    name: "ExtensionRange",
                    field: [
                        {
                            name: "start",
                            number: 1,
                            type: 5,
                            label: 1
                        },
                        {
                            name: "end",
                            number: 2,
                            type: 5,
                            label: 1
                        },
                        {
                            name: "options",
                            number: 3,
                            type: 11,
                            label: 1,
                            typeName: ".google.protobuf.ExtensionRangeOptions"
                        }
                    ]
                },
                {
                    name: "ReservedRange",
                    field: [
                        {
                            name: "start",
                            number: 1,
                            type: 5,
                            label: 1
                        },
                        {
                            name: "end",
                            number: 2,
                            type: 5,
                            label: 1
                        }
                    ]
                }
            ]
        },
        {
            name: "ExtensionRangeOptions",
            field: [
                {
                    name: "uninterpreted_option",
                    number: 999,
                    type: 11,
                    label: 3,
                    typeName: ".google.protobuf.UninterpretedOption"
                },
                {
                    name: "declaration",
                    number: 2,
                    type: 11,
                    label: 3,
                    typeName: ".google.protobuf.ExtensionRangeOptions.Declaration",
                    options: {
                        retention: 2
                    }
                },
                {
                    name: "features",
                    number: 50,
                    type: 11,
                    label: 1,
                    typeName: ".google.protobuf.FeatureSet"
                },
                {
                    name: "verification",
                    number: 3,
                    type: 14,
                    label: 1,
                    typeName: ".google.protobuf.ExtensionRangeOptions.VerificationState",
                    defaultValue: "UNVERIFIED",
                    options: {
                        retention: 2
                    }
                }
            ],
            nestedType: [
                {
                    name: "Declaration",
                    field: [
                        {
                            name: "number",
                            number: 1,
                            type: 5,
                            label: 1
                        },
                        {
                            name: "full_name",
                            number: 2,
                            type: 9,
                            label: 1
                        },
                        {
                            name: "type",
                            number: 3,
                            type: 9,
                            label: 1
                        },
                        {
                            name: "reserved",
                            number: 5,
                            type: 8,
                            label: 1
                        },
                        {
                            name: "repeated",
                            number: 6,
                            type: 8,
                            label: 1
                        }
                    ]
                }
            ],
            enumType: [
                {
                    name: "VerificationState",
                    value: [
                        {
                            name: "DECLARATION",
                            number: 0
                        },
                        {
                            name: "UNVERIFIED",
                            number: 1
                        }
                    ]
                }
            ],
            extensionRange: [
                {
                    start: 990,
                    end: 999
                },
                {
                    start: 1000,
                    end: 536870912
                }
            ]
        },
        {
            name: "FieldDescriptorProto",
            field: [
                {
                    name: "name",
                    number: 1,
                    type: 9,
                    label: 1
                },
                {
                    name: "number",
                    number: 3,
                    type: 5,
                    label: 1
                },
                {
                    name: "label",
                    number: 4,
                    type: 14,
                    label: 1,
                    typeName: ".google.protobuf.FieldDescriptorProto.Label"
                },
                {
                    name: "type",
                    number: 5,
                    type: 14,
                    label: 1,
                    typeName: ".google.protobuf.FieldDescriptorProto.Type"
                },
                {
                    name: "type_name",
                    number: 6,
                    type: 9,
                    label: 1
                },
                {
                    name: "extendee",
                    number: 2,
                    type: 9,
                    label: 1
                },
                {
                    name: "default_value",
                    number: 7,
                    type: 9,
                    label: 1
                },
                {
                    name: "oneof_index",
                    number: 9,
                    type: 5,
                    label: 1
                },
                {
                    name: "json_name",
                    number: 10,
                    type: 9,
                    label: 1
                },
                {
                    name: "options",
                    number: 8,
                    type: 11,
                    label: 1,
                    typeName: ".google.protobuf.FieldOptions"
                },
                {
                    name: "proto3_optional",
                    number: 17,
                    type: 8,
                    label: 1
                }
            ],
            enumType: [
                {
                    name: "Type",
                    value: [
                        {
                            name: "TYPE_DOUBLE",
                            number: 1
                        },
                        {
                            name: "TYPE_FLOAT",
                            number: 2
                        },
                        {
                            name: "TYPE_INT64",
                            number: 3
                        },
                        {
                            name: "TYPE_UINT64",
                            number: 4
                        },
                        {
                            name: "TYPE_INT32",
                            number: 5
                        },
                        {
                            name: "TYPE_FIXED64",
                            number: 6
                        },
                        {
                            name: "TYPE_FIXED32",
                            number: 7
                        },
                        {
                            name: "TYPE_BOOL",
                            number: 8
                        },
                        {
                            name: "TYPE_STRING",
                            number: 9
                        },
                        {
                            name: "TYPE_GROUP",
                            number: 10
                        },
                        {
                            name: "TYPE_MESSAGE",
                            number: 11
                        },
                        {
                            name: "TYPE_BYTES",
                            number: 12
                        },
                        {
                            name: "TYPE_UINT32",
                            number: 13
                        },
                        {
                            name: "TYPE_ENUM",
                            number: 14
                        },
                        {
                            name: "TYPE_SFIXED32",
                            number: 15
                        },
                        {
                            name: "TYPE_SFIXED64",
                            number: 16
                        },
                        {
                            name: "TYPE_SINT32",
                            number: 17
                        },
                        {
                            name: "TYPE_SINT64",
                            number: 18
                        }
                    ]
                },
                {
                    name: "Label",
                    value: [
                        {
                            name: "LABEL_OPTIONAL",
                            number: 1
                        },
                        {
                            name: "LABEL_REPEATED",
                            number: 3
                        },
                        {
                            name: "LABEL_REQUIRED",
                            number: 2
                        }
                    ]
                }
            ]
        },
        {
            name: "OneofDescriptorProto",
            field: [
                {
                    name: "name",
                    number: 1,
                    type: 9,
                    label: 1
                },
                {
                    name: "options",
                    number: 2,
                    type: 11,
                    label: 1,
                    typeName: ".google.protobuf.OneofOptions"
                }
            ]
        },
        {
            name: "EnumDescriptorProto",
            field: [
                {
                    name: "name",
                    number: 1,
                    type: 9,
                    label: 1
                },
                {
                    name: "value",
                    number: 2,
                    type: 11,
                    label: 3,
                    typeName: ".google.protobuf.EnumValueDescriptorProto"
                },
                {
                    name: "options",
                    number: 3,
                    type: 11,
                    label: 1,
                    typeName: ".google.protobuf.EnumOptions"
                },
                {
                    name: "reserved_range",
                    number: 4,
                    type: 11,
                    label: 3,
                    typeName: ".google.protobuf.EnumDescriptorProto.EnumReservedRange"
                },
                {
                    name: "reserved_name",
                    number: 5,
                    type: 9,
                    label: 3
                },
                {
                    name: "visibility",
                    number: 6,
                    type: 14,
                    label: 1,
                    typeName: ".google.protobuf.SymbolVisibility"
                }
            ],
            nestedType: [
                {
                    name: "EnumReservedRange",
                    field: [
                        {
                            name: "start",
                            number: 1,
                            type: 5,
                            label: 1
                        },
                        {
                            name: "end",
                            number: 2,
                            type: 5,
                            label: 1
                        }
                    ]
                }
            ]
        },
        {
            name: "EnumValueDescriptorProto",
            field: [
                {
                    name: "name",
                    number: 1,
                    type: 9,
                    label: 1
                },
                {
                    name: "number",
                    number: 2,
                    type: 5,
                    label: 1
                },
                {
                    name: "options",
                    number: 3,
                    type: 11,
                    label: 1,
                    typeName: ".google.protobuf.EnumValueOptions"
                }
            ]
        },
        {
            name: "ServiceDescriptorProto",
            field: [
                {
                    name: "name",
                    number: 1,
                    type: 9,
                    label: 1
                },
                {
                    name: "method",
                    number: 2,
                    type: 11,
                    label: 3,
                    typeName: ".google.protobuf.MethodDescriptorProto"
                },
                {
                    name: "options",
                    number: 3,
                    type: 11,
                    label: 1,
                    typeName: ".google.protobuf.ServiceOptions"
                }
            ]
        },
        {
            name: "MethodDescriptorProto",
            field: [
                {
                    name: "name",
                    number: 1,
                    type: 9,
                    label: 1
                },
                {
                    name: "input_type",
                    number: 2,
                    type: 9,
                    label: 1
                },
                {
                    name: "output_type",
                    number: 3,
                    type: 9,
                    label: 1
                },
                {
                    name: "options",
                    number: 4,
                    type: 11,
                    label: 1,
                    typeName: ".google.protobuf.MethodOptions"
                },
                {
                    name: "client_streaming",
                    number: 5,
                    type: 8,
                    label: 1,
                    defaultValue: "false"
                },
                {
                    name: "server_streaming",
                    number: 6,
                    type: 8,
                    label: 1,
                    defaultValue: "false"
                }
            ]
        },
        {
            name: "FileOptions",
            field: [
                {
                    name: "java_package",
                    number: 1,
                    type: 9,
                    label: 1
                },
                {
                    name: "java_outer_classname",
                    number: 8,
                    type: 9,
                    label: 1
                },
                {
                    name: "java_multiple_files",
                    number: 10,
                    type: 8,
                    label: 1,
                    defaultValue: "false",
                    options: {}
                },
                {
                    name: "java_generate_equals_and_hash",
                    number: 20,
                    type: 8,
                    label: 1,
                    options: {
                        deprecated: !0
                    }
                },
                {
                    name: "java_string_check_utf8",
                    number: 27,
                    type: 8,
                    label: 1,
                    defaultValue: "false"
                },
                {
                    name: "optimize_for",
                    number: 9,
                    type: 14,
                    label: 1,
                    typeName: ".google.protobuf.FileOptions.OptimizeMode",
                    defaultValue: "SPEED"
                },
                {
                    name: "go_package",
                    number: 11,
                    type: 9,
                    label: 1
                },
                {
                    name: "cc_generic_services",
                    number: 16,
                    type: 8,
                    label: 1,
                    defaultValue: "false"
                },
                {
                    name: "java_generic_services",
                    number: 17,
                    type: 8,
                    label: 1,
                    defaultValue: "false"
                },
                {
                    name: "py_generic_services",
                    number: 18,
                    type: 8,
                    label: 1,
                    defaultValue: "false"
                },
                {
                    name: "deprecated",
                    number: 23,
                    type: 8,
                    label: 1,
                    defaultValue: "false"
                },
                {
                    name: "cc_enable_arenas",
                    number: 31,
                    type: 8,
                    label: 1,
                    defaultValue: "true",
                    options: {}
                },
                {
                    name: "objc_class_prefix",
                    number: 36,
                    type: 9,
                    label: 1
                },
                {
                    name: "csharp_namespace",
                    number: 37,
                    type: 9,
                    label: 1
                },
                {
                    name: "swift_prefix",
                    number: 39,
                    type: 9,
                    label: 1
                },
                {
                    name: "php_class_prefix",
                    number: 40,
                    type: 9,
                    label: 1
                },
                {
                    name: "php_namespace",
                    number: 41,
                    type: 9,
                    label: 1
                },
                {
                    name: "php_metadata_namespace",
                    number: 44,
                    type: 9,
                    label: 1
                },
                {
                    name: "ruby_package",
                    number: 45,
                    type: 9,
                    label: 1
                },
                {
                    name: "features",
                    number: 50,
                    type: 11,
                    label: 1,
                    typeName: ".google.protobuf.FeatureSet"
                },
                {
                    name: "uninterpreted_option",
                    number: 999,
                    type: 11,
                    label: 3,
                    typeName: ".google.protobuf.UninterpretedOption"
                }
            ],
            enumType: [
                {
                    name: "OptimizeMode",
                    value: [
                        {
                            name: "SPEED",
                            number: 1
                        },
                        {
                            name: "CODE_SIZE",
                            number: 2
                        },
                        {
                            name: "LITE_RUNTIME",
                            number: 3
                        }
                    ]
                }
            ],
            extensionRange: [
                {
                    start: 990,
                    end: 999
                },
                {
                    start: 1000,
                    end: 536870912
                }
            ]
        },
        {
            name: "MessageOptions",
            field: [
                {
                    name: "message_set_wire_format",
                    number: 1,
                    type: 8,
                    label: 1,
                    defaultValue: "false"
                },
                {
                    name: "no_standard_descriptor_accessor",
                    number: 2,
                    type: 8,
                    label: 1,
                    defaultValue: "false"
                },
                {
                    name: "deprecated",
                    number: 3,
                    type: 8,
                    label: 1,
                    defaultValue: "false"
                },
                {
                    name: "map_entry",
                    number: 7,
                    type: 8,
                    label: 1
                },
                {
                    name: "deprecated_legacy_json_field_conflicts",
                    number: 11,
                    type: 8,
                    label: 1,
                    options: {
                        deprecated: !0
                    }
                },
                {
                    name: "features",
                    number: 12,
                    type: 11,
                    label: 1,
                    typeName: ".google.protobuf.FeatureSet"
                },
                {
                    name: "uninterpreted_option",
                    number: 999,
                    type: 11,
                    label: 3,
                    typeName: ".google.protobuf.UninterpretedOption"
                }
            ],
            extensionRange: [
                {
                    start: 990,
                    end: 999
                },
                {
                    start: 1000,
                    end: 536870912
                }
            ]
        },
        {
            name: "FieldOptions",
            field: [
                {
                    name: "ctype",
                    number: 1,
                    type: 14,
                    label: 1,
                    typeName: ".google.protobuf.FieldOptions.CType",
                    defaultValue: "STRING"
                },
                {
                    name: "packed",
                    number: 2,
                    type: 8,
                    label: 1
                },
                {
                    name: "jstype",
                    number: 6,
                    type: 14,
                    label: 1,
                    typeName: ".google.protobuf.FieldOptions.JSType",
                    defaultValue: "JS_NORMAL"
                },
                {
                    name: "lazy",
                    number: 5,
                    type: 8,
                    label: 1,
                    defaultValue: "false"
                },
                {
                    name: "unverified_lazy",
                    number: 15,
                    type: 8,
                    label: 1,
                    defaultValue: "false"
                },
                {
                    name: "deprecated",
                    number: 3,
                    type: 8,
                    label: 1,
                    defaultValue: "false"
                },
                {
                    name: "weak",
                    number: 10,
                    type: 8,
                    label: 1,
                    defaultValue: "false",
                    options: {
                        deprecated: !0
                    }
                },
                {
                    name: "debug_redact",
                    number: 16,
                    type: 8,
                    label: 1,
                    defaultValue: "false"
                },
                {
                    name: "retention",
                    number: 17,
                    type: 14,
                    label: 1,
                    typeName: ".google.protobuf.FieldOptions.OptionRetention"
                },
                {
                    name: "targets",
                    number: 19,
                    type: 14,
                    label: 3,
                    typeName: ".google.protobuf.FieldOptions.OptionTargetType"
                },
                {
                    name: "edition_defaults",
                    number: 20,
                    type: 11,
                    label: 3,
                    typeName: ".google.protobuf.FieldOptions.EditionDefault"
                },
                {
                    name: "features",
                    number: 21,
                    type: 11,
                    label: 1,
                    typeName: ".google.protobuf.FeatureSet"
                },
                {
                    name: "feature_support",
                    number: 22,
                    type: 11,
                    label: 1,
                    typeName: ".google.protobuf.FieldOptions.FeatureSupport"
                },
                {
                    name: "uninterpreted_option",
                    number: 999,
                    type: 11,
                    label: 3,
                    typeName: ".google.protobuf.UninterpretedOption"
                }
            ],
            nestedType: [
                {
                    name: "EditionDefault",
                    field: [
                        {
                            name: "edition",
                            number: 3,
                            type: 14,
                            label: 1,
                            typeName: ".google.protobuf.Edition"
                        },
                        {
                            name: "value",
                            number: 2,
                            type: 9,
                            label: 1
                        }
                    ]
                },
                {
                    name: "FeatureSupport",
                    field: [
                        {
                            name: "edition_introduced",
                            number: 1,
                            type: 14,
                            label: 1,
                            typeName: ".google.protobuf.Edition"
                        },
                        {
                            name: "edition_deprecated",
                            number: 2,
                            type: 14,
                            label: 1,
                            typeName: ".google.protobuf.Edition"
                        },
                        {
                            name: "deprecation_warning",
                            number: 3,
                            type: 9,
                            label: 1
                        },
                        {
                            name: "edition_removed",
                            number: 4,
                            type: 14,
                            label: 1,
                            typeName: ".google.protobuf.Edition"
                        },
                        {
                            name: "removal_error",
                            number: 5,
                            type: 9,
                            label: 1
                        }
                    ]
                }
            ],
            enumType: [
                {
                    name: "CType",
                    value: [
                        {
                            name: "STRING",
                            number: 0
                        },
                        {
                            name: "CORD",
                            number: 1
                        },
                        {
                            name: "STRING_PIECE",
                            number: 2
                        }
                    ]
                },
                {
                    name: "JSType",
                    value: [
                        {
                            name: "JS_NORMAL",
                            number: 0
                        },
                        {
                            name: "JS_STRING",
                            number: 1
                        },
                        {
                            name: "JS_NUMBER",
                            number: 2
                        }
                    ]
                },
                {
                    name: "OptionRetention",
                    value: [
                        {
                            name: "RETENTION_UNKNOWN",
                            number: 0
                        },
                        {
                            name: "RETENTION_RUNTIME",
                            number: 1
                        },
                        {
                            name: "RETENTION_SOURCE",
                            number: 2
                        }
                    ]
                },
                {
                    name: "OptionTargetType",
                    value: [
                        {
                            name: "TARGET_TYPE_UNKNOWN",
                            number: 0
                        },
                        {
                            name: "TARGET_TYPE_FILE",
                            number: 1
                        },
                        {
                            name: "TARGET_TYPE_EXTENSION_RANGE",
                            number: 2
                        },
                        {
                            name: "TARGET_TYPE_MESSAGE",
                            number: 3
                        },
                        {
                            name: "TARGET_TYPE_FIELD",
                            number: 4
                        },
                        {
                            name: "TARGET_TYPE_ONEOF",
                            number: 5
                        },
                        {
                            name: "TARGET_TYPE_ENUM",
                            number: 6
                        },
                        {
                            name: "TARGET_TYPE_ENUM_ENTRY",
                            number: 7
                        },
                        {
                            name: "TARGET_TYPE_SERVICE",
                            number: 8
                        },
                        {
                            name: "TARGET_TYPE_METHOD",
                            number: 9
                        }
                    ]
                }
            ],
            extensionRange: [
                {
                    start: 990,
                    end: 999
                },
                {
                    start: 1000,
                    end: 536870912
                }
            ]
        },
        {
            name: "OneofOptions",
            field: [
                {
                    name: "features",
                    number: 1,
                    type: 11,
                    label: 1,
                    typeName: ".google.protobuf.FeatureSet"
                },
                {
                    name: "uninterpreted_option",
                    number: 999,
                    type: 11,
                    label: 3,
                    typeName: ".google.protobuf.UninterpretedOption"
                }
            ],
            extensionRange: [
                {
                    start: 990,
                    end: 999
                },
                {
                    start: 1000,
                    end: 536870912
                }
            ]
        },
        {
            name: "EnumOptions",
            field: [
                {
                    name: "allow_alias",
                    number: 2,
                    type: 8,
                    label: 1
                },
                {
                    name: "deprecated",
                    number: 3,
                    type: 8,
                    label: 1,
                    defaultValue: "false"
                },
                {
                    name: "deprecated_legacy_json_field_conflicts",
                    number: 6,
                    type: 8,
                    label: 1,
                    options: {
                        deprecated: !0
                    }
                },
                {
                    name: "features",
                    number: 7,
                    type: 11,
                    label: 1,
                    typeName: ".google.protobuf.FeatureSet"
                },
                {
                    name: "uninterpreted_option",
                    number: 999,
                    type: 11,
                    label: 3,
                    typeName: ".google.protobuf.UninterpretedOption"
                }
            ],
            extensionRange: [
                {
                    start: 990,
                    end: 999
                },
                {
                    start: 1000,
                    end: 536870912
                }
            ]
        },
        {
            name: "EnumValueOptions",
            field: [
                {
                    name: "deprecated",
                    number: 1,
                    type: 8,
                    label: 1,
                    defaultValue: "false"
                },
                {
                    name: "features",
                    number: 2,
                    type: 11,
                    label: 1,
                    typeName: ".google.protobuf.FeatureSet"
                },
                {
                    name: "debug_redact",
                    number: 3,
                    type: 8,
                    label: 1,
                    defaultValue: "false"
                },
                {
                    name: "feature_support",
                    number: 4,
                    type: 11,
                    label: 1,
                    typeName: ".google.protobuf.FieldOptions.FeatureSupport"
                },
                {
                    name: "uninterpreted_option",
                    number: 999,
                    type: 11,
                    label: 3,
                    typeName: ".google.protobuf.UninterpretedOption"
                }
            ],
            extensionRange: [
                {
                    start: 990,
                    end: 999
                },
                {
                    start: 1000,
                    end: 536870912
                }
            ]
        },
        {
            name: "ServiceOptions",
            field: [
                {
                    name: "features",
                    number: 34,
                    type: 11,
                    label: 1,
                    typeName: ".google.protobuf.FeatureSet"
                },
                {
                    name: "deprecated",
                    number: 33,
                    type: 8,
                    label: 1,
                    defaultValue: "false"
                },
                {
                    name: "uninterpreted_option",
                    number: 999,
                    type: 11,
                    label: 3,
                    typeName: ".google.protobuf.UninterpretedOption"
                }
            ],
            extensionRange: [
                {
                    start: 990,
                    end: 999
                },
                {
                    start: 1000,
                    end: 536870912
                }
            ]
        },
        {
            name: "MethodOptions",
            field: [
                {
                    name: "deprecated",
                    number: 33,
                    type: 8,
                    label: 1,
                    defaultValue: "false"
                },
                {
                    name: "idempotency_level",
                    number: 34,
                    type: 14,
                    label: 1,
                    typeName: ".google.protobuf.MethodOptions.IdempotencyLevel",
                    defaultValue: "IDEMPOTENCY_UNKNOWN"
                },
                {
                    name: "features",
                    number: 35,
                    type: 11,
                    label: 1,
                    typeName: ".google.protobuf.FeatureSet"
                },
                {
                    name: "uninterpreted_option",
                    number: 999,
                    type: 11,
                    label: 3,
                    typeName: ".google.protobuf.UninterpretedOption"
                }
            ],
            enumType: [
                {
                    name: "IdempotencyLevel",
                    value: [
                        {
                            name: "IDEMPOTENCY_UNKNOWN",
                            number: 0
                        },
                        {
                            name: "NO_SIDE_EFFECTS",
                            number: 1
                        },
                        {
                            name: "IDEMPOTENT",
                            number: 2
                        }
                    ]
                }
            ],
            extensionRange: [
                {
                    start: 990,
                    end: 999
                },
                {
                    start: 1000,
                    end: 536870912
                }
            ]
        },
        {
            name: "UninterpretedOption",
            field: [
                {
                    name: "name",
                    number: 2,
                    type: 11,
                    label: 3,
                    typeName: ".google.protobuf.UninterpretedOption.NamePart"
                },
                {
                    name: "identifier_value",
                    number: 3,
                    type: 9,
                    label: 1
                },
                {
                    name: "positive_int_value",
                    number: 4,
                    type: 4,
                    label: 1
                },
                {
                    name: "negative_int_value",
                    number: 5,
                    type: 3,
                    label: 1
                },
                {
                    name: "double_value",
                    number: 6,
                    type: 1,
                    label: 1
                },
                {
                    name: "string_value",
                    number: 7,
                    type: 12,
                    label: 1
                },
                {
                    name: "aggregate_value",
                    number: 8,
                    type: 9,
                    label: 1
                }
            ],
            nestedType: [
                {
                    name: "NamePart",
                    field: [
                        {
                            name: "name_part",
                            number: 1,
                            type: 9,
                            label: 2
                        },
                        {
                            name: "is_extension",
                            number: 2,
                            type: 8,
                            label: 2
                        }
                    ]
                }
            ]
        },
        {
            name: "FeatureSet",
            field: [
                {
                    name: "field_presence",
                    number: 1,
                    type: 14,
                    label: 1,
                    typeName: ".google.protobuf.FeatureSet.FieldPresence",
                    options: {
                        retention: 1,
                        targets: [
                            4,
                            1
                        ],
                        editionDefaults: [
                            {
                                value: "EXPLICIT",
                                edition: 900
                            },
                            {
                                value: "IMPLICIT",
                                edition: 999
                            },
                            {
                                value: "EXPLICIT",
                                edition: 1000
                            }
                        ]
                    }
                },
                {
                    name: "enum_type",
                    number: 2,
                    type: 14,
                    label: 1,
                    typeName: ".google.protobuf.FeatureSet.EnumType",
                    options: {
                        retention: 1,
                        targets: [
                            6,
                            1
                        ],
                        editionDefaults: [
                            {
                                value: "CLOSED",
                                edition: 900
                            },
                            {
                                value: "OPEN",
                                edition: 999
                            }
                        ]
                    }
                },
                {
                    name: "repeated_field_encoding",
                    number: 3,
                    type: 14,
                    label: 1,
                    typeName: ".google.protobuf.FeatureSet.RepeatedFieldEncoding",
                    options: {
                        retention: 1,
                        targets: [
                            4,
                            1
                        ],
                        editionDefaults: [
                            {
                                value: "EXPANDED",
                                edition: 900
                            },
                            {
                                value: "PACKED",
                                edition: 999
                            }
                        ]
                    }
                },
                {
                    name: "utf8_validation",
                    number: 4,
                    type: 14,
                    label: 1,
                    typeName: ".google.protobuf.FeatureSet.Utf8Validation",
                    options: {
                        retention: 1,
                        targets: [
                            4,
                            1
                        ],
                        editionDefaults: [
                            {
                                value: "NONE",
                                edition: 900
                            },
                            {
                                value: "VERIFY",
                                edition: 999
                            }
                        ]
                    }
                },
                {
                    name: "message_encoding",
                    number: 5,
                    type: 14,
                    label: 1,
                    typeName: ".google.protobuf.FeatureSet.MessageEncoding",
                    options: {
                        retention: 1,
                        targets: [
                            4,
                            1
                        ],
                        editionDefaults: [
                            {
                                value: "LENGTH_PREFIXED",
                                edition: 900
                            }
                        ]
                    }
                },
                {
                    name: "json_format",
                    number: 6,
                    type: 14,
                    label: 1,
                    typeName: ".google.protobuf.FeatureSet.JsonFormat",
                    options: {
                        retention: 1,
                        targets: [
                            3,
                            6,
                            1
                        ],
                        editionDefaults: [
                            {
                                value: "LEGACY_BEST_EFFORT",
                                edition: 900
                            },
                            {
                                value: "ALLOW",
                                edition: 999
                            }
                        ]
                    }
                },
                {
                    name: "enforce_naming_style",
                    number: 7,
                    type: 14,
                    label: 1,
                    typeName: ".google.protobuf.FeatureSet.EnforceNamingStyle",
                    options: {
                        retention: 2,
                        targets: [
                            1,
                            2,
                            3,
                            4,
                            5,
                            6,
                            7,
                            8,
                            9
                        ],
                        editionDefaults: [
                            {
                                value: "STYLE_LEGACY",
                                edition: 900
                            },
                            {
                                value: "STYLE2024",
                                edition: 1001
                            },
                            {
                                value: "STYLE2026",
                                edition: 1002
                            }
                        ]
                    }
                },
                {
                    name: "default_symbol_visibility",
                    number: 8,
                    type: 14,
                    label: 1,
                    typeName: ".google.protobuf.FeatureSet.VisibilityFeature.DefaultSymbolVisibility",
                    options: {
                        retention: 2,
                        targets: [
                            1
                        ],
                        editionDefaults: [
                            {
                                value: "EXPORT_ALL",
                                edition: 900
                            },
                            {
                                value: "EXPORT_TOP_LEVEL",
                                edition: 1001
                            },
                            {
                                value: "STRICT",
                                edition: 1002
                            }
                        ]
                    }
                },
                {
                    name: "enforce_proto_limits",
                    number: 9,
                    type: 14,
                    label: 1,
                    typeName: ".google.protobuf.FeatureSet.ProtoLimitsFeature.EnforceProtoLimits",
                    options: {
                        retention: 2,
                        targets: [
                            6,
                            3,
                            4,
                            5
                        ],
                        editionDefaults: [
                            {
                                value: "LEGACY_NO_EXPLICIT_LIMITS",
                                edition: 900
                            },
                            {
                                value: "PROTO_LIMITS2026",
                                edition: 1002
                            }
                        ]
                    }
                }
            ],
            nestedType: [
                {
                    name: "VisibilityFeature",
                    enumType: [
                        {
                            name: "DefaultSymbolVisibility",
                            value: [
                                {
                                    name: "DEFAULT_SYMBOL_VISIBILITY_UNKNOWN",
                                    number: 0
                                },
                                {
                                    name: "EXPORT_ALL",
                                    number: 1
                                },
                                {
                                    name: "EXPORT_TOP_LEVEL",
                                    number: 2
                                },
                                {
                                    name: "LOCAL_ALL",
                                    number: 3
                                },
                                {
                                    name: "STRICT",
                                    number: 4
                                }
                            ]
                        }
                    ]
                },
                {
                    name: "ProtoLimitsFeature",
                    enumType: [
                        {
                            name: "EnforceProtoLimits",
                            value: [
                                {
                                    name: "PROTO_LIMITS_UNKNOWN",
                                    number: 0
                                },
                                {
                                    name: "LEGACY_NO_EXPLICIT_LIMITS",
                                    number: 1
                                },
                                {
                                    name: "PROTO_LIMITS2026",
                                    number: 2
                                }
                            ]
                        }
                    ]
                }
            ],
            enumType: [
                {
                    name: "FieldPresence",
                    value: [
                        {
                            name: "FIELD_PRESENCE_UNKNOWN",
                            number: 0
                        },
                        {
                            name: "EXPLICIT",
                            number: 1
                        },
                        {
                            name: "IMPLICIT",
                            number: 2
                        },
                        {
                            name: "LEGACY_REQUIRED",
                            number: 3
                        }
                    ]
                },
                {
                    name: "EnumType",
                    value: [
                        {
                            name: "ENUM_TYPE_UNKNOWN",
                            number: 0
                        },
                        {
                            name: "OPEN",
                            number: 1
                        },
                        {
                            name: "CLOSED",
                            number: 2
                        }
                    ]
                },
                {
                    name: "RepeatedFieldEncoding",
                    value: [
                        {
                            name: "REPEATED_FIELD_ENCODING_UNKNOWN",
                            number: 0
                        },
                        {
                            name: "PACKED",
                            number: 1
                        },
                        {
                            name: "EXPANDED",
                            number: 2
                        }
                    ]
                },
                {
                    name: "Utf8Validation",
                    value: [
                        {
                            name: "UTF8_VALIDATION_UNKNOWN",
                            number: 0
                        },
                        {
                            name: "VERIFY",
                            number: 2
                        },
                        {
                            name: "NONE",
                            number: 3
                        }
                    ]
                },
                {
                    name: "MessageEncoding",
                    value: [
                        {
                            name: "MESSAGE_ENCODING_UNKNOWN",
                            number: 0
                        },
                        {
                            name: "LENGTH_PREFIXED",
                            number: 1
                        },
                        {
                            name: "DELIMITED",
                            number: 2
                        }
                    ]
                },
                {
                    name: "JsonFormat",
                    value: [
                        {
                            name: "JSON_FORMAT_UNKNOWN",
                            number: 0
                        },
                        {
                            name: "ALLOW",
                            number: 1
                        },
                        {
                            name: "LEGACY_BEST_EFFORT",
                            number: 2
                        }
                    ]
                },
                {
                    name: "EnforceNamingStyle",
                    value: [
                        {
                            name: "ENFORCE_NAMING_STYLE_UNKNOWN",
                            number: 0
                        },
                        {
                            name: "STYLE2024",
                            number: 1
                        },
                        {
                            name: "STYLE_LEGACY",
                            number: 2
                        },
                        {
                            name: "STYLE2026",
                            number: 3
                        }
                    ]
                }
            ],
            extensionRange: [
                {
                    start: 1000,
                    end: 9995
                },
                {
                    start: 9995,
                    end: 10000
                },
                {
                    start: 10000,
                    end: 10001
                }
            ]
        },
        {
            name: "FeatureSetDefaults",
            field: [
                {
                    name: "defaults",
                    number: 1,
                    type: 11,
                    label: 3,
                    typeName: ".google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault"
                },
                {
                    name: "minimum_edition",
                    number: 4,
                    type: 14,
                    label: 1,
                    typeName: ".google.protobuf.Edition"
                },
                {
                    name: "maximum_edition",
                    number: 5,
                    type: 14,
                    label: 1,
                    typeName: ".google.protobuf.Edition"
                }
            ],
            nestedType: [
                {
                    name: "FeatureSetEditionDefault",
                    field: [
                        {
                            name: "edition",
                            number: 3,
                            type: 14,
                            label: 1,
                            typeName: ".google.protobuf.Edition"
                        },
                        {
                            name: "overridable_features",
                            number: 4,
                            type: 11,
                            label: 1,
                            typeName: ".google.protobuf.FeatureSet"
                        },
                        {
                            name: "fixed_features",
                            number: 5,
                            type: 11,
                            label: 1,
                            typeName: ".google.protobuf.FeatureSet"
                        }
                    ]
                }
            ]
        },
        {
            name: "SourceCodeInfo",
            field: [
                {
                    name: "location",
                    number: 1,
                    type: 11,
                    label: 3,
                    typeName: ".google.protobuf.SourceCodeInfo.Location"
                }
            ],
            nestedType: [
                {
                    name: "Location",
                    field: [
                        {
                            name: "path",
                            number: 1,
                            type: 5,
                            label: 3,
                            options: {
                                packed: !0
                            }
                        },
                        {
                            name: "span",
                            number: 2,
                            type: 5,
                            label: 3,
                            options: {
                                packed: !0
                            }
                        },
                        {
                            name: "leading_comments",
                            number: 3,
                            type: 9,
                            label: 1
                        },
                        {
                            name: "trailing_comments",
                            number: 4,
                            type: 9,
                            label: 1
                        },
                        {
                            name: "leading_detached_comments",
                            number: 6,
                            type: 9,
                            label: 3
                        }
                    ]
                }
            ],
            extensionRange: [
                {
                    start: 536000000,
                    end: 536000001
                }
            ]
        },
        {
            name: "GeneratedCodeInfo",
            field: [
                {
                    name: "annotation",
                    number: 1,
                    type: 11,
                    label: 3,
                    typeName: ".google.protobuf.GeneratedCodeInfo.Annotation"
                }
            ],
            nestedType: [
                {
                    name: "Annotation",
                    field: [
                        {
                            name: "path",
                            number: 1,
                            type: 5,
                            label: 3,
                            options: {
                                packed: !0
                            }
                        },
                        {
                            name: "source_file",
                            number: 2,
                            type: 9,
                            label: 1
                        },
                        {
                            name: "begin",
                            number: 3,
                            type: 5,
                            label: 1
                        },
                        {
                            name: "end",
                            number: 4,
                            type: 5,
                            label: 1
                        },
                        {
                            name: "semantic",
                            number: 5,
                            type: 14,
                            label: 1,
                            typeName: ".google.protobuf.GeneratedCodeInfo.Annotation.Semantic"
                        }
                    ],
                    enumType: [
                        {
                            name: "Semantic",
                            value: [
                                {
                                    name: "NONE",
                                    number: 0
                                },
                                {
                                    name: "SET",
                                    number: 1
                                },
                                {
                                    name: "ALIAS",
                                    number: 2
                                }
                            ]
                        }
                    ]
                }
            ]
        }
    ],
    enumType: [
        {
            name: "Edition",
            value: [
                {
                    name: "EDITION_UNKNOWN",
                    number: 0
                },
                {
                    name: "EDITION_LEGACY",
                    number: 900
                },
                {
                    name: "EDITION_PROTO2",
                    number: 998
                },
                {
                    name: "EDITION_PROTO3",
                    number: 999
                },
                {
                    name: "EDITION_2023",
                    number: 1000
                },
                {
                    name: "EDITION_2024",
                    number: 1001
                },
                {
                    name: "EDITION_2026",
                    number: 1002
                },
                {
                    name: "EDITION_UNSTABLE",
                    number: 9999
                },
                {
                    name: "EDITION_1_TEST_ONLY",
                    number: 1
                },
                {
                    name: "EDITION_2_TEST_ONLY",
                    number: 2
                },
                {
                    name: "EDITION_99997_TEST_ONLY",
                    number: 99997
                },
                {
                    name: "EDITION_99998_TEST_ONLY",
                    number: 99998
                },
                {
                    name: "EDITION_99999_TEST_ONLY",
                    number: 99999
                },
                {
                    name: "EDITION_MAX",
                    number: 2147483647
                }
            ]
        },
        {
            name: "SymbolVisibility",
            value: [
                {
                    name: "VISIBILITY_UNSET",
                    number: 0
                },
                {
                    name: "VISIBILITY_LOCAL",
                    number: 1
                },
                {
                    name: "VISIBILITY_EXPORT",
                    number: 2
                }
            ]
        }
    ]
}, Object.assign(Object.create({
    syntax: "",
    edition: 0
}), Object.assign(Object.assign({
    $typeName: "google.protobuf.FileDescriptorProto",
    dependency: [],
    publicDependency: [],
    weakDependency: [],
    optionDependency: [],
    service: [],
    extension: []
}, b), {
    messageType: b.messageType.map(oH),
    enumType: b.enumType.map(o0)
})))).messageType.forEach(oY), oG([
    f,
    ()=>void 0
]).getFile(f.name)), 1);
(A = eo || (eo = {}))[A.DECLARATION = 0] = "DECLARATION", A[A.UNVERIFIED = 1] = "UNVERIFIED", (S = el || (el = {}))[S.DOUBLE = 1] = "DOUBLE", S[S.FLOAT = 2] = "FLOAT", S[S.INT64 = 3] = "INT64", S[S.UINT64 = 4] = "UINT64", S[S.INT32 = 5] = "INT32", S[S.FIXED64 = 6] = "FIXED64", S[S.FIXED32 = 7] = "FIXED32", S[S.BOOL = 8] = "BOOL", S[S.STRING = 9] = "STRING", S[S.GROUP = 10] = "GROUP", S[S.MESSAGE = 11] = "MESSAGE", S[S.BYTES = 12] = "BYTES", S[S.UINT32 = 13] = "UINT32", S[S.ENUM = 14] = "ENUM", S[S.SFIXED32 = 15] = "SFIXED32", S[S.SFIXED64 = 16] = "SFIXED64", S[S.SINT32 = 17] = "SINT32", S[S.SINT64 = 18] = "SINT64", (I = es || (es = {}))[I.OPTIONAL = 1] = "OPTIONAL", I[I.REPEATED = 3] = "REPEATED", I[I.REQUIRED = 2] = "REQUIRED", (_ = eu || (eu = {}))[_.SPEED = 1] = "SPEED", _[_.CODE_SIZE = 2] = "CODE_SIZE", _[_.LITE_RUNTIME = 3] = "LITE_RUNTIME", (N = ec || (ec = {}))[N.STRING = 0] = "STRING", N[N.CORD = 1] = "CORD", N[N.STRING_PIECE = 2] = "STRING_PIECE", (k = ed || (ed = {}))[k.JS_NORMAL = 0] = "JS_NORMAL", k[k.JS_STRING = 1] = "JS_STRING", k[k.JS_NUMBER = 2] = "JS_NUMBER", (V = ep || (ep = {}))[V.RETENTION_UNKNOWN = 0] = "RETENTION_UNKNOWN", V[V.RETENTION_RUNTIME = 1] = "RETENTION_RUNTIME", V[V.RETENTION_SOURCE = 2] = "RETENTION_SOURCE", (Z = ef || (ef = {}))[Z.TARGET_TYPE_UNKNOWN = 0] = "TARGET_TYPE_UNKNOWN", Z[Z.TARGET_TYPE_FILE = 1] = "TARGET_TYPE_FILE", Z[Z.TARGET_TYPE_EXTENSION_RANGE = 2] = "TARGET_TYPE_EXTENSION_RANGE", Z[Z.TARGET_TYPE_MESSAGE = 3] = "TARGET_TYPE_MESSAGE", Z[Z.TARGET_TYPE_FIELD = 4] = "TARGET_TYPE_FIELD", Z[Z.TARGET_TYPE_ONEOF = 5] = "TARGET_TYPE_ONEOF", Z[Z.TARGET_TYPE_ENUM = 6] = "TARGET_TYPE_ENUM", Z[Z.TARGET_TYPE_ENUM_ENTRY = 7] = "TARGET_TYPE_ENUM_ENTRY", Z[Z.TARGET_TYPE_SERVICE = 8] = "TARGET_TYPE_SERVICE", Z[Z.TARGET_TYPE_METHOD = 9] = "TARGET_TYPE_METHOD", (R = em || (em = {}))[R.IDEMPOTENCY_UNKNOWN = 0] = "IDEMPOTENCY_UNKNOWN", R[R.NO_SIDE_EFFECTS = 1] = "NO_SIDE_EFFECTS", R[R.IDEMPOTENT = 2] = "IDEMPOTENT", (T = eh || (eh = {}))[T.DEFAULT_SYMBOL_VISIBILITY_UNKNOWN = 0] = "DEFAULT_SYMBOL_VISIBILITY_UNKNOWN", T[T.EXPORT_ALL = 1] = "EXPORT_ALL", T[T.EXPORT_TOP_LEVEL = 2] = "EXPORT_TOP_LEVEL", T[T.LOCAL_ALL = 3] = "LOCAL_ALL", T[T.STRICT = 4] = "STRICT", (w = eg || (eg = {}))[w.PROTO_LIMITS_UNKNOWN = 0] = "PROTO_LIMITS_UNKNOWN", w[w.LEGACY_NO_EXPLICIT_LIMITS = 1] = "LEGACY_NO_EXPLICIT_LIMITS", w[w.PROTO_LIMITS2026 = 2] = "PROTO_LIMITS2026", (O = eb || (eb = {}))[O.FIELD_PRESENCE_UNKNOWN = 0] = "FIELD_PRESENCE_UNKNOWN", O[O.EXPLICIT = 1] = "EXPLICIT", O[O.IMPLICIT = 2] = "IMPLICIT", O[O.LEGACY_REQUIRED = 3] = "LEGACY_REQUIRED", (F = ey || (ey = {}))[F.ENUM_TYPE_UNKNOWN = 0] = "ENUM_TYPE_UNKNOWN", F[F.OPEN = 1] = "OPEN", F[F.CLOSED = 2] = "CLOSED", (W = ev || (ev = {}))[W.REPEATED_FIELD_ENCODING_UNKNOWN = 0] = "REPEATED_FIELD_ENCODING_UNKNOWN", W[W.PACKED = 1] = "PACKED", W[W.EXPANDED = 2] = "EXPANDED", (C = eE || (eE = {}))[C.UTF8_VALIDATION_UNKNOWN = 0] = "UTF8_VALIDATION_UNKNOWN", C[C.VERIFY = 2] = "VERIFY", C[C.NONE = 3] = "NONE", (U = eA || (eA = {}))[U.MESSAGE_ENCODING_UNKNOWN = 0] = "MESSAGE_ENCODING_UNKNOWN", U[U.LENGTH_PREFIXED = 1] = "LENGTH_PREFIXED", U[U.DELIMITED = 2] = "DELIMITED", (X = eS || (eS = {}))[X.JSON_FORMAT_UNKNOWN = 0] = "JSON_FORMAT_UNKNOWN", X[X.ALLOW = 1] = "ALLOW", X[X.LEGACY_BEST_EFFORT = 2] = "LEGACY_BEST_EFFORT", (B = eI || (eI = {}))[B.ENFORCE_NAMING_STYLE_UNKNOWN = 0] = "ENFORCE_NAMING_STYLE_UNKNOWN", B[B.STYLE2024 = 1] = "STYLE2024", B[B.STYLE_LEGACY = 2] = "STYLE_LEGACY", B[B.STYLE2026 = 3] = "STYLE2026", (Y = e_ || (e_ = {}))[Y.NONE = 0] = "NONE", Y[Y.SET = 1] = "SET", Y[Y.ALIAS = 2] = "ALIAS", (G = eN || (eN = {}))[G.EDITION_UNKNOWN = 0] = "EDITION_UNKNOWN", G[G.EDITION_LEGACY = 900] = "EDITION_LEGACY", G[G.EDITION_PROTO2 = 998] = "EDITION_PROTO2", G[G.EDITION_PROTO3 = 999] = "EDITION_PROTO3", G[G.EDITION_2023 = 1000] = "EDITION_2023", G[G.EDITION_2024 = 1001] = "EDITION_2024", G[G.EDITION_2026 = 1002] = "EDITION_2026", G[G.EDITION_UNSTABLE = 9999] = "EDITION_UNSTABLE", G[G.EDITION_1_TEST_ONLY = 1] = "EDITION_1_TEST_ONLY", G[G.EDITION_2_TEST_ONLY = 2] = "EDITION_2_TEST_ONLY", G[G.EDITION_99997_TEST_ONLY = 99997] = "EDITION_99997_TEST_ONLY", G[G.EDITION_99998_TEST_ONLY = 99998] = "EDITION_99998_TEST_ONLY", G[G.EDITION_99999_TEST_ONLY = 99999] = "EDITION_99999_TEST_ONLY", G[G.EDITION_MAX = 2147483647] = "EDITION_MAX", (x = ek || (ek = {}))[x.VISIBILITY_UNSET = 0] = "VISIBILITY_UNSET", x[x.VISIBILITY_LOCAL = 1] = "VISIBILITY_LOCAL", x[x.VISIBILITY_EXPORT = 2] = "VISIBILITY_EXPORT";
let o3 = new WeakMap();
function o9(e) {
    let t = o3.get(e);
    return void 0 === t && (t = function(e) {
        var t, n, r, i;
        let a = String(e), o = new Map(), l = {
            read: (t = a, n = o, (e, r, i, a)=>{
                var o;
                if (++i.depth > i.recursionLimit) throw Error(`cannot decode ${t} from binary: maximum recursion depth of ${i.recursionLimit} reached`);
                let l = r.pos + a, s = null != (o = e.$unknown) ? o : [];
                for(; r.pos < l;){
                    let [t, a] = r.tag(), o = n.get(t);
                    if (void 0 === o) {
                        let e = r.skip(a, t, i.recursionLimit - i.depth);
                        i.readUnknownFields && s.push({
                            no: t,
                            wireType: a,
                            data: e
                        });
                        continue;
                    }
                    o(e, r, i, a);
                }
                s.length > 0 && (e.$unknown = s), i.depth--;
            }),
            readGroup: (r = a, i = o, (e, t, n, a)=>{
                var o;
                let l, s;
                if (++n.depth > n.recursionLimit) throw Error(`cannot decode ${r} from binary: maximum recursion depth of ${n.recursionLimit} reached`);
                let u = null != (o = e.$unknown) ? o : [];
                for(; t.pos < t.len && ([l, s] = t.tag(), s != ea.EndGroup);){
                    let r = i.get(l);
                    if (void 0 === r) {
                        let e = t.skip(s, l, n.recursionLimit - n.depth);
                        n.readUnknownFields && u.push({
                            no: l,
                            wireType: s,
                            data: e
                        });
                        continue;
                    }
                    r(e, t, n, s);
                }
                if (s != ea.EndGroup || l !== a) throw Error("invalid end group tag");
                u.length > 0 && (e.$unknown = u), n.depth--;
            })
        };
        for (let t of (o3.set(e, l), e.fields))o.set(t.number, function(e) {
            switch(e.fieldKind){
                case "scalar":
                    return function(e) {
                        let t = o4(e.scalar, e.utf8Validation, e.longAsString), n = e.localName;
                        if (e.oneof) {
                            let r = e.oneof.localName;
                            return (e, i)=>{
                                e[r] = {
                                    case: n,
                                    value: t(i)
                                };
                            };
                        }
                        return (e, r)=>{
                            e[n] = t(r);
                        };
                    }(e);
                case "enum":
                    return function(e) {
                        var t;
                        let n = e.localName, r = null == (t = e.oneof) ? void 0 : t.localName;
                        if (e.enum.open) return void 0 !== r ? (e, t)=>{
                            e[r] = {
                                case: n,
                                value: t.int32()
                            };
                        } : (e, t)=>{
                            e[n] = t.int32();
                        };
                        let i = e.enum.values, a = e.number;
                        return (e, t, o, l)=>{
                            var s;
                            let u = t.int32();
                            if (i.some((e)=>e.number === u)) void 0 !== r ? e[r] = {
                                case: n,
                                value: u
                            } : e[n] = u;
                            else if (o.readUnknownFields) {
                                let t = [];
                                !function(e, t) {
                                    if (e >>> 0 < 0x80) return t.push(e);
                                    if (e >= 0) {
                                        for(; e > 0x7f;)t.push(0x7f & e | 0x80), e >>>= 7;
                                        t.push(e);
                                    } else {
                                        for(let n = 0; n < 9; n++)t.push(127 & e | 128), e >>= 7;
                                        t.push(1);
                                    }
                                }(u, t);
                                let n = null != (s = e.$unknown) ? s : [];
                                n.push({
                                    no: a,
                                    wireType: l,
                                    data: new Uint8Array(t)
                                }), e.$unknown = n;
                            }
                        };
                    }(e);
                case "message":
                    return function(e) {
                        let t = e.localName, { toMessage: n, toLocal: r } = oW(e), i = o5(e);
                        if (e.oneof) {
                            let a = e.oneof.localName;
                            return (e, o, l)=>{
                                let s = e[a], u = n(s.case === t ? s.value : void 0);
                                i(u, o, l), e[a] = {
                                    case: t,
                                    value: r(u)
                                };
                            };
                        }
                        return (e, a, o)=>{
                            let l = n(e[t]);
                            i(l, a, o), e[t] = r(l);
                        };
                    }(e);
                case "list":
                    return function(e) {
                        let t = e.localName;
                        if ("message" == e.listKind) {
                            let { toMessage: n, toLocal: r } = oW(e), i = o5(e);
                            return (e, a, o)=>{
                                let l = n(void 0);
                                i(l, a, o), e[t].push(r(l));
                            };
                        }
                        let n = "enum" == e.listKind ? ei.INT32 : e.scalar, r = "scalar" == e.listKind && e.longAsString, i = o4(n, e.utf8Validation, r), a = n != ei.STRING && n != ei.BYTES;
                        return (e, n, r, o)=>{
                            let l = e[t];
                            if (o == ea.LengthDelimited && a) {
                                let e = n.uint32() + n.pos;
                                for(; n.pos < e;)l.push(i(n));
                            } else l.push(i(n));
                        };
                    }(e);
                case "map":
                    return function(e) {
                        let t, n, r = e.localName, i = o4(e.mapKey, e.utf8Validation, !1), a = a9(e.mapKey, !1);
                        switch(e.mapKind){
                            case "scalar":
                                {
                                    let r = e.scalar, i = o4(r, e.utf8Validation, !1);
                                    if (t = (e)=>i(e), r == ei.BYTES) n = ()=>new Uint8Array(0);
                                    else {
                                        let e = a9(r, !1);
                                        n = ()=>e;
                                    }
                                    break;
                                }
                            case "enum":
                                {
                                    let r = e.enum.values[0].number;
                                    t = (e)=>e.int32(), n = ()=>r;
                                    break;
                                }
                            case "message":
                                {
                                    let { toMessage: r, toLocal: i } = oW(e), a = o9(e.message).read;
                                    t = (e, t, n)=>{
                                        let o = r(n);
                                        return a(o, e, t, e.uint32()), i(o);
                                    }, n = ()=>i(r(void 0));
                                }
                        }
                        return (e, o, l)=>{
                            let s, u, c = e[r], d = o.uint32(), p = o.pos + d;
                            for(; o.pos < p;){
                                let [e, n] = o.tag();
                                switch(e){
                                    case 1:
                                        s = i(o);
                                        break;
                                    case 2:
                                        u = t(o, l, u);
                                        break;
                                    default:
                                        o.skip(n, e, l.recursionLimit - l.depth);
                                }
                            }
                            void 0 === s && (s = a), void 0 === u && (u = n()), a6(c, s, u);
                        };
                    }(e);
            }
        }(t));
        return l;
    }(e)), t;
}
function o5(e) {
    let t = o9(e.message);
    if (e.delimitedEncoding) {
        let n = e.number;
        return (e, r, i)=>t.readGroup(e, r, i, n);
    }
    return (e, n, r)=>t.read(e, n, r, n.uint32());
}
function o4(e, t, n) {
    switch(e){
        case ei.STRING:
            return (e)=>e.string(t);
        case ei.BOOL:
            return (e)=>e.bool();
        case ei.DOUBLE:
            return (e)=>e.double();
        case ei.FLOAT:
            return (e)=>e.float();
        case ei.INT32:
            return (e)=>e.int32();
        case ei.INT64:
            if (n) return (e)=>String(e.int64());
            return (e)=>e.int64();
        case ei.UINT64:
            if (n) return (e)=>String(e.uint64());
            return (e)=>e.uint64();
        case ei.FIXED64:
            if (n) return (e)=>String(e.fixed64());
            return (e)=>e.fixed64();
        case ei.BYTES:
            return (e)=>e.bytes();
        case ei.FIXED32:
            return (e)=>e.fixed32();
        case ei.SFIXED32:
            return (e)=>e.sfixed32();
        case ei.SFIXED64:
            if (n) return (e)=>String(e.sfixed64());
            return (e)=>e.sfixed64();
        case ei.SINT64:
            if (n) return (e)=>String(e.sint64());
            return (e)=>e.sint64();
        case ei.UINT32:
            return (e)=>e.uint32();
        case ei.SINT32:
            return (e)=>e.sint32();
    }
}
function o6(e, t) {
    var n, r, i;
    let a, o = (r = o2, i = oB(e), a = oi(r), o9(r).read(a, new oE(i), Object.assign(Object.assign({
        readUnknownFields: !0,
        recursionLimit: 100
    }, void 0), {
        depth: 0
    }), i.byteLength), a);
    return o.messageType.forEach(oY), o.dependency = null != (n = null == t ? void 0 : t.map((e)=>e.proto.name)) ? n : [], oG([
        o,
        (e)=>null == t ? void 0 : t.find((t)=>t.proto.name === e)
    ]).getFile(o.name);
}
let o8 = o1(o6("Chlnb29nbGUvcHJvdG9idWYvYW55LnByb3RvEg9nb29nbGUucHJvdG9idWYiJgoDQW55EhAKCHR5cGVfdXJsGAEgASgJEg0KBXZhbHVlGAIgASgMQnYKE2NvbS5nb29nbGUucHJvdG9idWZCCEFueVByb3RvUAFaLGdvb2dsZS5nb2xhbmcub3JnL3Byb3RvYnVmL3R5cGVzL2tub3duL2FueXBiogIDR1BCqgIeR29vZ2xlLlByb3RvYnVmLldlbGxLbm93blR5cGVzYgZwcm90bzM"), 0), o7 = {
    writeUnknownFields: !0
}, le = new WeakMap();
function lt(e) {
    let t = le.get(e);
    return void 0 === t && (t = function(e) {
        let t = e.typeName, n = e.fields.concat().sort((e, t)=>e.number - t.number), r = n[0], i = [], a = (e, n, a)=>{
            if (a.$typeName !== t && void 0 !== r) throw new oc(r, `cannot use ${r} with message ${a.$typeName}`, "ForeignFieldError");
            for(let t = 0; t < i.length; t++)i[t](e, n, a);
            let o = a.$unknown;
            if (void 0 !== o && n.writeUnknownFields) for(let t = 0; t < o.length; t++){
                let { no: n, wireType: r, data: i } = o[t];
                e.tag(n, r).raw(i);
            }
        };
        for (let t of (le.set(e, a), n))i.push(ln(t));
        return a;
    }(e)), t;
}
function ln(e) {
    switch(e.fieldKind){
        case "message":
        case "scalar":
        case "enum":
            return function(e) {
                let t = function(e) {
                    switch(e.fieldKind){
                        case "message":
                            {
                                let { toMessage: t } = oW(e), n = li(e);
                                return (e, r, i)=>{
                                    n(e, r, t(i));
                                };
                            }
                        case "scalar":
                        case "enum":
                            {
                                let t = "enum" == e.fieldKind ? ei.INT32 : e.scalar, n = e.number, r = la(t), i = lr(t, e.parent.typeName, e.name);
                                return (e, t, a)=>{
                                    e.tag(n, r), i(e, a);
                                };
                            }
                    }
                }(e), n = e.localName;
                if (e.oneof) {
                    let r = e.oneof.localName;
                    return (e, i, a)=>{
                        let o = a[r];
                        o.case === n && t(e, i, o.value);
                    };
                }
                if (2 != e.presence) {
                    let r = 3 == e.presence ? `cannot encode ${e} to binary: required field not set` : void 0;
                    return (e, i, a)=>{
                        let o = a[n];
                        if (void 0 !== o && Object.prototype.hasOwnProperty.call(a, n)) t(e, i, o);
                        else if (void 0 !== r) throw Error(r);
                    };
                }
                if ("enum" == e.fieldKind) {
                    let r = e.enum.values[0].number;
                    return (e, i, a)=>{
                        let o = a[n];
                        o !== r && t(e, i, o);
                    };
                }
                switch(e.scalar){
                    case ei.BOOL:
                        return (e, r, i)=>{
                            let a = i[n];
                            !1 !== a && t(e, r, a);
                        };
                    case ei.STRING:
                        return (e, r, i)=>{
                            let a = i[n];
                            "" !== a && t(e, r, a);
                        };
                    case ei.BYTES:
                        return (e, r, i)=>{
                            let a = i[n];
                            a instanceof Uint8Array && !(a.byteLength > 0) || t(e, r, a);
                        };
                    case ei.DOUBLE:
                    case ei.FLOAT:
                        return (e, r, i)=>{
                            let a = i[n];
                            Object.is(a, 0) || t(e, r, a);
                        };
                    default:
                        return (e, r, i)=>{
                            let a = i[n];
                            0 != a && t(e, r, a);
                        };
                }
            }(e);
        case "list":
            return function(e) {
                let t = e.localName, n = e.number;
                switch(e.listKind){
                    case "message":
                        {
                            let { toMessage: n } = oW(e), r = li(e);
                            return (e, i, a)=>{
                                let o = a[t];
                                for(let t = 0; t < o.length; t++)r(e, i, n(o[t]));
                            };
                        }
                    case "scalar":
                    case "enum":
                        {
                            let r = "enum" == e.listKind ? ei.INT32 : e.scalar, i = lr(r, e.parent.typeName, e.name);
                            if (e.packed) return (e, r, a)=>{
                                let o = a[t];
                                if (0 != o.length) {
                                    e.tag(n, ea.LengthDelimited).fork();
                                    for(let t = 0; t < o.length; t++)i(e, o[t]);
                                    e.join();
                                }
                            };
                            let a = la(r);
                            return (e, r, o)=>{
                                let l = o[t];
                                for(let t = 0; t < l.length; t++)e.tag(n, a), i(e, l[t]);
                            };
                        }
                }
            }(e);
        case "map":
            return function(e) {
                var t;
                let n, r, i, a = e.localName, o = e.number, l = (n = la((t = e).mapKey), r = lr(t.mapKey, t.parent.typeName, t.name), i = function(e) {
                    switch(e){
                        case ei.STRING:
                            return (e)=>e;
                        case ei.BOOL:
                            return (e)=>"true" === e || "false" !== e && e;
                        case ei.UINT64:
                        case ei.FIXED64:
                            return (e)=>{
                                try {
                                    return a0.uParse(e);
                                } catch (t) {
                                    return e;
                                }
                            };
                        case ei.INT64:
                        case ei.SFIXED64:
                        case ei.SINT64:
                            return (e)=>{
                                try {
                                    return a0.parse(e);
                                } catch (t) {
                                    return e;
                                }
                            };
                        default:
                            return (e)=>{
                                let t = Number.parseInt(e);
                                return Number.isFinite(t) ? t : e;
                            };
                    }
                }(t.mapKey), (e, t)=>{
                    e.tag(1, n), r(e, i(t));
                });
                if ("message" == e.mapKind) {
                    let { toMessage: t } = oW(e), n = lt(e.message);
                    return (e, r, i)=>{
                        let s = i[a], u = Object.keys(s);
                        for(let i = 0; i < u.length; i++){
                            let a = u[i];
                            e.tag(o, ea.LengthDelimited).fork(), l(e, a), e.tag(2, ea.LengthDelimited).fork(), n(e, r, t(s[a])), e.join(), e.join();
                        }
                    };
                }
                let s = "enum" == e.mapKind ? ei.INT32 : e.scalar, u = la(s), c = lr(s, e.parent.typeName, e.name);
                return (e, t, n)=>{
                    let r = n[a], i = Object.keys(r);
                    for(let t = 0; t < i.length; t++){
                        let n = i[t];
                        e.tag(o, ea.LengthDelimited).fork(), l(e, n), e.tag(2, u), c(e, r[n]), e.join();
                    }
                };
            }(e);
    }
}
function lr(e, t, n) {
    let r = function(e) {
        switch(e){
            case ei.STRING:
                return (e, t)=>e.string(t);
            case ei.BOOL:
                return (e, t)=>e.bool(t);
            case ei.DOUBLE:
                return (e, t)=>e.double(t);
            case ei.FLOAT:
                return (e, t)=>e.float(t);
            case ei.INT32:
                return (e, t)=>e.int32(t);
            case ei.INT64:
                return (e, t)=>e.int64(t);
            case ei.UINT64:
                return (e, t)=>e.uint64(t);
            case ei.FIXED64:
                return (e, t)=>e.fixed64(t);
            case ei.BYTES:
                return (e, t)=>e.bytes(t);
            case ei.FIXED32:
                return (e, t)=>e.fixed32(t);
            case ei.SFIXED32:
                return (e, t)=>e.sfixed32(t);
            case ei.SFIXED64:
                return (e, t)=>e.sfixed64(t);
            case ei.SINT64:
                return (e, t)=>e.sint64(t);
            case ei.UINT32:
                return (e, t)=>e.uint32(t);
            case ei.SINT32:
                return (e, t)=>e.sint32(t);
        }
    }(e);
    return (e, i)=>{
        try {
            r(e, i);
        } catch (e) {
            if (e instanceof Error) throw Error(`cannot encode field ${t}.${n} to binary: ${e.message}`);
            throw e;
        }
    };
}
function li(e) {
    let t = e.number, n = lt(e.message);
    return e.delimitedEncoding ? (e, r, i)=>{
        e.tag(t, ea.StartGroup), n(e, r, i), e.tag(t, ea.EndGroup);
    } : (e, r, i)=>{
        e.tag(t, ea.LengthDelimited).fork(), n(e, r, i), e.join();
    };
}
function la(e) {
    switch(e){
        case ei.BYTES:
        case ei.STRING:
            return ea.LengthDelimited;
        case ei.DOUBLE:
        case ei.FIXED64:
        case ei.SFIXED64:
            return ea.Bit64;
        case ei.FIXED32:
        case ei.SFIXED32:
        case ei.FLOAT:
            return ea.Bit32;
        default:
            return ea.Varint;
    }
}
let lo = o6("Chxnb29nbGUvcHJvdG9idWYvc3RydWN0LnByb3RvEg9nb29nbGUucHJvdG9idWYihAEKBlN0cnVjdBIzCgZmaWVsZHMYASADKAsyIy5nb29nbGUucHJvdG9idWYuU3RydWN0LkZpZWxkc0VudHJ5GkUKC0ZpZWxkc0VudHJ5EgsKA2tleRgBIAEoCRIlCgV2YWx1ZRgCIAEoCzIWLmdvb2dsZS5wcm90b2J1Zi5WYWx1ZToCOAEi6gEKBVZhbHVlEjAKCm51bGxfdmFsdWUYASABKA4yGi5nb29nbGUucHJvdG9idWYuTnVsbFZhbHVlSAASFgoMbnVtYmVyX3ZhbHVlGAIgASgBSAASFgoMc3RyaW5nX3ZhbHVlGAMgASgJSAASFAoKYm9vbF92YWx1ZRgEIAEoCEgAEi8KDHN0cnVjdF92YWx1ZRgFIAEoCzIXLmdvb2dsZS5wcm90b2J1Zi5TdHJ1Y3RIABIwCgpsaXN0X3ZhbHVlGAYgASgLMhouZ29vZ2xlLnByb3RvYnVmLkxpc3RWYWx1ZUgAQgYKBGtpbmQiMwoJTGlzdFZhbHVlEiYKBnZhbHVlcxgBIAMoCzIWLmdvb2dsZS5wcm90b2J1Zi5WYWx1ZSobCglOdWxsVmFsdWUSDgoKTlVMTF9WQUxVRRAAQn8KE2NvbS5nb29nbGUucHJvdG9idWZCC1N0cnVjdFByb3RvUAFaL2dvb2dsZS5nb2xhbmcub3JnL3Byb3RvYnVmL3R5cGVzL2tub3duL3N0cnVjdHBi+AEBogIDR1BCqgIeR29vZ2xlLlByb3RvYnVmLldlbGxLbm93blR5cGVzYgZwcm90bzM"), ll = o1(lo, 0), ls = o1(lo, 1), lu = o1(lo, 2);
(z = eV || (eV = {}))[z.NULL_VALUE = 0] = "NULL_VALUE";
let lc = new WeakMap();
class ld {
    get sortedFields() {
        let e = lc.get(this.desc);
        if (e) return e;
        let t = this.desc.fields.concat().sort((e, t)=>e.number - t.number);
        return lc.set(this.desc, t), t;
    }
    constructor(e, t, n = !0){
        this.lists = new Map(), this.maps = new Map(), this.check = n, this.desc = e, this.message = this[a5] = null != t ? t : oi(e), this.fields = e.fields, this.oneofs = e.oneofs, this.members = e.members;
    }
    findNumber(e) {
        return this._fieldsByNumber || (this._fieldsByNumber = new Map(this.desc.fields.map((e)=>[
                e.number,
                e
            ]))), this._fieldsByNumber.get(e);
    }
    oneofCase(e) {
        let t;
        return lp(this.message, e), void 0 === (t = this.message[e.localName].case) ? t : e.fields.find((e)=>e.localName === t);
    }
    isSet(e) {
        lp(this.message, e);
        var t = this.message;
        let n = e.localName;
        if (e.oneof) return t[e.oneof.localName].case === n;
        if (2 != e.presence) return void 0 !== t[n] && Object.prototype.hasOwnProperty.call(t, n);
        switch(e.fieldKind){
            case "list":
                return t[n].length > 0;
            case "map":
                return Object.keys(t[n]).length > 0;
            case "scalar":
                return !function(e, t) {
                    switch(e){
                        case ei.BOOL:
                            return !1 === t;
                        case ei.STRING:
                            return "" === t;
                        case ei.BYTES:
                            return t instanceof Uint8Array && !t.byteLength;
                        case ei.DOUBLE:
                        case ei.FLOAT:
                            return Object.is(t, 0);
                        default:
                            return 0 == t;
                    }
                }(e.scalar, t[n]);
            case "enum":
                return t[n] !== e.enum.values[0].number;
        }
        throw Error("message field with implicit presence");
    }
    clear(e) {
        lp(this.message, e);
        var t = this.message;
        let n = e.localName;
        if (e.oneof) {
            let r = e.oneof.localName;
            t[r].case === n && (t[r] = {
                case: void 0
            });
        } else if (2 != e.presence) delete t[n];
        else switch(e.fieldKind){
            case "map":
                t[n] = {};
                break;
            case "list":
                t[n] = [];
                break;
            case "enum":
                t[n] = e.enum.values[0].number;
                break;
            case "scalar":
                t[n] = a9(e.scalar, e.longAsString);
        }
    }
    get(e) {
        lp(this.message, e);
        let t = function(e, t) {
            if (t.oneof) {
                let n = e[t.oneof.localName];
                return n.case === t.localName ? n.value : void 0;
            }
            return e[t.localName];
        }(this.message, e);
        switch(e.fieldKind){
            case "list":
                let n = this.lists.get(e);
                return n && n[a5] === t || this.lists.set(e, n = new lf(e, t, this.check)), n;
            case "map":
                let r = this.maps.get(e);
                return r && r[a5] === t || this.maps.set(e, r = new lm(e, t, this.check)), r;
            case "message":
                return lg(e, t, this.check);
            case "scalar":
                return void 0 === t ? a9(e.scalar, !1) : lS(e, t);
            case "enum":
                return null != t ? t : e.enum.values[0].number;
        }
    }
    set(e, t) {
        var n;
        let r;
        if (lp(this.message, e), this.check) {
            let n = function(e, t) {
                let n, r = "list" == e.fieldKind ? a7(t, e) : "map" == e.fieldKind ? oe(t, e) : o_(e, t);
                if (!0 !== r) {
                    switch(e.fieldKind){
                        case "list":
                            n = `expected ${oR(e)}, got ${oV(t)}`;
                            break;
                        case "map":
                            n = `expected ${oT(e)}, got ${oV(t)}`;
                            break;
                        default:
                            n = ok(e, t, r);
                    }
                    return new oc(e, n);
                }
            }(e, t);
            if (n) throw n;
        }
        r = "message" == e.fieldKind ? lh(e, t) : oe(t) || a7(t) ? t[a5] : lI(e, t), n = this.message, e.oneof ? n[e.oneof.localName] = {
            case: e.localName,
            value: r
        } : n[e.localName] = r;
    }
    getUnknown() {
        return this.message.$unknown;
    }
    setUnknown(e) {
        this.message.$unknown = e;
    }
}
function lp(e, t) {
    if (t.parent.typeName !== e.$typeName) throw new oc(t, `cannot use ${t.toString()} with message ${e.$typeName}`, "ForeignFieldError");
}
class lf {
    field() {
        return this._field;
    }
    get size() {
        return this._arr.length;
    }
    constructor(e, t, n){
        this._field = e, this._arr = this[a5] = t, this.check = n;
    }
    get(e) {
        let t = this._arr[e];
        return void 0 === t ? void 0 : ly(this._field, t, this.check);
    }
    set(e, t) {
        if (e < 0 || e >= this._arr.length) throw new oc(this._field, `list item #${e + 1}: out of range`);
        if (this.check) {
            let n = oI(this._field, e, t);
            if (n) throw n;
        }
        this._arr[e] = lb(this._field, t);
    }
    add(e) {
        if (this.check) {
            let t = oI(this._field, this._arr.length, e);
            if (t) throw t;
        }
        this._arr.push(lb(this._field, e));
    }
    clear() {
        this._arr.splice(0, this._arr.length);
    }
    [Symbol.iterator]() {
        return this.values();
    }
    keys() {
        return this._arr.keys();
    }
    *values() {
        for (let e of this._arr)yield ly(this._field, e, this.check);
    }
    *entries() {
        for(let e = 0; e < this._arr.length; e++)yield [
            e,
            ly(this._field, this._arr[e], this.check)
        ];
    }
}
class lm {
    constructor(e, t, n = !0){
        this.obj = this[a5] = null != t ? t : {}, this.check = n, this._field = e;
    }
    field() {
        return this._field;
    }
    set(e, t) {
        var n, r;
        if (this.check) {
            let n = function(e, t, n) {
                let r = oN(e.mapKey)(t);
                if (!0 !== r) return new oc(e, `invalid map key: ${ok({
                    scalar: e.mapKey
                }, t, r)}`);
                let i = o_(e, n);
                if (!0 !== i) return new oc(e, `map entry ${oV(t)}: ${ok(e, n, i)}`);
            }(this._field, e, t);
            if (n) throw n;
        }
        return a6(this.obj, lE(e), (n = this._field, r = t, "message" == n.mapKind ? lh(n, r) : lI(n, r))), this;
    }
    delete(e) {
        let t = lE(e), n = Object.prototype.hasOwnProperty.call(this.obj, t);
        return n && delete this.obj[t], n;
    }
    clear() {
        for (let e of Object.keys(this.obj))delete this.obj[e];
    }
    get(e) {
        var t, n;
        let r = (t = this.obj, n = lE(e), Object.prototype.hasOwnProperty.call(t, n) ? t[n] : void 0);
        return void 0 !== r && (r = lv(this._field, r, this.check)), r;
    }
    has(e) {
        return Object.prototype.hasOwnProperty.call(this.obj, lE(e));
    }
    *keys() {
        for (let e of Object.keys(this.obj))yield lA(e, this._field.mapKey);
    }
    *entries() {
        for (let e of Object.entries(this.obj))yield [
            lA(e[0], this._field.mapKey),
            lv(this._field, e[1], this.check)
        ];
    }
    [Symbol.iterator]() {
        return this.entries();
    }
    get size() {
        return Object.keys(this.obj).length;
    }
    *values() {
        for (let e of Object.values(this.obj))yield lv(this._field, e, this.check);
    }
    forEach(e, t) {
        for (let n of this.entries())e.call(t, n[1], n[0], this);
    }
}
function lh(e, t) {
    var n;
    if (!ot(t)) return t;
    return (n = t.message.$typeName, or.has(n) && !e.oneof && "message" == e.fieldKind) ? t.message.value : "google.protobuf.Struct" == t.desc.typeName && "google.protobuf.Value" != e.parent.typeName ? oU(t.message) : t.message;
}
function lg(e, t, n) {
    return void 0 !== t && (on(e.message) && !e.oneof && "message" == e.fieldKind ? t = {
        $typeName: e.message.typeName,
        value: lS(e.message.fields[0], t)
    } : "google.protobuf.Struct" == e.message.typeName && "google.protobuf.Value" != e.parent.typeName && a8(t) && (t = oC(t))), new ld(e.message, t, n);
}
function lb(e, t) {
    return "message" == e.listKind ? lh(e, t) : lI(e, t);
}
function ly(e, t, n) {
    return "message" == e.listKind ? lg(e, t, n) : lS(e, t);
}
function lv(e, t, n) {
    return "message" == e.mapKind ? lg(e, t, n) : t;
}
function lE(e) {
    return "string" == typeof e || "number" == typeof e ? e : String(e);
}
function lA(e, t) {
    switch(t){
        case ei.STRING:
            break;
        case ei.INT32:
        case ei.FIXED32:
        case ei.UINT32:
        case ei.SFIXED32:
        case ei.SINT32:
            {
                let t = Number.parseInt(e);
                if (Number.isFinite(t)) return t;
                break;
            }
        case ei.BOOL:
            switch(e){
                case "true":
                    return !0;
                case "false":
                    return !1;
            }
            break;
        case ei.UINT64:
        case ei.FIXED64:
            try {
                return a0.uParse(e);
            } catch (e) {}
            break;
        default:
            try {
                return a0.parse(e);
            } catch (e) {}
    }
    return e;
}
function lS(e, t) {
    switch(e.scalar){
        case ei.INT64:
        case ei.SFIXED64:
        case ei.SINT64:
            "longAsString" in e && e.longAsString && "string" == typeof t && (t = a0.parse(t));
            break;
        case ei.FIXED64:
        case ei.UINT64:
            "longAsString" in e && e.longAsString && "string" == typeof t && (t = a0.uParse(t));
    }
    return t;
}
function lI(e, t) {
    switch(e.scalar){
        case ei.INT64:
        case ei.SFIXED64:
        case ei.SINT64:
            "longAsString" in e && e.longAsString ? t = String(t) : ("string" == typeof t || "number" == typeof t) && (t = a0.parse(t));
            break;
        case ei.FIXED64:
        case ei.UINT64:
            "longAsString" in e && e.longAsString ? t = String(t) : ("string" == typeof t || "number" == typeof t) && (t = a0.uParse(t));
    }
    return t;
}
function l_(e, t) {
    let n = e.typeName, r = Object.assign(Object.assign({}, e), {
        kind: "field",
        parent: e.extendee,
        localName: n
    }), i = Object.assign(Object.assign({}, e.extendee), {
        fields: [
            r
        ],
        members: [
            r
        ],
        oneofs: []
    }), a = oi(i, void 0 !== t ? {
        [n]: t
    } : void 0);
    return [
        function(e, t, n = !0) {
            return new ld(e, t, n);
        }(i, a),
        r,
        ()=>{
            let t = a[n];
            if (void 0 === t) {
                let t = e.message;
                return on(t) ? a9(t.fields[0].scalar, t.fields[0].longAsString) : oi(t);
            }
            return t;
        }
    ];
}
let lN = Date.parse("0001-01-01T00:00:00Z"), lk = Date.parse("9999-12-31T23:59:59Z"), lV = new WeakMap();
function lZ(e) {
    let t = lV.get(e);
    return void 0 === t && (t = function(e) {
        let t = String(e), n = function(e) {
            if (e.typeName.startsWith("google.protobuf.")) switch(e.typeName){
                case "google.protobuf.Any":
                    return (e, t, n)=>(function(e, t, n) {
                            var r, i, a;
                            let o;
                            if (null === t || Array.isArray(t) || "object" != typeof t) throw Error(`cannot decode message ${e.$typeName} from JSON: expected object but got ${oV(t)}`);
                            if (0 == Object.keys(t).length) return;
                            let l = t["@type"];
                            if ("string" != typeof l || "" == l) throw Error(`cannot decode message ${e.$typeName} from JSON: "@type" is empty`);
                            let s = l.includes("/") ? l.substring(l.lastIndexOf("/") + 1) : l;
                            if (!s.length) throw Error(`cannot decode message ${e.$typeName} from JSON: "@type" is invalid`);
                            let u = null == (r = n.registry) ? void 0 : r.getMessage(s);
                            if (!u) throw Error(`cannot decode message ${e.$typeName} from JSON: ${l} is not in the type registry`);
                            let c = oi(u);
                            if (function(e) {
                                switch(e.typeName){
                                    case "google.protobuf.Any":
                                    case "google.protobuf.Timestamp":
                                    case "google.protobuf.Duration":
                                    case "google.protobuf.FieldMask":
                                    case "google.protobuf.Struct":
                                    case "google.protobuf.Value":
                                    case "google.protobuf.ListValue":
                                        return !0;
                                    default:
                                        return on(e);
                                }
                            }(u) && Object.prototype.hasOwnProperty.call(t, "value")) lZ(u)(c, t.value, n);
                            else {
                                let e = {};
                                for (let n of Object.keys(t))"@type" !== n && a6(e, n, t[n]);
                                lZ(u)(c, e, n);
                            }
                            (i = e) || (i = oi(o8)), i.value = (o = new of(), lt(u)(o, o7, c), o.finish()), i.typeUrl = (a = c.$typeName, `type.googleapis.com/${a}`);
                        })(e, t, n);
                case "google.protobuf.Timestamp":
                    return (e, t)=>(function(e, t) {
                            if ("string" != typeof t) throw Error(`cannot decode message ${e.$typeName} from JSON: ${oV(t)}`);
                            let n = t.match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:\.([0-9]{1,9}))?(?:Z|([+-][0-9][0-9]:[0-9][0-9]))$/);
                            if (!n) throw Error(`cannot decode message ${e.$typeName} from JSON: invalid RFC 3339 string`);
                            let r = Date.parse(n[1] + "-" + n[2] + "-" + n[3] + "T" + n[4] + ":" + n[5] + ":" + n[6] + (n[8] ? n[8] : "Z"));
                            if (Number.isNaN(r)) throw Error(`cannot decode message ${e.$typeName} from JSON: invalid RFC 3339 string`);
                            if (r < lN || r > lk) throw Error(`cannot decode message ${e.$typeName} from JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive`);
                            e.seconds = a0.parse(r / 1000), e.nanos = 0, n[7] && (e.nanos = parseInt("1" + n[7] + "0".repeat(9 - n[7].length)) - 1000000000);
                        })(e, t);
                case "google.protobuf.Duration":
                    return (e, t)=>(function(e, t) {
                            if ("string" != typeof t) throw Error(`cannot decode message ${e.$typeName} from JSON: ${oV(t)}`);
                            let n = t.match(/^(-?[0-9]+)(?:\.([0-9]+))?s/);
                            if (null === n) throw Error(`cannot decode message ${e.$typeName} from JSON: ${oV(t)}`);
                            let r = Number(n[1]);
                            if (r > 315576000000 || r < -315576000000) throw Error(`cannot decode message ${e.$typeName} from JSON: ${oV(t)}`);
                            e.seconds = a0.parse(r), "string" != typeof n[2] || (e.nanos = parseInt(n[2] + "0".repeat(9 - n[2].length)), (r < 0 || Object.is(r, -0)) && (e.nanos = -e.nanos));
                        })(e, t);
                case "google.protobuf.FieldMask":
                    return (e, t)=>(function(e, t) {
                            if ("string" != typeof t) throw Error(`cannot decode message ${e.$typeName} from JSON: ${oV(t)}`);
                            "" !== t && (e.paths = t.split(",").map((t)=>{
                                if (t.includes("_")) throw Error(`cannot decode message ${e.$typeName} from JSON: path names must be lowerCamelCase`);
                                return t.replace(/[A-Z]/g, (e)=>"_" + e.toLowerCase());
                            }));
                        })(e, t);
                case "google.protobuf.Struct":
                    return (e, t, n)=>lB(e, t, n);
                case "google.protobuf.Value":
                    return (e, t, n)=>lY(e, t, n);
                case "google.protobuf.ListValue":
                    return (e, t, n)=>lG(e, t, n);
                default:
                    if (on(e)) {
                        let t = e.fields[0], n = t.localName, r = t.scalar, i = t.longAsString, a = lW(t);
                        return (e, t)=>{
                            null === t ? e[n] = a9(r, i) : e[n] = a(t);
                        };
                    }
                    return;
            }
        }(e);
        if (void 0 !== n) {
            let r = (e, r, i)=>{
                if (++i.depth > i.recursionLimit) throw Error(`cannot decode ${t} from JSON: maximum recursion depth of ${i.recursionLimit} reached`);
                n(e, r, i), i.depth--;
            };
            return lV.set(e, r), r;
        }
        let r = e.typeName, i = new Map(), a = (e, n, a)=>{
            var o;
            if (++a.depth > a.recursionLimit) throw Error(`cannot decode ${t} from JSON: maximum recursion depth of ${a.recursionLimit} reached`);
            if (null == n || Array.isArray(n) || "object" != typeof n) throw Error(`cannot decode ${t} from JSON: ${oV(n)}`);
            let l = new Map(), s = new Set(), u = Object.keys(n);
            for(let c = 0; c < u.length; c++){
                let d = u[c], p = n[d], f = i.get(d);
                if (void 0 !== f) {
                    let t = f.field;
                    if (s.has(t)) throw new oc(t, "set multiple times");
                    if (s.add(t), f.oneofScalarNullSkip && null === p) continue;
                    if (f.oneof) {
                        let e = l.get(f.oneof);
                        if (void 0 !== e) throw new oc(f.oneof, `oneof set multiple times by ${e.name} and ${t.name}`);
                        l.set(f.oneof, t);
                    }
                    f.read(e, p, a);
                } else {
                    let n = d.startsWith("[") && d.endsWith("]") ? null == (o = a.registry) ? void 0 : o.getExtension(d.substring(1, d.length - 1)) : void 0;
                    if ((null == n ? void 0 : n.extendee.typeName) == r) {
                        let [t, r, i] = l_(n);
                        lR(r)(t[a5], p, a), function(e, t, n) {
                            var r, i, a = t, o = e;
                            if (a.extendee.typeName != o.$typeName) throw Error(`extension ${a.typeName} can only be applied to message ${a.extendee.typeName}`);
                            let l = (null != (r = e.$unknown) ? r : []).filter((e)=>e.no !== t.number), [s, u] = l_(t, n), c = new of();
                            i = {
                                writeUnknownFields: !0
                            }, ln(u)(c, i, s[a5]);
                            let d = new oE(c.finish());
                            for(; d.pos < d.len;){
                                let [e, t] = d.tag(), n = d.skip(t, e);
                                l.push({
                                    no: e,
                                    wireType: t,
                                    data: n
                                });
                            }
                            e.$unknown = l;
                        }(e, n, i());
                    }
                    if (void 0 === n && !a.ignoreUnknownFields) throw Error(`cannot decode ${t} from JSON: key "${d}" is unknown`);
                }
            }
            a.depth--;
        };
        for (let t of (lV.set(e, a), e.fields)){
            let e = {
                read: lR(t),
                field: t,
                oneof: t.oneof,
                oneofScalarNullSkip: void 0 !== t.oneof && "scalar" == t.fieldKind
            };
            i.set(t.name, e).set(t.jsonName, e);
        }
        return a;
    }(e)), t;
}
function lR(e) {
    switch(e.fieldKind){
        case "scalar":
            var t, n = e;
            let r = lW(n), i = n.localName;
            if (n.oneof) {
                let e = n.oneof.localName;
                return (t, n)=>{
                    t[e] = {
                        case: i,
                        value: r(n)
                    };
                };
            }
            let a = lT(n);
            return (e, t)=>{
                null === t ? a(e) : e[i] = r(t);
            };
        case "enum":
            return function(e) {
                let t = lO(e.enum), n = lF(e.enum), r = e.localName, i = "google.protobuf.NullValue" != e.enum.typeName;
                if (e.oneof) {
                    let a = e.oneof.localName;
                    return (o, l, s)=>{
                        if (null === l && i) {
                            o[a].case === r && (o[a] = {
                                case: void 0
                            });
                            return;
                        }
                        let u = t(l, s.ignoreUnknownFields);
                        if (u === lw) return;
                        let c = n(u);
                        if (!0 !== c) throw new oc(e, ok(e, u, c));
                        o[a] = {
                            case: r,
                            value: u
                        };
                    };
                }
                let a = lT(e);
                return (o, l, s)=>{
                    if (null === l && i) return void a(o);
                    let u = t(l, s.ignoreUnknownFields);
                    if (u === lw) return;
                    let c = n(u);
                    if (!0 !== c) throw new oc(e, ok(e, u, c));
                    o[r] = u;
                };
            }(e);
        case "message":
            return function(e) {
                let t = e.localName, { toMessage: n, toLocal: r } = oW(e), i = lZ(e.message), a = "google.protobuf.Value" != e.message.typeName;
                if (e.oneof) {
                    let o = e.oneof.localName;
                    return (e, l, s)=>{
                        let u = e[o];
                        if (null === l && a) {
                            u.case === t && (e[o] = {
                                case: void 0
                            });
                            return;
                        }
                        let c = n(u.case === t ? u.value : void 0);
                        i(c, l, s), e[o] = {
                            case: t,
                            value: r(c)
                        };
                    };
                }
                return (e, o, l)=>{
                    if (null === o && a) return void delete e[t];
                    let s = n(e[t]);
                    i(s, o, l), e[t] = r(s);
                };
            }(e);
        case "list":
            let o, l;
            return o = (t = e).localName, l = function(e) {
                switch(e.listKind){
                    case "scalar":
                        {
                            let t = lC(e), n = oN(e.scalar), r = lU(e);
                            return (i, a, o)=>{
                                if (null === i) throw new oc(e, "list item must not be null");
                                let l = t(i), s = n(l);
                                if (!0 !== s) throw new oc(e, `list item #${o + 1}: ${ok(e, l, s)}`);
                                return r(l);
                            };
                        }
                    case "enum":
                        {
                            let t = lO(e.enum), n = lF(e.enum), r = "google.protobuf.NullValue" != e.enum.typeName;
                            return (i, a, o)=>{
                                if (null === i && r) throw new oc(e, "list item must not be null");
                                let l = t(i, a.ignoreUnknownFields);
                                if (l === lw) return l;
                                let s = n(l);
                                if (!0 !== s) throw new oc(e, `list item #${o + 1}: ${ok(e, l, s)}`);
                                return l;
                            };
                        }
                    case "message":
                        {
                            let { toMessage: t, toLocal: n } = oW(e), r = lZ(e.message), i = "google.protobuf.Value" != e.message.typeName;
                            return (a, o)=>{
                                if (null === a && i) throw new oc(e, "list item must not be null");
                                let l = t(void 0);
                                return r(l, a, o), n(l);
                            };
                        }
                }
            }(t), (e, n, r)=>{
                if (null === n) return;
                if (!Array.isArray(n)) throw new oc(t, "expected Array, got " + oV(n));
                let i = e[o];
                for(let e = 0; e < n.length; e++){
                    let t = l(n[e], r, i.length);
                    t !== lw && i.push(t);
                }
            };
        case "map":
            return function(e) {
                let t, n, r = e.localName, i = e.mapKey, a = function(e) {
                    switch(e){
                        case ei.BOOL:
                            return (e)=>{
                                switch(e){
                                    case "true":
                                        return !0;
                                    case "false":
                                        return !1;
                                }
                                return e;
                            };
                        case ei.INT32:
                        case ei.FIXED32:
                        case ei.UINT32:
                        case ei.SFIXED32:
                        case ei.SINT32:
                            return lX;
                        case ei.INT64:
                        case ei.SINT64:
                        case ei.SFIXED64:
                        case ei.UINT64:
                        case ei.FIXED64:
                            return (e)=>/^-?0+$/.test(e) ? "0" : e.replace(/^(-?)0+(?=\d)/, "$1");
                        default:
                            return (e)=>e;
                    }
                }(i), o = oN(i), l = (e)=>e, s = !0;
                switch(e.mapKind){
                    case "scalar":
                        t = lC(e), n = oN(e.scalar), l = lU(e);
                        break;
                    case "enum":
                        {
                            let r = lO(e.enum);
                            t = (e, t)=>r(e, t.ignoreUnknownFields), n = lF(e.enum), s = "google.protobuf.NullValue" != e.enum.typeName;
                            break;
                        }
                    case "message":
                        {
                            let { toMessage: n, toLocal: r } = oW(e), i = lZ(e.message);
                            s = "google.protobuf.Value" != e.message.typeName, t = (e, t)=>{
                                let a = n(void 0);
                                return i(a, e, t), r(a);
                            };
                        }
                }
                return (u, c, d)=>{
                    if (null === c) return;
                    if ("object" != typeof c || Array.isArray(c)) throw new oc(e, "expected object, got " + oV(c));
                    let p = u[r], f = new Set(), m = Object.keys(c);
                    for(let r = 0; r < m.length; r++){
                        let u = m[r], h = c[u], g = a(u);
                        if (f.has(g)) throw new oc(e, `duplicate map key "${u}"`);
                        if (f.add(g), null === h && s) throw new oc(e, "map value must not be null");
                        let b = t(h, d);
                        if (b === lw) continue;
                        let y = o(g);
                        if (!0 !== y) throw new oc(e, `invalid map key: ${ok({
                            scalar: i
                        }, g, y)}`);
                        if (void 0 !== n) {
                            let t = n(b);
                            if (!0 !== t) throw new oc(e, `map entry ${oV(g)}: ${ok(e, b, t)}`);
                        }
                        a6(p, g, l(b));
                    }
                };
            }(e);
    }
}
function lT(e) {
    let t = e.localName;
    if (2 != e.presence) return (e)=>{
        delete e[t];
    };
    if ("enum" == e.fieldKind) {
        let n = e.enum.values[0].number;
        return (e)=>{
            e[t] = n;
        };
    }
    let n = e.scalar, r = e.longAsString;
    return (e)=>{
        e[t] = a9(n, r);
    };
}
let lw = Symbol();
function lO(e) {
    let t = e.values[0].number, n = new Map();
    for (let t of e.values)n.set(t.jsonName, t.number);
    for (let t of e.values)n.set(t.name, t.number);
    return (r, i)=>{
        if (null === r) return t;
        switch(typeof r){
            case "number":
                if (Number.isInteger(r)) return r;
                break;
            case "string":
                {
                    let e = n.get(r);
                    if (void 0 !== e) return e;
                    if (i) return lw;
                }
        }
        throw Error(`cannot decode ${e} from JSON: ${oV(r)}`);
    };
}
function lF(e) {
    if (e.open) return oN(ei.INT32);
    let t = e.values;
    return (e)=>t.some((t)=>t.number === e);
}
function lW(e) {
    let t = lC(e), n = oN(e.scalar), r = lU(e);
    return (i)=>{
        let a = t(i), o = n(a);
        if (!0 !== o) throw new oc(e, ok(e, a, o));
        return r(a);
    };
}
function lC(e) {
    switch(e.scalar){
        case ei.DOUBLE:
        case ei.FLOAT:
            return (t)=>{
                if ("NaN" === t) return 0 / 0;
                if ("Infinity" === t) return 1 / 0;
                if ("-Infinity" === t) return -1 / 0;
                if ("number" == typeof t) {
                    if (Number.isNaN(t)) throw new oc(e, "unexpected NaN number");
                    if (!Number.isFinite(t)) throw new oc(e, "unexpected infinite number");
                    return t;
                }
                if ("string" == typeof t) {
                    if ("" === t || t.trim().length !== t.length) return t;
                    let e = Number(t);
                    return Number.isFinite(e) ? e : t;
                }
                return t;
            };
        case ei.INT32:
        case ei.FIXED32:
        case ei.SFIXED32:
        case ei.SINT32:
        case ei.UINT32:
            return lX;
        case ei.BYTES:
            return (t)=>{
                if ("string" == typeof t) {
                    if ("" === t) return new Uint8Array(0);
                    try {
                        return oB(t);
                    } catch (t) {
                        throw new oc(e, t instanceof Error ? t.message : String(t));
                    }
                }
                return t;
            };
        default:
            return (e)=>e;
    }
}
function lU(e) {
    let t = "map" !== e.fieldKind && e.longAsString;
    switch(e.scalar){
        case ei.INT64:
        case ei.SFIXED64:
        case ei.SINT64:
            if (t) return (e)=>String(e);
            return (e)=>"string" == typeof e || "number" == typeof e ? a0.parse(e) : e;
        case ei.FIXED64:
        case ei.UINT64:
            if (t) return (e)=>String(e);
            return (e)=>"string" == typeof e || "number" == typeof e ? a0.uParse(e) : e;
        default:
            return (e)=>e;
    }
}
function lX(e) {
    if ("string" == typeof e) {
        if ("" === e || e.trim().length !== e.length) return e;
        let t = Number(e);
        return Number.isNaN(t) ? e : t;
    }
    return e;
}
function lB(e, t, n) {
    if ("object" != typeof t || null == t || Array.isArray(t)) throw Error(`cannot decode message ${e.$typeName} from JSON ${oV(t)}`);
    let r = Object.keys(t);
    for(let i = 0; i < r.length; i++){
        let a = r[i], o = oi(ls);
        lY(o, t[a], n), a6(e.fields, a, o);
    }
}
function lY(e, t, n) {
    if (++n.depth > n.recursionLimit) throw Error(`cannot decode ${e.$typeName} from JSON: maximum recursion depth of ${n.recursionLimit} reached`);
    switch(typeof t){
        case "number":
            e.kind = {
                case: "numberValue",
                value: t
            };
            break;
        case "string":
            e.kind = {
                case: "stringValue",
                value: t
            };
            break;
        case "boolean":
            e.kind = {
                case: "boolValue",
                value: t
            };
            break;
        case "object":
            if (null === t) e.kind = {
                case: "nullValue",
                value: eV.NULL_VALUE
            };
            else if (Array.isArray(t)) {
                let r = oi(lu);
                lG(r, t, n), e.kind = {
                    case: "listValue",
                    value: r
                };
            } else {
                let r = oi(ll);
                lB(r, t, n), e.kind = {
                    case: "structValue",
                    value: r
                };
            }
            break;
        default:
            throw Error(`cannot decode message ${e.$typeName} from JSON ${oV(t)}`);
    }
    return n.depth--, e;
}
function lG(e, t, n) {
    if (!Array.isArray(t)) throw Error(`cannot decode message ${e.$typeName} from JSON ${oV(t)}`);
    for(let r = 0; r < t.length; r++){
        let i = oi(ls);
        lY(i, t[r], n), e.values.push(i);
    }
}
var lx = Object.defineProperty;
function lz(e, t, ...n) {
    if (0 == n.length) return e.enums[t];
    let r = n.pop();
    return n.reduce((e, t)=>e.nestedMessages[t], e.messages[t]).nestedEnums[r];
}
function lD(e, t, ...n) {
    if (n.length > 0) throw Error();
    return e.services[t];
}
let lL = o6("ChdtZWRpYXJlZi92MS90eXBlcy5wcm90bxILbWVkaWFyZWYudjEiOwoHVG1kYlJlZhIkCgR0eXBlGAEgASgOMhYubWVkaWFyZWYudjEuTWVkaWFUeXBlEgoKAmlkGAIgASgFIjsKB1R2ZGJSZWYSCgoCaWQYASABKAUSJAoEdHlwZRgCIAEoDjIWLm1lZGlhcmVmLnYxLk1lZGlhVHlwZSI8CghUcmFrdFJlZhIKCgJpZBgBIAEoCRIkCgR0eXBlGAIgASgOMhYubWVkaWFyZWYudjEuTWVkaWFUeXBlIkkKC1BsYXRmb3JtUmVmEicKCHBsYXRmb3JtGAEgASgOMhUubWVkaWFyZWYudjEuUGxhdGZvcm0SEQoJbmF0aXZlX2lkGAIgASgJIvsBCghNZWRpYVJlZhISCghtZWRpYV9pZBgBIAEoCUgAEiQKBHRtZGIYAiABKAsyFC5tZWRpYXJlZi52MS5UbWRiUmVmSAASDgoEaW1kYhgDIAEoCUgAEiQKBHR2ZGIYBCABKAsyFC5tZWRpYXJlZi52MS5UdmRiUmVmSAASJgoFdHJha3QYBSABKAsyFS5tZWRpYXJlZi52MS5UcmFrdFJlZkgAEhAKBmRvdWJhbhgGIAEoCUgAEhEKB2Jhbmd1bWkYByABKAlIABIsCghwbGF0Zm9ybRgIIAEoCzIYLm1lZGlhcmVmLnYxLlBsYXRmb3JtUmVmSABCBAoCaWQiUgoKRXh0ZXJuYWxJZBIRCgluYW1lc3BhY2UYASABKAkSEQoJbmF0aXZlX2lkGAIgASgJEhMKBmxvY2tlZBgDIAEoCEgAiAEBQgkKB19sb2NrZWQiWwoOU2Vhc29uU25hcHNob3QSDgoGc2Vhc29uGAEgASgFEhUKDWVwaXNvZGVfY291bnQYAiABKAUSFQoIYWlyX3llYXIYAyABKAVIAIgBAUILCglfYWlyX3llYXIivgEKDU1lZGlhU25hcHNob3QSDQoFdGl0bGUYASABKAkSGwoOb3JpZ2luYWxfdGl0bGUYAiABKAlIAIgBARIRCgR5ZWFyGAMgASgFSAGIAQESJAoEdHlwZRgEIAEoDjIWLm1lZGlhcmVmLnYxLk1lZGlhVHlwZRIsCgdzZWFzb25zGAUgAygLMhsubWVkaWFyZWYudjEuU2Vhc29uU25hcHNob3RCEQoPX29yaWdpbmFsX3RpdGxlQgcKBV95ZWFyIosBCgVNZWRpYRIKCgJpZBgBIAEoCRIkCgR0eXBlGAIgASgOMhYubWVkaWFyZWYudjEuTWVkaWFUeXBlEhUKCGJhc2VsaW5lGAMgASgJSACIAQESLAoIc25hcHNob3QYBCABKAsyGi5tZWRpYXJlZi52MS5NZWRpYVNuYXBzaG90QgsKCV9iYXNlbGluZSKZAQoHVmFyaWFudBIKCgJpZBgBIAEoCRIVCghtZWRpYV9pZBgCIAEoCUgAiAEBEhEKCW5hbWVzcGFjZRgDIAEoCRINCgVsYWJlbBgEIAEoCRISCgppc19kZWZhdWx0GAUgASgIEhgKC3VuY29uZmlybWVkGAYgASgISAGIAQFCCwoJX21lZGlhX2lkQg4KDF91bmNvbmZpcm1lZCK0AQoHU2VnbWVudBIOCgZzZWFzb24YASABKAUSFQoNZXBpc29kZV9zdGFydBgCIAEoBRIYCgtlcGlzb2RlX2VuZBgDIAEoBUgAiAEBEhwKFHRhcmdldF9lcGlzb2RlX3N0YXJ0GAQgASgFEhAKCGJhc2VsaW5lGAUgASgJEhIKCm5vbl9saW5lYXIYBiABKAgSFAoMbmVlZHNfcmV2aWV3GAcgASgIQg4KDF9lcGlzb2RlX2VuZCJlChdXaG9sZVNlYXNvblNlZ21lbnRJbnB1dBIOCgZzZWFzb24YASABKAUSEAoIYmFzZWxpbmUYAiABKAkSEgoKbm9uX2xpbmVhchgDIAEoCBIUCgxuZWVkc19yZXZpZXcYBCABKAgiwQEKFEV4cGxpY2l0U2VnbWVudElucHV0Eg4KBnNlYXNvbhgBIAEoBRIVCg1lcGlzb2RlX3N0YXJ0GAIgASgFEhgKC2VwaXNvZGVfZW5kGAMgASgFSACIAQESHAoUdGFyZ2V0X2VwaXNvZGVfc3RhcnQYBCABKAUSEAoIYmFzZWxpbmUYBSABKAkSEgoKbm9uX2xpbmVhchgGIAEoCBIUCgxuZWVkc19yZXZpZXcYByABKAhCDgoMX2VwaXNvZGVfZW5kIosBCgxTZWdtZW50SW5wdXQSPAoMd2hvbGVfc2Vhc29uGAEgASgLMiQubWVkaWFyZWYudjEuV2hvbGVTZWFzb25TZWdtZW50SW5wdXRIABI1CghleHBsaWNpdBgCIAEoCzIhLm1lZGlhcmVmLnYxLkV4cGxpY2l0U2VnbWVudElucHV0SABCBgoEa2luZCJqChNQbGF0Zm9ybVN0YXR1c0VudHJ5EisKBnN0YXR1cxgBIAEoDjIbLm1lZGlhcmVmLnYxLlBsYXRmb3JtU3RhdHVzEhcKCmNoZWNrZWRfYXQYAiABKAlIAIgBAUINCgtfY2hlY2tlZF9hdCKeBQoLQXNzb2NpYXRpb24SCgoCaWQYASABKAkSFQoIbWVkaWFfaWQYAiABKAlIAIgBARIRCgluYW1lc3BhY2UYAyABKAkSEQoJbmF0aXZlX2lkGAQgASgJEhcKCnZhcmlhbnRfaWQYBSABKAlIAYgBARIuCgZzdGF0dXMYBiABKA4yHi5tZWRpYXJlZi52MS5Bc3NvY2lhdGlvblN0YXR1cxImCghzZWdtZW50cxgHIAMoCzIULm1lZGlhcmVmLnYxLlNlZ21lbnQSGQoMbmVlZHNfcmV2aWV3GAggASgISAKIAQESEwoGbG9ja2VkGAkgASgISAOIAQESGAoLdW5jb25maXJtZWQYCiABKAhIBIgBARJKChJ1bmNvbmZpcm1lZF9zb3VyY2UYCyABKA4yKS5tZWRpYXJlZi52MS5VbmNvbmZpcm1lZEFzc29jaWF0aW9uU291cmNlSAWIAQESHgoRY2hhbmdlX3JlcXVlc3RfaWQYDCABKAlIBogBARJEChVjaGFuZ2VfcmVxdWVzdF9zdGF0dXMYDSABKA4yIC5tZWRpYXJlZi52MS5DaGFuZ2VSZXF1ZXN0U3RhdHVzSAeIAQESEgoFdGl0bGUYDiABKAlICIgBARIaCg1lcGlzb2RlX2NvdW50GA8gASgFSAmIAQFCCwoJX21lZGlhX2lkQg0KC192YXJpYW50X2lkQg8KDV9uZWVkc19yZXZpZXdCCQoHX2xvY2tlZEIOCgxfdW5jb25maXJtZWRCFQoTX3VuY29uZmlybWVkX3NvdXJjZUIUChJfY2hhbmdlX3JlcXVlc3RfaWRCGAoWX2NoYW5nZV9yZXF1ZXN0X3N0YXR1c0IICgZfdGl0bGVCEAoOX2VwaXNvZGVfY291bnQiggMKDU1lZGlhRG9jdW1lbnQSIQoFbWVkaWEYASABKAsyEi5tZWRpYXJlZi52MS5NZWRpYRItCgxleHRlcm5hbF9pZHMYAiADKAsyFy5tZWRpYXJlZi52MS5FeHRlcm5hbElkEiYKCHZhcmlhbnRzGAMgAygLMhQubWVkaWFyZWYudjEuVmFyaWFudBIuCgxhc3NvY2lhdGlvbnMYBCADKAsyGC5tZWRpYXJlZi52MS5Bc3NvY2lhdGlvbhIfChdtYXRjaGVkX2Fzc29jaWF0aW9uX2lkcxgFIAMoCRJLChFwbGF0Zm9ybV9zdGF0dXNlcxgGIAMoCzIwLm1lZGlhcmVmLnYxLk1lZGlhRG9jdW1lbnQuUGxhdGZvcm1TdGF0dXNlc0VudHJ5GlkKFVBsYXRmb3JtU3RhdHVzZXNFbnRyeRILCgNrZXkYASABKAkSLwoFdmFsdWUYAiABKAsyIC5tZWRpYXJlZi52MS5QbGF0Zm9ybVN0YXR1c0VudHJ5OgI4ASJ+Cg5NZWRpYVF1ZXJ5SXRlbRIsCghkb2N1bWVudBgBIAEoCzIaLm1lZGlhcmVmLnYxLk1lZGlhRG9jdW1lbnQSIwoWbWF0Y2hlZF9hc3NvY2lhdGlvbl9pZBgCIAEoCUgAiAEBQhkKF19tYXRjaGVkX2Fzc29jaWF0aW9uX2lkIoQICg1DaGFuZ2VSZXF1ZXN0EgoKAmlkGAEgASgJEjAKBnN0YXR1cxgCIAEoDjIgLm1lZGlhcmVmLnYxLkNoYW5nZVJlcXVlc3RTdGF0dXMSGQoRc3VibWl0dGVyX3VzZXJfaWQYAyABKAkSHQoQc3VibWl0dGVyX2tleV9pZBgEIAEoCUgAiAEBEjIKDnN1Ym1pdHRlcl90eXBlGAUgASgOMhoubWVkaWFyZWYudjEuU3VibWl0dGVyVHlwZRIUCgd0YXNrX2lkGAYgASgJSAGIAQESFQoIbWVkaWFfaWQYByABKAlIAogBARIlCgZ0YXJnZXQYCCABKAsyFS5tZWRpYXJlZi52MS5NZWRpYVJlZhIRCgluYW1lc3BhY2UYCSABKAkSFQoNcmF3X25hdGl2ZV9pZBgKIAEoCRIRCgluYXRpdmVfaWQYCyABKAkSFwoKdmFyaWFudF9pZBgMIAEoCUgDiAEBEiAKE3ZhcmlhbnRfZGVzY3JpcHRpb24YDSABKAlIBIgBARIbChNzZXRfZGVmYXVsdF92YXJpYW50GA4gASgIEiYKCHNlZ21lbnRzGA8gAygLMhQubWVkaWFyZWYudjEuU2VnbWVudBIuCghldmlkZW5jZRgQIAEoCzIXLmdvb2dsZS5wcm90b2J1Zi5TdHJ1Y3RIBYgBARIcCg9jb25mbGljdF9yZWFzb24YESABKAlIBogBARIcCg9kZWNpc2lvbl9yZWFzb24YEiABKAlIB4gBARIdChByZXZpZXdlcl91c2VyX2lkGBMgASgJSAiIAQESGAoLcmV2aWV3ZWRfYXQYFCABKAlICYgBARIjChZhcHBsaWVkX2Fzc29jaWF0aW9uX2lkGBUgASgJSAqIAQESIAoTYXBwbGllZF9yZXZpc2lvbl9pZBgWIAEoCUgLiAEBEiQKF3JlcGxhY2VzX2Fzc29jaWF0aW9uX2lkGBcgASgJSAyIAQESEgoKY3JlYXRlZF9hdBgYIAEoCRISCgp1cGRhdGVkX2F0GBkgASgJQhMKEV9zdWJtaXR0ZXJfa2V5X2lkQgoKCF90YXNrX2lkQgsKCV9tZWRpYV9pZEINCgtfdmFyaWFudF9pZEIWChRfdmFyaWFudF9kZXNjcmlwdGlvbkILCglfZXZpZGVuY2VCEgoQX2NvbmZsaWN0X3JlYXNvbkISChBfZGVjaXNpb25fcmVhc29uQhMKEV9yZXZpZXdlcl91c2VyX2lkQg4KDF9yZXZpZXdlZF9hdEIZChdfYXBwbGllZF9hc3NvY2lhdGlvbl9pZEIWChRfYXBwbGllZF9yZXZpc2lvbl9pZEIaChhfcmVwbGFjZXNfYXNzb2NpYXRpb25faWQiuAIKEkFzc29jaWF0aW9uU3VtbWFyeRIKCgJpZBgBIAEoCRIQCghtZWRpYV9pZBgCIAEoCRIRCgluYW1lc3BhY2UYAyABKAkSEQoJbmF0aXZlX2lkGAQgASgJEhcKCnZhcmlhbnRfaWQYBSABKAlIAIgBARIuCgZzdGF0dXMYBiABKA4yHi5tZWRpYXJlZi52MS5Bc3NvY2lhdGlvblN0YXR1cxIUCgxuZWVkc19yZXZpZXcYByABKAgSDgoGbG9ja2VkGAggASgIEiAKE2N1cnJlbnRfcmV2aXNpb25faWQYCSABKAlIAYgBARISCgpjcmVhdGVkX2F0GAogASgJEhIKCnVwZGF0ZWRfYXQYCyABKAlCDQoLX3ZhcmlhbnRfaWRCFgoUX2N1cnJlbnRfcmV2aXNpb25faWQiawocU2VnbWVudFZhbGlkYXRpb25FcnJvckRldGFpbBIMCgRjb2RlGAEgASgJEg8KB21lc3NhZ2UYAiABKAkSGgoNc2VnbWVudF9pbmRleBgDIAEoBUgAiAEBQhAKDl9zZWdtZW50X2luZGV4Iq0CCg9FcnJvckluZm9EZXRhaWwSEgoKZXJyb3JfY29kZRgBIAEoCRISCgVzY29wZRgCIAEoCUgAiAEBEhIKBWxpbWl0GAMgASgFSAGIAQESEQoEdXNlZBgEIAEoBUgCiAEBEhsKDndpbmRvd19zZWNvbmRzGAUgASgFSAOIAQESIAoTcmV0cnlfYWZ0ZXJfc2Vjb25kcxgGIAEoBUgEiAEBEkQKEXZhbGlkYXRpb25fZXJyb3JzGAcgAygLMikubWVkaWFyZWYudjEuU2VnbWVudFZhbGlkYXRpb25FcnJvckRldGFpbEIICgZfc2NvcGVCCAoGX2xpbWl0QgcKBV91c2VkQhEKD193aW5kb3dfc2Vjb25kc0IWChRfcmV0cnlfYWZ0ZXJfc2Vjb25kcypQCglNZWRpYVR5cGUSGgoWTUVESUFfVFlQRV9VTlNQRUNJRklFRBAAEhQKEE1FRElBX1RZUEVfTU9WSUUQARIRCg1NRURJQV9UWVBFX1RWEAIqbAoOTmFtZXNwYWNlR3JvdXASHwobTkFNRVNQQUNFX0dST1VQX1VOU1BFQ0lGSUVEEAASHAoYTkFNRVNQQUNFX0dST1VQX1BMQVRGT1JNEAESGwoXTkFNRVNQQUNFX0dST1VQX0NBVEFMT0cQAiqjAQoRQXNzb2NpYXRpb25TdGF0dXMSIgoeQVNTT0NJQVRJT05fU1RBVFVTX1VOU1BFQ0lGSUVEEAASIAocQVNTT0NJQVRJT05fU1RBVFVTX0NPTkZJUk1FRBABEicKI0FTU09DSUFUSU9OX1NUQVRVU19TRUVEX1VOQ09ORklSTUVEEAISHwobQVNTT0NJQVRJT05fU1RBVFVTX0RFTElTVEVEEAMq2AEKE0NoYW5nZVJlcXVlc3RTdGF0dXMSJQohQ0hBTkdFX1JFUVVFU1RfU1RBVFVTX1VOU1BFQ0lGSUVEEAASKgomQ0hBTkdFX1JFUVVFU1RfU1RBVFVTX1BFTkRJTkdfRVZJREVOQ0UQARIiCh5DSEFOR0VfUkVRVUVTVF9TVEFUVVNfQVBQUk9WRUQQAhImCiJDSEFOR0VfUkVRVUVTVF9TVEFUVVNfTkVFRFNfUkVWSUVXEAMSIgoeQ0hBTkdFX1JFUVVFU1RfU1RBVFVTX1JFSkVDVEVEEAQqtgEKHFVuY29uZmlybWVkQXNzb2NpYXRpb25Tb3VyY2USLgoqVU5DT05GSVJNRURfQVNTT0NJQVRJT05fU09VUkNFX1VOU1BFQ0lGSUVEEAASMwovVU5DT05GSVJNRURfQVNTT0NJQVRJT05fU09VUkNFX1NFRURfVU5DT05GSVJNRUQQARIxCi1VTkNPTkZJUk1FRF9BU1NPQ0lBVElPTl9TT1VSQ0VfQ0hBTkdFX1JFUVVFU1QQAiqPAQoOUGxhdGZvcm1TdGF0dXMSHwobUExBVEZPUk1fU1RBVFVTX1VOU1BFQ0lGSUVEEAASHgoaUExBVEZPUk1fU1RBVFVTX0FTU09DSUFURUQQARIdChlQTEFURk9STV9TVEFUVVNfTk9UX0ZPVU5EEAISHQoZUExBVEZPUk1fU1RBVFVTX1VOQ0hFQ0tFRBADKmMKDVN1Ym1pdHRlclR5cGUSHgoaU1VCTUlUVEVSX1RZUEVfVU5TUEVDSUZJRUQQABIYChRTVUJNSVRURVJfVFlQRV9IVU1BThABEhgKFFNVQk1JVFRFUl9UWVBFX0FHRU5UEAIqUAoJU29ydE9yZGVyEhoKFlNPUlRfT1JERVJfVU5TUEVDSUZJRUQQABISCg5TT1JUX09SREVSX0FTQxABEhMKD1NPUlRfT1JERVJfREVTQxACKngKEVJldmlld0FsZXJ0U3RhdHVzEiMKH1JFVklFV19BTEVSVF9TVEFUVVNfVU5TUEVDSUZJRUQQABIcChhSRVZJRVdfQUxFUlRfU1RBVFVTX09QRU4QARIgChxSRVZJRVdfQUxFUlRfU1RBVFVTX1JFU09MVkVEEAIqfQoMQXBpS2V5QWN0aW9uEh4KGkFQSV9LRVlfQUNUSU9OX1VOU1BFQ0lGSUVEEAASFwoTQVBJX0tFWV9BQ1RJT05fUkVBRBABEhkKFUFQSV9LRVlfQUNUSU9OX1JFUE9SVBACEhkKFUFQSV9LRVlfQUNUSU9OX1NVQk1JVBADKmUKC0FwaUtleVNjb3BlEh0KGUFQSV9LRVlfU0NPUEVfVU5TUEVDSUZJRUQQABIdChlBUElfS0VZX1NDT1BFX1JFQURfUkVQT1JUEAESGAoUQVBJX0tFWV9TQ09QRV9TVUJNSVQQAiqMAQoIUGxhdGZvcm0SGAoUUExBVEZPUk1fVU5TUEVDSUZJRUQQABIUChBQTEFURk9STV9URU5DRU5UEAESEgoOUExBVEZPUk1fSVFJWUkQAhISCg5QTEFURk9STV9ZT1VLVRADEhUKEVBMQVRGT1JNX0JJTElCSUxJEAQSEQoNUExBVEZPUk1fTUdUVhAFYgZwcm90bzM", [
    lo
]), lP = o1(lL, 0), lJ = o1(lL, 1), l$ = o1(lL, 2), lK = o1(lL, 3), lj = o1(lL, 4), lM = o1(lL, 5), lQ = o1(lL, 6), lH = o1(lL, 7), lq = o1(lL, 8), l0 = o1(lL, 9), l1 = o1(lL, 10), l2 = o1(lL, 11), l3 = o1(lL, 12), l9 = o1(lL, 13), l5 = o1(lL, 14), l4 = o1(lL, 15), l6 = o1(lL, 16), l8 = o1(lL, 17), l7 = o1(lL, 18), se = o1(lL, 19), st = o1(lL, 20), sn = o1(lL, 21), sr = ((D = {})[D.UNSPECIFIED = 0] = "UNSPECIFIED", D[D.MOVIE = 1] = "MOVIE", D[D.TV = 2] = "TV", D), si = lz(lL, 0), sa = ((L = {})[L.UNSPECIFIED = 0] = "UNSPECIFIED", L[L.PLATFORM = 1] = "PLATFORM", L[L.CATALOG = 2] = "CATALOG", L), so = lz(lL, 1), sl = ((P = {})[P.UNSPECIFIED = 0] = "UNSPECIFIED", P[P.CONFIRMED = 1] = "CONFIRMED", P[P.SEED_UNCONFIRMED = 2] = "SEED_UNCONFIRMED", P[P.DELISTED = 3] = "DELISTED", P), ss = lz(lL, 2), su = ((J = {})[J.UNSPECIFIED = 0] = "UNSPECIFIED", J[J.PENDING_EVIDENCE = 1] = "PENDING_EVIDENCE", J[J.APPROVED = 2] = "APPROVED", J[J.NEEDS_REVIEW = 3] = "NEEDS_REVIEW", J[J.REJECTED = 4] = "REJECTED", J), sc = lz(lL, 3), sd = (($ = {})[$.UNSPECIFIED = 0] = "UNSPECIFIED", $[$.SEED_UNCONFIRMED = 1] = "SEED_UNCONFIRMED", $[$.CHANGE_REQUEST = 2] = "CHANGE_REQUEST", $), sp = lz(lL, 4), sf = ((K = {})[K.UNSPECIFIED = 0] = "UNSPECIFIED", K[K.ASSOCIATED = 1] = "ASSOCIATED", K[K.NOT_FOUND = 2] = "NOT_FOUND", K[K.UNCHECKED = 3] = "UNCHECKED", K), sm = lz(lL, 5), sh = ((j = {})[j.UNSPECIFIED = 0] = "UNSPECIFIED", j[j.HUMAN = 1] = "HUMAN", j[j.AGENT = 2] = "AGENT", j), sg = lz(lL, 6), sb = ((M = {})[M.UNSPECIFIED = 0] = "UNSPECIFIED", M[M.ASC = 1] = "ASC", M[M.DESC = 2] = "DESC", M), sy = lz(lL, 7), sv = ((Q = {})[Q.UNSPECIFIED = 0] = "UNSPECIFIED", Q[Q.OPEN = 1] = "OPEN", Q[Q.RESOLVED = 2] = "RESOLVED", Q), sE = lz(lL, 8), sA = ((H = {})[H.UNSPECIFIED = 0] = "UNSPECIFIED", H[H.READ = 1] = "READ", H[H.REPORT = 2] = "REPORT", H[H.SUBMIT = 3] = "SUBMIT", H), sS = lz(lL, 9), sI = ((q = {})[q.UNSPECIFIED = 0] = "UNSPECIFIED", q[q.READ_REPORT = 1] = "READ_REPORT", q[q.SUBMIT = 2] = "SUBMIT", q), s_ = lz(lL, 10), sN = ((ee = {})[ee.UNSPECIFIED = 0] = "UNSPECIFIED", ee[ee.TENCENT = 1] = "TENCENT", ee[ee.IQIYI = 2] = "IQIYI", ee[ee.YOUKU = 3] = "YOUKU", ee[ee.BILIBILI = 4] = "BILIBILI", ee[ee.MGTV = 5] = "MGTV", ee), sk = lz(lL, 11), sV = o6("ChdtZWRpYXJlZi92MS9tZWRpYS5wcm90bxILbWVkaWFyZWYudjEiqAEKD0dldE1lZGlhUmVxdWVzdBIiCgNyZWYYASABKAsyFS5tZWRpYXJlZi52MS5NZWRpYVJlZhIbChNpbmNsdWRlX3VuY29uZmlybWVkGAIgASgIEhMKBnNlYXNvbhgDIAEoBUgAiAEBEjQKD25hbWVzcGFjZV9ncm91cBgEIAEoDjIbLm1lZGlhcmVmLnYxLk5hbWVzcGFjZUdyb3VwQgkKB19zZWFzb24i0AEKEEdldE1lZGlhUmVzcG9uc2USIgoDcmVmGAEgASgLMhUubWVkaWFyZWYudjEuTWVkaWFSZWYSLAoIZG9jdW1lbnQYAiABKAsyGi5tZWRpYXJlZi52MS5NZWRpYURvY3VtZW50EiMKFm1hdGNoZWRfYXNzb2NpYXRpb25faWQYAyABKAlIAIgBARIqCgVpdGVtcxgEIAMoCzIbLm1lZGlhcmVmLnYxLk1lZGlhUXVlcnlJdGVtQhkKF19tYXRjaGVkX2Fzc29jaWF0aW9uX2lkIq4BChRCYXRjaEdldE1lZGlhUmVxdWVzdBIjCgRyZWZzGAEgAygLMhUubWVkaWFyZWYudjEuTWVkaWFSZWYSGwoTaW5jbHVkZV91bmNvbmZpcm1lZBgCIAEoCBITCgZzZWFzb24YAyABKAVIAIgBARI0Cg9uYW1lc3BhY2VfZ3JvdXAYBCABKA4yGy5tZWRpYXJlZi52MS5OYW1lc3BhY2VHcm91cEIJCgdfc2Vhc29uIkMKFUJhdGNoTWVkaWFJdGVtU3VjY2VzcxIqCgVpdGVtcxgBIAMoCzIbLm1lZGlhcmVmLnYxLk1lZGlhUXVlcnlJdGVtIjQKE0JhdGNoTWVkaWFJdGVtRXJyb3ISDAoEY29kZRgBIAEoCRIPCgdtZXNzYWdlGAIgASgJIq8BChRCYXRjaE1lZGlhSXRlbVJlc3VsdBIiCgNyZWYYASABKAsyFS5tZWRpYXJlZi52MS5NZWRpYVJlZhI1CgdzdWNjZXNzGAIgASgLMiIubWVkaWFyZWYudjEuQmF0Y2hNZWRpYUl0ZW1TdWNjZXNzSAASMQoFZXJyb3IYAyABKAsyIC5tZWRpYXJlZi52MS5CYXRjaE1lZGlhSXRlbUVycm9ySABCCQoHb3V0Y29tZSJLChVCYXRjaEdldE1lZGlhUmVzcG9uc2USMgoHcmVzdWx0cxgBIAMoCzIhLm1lZGlhcmVmLnYxLkJhdGNoTWVkaWFJdGVtUmVzdWx0MrQBCgxNZWRpYVNlcnZpY2USTAoIR2V0TWVkaWESHC5tZWRpYXJlZi52MS5HZXRNZWRpYVJlcXVlc3QaHS5tZWRpYXJlZi52MS5HZXRNZWRpYVJlc3BvbnNlIgOQAgESVgoNQmF0Y2hHZXRNZWRpYRIhLm1lZGlhcmVmLnYxLkJhdGNoR2V0TWVkaWFSZXF1ZXN0GiIubWVkaWFyZWYudjEuQmF0Y2hHZXRNZWRpYVJlc3BvbnNlYgZwcm90bzM", [
    lL
]), sZ = o1(sV, 0), sR = o1(sV, 1), sT = o1(sV, 2), sw = o1(sV, 3), sO = o1(sV, 4), sF = o1(sV, 5), sW = o1(sV, 6), sC = lD(sV, 0), sU = o6("ChltZWRpYXJlZi92MS9hY2NvdW50LnByb3RvEgttZWRpYXJlZi52MSJVCgRVc2VyEgoKAmlkGAEgASgJEg0KBWVtYWlsGAIgASgJEgwKBG5hbWUYAyABKAkSFgoOZW1haWxfdmVyaWZpZWQYBCABKAgSDAoEcm9sZRgFIAEoCSI9ChFBcGlLZXlQZXJtaXNzaW9ucxIoCgVtZWRpYRgBIAMoDjIZLm1lZGlhcmVmLnYxLkFwaUtleUFjdGlvbiKLAgoNQXBpS2V5U3VtbWFyeRIKCgJpZBgBIAEoCRIRCgRuYW1lGAIgASgJSACIAQESEwoGcHJlZml4GAMgASgJSAGIAQESEgoFc3RhcnQYBCABKAlIAogBARIPCgdlbmFibGVkGAUgASgIEjMKC3Blcm1pc3Npb25zGAYgASgLMh4ubWVkaWFyZWYudjEuQXBpS2V5UGVybWlzc2lvbnMSEgoKY2FuX3N1Ym1pdBgHIAEoCBISCgpjcmVhdGVkX2F0GAggASgJEhcKCmV4cGlyZXNfYXQYCSABKAlIA4gBAUIHCgVfbmFtZUIJCgdfcHJlZml4QggKBl9zdGFydEINCgtfZXhwaXJlc19hdCIXChVHZXRDdXJyZW50VXNlclJlcXVlc3QiOQoWR2V0Q3VycmVudFVzZXJSZXNwb25zZRIfCgR1c2VyGAEgASgLMhEubWVkaWFyZWYudjEuVXNlciIZChdHZXRDdXJyZW50QXBpS2V5UmVxdWVzdCKsAgoYR2V0Q3VycmVudEFwaUtleVJlc3BvbnNlEg4KBmtleV9pZBgBIAEoCRIPCgd1c2VyX2lkGAIgASgJEhEKBG5hbWUYAyABKAlIAIgBARITCgZwcmVmaXgYBCABKAlIAYgBARISCgVzdGFydBgFIAEoCUgCiAEBEjMKC3Blcm1pc3Npb25zGAYgASgLMh4ubWVkaWFyZWYudjEuQXBpS2V5UGVybWlzc2lvbnMSEgoKY2FuX3N1Ym1pdBgHIAEoCBIWCg5lbWFpbF92ZXJpZmllZBgIIAEoCBIMCgRyb2xlGAkgASgJEhcKCmV4cGlyZXNfYXQYCiABKAlIA4gBAUIHCgVfbmFtZUIJCgdfcHJlZml4QggKBl9zdGFydEINCgtfZXhwaXJlc19hdCKrAQoTQ3JlYXRlQXBpS2V5UmVxdWVzdBIRCgRuYW1lGAEgASgJSACIAQESFwoKY2FuX3N1Ym1pdBgCIAEoCEgBiAEBEigKBnNjb3BlcxgDIAMoDjIYLm1lZGlhcmVmLnYxLkFwaUtleVNjb3BlEhcKCmV4cGlyZXNfaW4YBCABKAVIAogBAUIHCgVfbmFtZUINCgtfY2FuX3N1Ym1pdEINCgtfZXhwaXJlc19pbiJQChRDcmVhdGVBcGlLZXlSZXNwb25zZRIrCgdhcGlfa2V5GAEgASgLMhoubWVkaWFyZWYudjEuQXBpS2V5U3VtbWFyeRILCgNrZXkYAiABKAkiFAoSTGlzdEFwaUtleXNSZXF1ZXN0IlIKE0xpc3RBcGlLZXlzUmVzcG9uc2USLAoIYXBpX2tleXMYASADKAsyGi5tZWRpYXJlZi52MS5BcGlLZXlTdW1tYXJ5Eg0KBXRvdGFsGAIgASgFIiEKE0RlbGV0ZUFwaUtleVJlcXVlc3QSCgoCaWQYASABKAkiMwoURGVsZXRlQXBpS2V5UmVzcG9uc2USDwoHc3VjY2VzcxgBIAEoCBIKCgJpZBgCIAEoCSJlChNVcGRhdGVBcGlLZXlSZXF1ZXN0EgoKAmlkGAEgASgJEhEKBG5hbWUYAiABKAlIAIgBARIXCgpjYW5fc3VibWl0GAMgASgISAGIAQFCBwoFX25hbWVCDQoLX2Nhbl9zdWJtaXQiQwoUVXBkYXRlQXBpS2V5UmVzcG9uc2USKwoHYXBpX2tleRgBIAEoCzIaLm1lZGlhcmVmLnYxLkFwaUtleVN1bW1hcnkiUAoLQXBpVXNhZ2VEYXkSDAoEZGF0ZRgBIAEoCRINCgVmb3VuZBgCIAEoAxIRCglub3RfZm91bmQYAyABKAMSEQoJc3VibWl0dGVkGAQgASgDIjYKDkFwaUtleUxhc3RVc2VkEg4KBmtleV9pZBgBIAEoCRIUCgxsYXN0X3VzZWRfYXQYAiABKAkiMAoSR2V0QXBpVXNhZ2VSZXF1ZXN0EhEKBGRheXMYASABKAVIAIgBAUIHCgVfZGF5cyJtChNHZXRBcGlVc2FnZVJlc3BvbnNlEiYKBGRheXMYASADKAsyGC5tZWRpYXJlZi52MS5BcGlVc2FnZURheRIuCglsYXN0X3VzZWQYAiADKAsyGy5tZWRpYXJlZi52MS5BcGlLZXlMYXN0VXNlZDKDBQoOQWNjb3VudFNlcnZpY2USXgoOR2V0Q3VycmVudFVzZXISIi5tZWRpYXJlZi52MS5HZXRDdXJyZW50VXNlclJlcXVlc3QaIy5tZWRpYXJlZi52MS5HZXRDdXJyZW50VXNlclJlc3BvbnNlIgOQAgESZAoQR2V0Q3VycmVudEFwaUtleRIkLm1lZGlhcmVmLnYxLkdldEN1cnJlbnRBcGlLZXlSZXF1ZXN0GiUubWVkaWFyZWYudjEuR2V0Q3VycmVudEFwaUtleVJlc3BvbnNlIgOQAgESUwoMQ3JlYXRlQXBpS2V5EiAubWVkaWFyZWYudjEuQ3JlYXRlQXBpS2V5UmVxdWVzdBohLm1lZGlhcmVmLnYxLkNyZWF0ZUFwaUtleVJlc3BvbnNlElUKC0xpc3RBcGlLZXlzEh8ubWVkaWFyZWYudjEuTGlzdEFwaUtleXNSZXF1ZXN0GiAubWVkaWFyZWYudjEuTGlzdEFwaUtleXNSZXNwb25zZSIDkAIBElMKDERlbGV0ZUFwaUtleRIgLm1lZGlhcmVmLnYxLkRlbGV0ZUFwaUtleVJlcXVlc3QaIS5tZWRpYXJlZi52MS5EZWxldGVBcGlLZXlSZXNwb25zZRJTCgxVcGRhdGVBcGlLZXkSIC5tZWRpYXJlZi52MS5VcGRhdGVBcGlLZXlSZXF1ZXN0GiEubWVkaWFyZWYudjEuVXBkYXRlQXBpS2V5UmVzcG9uc2USVQoLR2V0QXBpVXNhZ2USHy5tZWRpYXJlZi52MS5HZXRBcGlVc2FnZVJlcXVlc3QaIC5tZWRpYXJlZi52MS5HZXRBcGlVc2FnZVJlc3BvbnNlIgOQAgFiBnByb3RvMw", [
    lL
]), sX = o1(sU, 0), sB = o1(sU, 1), sY = o1(sU, 2), sG = o1(sU, 3), sx = o1(sU, 4), sz = o1(sU, 5), sD = o1(sU, 6), sL = o1(sU, 7), sP = o1(sU, 8), sJ = o1(sU, 9), s$ = o1(sU, 10), sK = o1(sU, 11), sj = o1(sU, 12), sM = o1(sU, 13), sQ = o1(sU, 14), sH = o1(sU, 15), sq = o1(sU, 16), s0 = o1(sU, 17), s1 = o1(sU, 18), s2 = lD(sU, 0), s3 = o6("Ch1tZWRpYXJlZi92MS9hc3NvY2lhdGlvbi5wcm90bxILbWVkaWFyZWYudjEi1AMKE0Fzc29jaWF0aW9uUmV2aXNpb24SCgoCaWQYASABKAkSFgoOYXNzb2NpYXRpb25faWQYAiABKAkSFwoPcmV2aXNpb25fbnVtYmVyGAMgASgFEh4KEWNoYW5nZV9yZXF1ZXN0X2lkGAQgASgJSACIAQESFwoKdmFyaWFudF9pZBgFIAEoCUgBiAEBEi4KBnN0YXR1cxgGIAEoDjIeLm1lZGlhcmVmLnYxLkFzc29jaWF0aW9uU3RhdHVzEiYKCHNlZ21lbnRzGAcgAygLMhQubWVkaWFyZWYudjEuU2VnbWVudBIaCg1hY3Rvcl91c2VyX2lkGAggASgJSAKIAQESHgoRc3VibWl0dGVyX3VzZXJfaWQYCSABKAlIA4gBARIdChByZXZpZXdlcl91c2VyX2lkGAogASgJSASIAQESEwoGcmVhc29uGAsgASgJSAWIAQESEgoKY3JlYXRlZF9hdBgMIAEoCUIUChJfY2hhbmdlX3JlcXVlc3RfaWRCDQoLX3ZhcmlhbnRfaWRCEAoOX2FjdG9yX3VzZXJfaWRCFAoSX3N1Ym1pdHRlcl91c2VyX2lkQhMKEV9yZXZpZXdlcl91c2VyX2lkQgkKB19yZWFzb24iUwoZUmVwb3J0SW52YWxpZGF0aW9uUmVxdWVzdBIWCg5hc3NvY2lhdGlvbl9pZBgBIAEoCRITCgZyZWFzb24YAiABKAlIAIgBAUIJCgdfcmVhc29uIqEBChpSZXBvcnRJbnZhbGlkYXRpb25SZXNwb25zZRIRCglyZXBvcnRfaWQYASABKAkSFAoMZGVkdXBsaWNhdGVkGAIgASgIEhEKCXRyaWdnZXJlZBgDIAEoCBITCgZqb2JfaWQYBCABKAlIAIgBARIUCgxyZXBvcnRfY291bnQYBSABKAUSEQoJdGhyZXNob2xkGAYgASgFQgkKB19qb2JfaWQingEKH0xpc3RBc3NvY2lhdGlvblJldmlzaW9uc1JlcXVlc3QSFgoOYXNzb2NpYXRpb25faWQYASABKAkSJQoFb3JkZXIYAiABKA4yFi5tZWRpYXJlZi52MS5Tb3J0T3JkZXISEgoFbGltaXQYAyABKAVIAIgBARITCgZvZmZzZXQYBCABKAVIAYgBAUIICgZfbGltaXRCCQoHX29mZnNldCKcAQogTGlzdEFzc29jaWF0aW9uUmV2aXNpb25zUmVzcG9uc2USNAoLYXNzb2NpYXRpb24YASABKAsyHy5tZWRpYXJlZi52MS5Bc3NvY2lhdGlvblN1bW1hcnkSMwoJcmV2aXNpb25zGAIgAygLMiAubWVkaWFyZWYudjEuQXNzb2NpYXRpb25SZXZpc2lvbhINCgV0b3RhbBgDIAEoBTL5AQoSQXNzb2NpYXRpb25TZXJ2aWNlEmUKElJlcG9ydEludmFsaWRhdGlvbhImLm1lZGlhcmVmLnYxLlJlcG9ydEludmFsaWRhdGlvblJlcXVlc3QaJy5tZWRpYXJlZi52MS5SZXBvcnRJbnZhbGlkYXRpb25SZXNwb25zZRJ8ChhMaXN0QXNzb2NpYXRpb25SZXZpc2lvbnMSLC5tZWRpYXJlZi52MS5MaXN0QXNzb2NpYXRpb25SZXZpc2lvbnNSZXF1ZXN0Gi0ubWVkaWFyZWYudjEuTGlzdEFzc29jaWF0aW9uUmV2aXNpb25zUmVzcG9uc2UiA5ACAWIGcHJvdG8z", [
    lL
]), s9 = o1(s3, 0), s5 = o1(s3, 1), s4 = o1(s3, 2), s6 = o1(s3, 3), s8 = o1(s3, 4), s7 = lD(s3, 0), ue = o6("ChhtZWRpYXJlZi92MS9icm93c2UucHJvdG8SC21lZGlhcmVmLnYxIp8CCgtDYXRhbG9nQ2FyZBILCgNrZXkYASABKAkSEQoJbmFtZXNwYWNlGAIgASgJEiQKBHR5cGUYAyABKA4yFi5tZWRpYXJlZi52MS5NZWRpYVR5cGUSEAoIaXNfYW5pbWUYBCABKAgSDQoFdGl0bGUYBSABKAkSGwoOb3JpZ2luYWxfdGl0bGUYBiABKAlIAIgBARIRCgR5ZWFyGAcgASgFSAGIAQESFwoKcG9zdGVyX3VybBgIIAEoCUgCiAEBEhUKCG1lZGlhX2lkGAkgASgJSAOIAQESEQoJcGxhdGZvcm1zGAogAygJQhEKD19vcmlnaW5hbF90aXRsZUIHCgVfeWVhckINCgtfcG9zdGVyX3VybEILCglfbWVkaWFfaWQiKwoNQ2F0YWxvZ0NyZWRpdBIMCgRyb2xlGAEgASgJEgwKBG5hbWUYAiABKAkiNgoNQ2F0YWxvZ1NlYXNvbhIOCgZzZWFzb24YASABKAUSFQoNZXBpc29kZV9jb3VudBgCIAEoBSLGAgoNQ2F0YWxvZ0RldGFpbBImCgRjYXJkGAEgASgLMhgubWVkaWFyZWYudjEuQ2F0YWxvZ0NhcmQSGQoMYmFja2Ryb3BfdXJsGAIgASgJSACIAQESFQoIb3ZlcnZpZXcYAyABKAlIAYgBARIOCgZnZW5yZXMYBCADKAkSDwoHcmVnaW9ucxgFIAMoCRIrCgdjcmVkaXRzGAYgAygLMhoubWVkaWFyZWYudjEuQ2F0YWxvZ0NyZWRpdBITCgZzdGF0dXMYByABKAlIAogBARIVCgh5ZWFyX2VuZBgIIAEoBUgDiAEBEisKB3NlYXNvbnMYCSADKAsyGi5tZWRpYXJlZi52MS5DYXRhbG9nU2Vhc29uQg8KDV9iYWNrZHJvcF91cmxCCwoJX292ZXJ2aWV3QgkKB19zdGF0dXNCCwoJX3llYXJfZW5kIm0KE0xpc3RUcmVuZGluZ1JlcXVlc3QSEQoJbmFtZXNwYWNlGAEgASgJEiUKBHR5cGUYAiABKA4yFy5tZWRpYXJlZi52MS5Ccm93c2VUeXBlEhIKBWxpbWl0GAMgASgFSACIAQFCCAoGX2xpbWl0Ij8KFExpc3RUcmVuZGluZ1Jlc3BvbnNlEicKBWl0ZW1zGAEgAygLMhgubWVkaWFyZWYudjEuQ2F0YWxvZ0NhcmQiJgoXR2V0Q2F0YWxvZ0RldGFpbFJlcXVlc3QSCwoDa2V5GAEgASgJIkYKGEdldENhdGFsb2dEZXRhaWxSZXNwb25zZRIqCgZkZXRhaWwYASABKAsyGi5tZWRpYXJlZi52MS5DYXRhbG9nRGV0YWlsIjwKDVNlYXJjaFJlcXVlc3QSDQoFcXVlcnkYASABKAkSEgoFbGltaXQYAiABKAVIAIgBAUIICgZfbGltaXQiUgoOU2VhcmNoUmVzcG9uc2USJwoFaXRlbXMYASADKAsyGC5tZWRpYXJlZi52MS5DYXRhbG9nQ2FyZBIXCg9tYXRjaGVkX2FzX2xpbmsYAiABKAgikQEKC0RlbWFuZEVudHJ5EgoKAmlkGAEgASgJEhQKDGRlbWFuZF9jb3VudBgCIAEoBRITCgZzZWFzb24YAyABKAVIAIgBARIYChBsYXN0X2RlbWFuZGVkX2F0GAQgASgJEiYKBGNhcmQYBSABKAsyGC5tZWRpYXJlZi52MS5DYXRhbG9nQ2FyZEIJCgdfc2Vhc29uIlIKEkxpc3REZW1hbmRzUmVxdWVzdBISCgVsaW1pdBgBIAEoBUgAiAEBEhMKBm9mZnNldBgCIAEoBUgBiAEBQggKBl9saW1pdEIJCgdfb2Zmc2V0IkAKE0xpc3REZW1hbmRzUmVzcG9uc2USKQoHZGVtYW5kcxgBIAMoCzIYLm1lZGlhcmVmLnYxLkRlbWFuZEVudHJ5KmsKCkJyb3dzZVR5cGUSGwoXQlJPV1NFX1RZUEVfVU5TUEVDSUZJRUQQABIVChFCUk9XU0VfVFlQRV9NT1ZJRRABEhIKDkJST1dTRV9UWVBFX1RWEAISFQoRQlJPV1NFX1RZUEVfQU5JTUUQAzLuAgoNQnJvd3NlU2VydmljZRJYCgxMaXN0VHJlbmRpbmcSIC5tZWRpYXJlZi52MS5MaXN0VHJlbmRpbmdSZXF1ZXN0GiEubWVkaWFyZWYudjEuTGlzdFRyZW5kaW5nUmVzcG9uc2UiA5ACARJkChBHZXRDYXRhbG9nRGV0YWlsEiQubWVkaWFyZWYudjEuR2V0Q2F0YWxvZ0RldGFpbFJlcXVlc3QaJS5tZWRpYXJlZi52MS5HZXRDYXRhbG9nRGV0YWlsUmVzcG9uc2UiA5ACARJGCgZTZWFyY2gSGi5tZWRpYXJlZi52MS5TZWFyY2hSZXF1ZXN0GhsubWVkaWFyZWYudjEuU2VhcmNoUmVzcG9uc2UiA5ACARJVCgtMaXN0RGVtYW5kcxIfLm1lZGlhcmVmLnYxLkxpc3REZW1hbmRzUmVxdWVzdBogLm1lZGlhcmVmLnYxLkxpc3REZW1hbmRzUmVzcG9uc2UiA5ACAWIGcHJvdG8z", [
    lL
]), ut = o1(ue, 0), un = o1(ue, 1), ur = o1(ue, 2), ui = o1(ue, 3), ua = o1(ue, 4), uo = o1(ue, 5), ul = o1(ue, 6), us = o1(ue, 7), uu = o1(ue, 8), uc = o1(ue, 9), ud = o1(ue, 10), up = o1(ue, 11), uf = o1(ue, 12), um = ((et = {})[et.UNSPECIFIED = 0] = "UNSPECIFIED", et[et.MOVIE = 1] = "MOVIE", et[et.TV = 2] = "TV", et[et.ANIME = 3] = "ANIME", et), uh = lz(ue, 0), ug = lD(ue, 0), ub = o6("CiBtZWRpYXJlZi92MS9jaGFuZ2VfcmVxdWVzdC5wcm90bxILbWVkaWFyZWYudjEipwMKGkNyZWF0ZUNoYW5nZVJlcXVlc3RSZXF1ZXN0EiUKBnRhcmdldBgBIAEoCzIVLm1lZGlhcmVmLnYxLk1lZGlhUmVmEhEKCW5hbWVzcGFjZRgCIAEoCRIRCgluYXRpdmVfaWQYAyABKAkSGgoNcmF3X25hdGl2ZV9pZBgEIAEoCUgAiAEBEhcKCnZhcmlhbnRfaWQYBSABKAlIAYgBARIgChN2YXJpYW50X2Rlc2NyaXB0aW9uGAYgASgJSAKIAQESGwoTc2V0X2RlZmF1bHRfdmFyaWFudBgHIAEoCBIUCgd0YXNrX2lkGAggASgJSAOIAQESJAoXcmVwbGFjZXNfYXNzb2NpYXRpb25faWQYCSABKAlIBIgBARIrCghzZWdtZW50cxgKIAMoCzIZLm1lZGlhcmVmLnYxLlNlZ21lbnRJbnB1dEIQCg5fcmF3X25hdGl2ZV9pZEINCgtfdmFyaWFudF9pZEIWChRfdmFyaWFudF9kZXNjcmlwdGlvbkIKCghfdGFza19pZEIaChhfcmVwbGFjZXNfYXNzb2NpYXRpb25faWQiUQobQ3JlYXRlQ2hhbmdlUmVxdWVzdFJlc3BvbnNlEjIKDmNoYW5nZV9yZXF1ZXN0GAEgASgLMhoubWVkaWFyZWYudjEuQ2hhbmdlUmVxdWVzdCIlChdHZXRDaGFuZ2VSZXF1ZXN0UmVxdWVzdBIKCgJpZBgBIAEoCSJOChhHZXRDaGFuZ2VSZXF1ZXN0UmVzcG9uc2USMgoOY2hhbmdlX3JlcXVlc3QYASABKAsyGi5tZWRpYXJlZi52MS5DaGFuZ2VSZXF1ZXN0IlsKG0xpc3RNeUNoYW5nZVJlcXVlc3RzUmVxdWVzdBISCgVsaW1pdBgBIAEoBUgAiAEBEhMKBm9mZnNldBgCIAEoBUgBiAEBQggKBl9saW1pdEIJCgdfb2Zmc2V0ImIKHExpc3RNeUNoYW5nZVJlcXVlc3RzUmVzcG9uc2USMwoPY2hhbmdlX3JlcXVlc3RzGAEgAygLMhoubWVkaWFyZWYudjEuQ2hhbmdlUmVxdWVzdBINCgV0b3RhbBgCIAEoBTLYAgoUQ2hhbmdlUmVxdWVzdFNlcnZpY2USaAoTQ3JlYXRlQ2hhbmdlUmVxdWVzdBInLm1lZGlhcmVmLnYxLkNyZWF0ZUNoYW5nZVJlcXVlc3RSZXF1ZXN0GigubWVkaWFyZWYudjEuQ3JlYXRlQ2hhbmdlUmVxdWVzdFJlc3BvbnNlEmQKEEdldENoYW5nZVJlcXVlc3QSJC5tZWRpYXJlZi52MS5HZXRDaGFuZ2VSZXF1ZXN0UmVxdWVzdBolLm1lZGlhcmVmLnYxLkdldENoYW5nZVJlcXVlc3RSZXNwb25zZSIDkAIBEnAKFExpc3RNeUNoYW5nZVJlcXVlc3RzEigubWVkaWFyZWYudjEuTGlzdE15Q2hhbmdlUmVxdWVzdHNSZXF1ZXN0GikubWVkaWFyZWYudjEuTGlzdE15Q2hhbmdlUmVxdWVzdHNSZXNwb25zZSIDkAIBYgZwcm90bzM", [
    lL
]), uy = o1(ub, 0), uv = o1(ub, 1), uE = o1(ub, 2), uA = o1(ub, 3), uS = o1(ub, 4), uI = o1(ub, 5), u_ = lD(ub, 0), uN = o6("ChptZWRpYXJlZi92MS9yZXZpZXdlci5wcm90bxILbWVkaWFyZWYudjEingEKEEV4dGVybmFsSWRSZWNvcmQSCgoCaWQYASABKAkSEAoIbWVkaWFfaWQYAiABKAkSEQoJbmFtZXNwYWNlGAMgASgJEhEKCW5hdGl2ZV9pZBgEIAEoCRIOCgZsb2NrZWQYBSABKAgSDgoGc291cmNlGAYgASgJEhIKCmNyZWF0ZWRfYXQYByABKAkSEgoKdXBkYXRlZF9hdBgIIAEoCSLTAgoLUmV2aWV3QWxlcnQSCgoCaWQYASABKAkSEgoKYWxlcnRfdHlwZRgCIAEoCRIVCghtZWRpYV9pZBgDIAEoCUgAiAEBEhsKDmFzc29jaWF0aW9uX2lkGAQgASgJSAGIAQESLgoGc3RhdHVzGAUgASgOMh4ubWVkaWFyZWYudjEuUmV2aWV3QWxlcnRTdGF0dXMSKAoHZGV0YWlscxgGIAEoCzIXLmdvb2dsZS5wcm90b2J1Zi5TdHJ1Y3QSEgoKY3JlYXRlZF9hdBgHIAEoCRIYCgtyZXNvbHZlZF9hdBgIIAEoCUgCiAEBEiAKE3Jlc29sdmVkX2J5X3VzZXJfaWQYCSABKAlIA4gBAUILCglfbWVkaWFfaWRCEQoPX2Fzc29jaWF0aW9uX2lkQg4KDF9yZXNvbHZlZF9hdEIWChRfcmVzb2x2ZWRfYnlfdXNlcl9pZCLQAwoSTmVlZHNSZXZpZXdTZWdtZW50EhIKCnNlZ21lbnRfaWQYASABKAkSFgoOYXNzb2NpYXRpb25faWQYAiABKAkSEAoIbWVkaWFfaWQYAyABKAkSEwoLbWVkaWFfdGl0bGUYBCABKAkSKgoKbWVkaWFfdHlwZRgFIAEoDjIWLm1lZGlhcmVmLnYxLk1lZGlhVHlwZRIbCg5tZWRpYV9iYXNlbGluZRgGIAEoCUgAiAEBEhEKCW5hbWVzcGFjZRgHIAEoCRIRCgluYXRpdmVfaWQYCCABKAkSFwoKdmFyaWFudF9pZBgJIAEoCUgBiAEBEg4KBnNlYXNvbhgKIAEoBRIVCg1lcGlzb2RlX3N0YXJ0GAsgASgFEhgKC2VwaXNvZGVfZW5kGAwgASgFSAKIAQESHAoUdGFyZ2V0X2VwaXNvZGVfc3RhcnQYDSABKAUSEAoIYmFzZWxpbmUYDiABKAkSEgoKbm9uX2xpbmVhchgPIAEoCBIUCgxuZWVkc19yZXZpZXcYECABKAgSEgoKdXBkYXRlZF9hdBgRIAEoCUIRCg9fbWVkaWFfYmFzZWxpbmVCDQoLX3ZhcmlhbnRfaWRCDgoMX2VwaXNvZGVfZW5kIkgKD1VwZGF0ZWRVc2VyUm9sZRIKCgJpZBgBIAEoCRINCgVlbWFpbBgCIAEoCRIMCgRuYW1lGAMgASgJEgwKBHJvbGUYBCABKAkiiwEKGUxpc3RDaGFuZ2VSZXF1ZXN0c1JlcXVlc3QSMAoGc3RhdHVzGAEgASgOMiAubWVkaWFyZWYudjEuQ2hhbmdlUmVxdWVzdFN0YXR1cxISCgVsaW1pdBgCIAEoBUgAiAEBEhMKBm9mZnNldBgDIAEoBUgBiAEBQggKBl9saW1pdEIJCgdfb2Zmc2V0ImAKGkxpc3RDaGFuZ2VSZXF1ZXN0c1Jlc3BvbnNlEjMKD2NoYW5nZV9yZXF1ZXN0cxgBIAMoCzIaLm1lZGlhcmVmLnYxLkNoYW5nZVJlcXVlc3QSDQoFdG90YWwYAiABKAUiSQobQXBwcm92ZUNoYW5nZVJlcXVlc3RSZXF1ZXN0EgoKAmlkGAEgASgJEhMKBnJlYXNvbhgCIAEoCUgAiAEBQgkKB19yZWFzb24ikQEKHEFwcHJvdmVDaGFuZ2VSZXF1ZXN0UmVzcG9uc2USMgoOY2hhbmdlX3JlcXVlc3QYASABKAsyGi5tZWRpYXJlZi52MS5DaGFuZ2VSZXF1ZXN0EhAKCG1lZGlhX2lkGAIgASgJEhYKDmFzc29jaWF0aW9uX2lkGAMgASgJEhMKC3JldmlzaW9uX2lkGAQgASgJIkgKGlJlamVjdENoYW5nZVJlcXVlc3RSZXF1ZXN0EgoKAmlkGAEgASgJEhMKBnJlYXNvbhgCIAEoCUgAiAEBQgkKB19yZWFzb24iUQobUmVqZWN0Q2hhbmdlUmVxdWVzdFJlc3BvbnNlEjIKDmNoYW5nZV9yZXF1ZXN0GAEgASgLMhoubWVkaWFyZWYudjEuQ2hhbmdlUmVxdWVzdCJTChlTZXRBc3NvY2lhdGlvbkxvY2tSZXF1ZXN0EhYKDmFzc29jaWF0aW9uX2lkGAEgASgJEhMKBmxvY2tlZBgCIAEoCEgAiAEBQgkKB19sb2NrZWQiegoaU2V0QXNzb2NpYXRpb25Mb2NrUmVzcG9uc2USNAoLYXNzb2NpYXRpb24YASABKAsyHy5tZWRpYXJlZi52MS5Bc3NvY2lhdGlvblN1bW1hcnkSFgoOYXNzb2NpYXRpb25faWQYAiABKAkSDgoGbG9ja2VkGAMgASgIIngKHk92ZXJyaWRlTWVkaWFFeHRlcm5hbElkUmVxdWVzdBIQCghtZWRpYV9pZBgBIAEoCRIRCgluYW1lc3BhY2UYAiABKAkSEQoJbmF0aXZlX2lkGAMgASgJEhMKBmxvY2tlZBgEIAEoCEgAiAEBQgkKB19sb2NrZWQiVQofT3ZlcnJpZGVNZWRpYUV4dGVybmFsSWRSZXNwb25zZRIyCgtleHRlcm5hbF9pZBgBIAEoCzIdLm1lZGlhcmVmLnYxLkV4dGVybmFsSWRSZWNvcmQiVAodU2V0TWVkaWFFeHRlcm5hbElkTG9ja1JlcXVlc3QSEAoIbWVkaWFfaWQYASABKAkSEQoJbmFtZXNwYWNlGAIgASgJEg4KBmxvY2tlZBgDIAEoCCJUCh5TZXRNZWRpYUV4dGVybmFsSWRMb2NrUmVzcG9uc2USMgoLZXh0ZXJuYWxfaWQYASABKAsyHS5tZWRpYXJlZi52MS5FeHRlcm5hbElkUmVjb3JkImUKEU1lcmdlTWVkaWFSZXF1ZXN0EhcKD3NvdXJjZV9tZWRpYV9pZBgBIAEoCRIXCg90YXJnZXRfbWVkaWFfaWQYAiABKAkSEwoGcmVhc29uGAMgASgJSACIAQFCCQoHX3JlYXNvbiL6AQoSTWVyZ2VNZWRpYVJlc3BvbnNlEhcKD3NvdXJjZV9tZWRpYV9pZBgBIAEoCRIXCg90YXJnZXRfbWVkaWFfaWQYAiABKAkSHwoXbW92ZWRfZXh0ZXJuYWxfaWRfY291bnQYAyABKAUSGwoTbW92ZWRfdmFyaWFudF9jb3VudBgEIAEoBRIfChdtb3ZlZF9hc3NvY2lhdGlvbl9jb3VudBgFIAEoBRIdChVmbGFnZ2VkX3NlZ21lbnRfY291bnQYBiABKAUSHAoUcmVzb2x2ZWRfYWxlcnRfY291bnQYByABKAUSFgoOYWxyZWFkeV9tZXJnZWQYCCABKAgicgoaU3dpdGNoTWVkaWFCYXNlbGluZVJlcXVlc3QSEAoIbWVkaWFfaWQYASABKAkSFQoIYmFzZWxpbmUYAiABKAlIAIgBARITCgZyZWFzb24YAyABKAlIAYgBAUILCglfYmFzZWxpbmVCCQoHX3JlYXNvbiKoAQobU3dpdGNoTWVkaWFCYXNlbGluZVJlc3BvbnNlEhAKCG1lZGlhX2lkGAEgASgJEh4KEXByZXZpb3VzX2Jhc2VsaW5lGAIgASgJSACIAQESFQoIYmFzZWxpbmUYAyABKAlIAYgBARIdChVmbGFnZ2VkX3NlZ21lbnRfY291bnQYBCABKAVCFAoSX3ByZXZpb3VzX2Jhc2VsaW5lQgsKCV9iYXNlbGluZSLTAQoXTGlzdFJldmlld0FsZXJ0c1JlcXVlc3QSLgoGc3RhdHVzGAEgASgOMh4ubWVkaWFyZWYudjEuUmV2aWV3QWxlcnRTdGF0dXMSFwoKYWxlcnRfdHlwZRgCIAEoCUgAiAEBEhUKCG1lZGlhX2lkGAMgASgJSAGIAQESEgoFbGltaXQYBCABKAVIAogBARITCgZvZmZzZXQYBSABKAVIA4gBAUINCgtfYWxlcnRfdHlwZUILCglfbWVkaWFfaWRCCAoGX2xpbWl0QgkKB19vZmZzZXQiUwoYTGlzdFJldmlld0FsZXJ0c1Jlc3BvbnNlEigKBmFsZXJ0cxgBIAMoCzIYLm1lZGlhcmVmLnYxLlJldmlld0FsZXJ0Eg0KBXRvdGFsGAIgASgFIi0KGVJlc29sdmVSZXZpZXdBbGVydFJlcXVlc3QSEAoIYWxlcnRfaWQYASABKAkiRQoaUmVzb2x2ZVJldmlld0FsZXJ0UmVzcG9uc2USJwoFYWxlcnQYASABKAsyGC5tZWRpYXJlZi52MS5SZXZpZXdBbGVydCKCAQoeTGlzdE5lZWRzUmV2aWV3U2VnbWVudHNSZXF1ZXN0EhUKCG1lZGlhX2lkGAEgASgJSACIAQESEgoFbGltaXQYAiABKAVIAYgBARITCgZvZmZzZXQYAyABKAVIAogBAUILCglfbWVkaWFfaWRCCAoGX2xpbWl0QgkKB19vZmZzZXQiYwofTGlzdE5lZWRzUmV2aWV3U2VnbWVudHNSZXNwb25zZRIxCghzZWdtZW50cxgBIAMoCzIfLm1lZGlhcmVmLnYxLk5lZWRzUmV2aWV3U2VnbWVudBINCgV0b3RhbBgCIAEoBSIzChJTZXRVc2VyUm9sZVJlcXVlc3QSDwoHdXNlcl9pZBgBIAEoCRIMCgRyb2xlGAIgASgJIkEKE1NldFVzZXJSb2xlUmVzcG9uc2USKgoEdXNlchgBIAEoCzIcLm1lZGlhcmVmLnYxLlVwZGF0ZWRVc2VyUm9sZTL3CQoPUmV2aWV3ZXJTZXJ2aWNlEmoKEkxpc3RDaGFuZ2VSZXF1ZXN0cxImLm1lZGlhcmVmLnYxLkxpc3RDaGFuZ2VSZXF1ZXN0c1JlcXVlc3QaJy5tZWRpYXJlZi52MS5MaXN0Q2hhbmdlUmVxdWVzdHNSZXNwb25zZSIDkAIBEmsKFEFwcHJvdmVDaGFuZ2VSZXF1ZXN0EigubWVkaWFyZWYudjEuQXBwcm92ZUNoYW5nZVJlcXVlc3RSZXF1ZXN0GikubWVkaWFyZWYudjEuQXBwcm92ZUNoYW5nZVJlcXVlc3RSZXNwb25zZRJoChNSZWplY3RDaGFuZ2VSZXF1ZXN0EicubWVkaWFyZWYudjEuUmVqZWN0Q2hhbmdlUmVxdWVzdFJlcXVlc3QaKC5tZWRpYXJlZi52MS5SZWplY3RDaGFuZ2VSZXF1ZXN0UmVzcG9uc2USZQoSU2V0QXNzb2NpYXRpb25Mb2NrEiYubWVkaWFyZWYudjEuU2V0QXNzb2NpYXRpb25Mb2NrUmVxdWVzdBonLm1lZGlhcmVmLnYxLlNldEFzc29jaWF0aW9uTG9ja1Jlc3BvbnNlEnQKF092ZXJyaWRlTWVkaWFFeHRlcm5hbElkEisubWVkaWFyZWYudjEuT3ZlcnJpZGVNZWRpYUV4dGVybmFsSWRSZXF1ZXN0GiwubWVkaWFyZWYudjEuT3ZlcnJpZGVNZWRpYUV4dGVybmFsSWRSZXNwb25zZRJxChZTZXRNZWRpYUV4dGVybmFsSWRMb2NrEioubWVkaWFyZWYudjEuU2V0TWVkaWFFeHRlcm5hbElkTG9ja1JlcXVlc3QaKy5tZWRpYXJlZi52MS5TZXRNZWRpYUV4dGVybmFsSWRMb2NrUmVzcG9uc2USTQoKTWVyZ2VNZWRpYRIeLm1lZGlhcmVmLnYxLk1lcmdlTWVkaWFSZXF1ZXN0Gh8ubWVkaWFyZWYudjEuTWVyZ2VNZWRpYVJlc3BvbnNlEmgKE1N3aXRjaE1lZGlhQmFzZWxpbmUSJy5tZWRpYXJlZi52MS5Td2l0Y2hNZWRpYUJhc2VsaW5lUmVxdWVzdBooLm1lZGlhcmVmLnYxLlN3aXRjaE1lZGlhQmFzZWxpbmVSZXNwb25zZRJkChBMaXN0UmV2aWV3QWxlcnRzEiQubWVkaWFyZWYudjEuTGlzdFJldmlld0FsZXJ0c1JlcXVlc3QaJS5tZWRpYXJlZi52MS5MaXN0UmV2aWV3QWxlcnRzUmVzcG9uc2UiA5ACARJlChJSZXNvbHZlUmV2aWV3QWxlcnQSJi5tZWRpYXJlZi52MS5SZXNvbHZlUmV2aWV3QWxlcnRSZXF1ZXN0GicubWVkaWFyZWYudjEuUmVzb2x2ZVJldmlld0FsZXJ0UmVzcG9uc2USeQoXTGlzdE5lZWRzUmV2aWV3U2VnbWVudHMSKy5tZWRpYXJlZi52MS5MaXN0TmVlZHNSZXZpZXdTZWdtZW50c1JlcXVlc3QaLC5tZWRpYXJlZi52MS5MaXN0TmVlZHNSZXZpZXdTZWdtZW50c1Jlc3BvbnNlIgOQAgESUAoLU2V0VXNlclJvbGUSHy5tZWRpYXJlZi52MS5TZXRVc2VyUm9sZVJlcXVlc3QaIC5tZWRpYXJlZi52MS5TZXRVc2VyUm9sZVJlc3BvbnNlYgZwcm90bzM", [
    lo,
    lL
]), uk = o1(uN, 0), uV = o1(uN, 1), uZ = o1(uN, 2), uR = o1(uN, 3), uT = o1(uN, 4), uw = o1(uN, 5), uO = o1(uN, 6), uF = o1(uN, 7), uW = o1(uN, 8), uC = o1(uN, 9), uU = o1(uN, 10), uX = o1(uN, 11), uB = o1(uN, 12), uY = o1(uN, 13), uG = o1(uN, 14), ux = o1(uN, 15), uz = o1(uN, 16), uD = o1(uN, 17), uL = o1(uN, 18), uP = o1(uN, 19), uJ = o1(uN, 20), u$ = o1(uN, 21), uK = o1(uN, 22), uj = o1(uN, 23), uM = o1(uN, 24), uQ = o1(uN, 25), uH = o1(uN, 26), uq = o1(uN, 27), u0 = lD(uN, 0);
var u1 = ((e)=>{
    let t = {};
    for(var n in e)lx(t, n, {
        get: e[n],
        enumerable: !0
    });
    return lx(t, Symbol.toStringTag, {
        value: "Module"
    }), t;
})({
    AccountService: ()=>s2,
    ApiKeyAction: ()=>sA,
    ApiKeyActionSchema: ()=>sS,
    ApiKeyLastUsedSchema: ()=>sq,
    ApiKeyPermissionsSchema: ()=>sB,
    ApiKeyScope: ()=>sI,
    ApiKeyScopeSchema: ()=>s_,
    ApiKeySummarySchema: ()=>sY,
    ApiUsageDaySchema: ()=>sH,
    ApproveChangeRequestRequestSchema: ()=>uO,
    ApproveChangeRequestResponseSchema: ()=>uF,
    AssociationRevisionSchema: ()=>s9,
    AssociationSchema: ()=>l4,
    AssociationService: ()=>s7,
    AssociationStatus: ()=>sl,
    AssociationStatusSchema: ()=>ss,
    AssociationSummarySchema: ()=>se,
    BatchGetMediaRequestSchema: ()=>sT,
    BatchGetMediaResponseSchema: ()=>sW,
    BatchMediaItemErrorSchema: ()=>sO,
    BatchMediaItemResultSchema: ()=>sF,
    BatchMediaItemSuccessSchema: ()=>sw,
    BrowseService: ()=>ug,
    BrowseType: ()=>um,
    BrowseTypeSchema: ()=>uh,
    CatalogCardSchema: ()=>ut,
    CatalogCreditSchema: ()=>un,
    CatalogDetailSchema: ()=>ui,
    CatalogSeasonSchema: ()=>ur,
    ChangeRequestSchema: ()=>l7,
    ChangeRequestService: ()=>u_,
    ChangeRequestStatus: ()=>su,
    ChangeRequestStatusSchema: ()=>sc,
    CreateApiKeyRequestSchema: ()=>sL,
    CreateApiKeyResponseSchema: ()=>sP,
    CreateChangeRequestRequestSchema: ()=>uy,
    CreateChangeRequestResponseSchema: ()=>uv,
    DeleteApiKeyRequestSchema: ()=>sK,
    DeleteApiKeyResponseSchema: ()=>sj,
    DemandEntrySchema: ()=>ud,
    ErrorInfoDetailSchema: ()=>sn,
    ExplicitSegmentInputSchema: ()=>l3,
    ExternalIdRecordSchema: ()=>uk,
    ExternalIdSchema: ()=>lM,
    GetApiUsageRequestSchema: ()=>s0,
    GetApiUsageResponseSchema: ()=>s1,
    GetCatalogDetailRequestSchema: ()=>ul,
    GetCatalogDetailResponseSchema: ()=>us,
    GetChangeRequestRequestSchema: ()=>uE,
    GetChangeRequestResponseSchema: ()=>uA,
    GetCurrentApiKeyRequestSchema: ()=>sz,
    GetCurrentApiKeyResponseSchema: ()=>sD,
    GetCurrentUserRequestSchema: ()=>sG,
    GetCurrentUserResponseSchema: ()=>sx,
    GetMediaRequestSchema: ()=>sZ,
    GetMediaResponseSchema: ()=>sR,
    ListApiKeysRequestSchema: ()=>sJ,
    ListApiKeysResponseSchema: ()=>s$,
    ListAssociationRevisionsRequestSchema: ()=>s6,
    ListAssociationRevisionsResponseSchema: ()=>s8,
    ListChangeRequestsRequestSchema: ()=>uT,
    ListChangeRequestsResponseSchema: ()=>uw,
    ListDemandsRequestSchema: ()=>up,
    ListDemandsResponseSchema: ()=>uf,
    ListMyChangeRequestsRequestSchema: ()=>uS,
    ListMyChangeRequestsResponseSchema: ()=>uI,
    ListNeedsReviewSegmentsRequestSchema: ()=>uM,
    ListNeedsReviewSegmentsResponseSchema: ()=>uQ,
    ListReviewAlertsRequestSchema: ()=>uJ,
    ListReviewAlertsResponseSchema: ()=>u$,
    ListTrendingRequestSchema: ()=>ua,
    ListTrendingResponseSchema: ()=>uo,
    MediaDocumentSchema: ()=>l6,
    MediaQueryItemSchema: ()=>l8,
    MediaRefSchema: ()=>lj,
    MediaSchema: ()=>lq,
    MediaService: ()=>sC,
    MediaSnapshotSchema: ()=>lH,
    MediaType: ()=>sr,
    MediaTypeSchema: ()=>si,
    MergeMediaRequestSchema: ()=>uz,
    MergeMediaResponseSchema: ()=>uD,
    NamespaceGroup: ()=>sa,
    NamespaceGroupSchema: ()=>so,
    NeedsReviewSegmentSchema: ()=>uZ,
    OverrideMediaExternalIdRequestSchema: ()=>uB,
    OverrideMediaExternalIdResponseSchema: ()=>uY,
    Platform: ()=>sN,
    PlatformRefSchema: ()=>lK,
    PlatformSchema: ()=>sk,
    PlatformStatus: ()=>sf,
    PlatformStatusEntrySchema: ()=>l5,
    PlatformStatusSchema: ()=>sm,
    RejectChangeRequestRequestSchema: ()=>uW,
    RejectChangeRequestResponseSchema: ()=>uC,
    ReportInvalidationRequestSchema: ()=>s5,
    ReportInvalidationResponseSchema: ()=>s4,
    ResolveReviewAlertRequestSchema: ()=>uK,
    ResolveReviewAlertResponseSchema: ()=>uj,
    ReviewAlertSchema: ()=>uV,
    ReviewAlertStatus: ()=>sv,
    ReviewAlertStatusSchema: ()=>sE,
    ReviewerService: ()=>u0,
    SearchRequestSchema: ()=>uu,
    SearchResponseSchema: ()=>uc,
    SeasonSnapshotSchema: ()=>lQ,
    SegmentInputSchema: ()=>l9,
    SegmentSchema: ()=>l1,
    SegmentValidationErrorDetailSchema: ()=>st,
    SetAssociationLockRequestSchema: ()=>uU,
    SetAssociationLockResponseSchema: ()=>uX,
    SetMediaExternalIdLockRequestSchema: ()=>uG,
    SetMediaExternalIdLockResponseSchema: ()=>ux,
    SetUserRoleRequestSchema: ()=>uH,
    SetUserRoleResponseSchema: ()=>uq,
    SortOrder: ()=>sb,
    SortOrderSchema: ()=>sy,
    SubmitterType: ()=>sh,
    SubmitterTypeSchema: ()=>sg,
    SwitchMediaBaselineRequestSchema: ()=>uL,
    SwitchMediaBaselineResponseSchema: ()=>uP,
    TmdbRefSchema: ()=>lP,
    TraktRefSchema: ()=>l$,
    TvdbRefSchema: ()=>lJ,
    UnconfirmedAssociationSource: ()=>sd,
    UnconfirmedAssociationSourceSchema: ()=>sp,
    UpdateApiKeyRequestSchema: ()=>sM,
    UpdateApiKeyResponseSchema: ()=>sQ,
    UpdatedUserRoleSchema: ()=>uR,
    UserSchema: ()=>sX,
    VariantSchema: ()=>l0,
    WholeSeasonSegmentInputSchema: ()=>l2,
    file_mediaref_v1_account: ()=>sU,
    file_mediaref_v1_association: ()=>s3,
    file_mediaref_v1_browse: ()=>ue,
    file_mediaref_v1_change_request: ()=>ub,
    file_mediaref_v1_media: ()=>sV,
    file_mediaref_v1_reviewer: ()=>uN,
    file_mediaref_v1_types: ()=>lL
});
let u2 = {
    group: "platform",
    supportsVariants: !0,
    allowHierarchicalScopes: !1,
    verificationMode: "evidence"
}, u3 = {
    group: "catalog",
    supportsVariants: !1,
    allowHierarchicalScopes: !0,
    verificationMode: "sync"
}, u9 = {
    group: "catalog",
    supportsVariants: !1,
    allowHierarchicalScopes: !1,
    verificationMode: "evidence"
}, u5 = {
    tencent: u2,
    iqiyi: u2,
    youku: u2,
    bilibili: u2,
    mgtv: u2,
    tmdb: u3,
    douban: u9,
    imdb: u3,
    tvdb: u3,
    trakt: u3,
    bangumi: u9
}, u4 = Object.keys(u5);
function u6(e) {
    return 1 === e ? "movie" : "tv";
}
function u8(e) {
    return 1 === e ? "movie" : 2 === e ? "tv" : void 0;
}
u4.filter((e)=>"platform" === u5[e].group), u4.filter((e)=>"catalog" === u5[e].group), u4.filter((e)=>"sync" === u5[e].verificationMode);
let u7 = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function ce(e) {
    return {
        document: function(e) {
            let t = e.media, n = t?.snapshot, r = (n?.seasons ?? []).map((e)=>({
                    season: e.season,
                    episodeCount: e.episodeCount,
                    airYear: e.airYear ?? null
                })), i = {
                title: n?.title ?? "",
                originalTitle: n?.originalTitle ?? null,
                year: n?.year ?? null,
                type: u6(n?.type ?? 2),
                seasons: r
            }, a = {
                id: t?.id ?? "",
                type: u6(t?.type ?? 2),
                baseline: t?.baseline ?? null,
                snapshot: i
            }, o = e.externalIds.map((e)=>({
                    namespace: e.namespace,
                    nativeId: e.nativeId,
                    ...void 0 !== e.locked ? {
                        locked: e.locked
                    } : {}
                })), l = e.variants.map((e)=>({
                    id: e.id,
                    ...void 0 !== e.mediaId ? {
                        mediaId: e.mediaId
                    } : {},
                    namespace: e.namespace,
                    label: e.label,
                    isDefault: e.isDefault,
                    ...void 0 !== e.unconfirmed ? {
                        unconfirmed: e.unconfirmed
                    } : {}
                })), s = e.associations.map((e)=>{
                var t;
                let n = void 0 !== e.changeRequestStatus ? function(e) {
                    switch(e){
                        case 1:
                            return "pending_evidence";
                        case 2:
                            return "approved";
                        case 3:
                            return "needs_review";
                        case 4:
                            return "rejected";
                        default:
                            return;
                    }
                }(e.changeRequestStatus) : void 0, r = void 0 !== e.unconfirmedSource ? 1 === (t = e.unconfirmedSource) ? "seed_unconfirmed" : 2 === t ? "change_request" : void 0 : void 0;
                return {
                    id: e.id,
                    ...void 0 !== e.mediaId ? {
                        mediaId: e.mediaId
                    } : {},
                    namespace: e.namespace,
                    nativeId: e.nativeId,
                    variantId: e.variantId ?? null,
                    status: function(e) {
                        switch(e){
                            case 2:
                                return "seed_unconfirmed";
                            case 3:
                                return "delisted";
                            default:
                                return "confirmed";
                        }
                    }(e.status),
                    segments: e.segments.map((e)=>({
                            season: e.season,
                            episodeStart: e.episodeStart,
                            episodeEnd: e.episodeEnd ?? null,
                            targetEpisodeStart: e.targetEpisodeStart,
                            baseline: e.baseline,
                            ...e.nonLinear ? {
                                nonLinear: !0
                            } : {},
                            ...e.needsReview ? {
                                needsReview: !0
                            } : {}
                        })),
                    ...void 0 !== e.needsReview ? {
                        needsReview: e.needsReview
                    } : {},
                    ...void 0 !== e.locked ? {
                        locked: e.locked
                    } : {},
                    ...void 0 !== e.unconfirmed ? {
                        unconfirmed: e.unconfirmed
                    } : {},
                    ...void 0 !== r ? {
                        unconfirmedSource: r
                    } : {},
                    ...void 0 !== e.changeRequestId ? {
                        changeRequestId: e.changeRequestId
                    } : {},
                    ..."pending_evidence" === n || "needs_review" === n ? {
                        changeRequestStatus: n
                    } : {},
                    ...void 0 !== e.title ? {
                        title: e.title
                    } : {},
                    ...void 0 !== e.episodeCount ? {
                        episodeCount: e.episodeCount
                    } : {}
                };
            }), u = {};
            for (let [t, n] of Object.entries(e.platformStatuses)){
                var c;
                Object.hasOwn(u5, c = t) && "platform" === u5[c].group && (u[t] = function(e) {
                    switch(e.status){
                        case 1:
                            return {
                                status: "associated"
                            };
                        case 2:
                            return {
                                status: "not_found",
                                checkedAt: e.checkedAt ?? ""
                            };
                        default:
                            return {
                                status: "unchecked"
                            };
                    }
                }(n));
            }
            return {
                media: a,
                externalIds: o,
                variants: l,
                associations: s,
                matchedAssociationIds: [
                    ...e.matchedAssociationIds
                ],
                ...Object.keys(u).length > 0 ? {
                    platformStatuses: u
                } : {}
            };
        }(e.document ?? oi(l6)),
        matchedAssociationId: e.matchedAssociationId ?? null
    };
}
function ct(e, t, n, r, i, a, o) {
    try {
        var l = e[a](o), s = l.value;
    } catch (e) {
        n(e);
        return;
    }
    l.done ? t(s) : Promise.resolve(s).then(r, i);
}
function cn(e) {
    return function() {
        var t = this, n = arguments;
        return new Promise(function(r, i) {
            var a = e.apply(t, n);
            function o(e) {
                ct(a, r, i, o, l, "next", e);
            }
            function l(e) {
                ct(a, r, i, o, l, "throw", e);
            }
            o(void 0);
        });
    };
}
function cr(e) {
    for(var t = 1; t < arguments.length; t++){
        var n = null != arguments[t] ? arguments[t] : {}, r = Object.keys(n);
        "function" == typeof Object.getOwnPropertySymbols && (r = r.concat(Object.getOwnPropertySymbols(n).filter(function(e) {
            return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }))), r.forEach(function(t) {
            var r;
            r = n[t], t in e ? Object.defineProperty(e, t, {
                value: r,
                enumerable: !0,
                configurable: !0,
                writable: !0
            }) : e[t] = r;
        });
    }
    return e;
}
class ci {
    debug(e, ...t) {
        console.debug(`[${this.name}] ${e}`, ...t);
    }
    info(e, ...t) {
        console.info(`[${this.name}] ${e}`, ...t);
    }
    warn(e, ...t) {
        console.warn(`[${this.name}] ${e}`, ...t);
    }
    error(e, ...t) {
        console.error(`[${this.name}] ${e}`, ...t);
    }
    constructor(e){
        var t, n;
        n = void 0, (t = "name") in this ? Object.defineProperty(this, t, {
            value: n,
            enumerable: !0,
            configurable: !0,
            writable: !0
        }) : this[t] = n, this.name = e;
    }
}
function ca(e, t, n, r, i, a, o) {
    try {
        var l = e[a](o), s = l.value;
    } catch (e) {
        n(e);
        return;
    }
    l.done ? t(s) : Promise.resolve(s).then(r, i);
}
function co(e) {
    return function() {
        var t = this, n = arguments;
        return new Promise(function(r, i) {
            var a = e.apply(t, n);
            function o(e) {
                ca(a, r, i, o, l, "next", e);
            }
            function l(e) {
                ca(a, r, i, o, l, "throw", e);
            }
            o(void 0);
        });
    };
}
let cl = {
    tencent: "PLATFORM_TENCENT",
    iqiyi: "PLATFORM_IQIYI",
    youku: "PLATFORM_YOUKU",
    bilibili: "PLATFORM_BILIBILI",
    mgtv: "PLATFORM_MGTV"
}, cs = new ci("MediaRef");
function cu(e, t) {
    let n = e.trim(), r = /^(movie|tv):(\d+)$/i.exec(n);
    if (r) {
        let e = Number(r[2]);
        return Number.isSafeInteger(e) && e > 0 ? {
            mediaType: r[1].toLowerCase(),
            tmdbId: e
        } : null;
    }
    if (/^\d+$/.test(n)) {
        let e = Number(n);
        if (Number.isSafeInteger(e) && e > 0) return {
            mediaType: t,
            tmdbId: e
        };
    }
    return null;
}
function cc(e) {
    let t = "movie" === e.media.type ? "movie" : "tv";
    for (let n of e.externalIds)if ("tmdb" === n.namespace) {
        let e = cu(n.nativeId, t);
        if (e) return e;
    }
    for (let n of e.associations)if ("tmdb" === n.namespace && "delisted" !== n.status) {
        let e = cu(n.nativeId, t);
        if (e) return e;
    }
    return null;
}
function cd(e, t) {
    return `charts:mediaref:${e}:${t}`;
}
function cp(e) {
    return new iJ(rG({
        type: "string",
        coerce: !0,
        ...e2(e)
    }));
}
function cf(e) {
    return new as(rG({
        type: "number",
        coerce: !0,
        checks: [],
        ...e2(e)
    }));
}
function cm(e, t, n, r, i, a, o) {
    try {
        var l = e[a](o), s = l.value;
    } catch (e) {
        n(e);
        return;
    }
    l.done ? t(s) : Promise.resolve(s).then(r, i);
}
function ch(e) {
    return function() {
        var t = this, n = arguments;
        return new Promise(function(r, i) {
            var a = e.apply(t, n);
            function o(e) {
                cm(a, r, i, o, l, "next", e);
            }
            function l(e) {
                cm(a, r, i, o, l, "throw", e);
            }
            o(void 0);
        });
    };
}
tA({
    localeError: (m = {
        string: {
            unit: "字符",
            verb: "包含"
        },
        file: {
            unit: "字节",
            verb: "包含"
        },
        array: {
            unit: "项",
            verb: "包含"
        },
        set: {
            unit: "项",
            verb: "包含"
        },
        map: {
            unit: "项",
            verb: "包含"
        }
    }, h = {
        regex: "输入",
        email: "电子邮件",
        url: "URL",
        emoji: "表情符号",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "ISO日期时间",
        date: "ISO日期",
        time: "ISO时间",
        duration: "ISO时长",
        ipv4: "IPv4地址",
        ipv6: "IPv6地址",
        mac: "MAC地址",
        cidrv4: "IPv4网段",
        cidrv6: "IPv6网段",
        base64: "base64编码字符串",
        base64url: "base64url编码字符串",
        json_string: "JSON字符串",
        e164: "E.164号码",
        credit_card: "信用卡号",
        currency_code: "货币代码",
        iban: "IBAN",
        jwt: "JWT",
        template_literal: "输入"
    }, g = {
        nan: "NaN",
        number: "数字",
        array: "数组",
        null: "空值(null)"
    }, (e)=>{
        switch(e.code){
            case "invalid_type":
                {
                    let t = g[e.expected] ?? e.expected, n = ts(e.input), r = g[n] ?? n;
                    if (/^[A-Z]/.test(e.expected)) return `无效输入：期望 instanceof ${e.expected}，实际接收 ${r}`;
                    return `无效输入：期望 ${t}，实际接收 ${r}`;
                }
            case "invalid_value":
                if (1 === e.values.length) return `无效输入：期望 ${e3(e.values[0])}`;
                return `无效选项：期望以下之一 ${eX(e.values, "|")}`;
            case "too_big":
                {
                    let t = e.inclusive ? "<=" : "<", n = m[e.origin] ?? null;
                    if (n) return `数值过大：期望 ${e.origin ?? "值"} ${t}${e.maximum.toString()} ${n.unit ?? "个元素"}`;
                    return `数值过大：期望 ${e.origin ?? "值"} ${t}${e.maximum.toString()}`;
                }
            case "too_small":
                {
                    let t = e.inclusive ? ">=" : ">", n = m[e.origin] ?? null;
                    if (n) return `数值过小：期望 ${e.origin} ${t}${e.minimum.toString()} ${n.unit}`;
                    return `数值过小：期望 ${e.origin} ${t}${e.minimum.toString()}`;
                }
            case "invalid_format":
                if ("starts_with" === e.format) return `无效字符串：必须以 "${e.prefix}" 开头`;
                if ("ends_with" === e.format) return `无效字符串：必须以 "${e.suffix}" 结尾`;
                if ("includes" === e.format) return `无效字符串：必须包含 "${e.includes}"`;
                if ("regex" === e.format) return `无效字符串：必须满足正则表达式 ${e.pattern}`;
                return `无效${h[e.format] ?? e.format}`;
            case "not_multiple_of":
                return `无效数字：必须是 ${e.divisor} 的倍数`;
            case "unrecognized_keys":
                return `出现未知的键(key): ${eX(e.keys, ", ")}`;
            case "invalid_key":
                return `${e.origin} 中的键(key)无效`;
            case "invalid_union":
            default:
                return "无效输入";
            case "invalid_element":
                return `${e.origin} 中包含无效值(value)`;
        }
    })
});
let cg = new ci("TMDB"), cb = aE({
    id: au(),
    title: i$().optional(),
    name: i$().optional(),
    poster_path: i$().nullish(),
    backdrop_path: i$().nullish(),
    release_date: i$().nullish(),
    first_air_date: i$().nullish(),
    vote_average: au().nullish(),
    overview: i$().nullish(),
    genres: ay(aE({
        id: au(),
        name: i$()
    })).optional()
}), cy = aE({
    id: au(),
    title: i$().optional(),
    name: i$().optional(),
    original_title: i$().optional(),
    original_name: i$().optional(),
    original_language: i$().nullish(),
    origin_country: ay(i$()).optional(),
    poster_path: i$().nullish(),
    backdrop_path: i$().nullish(),
    release_date: i$().nullish(),
    first_air_date: i$().nullish(),
    vote_average: au().nullish(),
    overview: i$().nullish(),
    popularity: au().nullish()
}), cv = aE({
    results: ay(cy).default([])
}), cE = /[\u3400-\u9fff]/, cA = {
    一: 1,
    二: 2,
    两: 2,
    三: 3,
    四: 4,
    五: 5,
    六: 6,
    七: 7,
    八: 8,
    九: 9,
    十: 10
};
function cS(e) {
    return e.trim().toLocaleLowerCase().replace(/[\s·•・:：!！?？,，.。、'"“”‘’\-—–_~～()（）[\]【】《》「」『』]/g, "");
}
function cI(e) {
    if (!e) return null;
    let t = /^(\d{4})/.exec(e.trim());
    if (!t) return null;
    let n = Number(t[1]);
    return Number.isSafeInteger(n) ? n : null;
}
function c_(e) {
    if ("number" == typeof e && Number.isFinite(e) && !(e <= 0)) return Number(e.toFixed(1));
}
function cN(e, t, n, r, i, a, o) {
    try {
        var l = e[a](o), s = l.value;
    } catch (e) {
        n(e);
        return;
    }
    l.done ? t(s) : Promise.resolve(s).then(r, i);
}
function ck(e) {
    return function() {
        var t = this, n = arguments;
        return new Promise(function(r, i) {
            var a = e.apply(t, n);
            function o(e) {
                cN(a, r, i, o, l, "next", e);
            }
            function l(e) {
                cN(a, r, i, o, l, "throw", e);
            }
            o(void 0);
        });
    };
}
function cV(e) {
    for(var t = 1; t < arguments.length; t++){
        var n = null != arguments[t] ? arguments[t] : {}, r = Object.keys(n);
        "function" == typeof Object.getOwnPropertySymbols && (r = r.concat(Object.getOwnPropertySymbols(n).filter(function(e) {
            return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }))), r.forEach(function(t) {
            var r;
            r = n[t], t in e ? Object.defineProperty(e, t, {
                value: r,
                enumerable: !0,
                configurable: !0,
                writable: !0
            }) : e[t] = r;
        });
    }
    return e;
}
let cZ = "charts:detail:";
function cR(e, t) {
    var n, r, i, a, o, l;
    return cV({
        id: t.id,
        type: "tmdb",
        mediaType: t.mediaType,
        title: null != (n = t.title) ? n : e.title
    }, e.subtitle ? {
        subtitle: e.subtitle
    } : {}, t.posterPath || e.posterUrl ? {
        posterPath: null != (r = t.posterPath) ? r : e.posterUrl
    } : {}, t.backdropPath || e.backdropUrl ? {
        backdropPath: null != (i = t.backdropPath) ? i : e.backdropUrl
    } : {}, t.releaseDate || e.releaseDate ? {
        releaseDate: null != (a = t.releaseDate) ? a : e.releaseDate
    } : {}, void 0 !== t.rating ? {
        rating: t.rating
    } : void 0 !== e.rating ? {
        rating: e.rating
    } : {}, t.description || e.description ? {
        description: null != (o = t.description) ? o : e.description
    } : {}, t.genreTitle || e.genreTitle ? {
        genreTitle: null != (l = t.genreTitle) ? l : e.genreTitle
    } : {});
}
function cT(e, t) {
    return ck(function*() {
        var n, r, i, a;
        let o = e.filter((e)=>e.nativeId.trim() && e.title.trim());
        if (!o.length) return [];
        let { resolved: l, missedKeys: s } = yield (n = t.mediaRefApiKey, co(function*() {
            let e = new Map(), t = new Set();
            if (!n || !o.length) return {
                resolved: e,
                missedKeys: t
            };
            let r = new Map();
            for (let e of o){
                let t = `${e.platform}:${e.nativeId}`;
                r.has(t) || r.set(t, e);
            }
            let i = [];
            if (yield Promise.all([
                ...r.entries()
            ].map(([n, r])=>co(function*() {
                    let a = yield aJ.getJson(cd(r.platform, r.nativeId));
                    a ? a.found ? e.set(n, {
                        mediaType: a.mediaType,
                        tmdbId: a.tmdbId
                    }) : t.add(n) : i.push(r);
                })())), !i.length) return {
                resolved: e,
                missedKeys: t
            };
            let a = new tB();
            for (let o of function(e) {
                if (!Number.isInteger(100)) throw Error("Size must be an integer greater than zero.");
                let t = Math.ceil(e.length / 100), n = Array(t);
                for(let r = 0; r < t; r++){
                    let t = 100 * r, i = t + 100;
                    n[r] = e.slice(t, i);
                }
                return n;
            }(i))try {
                let i = yield a.post("https://api.mediaref.org/mediaref.v1.MediaService/BatchGetMedia", {
                    refs: o.map((e)=>({
                            platform: {
                                platform: cl[e.platform],
                                nativeId: e.nativeId
                            }
                        })),
                    namespaceGroup: "NAMESPACE_GROUP_CATALOG"
                }, {
                    headers: {
                        "Content-Type": "application/json",
                        "X-API-Key": n
                    },
                    timeout: 4,
                    successStatus: [
                        200
                    ]
                }), l = function(e, t, n) {
                    let r = oi(e);
                    return function(e, t, n, r) {
                        try {
                            lZ(e)(t, n, Object.assign(Object.assign({
                                ignoreUnknownFields: !1,
                                recursionLimit: 100
                            }, r), {
                                depth: 0
                            }));
                        } catch (e) {
                            if (e instanceof Error && ou.includes(e.name) && "field" in e && "function" == typeof e.field) throw Error(`cannot decode ${e.field()} from JSON: ${e.message}`, {
                                cause: e
                            });
                            throw e;
                        }
                    }(e, r, t, n), r;
                }(u1.BatchGetMediaResponseSchema, i.data, {
                    ignoreUnknownFields: !0
                }), s = new Set();
                for (let n of l.results){
                    let i = function(e) {
                        let t = function(e) {
                            let t;
                            if (!e || void 0 === e.id.case) return {
                                ok: !1,
                                message: "Media reference is required (provide media_id, tmdb, imdb, tvdb, trakt, douban, bangumi, or platform)"
                            };
                            switch(e.id.case){
                                case "mediaId":
                                    {
                                        let n = e.id.value.trim();
                                        if (!u7.test(n)) return {
                                            ok: !1,
                                            message: "media_id must be a valid UUID"
                                        };
                                        t = {
                                            mediaId: n
                                        };
                                        break;
                                    }
                                case "tmdb":
                                    {
                                        let n = u8(e.id.value.type), r = e.id.value.id;
                                        if (!n || !Number.isInteger(r) || r <= 0) return {
                                            ok: !1,
                                            message: "tmdb reference requires type (movie or tv) and a positive integer id"
                                        };
                                        t = {
                                            tmdb: {
                                                type: n,
                                                id: r
                                            }
                                        };
                                        break;
                                    }
                                case "imdb":
                                    {
                                        let n = e.id.value.trim();
                                        if (0 === n.length) return {
                                            ok: !1,
                                            message: "imdb id must be a non-empty string"
                                        };
                                        t = {
                                            imdb: n
                                        };
                                        break;
                                    }
                                case "tvdb":
                                    {
                                        let n = e.id.value.id;
                                        if (!Number.isInteger(n) || n <= 0) return {
                                            ok: !1,
                                            message: "tvdb reference requires a positive integer id"
                                        };
                                        let r = e.id.value.type;
                                        if (0 !== r && 1 !== r && 2 !== r) return {
                                            ok: !1,
                                            message: "tvdb media type must be movie, tv, or unspecified"
                                        };
                                        let i = u8(r);
                                        t = {
                                            tvdb: {
                                                id: n,
                                                ...void 0 !== i ? {
                                                    type: i
                                                } : {}
                                            }
                                        };
                                        break;
                                    }
                                case "trakt":
                                    {
                                        let n = e.id.value.id.trim();
                                        if (0 === n.length) return {
                                            ok: !1,
                                            message: "trakt reference requires a non-empty id"
                                        };
                                        let r = e.id.value.type;
                                        if (0 !== r && 1 !== r && 2 !== r) return {
                                            ok: !1,
                                            message: "trakt media type must be movie, tv, or unspecified"
                                        };
                                        let i = u8(r);
                                        t = {
                                            trakt: {
                                                id: n,
                                                ...void 0 !== i ? {
                                                    type: i
                                                } : {}
                                            }
                                        };
                                        break;
                                    }
                                case "douban":
                                    {
                                        let n = e.id.value.trim();
                                        if (0 === n.length) return {
                                            ok: !1,
                                            message: "douban id must be a non-empty string"
                                        };
                                        t = {
                                            douban: n
                                        };
                                        break;
                                    }
                                case "bangumi":
                                    {
                                        let n = e.id.value.trim();
                                        if (0 === n.length) return {
                                            ok: !1,
                                            message: "bangumi id must be a non-empty string"
                                        };
                                        t = {
                                            bangumi: n
                                        };
                                        break;
                                    }
                                case "platform":
                                    {
                                        let n = function(e) {
                                            switch(e){
                                                case 1:
                                                    return "tencent";
                                                case 2:
                                                    return "iqiyi";
                                                case 3:
                                                    return "youku";
                                                case 4:
                                                    return "bilibili";
                                                case 5:
                                                    return "mgtv";
                                                default:
                                                    return;
                                            }
                                        }(e.id.value.platform), r = e.id.value.nativeId.trim();
                                        if (!n) return {
                                            ok: !1,
                                            message: "platform reference requires a valid platform"
                                        };
                                        if (0 === r.length) return {
                                            ok: !1,
                                            message: "platform reference requires a non-empty native_id"
                                        };
                                        t = {
                                            platform: {
                                                platform: n,
                                                nativeId: r
                                            }
                                        };
                                    }
                            }
                            return {
                                ok: !0,
                                ref: t,
                                key: function(e, t) {
                                    let n = t?.mode ?? "read";
                                    return "mediaId" in e ? `media:${e.mediaId}` : "tmdb" in e ? `tmdb:${e.tmdb.type}:${e.tmdb.id}` : "imdb" in e ? `imdb:${e.imdb}` : "tvdb" in e ? "movie" === e.tvdb.type ? `tvdb:movie:${e.tvdb.id}` : "tv" === e.tvdb.type && "target" === n ? `tvdb:series:${e.tvdb.id}` : `tvdb:${e.tvdb.id}` : "trakt" in e ? "movie" === e.trakt.type ? `trakt:movie:${e.trakt.id}` : "tv" === e.trakt.type ? `trakt:show:${e.trakt.id}` : `trakt:${e.trakt.id}` : "douban" in e ? `douban:${e.douban}` : "bangumi" in e ? `bangumi:${e.bangumi}` : `${e.platform.platform}:${e.platform.nativeId}`;
                                }(t, void 0)
                            };
                        }(e.ref), n = t.ok ? t.ref : null, r = t.ok ? t.key : "";
                        return "success" === e.outcome.case ? {
                            ref: n,
                            key: r,
                            ok: !0,
                            items: e.outcome.value.items.map(ce)
                        } : "error" === e.outcome.case ? {
                            ref: n,
                            key: r,
                            ok: !1,
                            error: "INVALID_KEY" === e.outcome.value.code ? "INVALID_KEY" : "NOT_FOUND",
                            message: e.outcome.value.message
                        } : {
                            ref: n,
                            key: r,
                            ok: !1,
                            error: "NOT_FOUND",
                            message: "Media not found"
                        };
                    }(n), a = i.key, o = r.get(a);
                    if (o) {
                        if (s.add(a), i.ok) {
                            let t = function(e, t) {
                                if (!e.length) return null;
                                if (t) {
                                    for (let n of e)if (n.document.media.type === t) {
                                        let e = cc(n.document);
                                        if (e) return e;
                                    }
                                }
                                for (let t of e){
                                    let e = cc(t.document);
                                    if (e) return e;
                                }
                                return null;
                            }(i.items, o.mediaType);
                            if (t) {
                                e.set(a, t), aJ.setJson(cd(o.platform, o.nativeId), {
                                    found: !0,
                                    mediaType: t.mediaType,
                                    tmdbId: t.tmdbId
                                }, {
                                    ttl: 86400000
                                });
                                continue;
                            }
                        }
                        t.add(a), aJ.setJson(cd(o.platform, o.nativeId), {
                            found: !1
                        }, {
                            ttl: 7200000
                        });
                    }
                }
                s.size < o.length && cs.debug("BatchGetMedia returned partial results", {
                    requested: o.length,
                    returned: s.size
                });
            } catch (e) {
                cs.error("BatchGetMedia lookup failed", e instanceof Error ? e.message : e);
            }
            return {
                resolved: e,
                missedKeys: t
            };
        })()), u = [], c = yield (r = (e)=>ck(function*() {
                var n, r, i, a;
                let o, c, d = `${e.platform}:${e.nativeId}`, p = l.get(d);
                if (p) return cR(e, (yield (n = t.language, ch(function*() {
                    let e = `charts:tmdb:detail:${p.mediaType}:${p.tmdbId}:${n}`, t = yield aJ.getJson(e);
                    if (t) return t;
                    try {
                        var r, i, a, o, l, s, u, c;
                        let t = yield Widget.tmdb.get(`${p.mediaType}/${p.tmdbId}`, {
                            params: {
                                language: n
                            }
                        }), d = cb.safeParse(t);
                        if (!d.success) return {
                            id: p.tmdbId,
                            mediaType: p.mediaType
                        };
                        let f = d.data, m = {
                            id: f.id,
                            mediaType: p.mediaType,
                            title: (null == (l = null != (r = f.title) ? r : f.name) ? void 0 : l.trim()) || void 0,
                            posterPath: null != (i = f.poster_path) ? i : void 0,
                            backdropPath: null != (a = f.backdrop_path) ? a : void 0,
                            releaseDate: (null == (s = null != (o = f.release_date) ? o : f.first_air_date) ? void 0 : s.trim()) || void 0,
                            rating: c_(f.vote_average),
                            description: (null == (u = f.overview) ? void 0 : u.trim()) || void 0,
                            genreTitle: (null == (c = f.genres) ? void 0 : c.map((e)=>e.name).filter(Boolean).join(" / ")) || void 0
                        };
                        return aJ.setJson(e, m, {
                            ttl: 86400000
                        }), m;
                    } catch (e) {
                        return cg.warn("TMDB detail fetch failed", `${p.mediaType}/${p.tmdbId}`, e instanceof Error ? e.message : e), {
                            id: p.tmdbId,
                            mediaType: p.mediaType
                        };
                    }
                })())));
                let f = yield (r = t.language, ch(function*() {
                    let t = `charts:tmdb:search:${e.platform}:${e.nativeId}:${r}`, n = yield aJ.getJson(t);
                    if (n) return n.found ? n.match : null;
                    let i = function(e) {
                        let t = [], n = new Set(), r = (e, r, i)=>{
                            let a = e.trim(), o = cS(a);
                            !a || !o || n.has(o) || (n.add(o), t.push({
                                query: a,
                                strippedSeason: r,
                                inferredSeason: i
                            }));
                        }, i = e.replace(/\s*[[【(（][^\]】)）]*(?:版|语|配音|独播|限免|会员|纯享|加更|精编|4k|hd|抢先|未删减|彩蛋|特辑)[^\]】)）]*[\]】)）]/gi, "").replace(/\s*(?:首播|独播|普通话版|国语版|粤语版|完整版|未删减版)$/gi, "").trim(), a = /(?:年番|特别篇|番外篇|剧场版|\bSP\b|\bOVA\b|[·•・:：]\s*[^·•・:：]+篇$)/i.test(i), o = /第\s*([0-9一二三四五六七八九十百零两]+)\s*[季部辑]/i.exec(i), l = o ? function(e) {
                            let t = e.trim();
                            if (/^\d+$/.test(t)) {
                                let e = Number(t);
                                return Number.isSafeInteger(e) && e >= 1 && e <= 99 ? e : null;
                            }
                            return t in cA ? cA[t] : 2 === t.length && "十" === t[0] && t[1] in cA ? 10 + cA[t[1]] : 2 === t.length && "十" === t[1] && t[0] in cA ? 10 * cA[t[0]] : 3 === t.length && "十" === t[1] && t[0] in cA && t[2] in cA ? 10 * cA[t[0]] + cA[t[2]] : null;
                        }(o[1]) : null;
                        r(i, !1, a ? null : null != l ? l : 1);
                        let s = i.replace(/\s*第\s*[0-9一二三四五六七八九十百零两]+\s*[季部辑期话回篇].*$/i, "").replace(/\s*(?:年番|特别篇|番外篇|剧场版|SP|OVA)(?:\s*[0-9一二三四五六七八九十]+)?$/i, "").trim();
                        r(s, !0, a ? null : l);
                        let u = s.replace(/[·•・:：]\s*[^·•・:：]+篇$/, "").trim();
                        r(u, !0, null);
                        let c = /^(.{2,}?[\u3400-\u9fff])\s*([1-9][0-9]?)$/.exec(u);
                        if (c) {
                            let e = Number(c[2]);
                            r(c[1], !0, !a && Number.isSafeInteger(e) && e >= 1 ? e : null);
                        }
                        return t;
                    }(e.title);
                    if (!i.length) return null;
                    let a = "movie" === e.mediaType ? [
                        "movie"
                    ] : "tv" === e.mediaType ? e.allowMovieFallback ? [
                        "tv",
                        "movie"
                    ] : [
                        "tv"
                    ] : [
                        "tv",
                        "movie"
                    ], o = cI(e.releaseDate), l = cE.test(e.title), s = null, u = !1;
                    for (let e of a){
                        for (let t of i){
                            let n = cS(t.query);
                            try {
                                let i = yield Widget.tmdb.get(`search/${e}`, {
                                    params: {
                                        query: t.query,
                                        language: r,
                                        include_adult: "false"
                                    }
                                }), a = cv.safeParse(i);
                                if (!a.success) continue;
                                let u = [];
                                for (let r of a.data.results){
                                    let i = function(e, t, n, r, i, a) {
                                        var o, l, s, u, c, d, p, f, m;
                                        if (!Number.isSafeInteger(e.id) || e.id <= 0 || ![
                                            e.title,
                                            e.name,
                                            e.original_title,
                                            e.original_name
                                        ].filter((e)=>"string" == typeof e && e.trim().length > 0).map(cS).includes(t)) return null;
                                        let h = cI(null != (o = e.release_date) ? o : e.first_air_date), g = i ? 80 : 100, b = !1;
                                        if (null !== r && null !== h) {
                                            let e = Math.abs(h - r);
                                            if (0 === e && (b = !0), "movie" === n) {
                                                if (0 === e) g += 25;
                                                else if (1 === e) g += 12;
                                                else if (e > 2 && !i) return null;
                                            } else if (i) {
                                                if (h > r + 1) return null;
                                                0 === e && (g += 10);
                                            } else 0 === e ? g += 20 : 1 === e && (g += 10);
                                        }
                                        return a && ("zh" === e.original_language || "cn" === e.original_language || (null == (l = e.origin_country) ? void 0 : l.some((e)=>"CN" === e || "TW" === e || "HK" === e))) && (g += 15), e.poster_path && (g += 5), "number" == typeof e.popularity && e.popularity > 0 && (g += Math.min(10, 3 * Math.log10(e.popularity + 1))), {
                                            candidate: e,
                                            meta: {
                                                id: e.id,
                                                mediaType: n,
                                                title: (null == (p = null != (s = e.title) ? s : e.name) ? void 0 : p.trim()) || void 0,
                                                posterPath: null != (u = e.poster_path) ? u : void 0,
                                                backdropPath: null != (c = e.backdrop_path) ? c : void 0,
                                                releaseDate: (null == (f = null != (d = e.release_date) ? d : e.first_air_date) ? void 0 : f.trim()) || void 0,
                                                rating: c_(e.vote_average),
                                                description: (null == (m = e.overview) ? void 0 : m.trim()) || void 0
                                            },
                                            score: g,
                                            exactYearMatch: b
                                        };
                                    }(r, n, e, o, t.strippedSeason, l);
                                    i && u.push(i);
                                }
                                if (u.length) {
                                    u.sort((e, t)=>t.score - e.score);
                                    let n = u[0], r = u.filter((e)=>e.exactYearMatch), i = 1 === u.length || n.exactYearMatch && 1 === r.length, a = "tv" === e ? t.inferredSeason : null;
                                    (!s || n.score > s.score) && (s = {
                                        score: n.score,
                                        match: {
                                            meta: n.meta,
                                            highConfidence: i,
                                            inferredSeason: a
                                        }
                                    });
                                }
                                if (s && !t.strippedSeason) break;
                            } catch (e) {
                                u = !0, cg.warn("TMDB search failed", t.query, e instanceof Error ? e.message : e);
                            }
                        }
                        if (s) break;
                    }
                    return s ? (aJ.setJson(t, {
                        found: !0,
                        match: s.match
                    }, {
                        ttl: 86400000
                    }), s.match) : (u || aJ.setJson(t, {
                        found: !1
                    }, {
                        ttl: 7200000
                    }), null);
                })());
                return f ? (t.mediaRefApiKey && s.has(d) && f.highConfidence && u.push({
                    platform: e.platform,
                    nativeId: e.nativeId,
                    mediaType: f.meta.mediaType,
                    tmdbId: f.meta.id,
                    season: f.inferredSeason
                }), cR(e, f.meta)) : t.skipUnmatched ? null : (c = cV({
                    id: o = `${e.platform}:${e.nativeId}`,
                    type: "url",
                    link: o,
                    mediaType: null != (i = e.mediaType) ? i : "tv",
                    title: e.title
                }, e.subtitle ? {
                    subtitle: e.subtitle
                } : {}, e.posterUrl ? {
                    posterPath: e.posterUrl
                } : {}, e.backdropUrl ? {
                    backdropPath: e.backdropUrl
                } : {}, e.posterUrl || e.backdropUrl ? {
                    coverUrl: null != (a = e.posterUrl) ? a : e.backdropUrl
                } : {}, e.releaseDate ? {
                    releaseDate: e.releaseDate
                } : {}, void 0 !== e.rating ? {
                    rating: e.rating
                } : {}, e.description ? {
                    description: e.description
                } : {}, e.genreTitle ? {
                    genreTitle: e.genreTitle
                } : {}), aJ.setJson(`${cZ}${o}`, c, {
                    ttl: 7200000
                }), c);
            })(), ck(function*() {
            let e = Array(o.length), t = 0, n = Array.from({
                length: Math.min(6, o.length)
            }, ()=>ck(function*() {
                    for(; t < o.length;){
                        let n = t;
                        t += 1, e[n] = yield r(o[n]);
                    }
                })());
            return yield Promise.all(n), e;
        })());
        u.length && t.mediaRefApiKey && (yield (i = t.mediaRefApiKey, co(function*() {
            if (!i || !u.length) return;
            let e = [];
            for (let { platform: t, nativeId: n, mediaType: r, tmdbId: i, season: a } of u){
                let o;
                if (Number.isInteger(i) && !(i <= 0) && n.trim()) {
                    if ("tv" === r) {
                        if ("number" != typeof a || !Number.isInteger(a) || a < 1) continue;
                        o = {
                            type: r,
                            id: i,
                            season: a
                        };
                    } else o = {
                        type: r,
                        id: i
                    };
                    e.push({
                        target: o,
                        namespace: t,
                        nativeId: n,
                        cacheKey: `charts:mediaref:lead:${t}:${n}:${r}:${i}:${"tv" === r ? a : "-"}`
                    });
                }
            }
            yield cn(function*() {
                if (!i || !e.length) return;
                let t = new Map(e.map((e)=>[
                        e.cacheKey,
                        e
                    ])), n = new tB();
                yield Promise.all(Array.from(t.values(), (e)=>cn(function*() {
                        try {
                            if (yield aJ.getJson(e.cacheKey)) return;
                            let t = yield cn(function*() {
                                let { target: t, namespace: r, nativeId: a, createTaskId: o } = e;
                                try {
                                    var l, s;
                                    return yield n.post("https://api.mediaref.org/mediaref.v1.ChangeRequestService/CreateChangeRequest", cr((l = cr({
                                        target: {
                                            tmdb: {
                                                type: "tv" === t.type ? "MEDIA_TYPE_TV" : "MEDIA_TYPE_MOVIE",
                                                id: t.id
                                            }
                                        },
                                        namespace: r,
                                        nativeId: a
                                    }, "douban" === r ? {} : {
                                        variantDescription: "原声",
                                        setDefaultVariant: !0
                                    }), s = {
                                        segments: "tv" === t.type ? [
                                            {
                                                wholeSeason: {
                                                    season: t.season,
                                                    baseline: "tmdb"
                                                }
                                            }
                                        ] : []
                                    }, s = null != s ? s : {}, Object.getOwnPropertyDescriptors ? Object.defineProperties(l, Object.getOwnPropertyDescriptors(s)) : (function(e) {
                                        var t = Object.keys(e);
                                        if (Object.getOwnPropertySymbols) {
                                            var n = Object.getOwnPropertySymbols(e);
                                            t.push.apply(t, n);
                                        }
                                        return t;
                                    })(Object(s)).forEach(function(e) {
                                        Object.defineProperty(l, e, Object.getOwnPropertyDescriptor(s, e));
                                    }), l), o ? {
                                        taskId: o()
                                    } : {}), {
                                        headers: {
                                            "Content-Type": "application/json",
                                            "X-API-Key": i
                                        },
                                        timeout: 3,
                                        successStatus: [
                                            200
                                        ]
                                    }), 604800000;
                                } catch (t) {
                                    return console.error("MediaRef lead report failed", e.cacheKey, t instanceof Error ? t.message : t), 7200000;
                                }
                            })();
                            yield aJ.setJson(e.cacheKey, !0, {
                                ttl: t
                            });
                        } catch (t) {
                            console.error("MediaRef lead cache failed", e.cacheKey, t instanceof Error ? t.message : t);
                        }
                    })()));
            })();
        })()));
        let d = new Set(), p = [];
        for (let e of c){
            if (!e) continue;
            let t = `${e.type}:${null != (a = e.mediaType) ? a : ""}:${e.id}`;
            d.has(t) || (d.add(t), p.push(e));
        }
        return p;
    })();
}
let cw = aE({
    language: i$().trim().catch("zh-CN"),
    "global.tmdb.skipUnmatched": aZ([
        "true",
        "false"
    ]).catch("true").transform((e)=>"true" === e),
    "global.mediaRef.apiKey": i$().trim().catch("")
}).transform((e)=>({
        language: e.language || "zh-CN",
        skipUnmatched: e["global.tmdb.skipUnmatched"],
        mediaRefApiKey: e["global.mediaRef.apiKey"] || ""
    }));
function cO(e) {
    return cw.parse(e);
}
function cF(e) {
    let t = Number(null != e ? e : 1);
    return !Number.isSafeInteger(t) || t < 1 ? 1 : t;
}
let cW = aA({
    season_id: aI([
        au(),
        i$()
    ]).transform((e)=>String(e)),
    title: i$().optional().default(""),
    cover: i$().optional().default(""),
    ss_horizontal_cover: i$().optional().default(""),
    desc: i$().optional().default(""),
    badge: i$().optional().default(""),
    rating: i$().optional().default(""),
    rank: au().optional(),
    icon_font: aA({
        text: i$().optional()
    }).optional(),
    stat: aA({
        view: au().optional(),
        follow: au().optional()
    }).optional(),
    new_ep: aA({
        cover: i$().optional(),
        index_show: i$().optional()
    }).optional()
}), cC = aA({
    code: au().optional(),
    message: i$().optional(),
    data: aA({
        list: ay(cW).optional().default([])
    }).optional()
}), cU = aA({
    season_id: aI([
        au(),
        i$()
    ]).transform((e)=>String(e)),
    title: i$().optional().default(""),
    subTitle: i$().optional().default(""),
    cover: i$().optional().default(""),
    badge: i$().optional().default(""),
    index_show: i$().optional().default(""),
    order: i$().optional().default(""),
    score: aI([
        i$(),
        au()
    ]).optional().transform((e)=>null == e ? "" : String(e)),
    first_ep: aA({
        cover: i$().optional()
    }).optional()
}), cX = aA({
    code: au().optional(),
    message: i$().optional(),
    data: aA({
        has_next: au().optional(),
        num: au().optional(),
        size: au().optional(),
        total: au().optional(),
        list: ay(cU).optional().default([])
    }).optional()
});
function cB(e, t, n, r, i, a, o) {
    try {
        var l = e[a](o), s = l.value;
    } catch (e) {
        n(e);
        return;
    }
    l.done ? t(s) : Promise.resolve(s).then(r, i);
}
function cY(e) {
    return function() {
        var t = this, n = arguments;
        return new Promise(function(r, i) {
            var a = e.apply(t, n);
            function o(e) {
                cB(a, r, i, o, l, "next", e);
            }
            function l(e) {
                cB(a, r, i, o, l, "throw", e);
            }
            o(void 0);
        });
    };
}
function cG(e, t, n) {
    return t in e ? Object.defineProperty(e, t, {
        value: n,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = n, e;
}
function cx(e) {
    for(var t = 1; t < arguments.length; t++){
        var n = null != arguments[t] ? arguments[t] : {}, r = Object.keys(n);
        "function" == typeof Object.getOwnPropertySymbols && (r = r.concat(Object.getOwnPropertySymbols(n).filter(function(e) {
            return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }))), r.forEach(function(t) {
            cG(e, t, n[t]);
        });
    }
    return e;
}
function cz(e, t) {
    return t = null != t ? t : {}, Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : (function(e) {
        var t = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
            var n = Object.getOwnPropertySymbols(e);
            t.push.apply(t, n);
        }
        return t;
    })(Object(t)).forEach(function(n) {
        Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
    }), e;
}
let cD = {
    Accept: "application/json, text/plain, */*",
    "Accept-Language": "zh-CN,zh;q=0.9",
    Origin: "https://www.bilibili.com",
    Referer: "https://www.bilibili.com/",
    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36"
}, cL = [
    {
        key: "bangumi",
        title: "番剧",
        seasonType: "1",
        mediaType: "tv"
    },
    {
        key: "guochuang",
        title: "国创",
        seasonType: "4",
        mediaType: "tv"
    },
    {
        key: "movie",
        title: "电影",
        seasonType: "2",
        mediaType: "movie"
    },
    {
        key: "tv",
        title: "电视剧",
        seasonType: "5",
        mediaType: "tv"
    },
    {
        key: "doco",
        title: "纪录片",
        seasonType: "3",
        mediaType: "tv",
        allowMovieFallback: !0
    },
    {
        key: "variety",
        title: "综艺",
        seasonType: "7",
        mediaType: "tv"
    }
], cP = cL[0], cJ = new Map(cL.map((e)=>[
        e.key,
        e
    ]));
function c$(e) {
    var t;
    let n = String(null != e ? e : "").trim();
    return null != (t = cJ.get(n)) ? t : cP;
}
let cK = {
    bangumi: [
        {
            title: "热播榜（3日）",
            value: "rank:3"
        },
        {
            title: "周榜（7日）",
            value: "rank:7"
        },
        {
            title: "追番榜",
            value: "index:3"
        },
        {
            title: "播放榜",
            value: "index:2"
        },
        {
            title: "高分榜",
            value: "index:4"
        },
        {
            title: "弹幕榜",
            value: "index:1"
        },
        {
            title: "新番榜",
            value: "index:5"
        },
        {
            title: "更新榜",
            value: "index:0"
        }
    ],
    guochuang: [
        {
            title: "热播榜（3日）",
            value: "rank:3"
        },
        {
            title: "周榜（7日）",
            value: "rank:7"
        },
        {
            title: "追番榜",
            value: "index:3"
        },
        {
            title: "播放榜",
            value: "index:2"
        },
        {
            title: "高分榜",
            value: "index:4"
        },
        {
            title: "弹幕榜",
            value: "index:1"
        },
        {
            title: "新番榜",
            value: "index:5"
        },
        {
            title: "更新榜",
            value: "index:0"
        }
    ],
    movie: [
        {
            title: "热播榜（3日）",
            value: "rank:3"
        },
        {
            title: "周榜（7日）",
            value: "rank:7"
        },
        {
            title: "播放榜",
            value: "index:2"
        },
        {
            title: "高分榜",
            value: "index:4"
        },
        {
            title: "弹幕榜",
            value: "index:1"
        },
        {
            title: "新片榜",
            value: "index:6"
        },
        {
            title: "追看榜",
            value: "index:3"
        }
    ],
    tv: [
        {
            title: "热播榜（3日）",
            value: "rank:3"
        },
        {
            title: "周榜（7日）",
            value: "rank:7"
        },
        {
            title: "追剧榜",
            value: "index:3"
        },
        {
            title: "播放榜",
            value: "index:2"
        },
        {
            title: "高分榜",
            value: "index:4"
        },
        {
            title: "弹幕榜",
            value: "index:1"
        },
        {
            title: "新剧榜",
            value: "index:6"
        },
        {
            title: "更新榜",
            value: "index:0"
        }
    ],
    doco: [
        {
            title: "热播榜（3日）",
            value: "rank:3"
        },
        {
            title: "周榜（7日）",
            value: "rank:7"
        },
        {
            title: "播放榜",
            value: "index:2"
        },
        {
            title: "追剧榜",
            value: "index:3"
        },
        {
            title: "高分榜",
            value: "index:4"
        },
        {
            title: "弹幕榜",
            value: "index:1"
        },
        {
            title: "新片榜",
            value: "index:6"
        },
        {
            title: "更新榜",
            value: "index:0"
        }
    ],
    variety: [
        {
            title: "热播榜（3日）",
            value: "rank:3"
        },
        {
            title: "周榜（7日）",
            value: "rank:7"
        },
        {
            title: "播放榜",
            value: "index:2"
        },
        {
            title: "追看榜",
            value: "index:3"
        },
        {
            title: "高分榜",
            value: "index:4"
        },
        {
            title: "弹幕榜",
            value: "index:1"
        },
        {
            title: "更新榜",
            value: "index:0"
        }
    ]
};
function cj(e) {
    let t = null == e ? void 0 : e.trim();
    if (t) return t.startsWith("//") ? `https:${t}` : t.startsWith("http://") ? `https://${t.slice(7)}` : t;
}
function cM(e) {
    let t = /^(\d+(?:\.\d+)?)/.exec(String(null != e ? e : "").trim());
    if (!t) return;
    let n = Number(t[1]);
    return Number.isFinite(n) && n > 0 ? n : void 0;
}
function cQ(e) {
    let t = String(null != e ? e : "").trim(), n = /^(\d{4}-\d{2}-\d{2})/.exec(t);
    if (n) return n[1];
    let r = /^(\d{4})年(\d{1,2})月(\d{1,2})日/.exec(t);
    if (r) return `${r[1]}-${r[2].padStart(2, "0")}-${r[3].padStart(2, "0")}`;
}
function cH(e) {
    let t = e.trim();
    return t ? /^ss\d+$/i.test(t) ? t.toLowerCase() : `ss${t}` : "";
}
class cq {
    fetchPgcRank(e, t, n) {
        return cY(function*() {
            var r, i, a;
            let o = null != (r = null == (a = (yield this.fetch.get("https://api.bilibili.com/pgc/season/rank/web/list", {
                params: {
                    day: t,
                    season_type: e.seasonType
                },
                schema: cC,
                successStatus: [
                    200
                ],
                cache: {
                    cacheKey: `charts:bilibili:rank:${e.seasonType}:${t}`,
                    ttl: 300000
                }
            })).data) || null == (i = a.data) ? void 0 : i.list) ? r : [], l = (n - 1) * 20;
            if (l >= o.length) return [];
            let s = o.slice(l, l + 20), u = [];
            for(let t = 0; t < s.length; t += 1){
                let n = function(e, t, n) {
                    var r, i, a, o, l;
                    let s = cH(e.season_id), u = e.title.trim();
                    if (!s || !u) return null;
                    let c = cQ((null == (i = e.new_ep) || null == (r = i.index_show) ? void 0 : r.trim()) || ""), d = cM(e.rating), p = [
                        void 0 !== d ? `${d}分` : void 0,
                        function(e, t) {
                            let n = null == e ? void 0 : e.trim();
                            return n ? n.endsWith("播放") ? n : `${n}播放` : "number" == typeof t && Number.isFinite(t) && t > 0 ? t >= 100000000 ? `${(t / 100000000).toFixed(1)}亿播放` : t >= 10000 ? `${(t / 10000).toFixed(1)}万播放` : `${Math.round(t)}播放` : void 0;
                        }(null == (a = e.icon_font) ? void 0 : a.text, null == (o = e.stat) ? void 0 : o.view)
                    ].filter(Boolean).join(" · ") || void 0, f = cj(e.cover), m = cj(e.ss_horizontal_cover || (null == (l = e.new_ep) ? void 0 : l.cover));
                    return cx(cz(cx(cz(cx({
                        platform: "bilibili",
                        nativeId: s,
                        title: u
                    }, p ? {
                        subtitle: p
                    } : {}), {
                        mediaType: n.mediaType
                    }), n.allowMovieFallback ? {
                        allowMovieFallback: !0
                    } : {}), {
                        rank: e.rank && e.rank > 0 ? e.rank : t
                    }), f ? {
                        posterUrl: f
                    } : {}, m ? {
                        backdropUrl: m
                    } : {}, c ? {
                        releaseDate: c
                    } : {}, void 0 !== d ? {
                        rating: d
                    } : {});
                }(s[t], l + t + 1, e);
                n && u.push(n);
            }
            return u;
        }).call(this);
    }
    fetchPgcIndex(e, t, n) {
        return cY(function*() {
            var r, i, a;
            let o = null != (r = null == (a = (yield this.fetch.get("https://api.bilibili.com/pgc/season/index/result", {
                params: {
                    st: e.seasonType,
                    season_type: e.seasonType,
                    type: "1",
                    order: t,
                    sort: "0",
                    page: String(n),
                    pagesize: String(20),
                    season_version: "-1",
                    spoken_language_type: "-1",
                    area: "-1",
                    is_finish: "-1",
                    copyright: "-1",
                    season_status: "-1",
                    season_month: "-1",
                    year: "-1",
                    style_id: "-1"
                },
                schema: cX,
                successStatus: [
                    200
                ],
                cache: {
                    cacheKey: `charts:bilibili:index:${e.seasonType}:${t}:${n}`,
                    ttl: 300000
                }
            })).data) || null == (i = a.data) ? void 0 : i.list) ? r : [], l = [];
            for(let t = 0; t < o.length; t += 1){
                let r = (n - 1) * 20 + t + 1, i = function(e, t, n) {
                    var r;
                    let i = cH(e.season_id), a = e.title.trim();
                    if (!i || !a) return null;
                    let o = cQ(e.index_show.trim()), l = cM(e.score), s = e.subTitle.trim() || void 0, u = e.order.trim() || void 0, c = s || u || (void 0 !== l ? `${l}分` : void 0) || void 0, d = cj(e.cover), p = cj(null == (r = e.first_ep) ? void 0 : r.cover);
                    return cx(cz(cx(cz(cx({
                        platform: "bilibili",
                        nativeId: i,
                        title: a
                    }, c ? {
                        subtitle: c
                    } : {}, s ? {
                        description: s
                    } : {}), {
                        mediaType: n.mediaType
                    }), n.allowMovieFallback ? {
                        allowMovieFallback: !0
                    } : {}), {
                        rank: t
                    }), d ? {
                        posterUrl: d
                    } : {}, p ? {
                        backdropUrl: p
                    } : {}, o ? {
                        releaseDate: o
                    } : {}, void 0 !== l ? {
                        rating: l
                    } : {});
                }(o[t], r, e);
                i && l.push(i);
            }
            return l;
        }).call(this);
    }
    fetchChart(e, t, n) {
        return cY(function*() {
            var r, i;
            let a, o, l = c$(e), [s, u] = (r = l.key, a = cK[r], o = String(null != t ? t : "").trim(), null != (i = a.find((e)=>e.value === o)) ? i : a[0]).value.split(":");
            return "index" === s ? this.fetchPgcIndex(l, u || "2", n) : this.fetchPgcRank(l, u || "3", n);
        }).call(this);
    }
    constructor(){
        cG(this, "fetch", new tB({
            headers: cD
        }));
    }
}
function c0(e, t, n, r, i, a, o) {
    try {
        var l = e[a](o), s = l.value;
    } catch (e) {
        n(e);
        return;
    }
    l.done ? t(s) : Promise.resolve(s).then(r, i);
}
let c1 = cL.map((e)=>({
        title: e.title,
        value: e.key
    })), c2 = aE({
    title: i$().optional().default(""),
    img: i$().optional().default(""),
    imageCover: i$().optional().default(""),
    desc: i$().optional().default(""),
    tags: i$().optional().default(""),
    promptDesc: i$().optional().default(""),
    recIndex: i$().optional().default(""),
    badgeIndex: i$().optional().default(""),
    aid: cp().optional().default(""),
    id: cp().optional().default(""),
    tvid: cp().optional().default(""),
    order: cf().optional(),
    channelId: cf().optional()
}), c3 = aE({
    code: cp().optional(),
    data: aE({
        items: ay(aE({
            name: i$().optional(),
            subCardTitle: i$().optional(),
            contents: ay(c2).optional().default([])
        })).optional().default([])
    }).optional()
}).transform((e)=>{
    var t, n, r, i;
    return null != (t = null == (i = e.data) || null == (r = i.items) || null == (n = r[0]) ? void 0 : n.contents) ? t : [];
});
function c9(e, t, n, r, i, a, o) {
    try {
        var l = e[a](o), s = l.value;
    } catch (e) {
        n(e);
        return;
    }
    l.done ? t(s) : Promise.resolve(s).then(r, i);
}
function c5(e, t, n) {
    return t in e ? Object.defineProperty(e, t, {
        value: n,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = n, e;
}
function c4(e) {
    for(var t = 1; t < arguments.length; t++){
        var n = null != arguments[t] ? arguments[t] : {}, r = Object.keys(n);
        "function" == typeof Object.getOwnPropertySymbols && (r = r.concat(Object.getOwnPropertySymbols(n).filter(function(e) {
            return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }))), r.forEach(function(t) {
            c5(e, t, n[t]);
        });
    }
    return e;
}
let c6 = "17.121.27187", c8 = {
    Accept: "application/json, text/plain, */*",
    "Accept-Language": "zh-CN,zh;q=0.9",
    Origin: "https://www.iqiyi.com",
    Referer: "https://www.iqiyi.com/ranks1/2/0",
    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36"
}, c7 = [
    {
        key: "all",
        title: "全站",
        channelId: "-1"
    },
    {
        key: "tv",
        title: "电视剧",
        channelId: "2",
        mediaType: "tv"
    },
    {
        key: "movie",
        title: "电影",
        channelId: "1",
        mediaType: "movie"
    },
    {
        key: "variety",
        title: "综艺",
        channelId: "6",
        mediaType: "tv"
    },
    {
        key: "cartoon",
        title: "动漫",
        channelId: "4",
        mediaType: "tv"
    },
    {
        key: "doco",
        title: "纪录片",
        channelId: "3",
        mediaType: "tv",
        allowMovieFallback: !0
    },
    {
        key: "child",
        title: "少儿",
        channelId: "15",
        mediaType: "tv"
    }
], de = c7[1], dt = new Map(c7.map((e)=>[
        e.key,
        e
    ]));
function dn(e) {
    var t;
    let n = String(null != e ? e : "").trim();
    return null != (t = dt.get(n)) ? t : de;
}
let dr = {
    all: [
        {
            title: "热播榜",
            value: "0"
        },
        {
            title: "飙升榜",
            value: "-1"
        },
        {
            title: "热搜榜",
            value: "-10"
        },
        {
            title: "必看榜",
            value: "-6"
        },
        {
            title: "免费榜",
            value: "-18"
        },
        {
            title: "期待榜",
            value: "-8"
        },
        {
            title: "N 刷榜",
            value: "-21"
        }
    ],
    tv: [
        {
            title: "热播榜",
            value: "0"
        },
        {
            title: "飙升榜",
            value: "-1"
        },
        {
            title: "必看榜",
            value: "-6"
        },
        {
            title: "高分榜",
            value: "-4"
        },
        {
            title: "免费榜",
            value: "-18"
        },
        {
            title: "期待榜",
            value: "-8"
        },
        {
            title: "N 刷榜",
            value: "-21"
        },
        {
            title: "都市榜",
            value: "8014138172289033"
        },
        {
            title: "悬疑罪案榜",
            value: "5836257895783433"
        },
        {
            title: "古偶榜",
            value: "4560012032092733"
        },
        {
            title: "年代榜",
            value: "4087536347797533"
        },
        {
            title: "仙侠榜",
            value: "2702998094667233"
        },
        {
            title: "谍战榜",
            value: "3986463450987233"
        },
        {
            title: "家庭榜",
            value: "2375714428805633"
        },
        {
            title: "警匪榜",
            value: "7245663290192433"
        },
        {
            title: "喜剧榜",
            value: "3842875764248933"
        },
        {
            title: "励志榜",
            value: "2971723653646733"
        }
    ],
    movie: [
        {
            title: "热播榜",
            value: "0"
        },
        {
            title: "飙升榜",
            value: "-1"
        },
        {
            title: "热搜榜",
            value: "-10"
        },
        {
            title: "必看榜",
            value: "-6"
        },
        {
            title: "高分榜",
            value: "-4"
        },
        {
            title: "免费榜",
            value: "-18"
        },
        {
            title: "票房榜",
            value: "-22"
        },
        {
            title: "网络票房榜",
            value: "-23"
        },
        {
            title: "云影院票房榜",
            value: "-16"
        },
        {
            title: "N 刷榜",
            value: "-21"
        },
        {
            title: "动作榜",
            value: "7086834452347833"
        },
        {
            title: "科幻榜",
            value: "2771984357569433"
        },
        {
            title: "悬疑罪案榜",
            value: "5836257895783433"
        },
        {
            title: "喜剧榜",
            value: "3842875764248933"
        },
        {
            title: "奇幻榜",
            value: "8035796650176933"
        },
        {
            title: "枪战榜",
            value: "8201844980650933"
        },
        {
            title: "战争榜",
            value: "4705204050526533"
        },
        {
            title: "家庭榜",
            value: "2375714428805633"
        },
        {
            title: "青春榜",
            value: "8902937931540733"
        },
        {
            title: "恐怖榜",
            value: "7128547076428333"
        }
    ],
    variety: [
        {
            title: "热播榜",
            value: "0"
        },
        {
            title: "飙升榜",
            value: "-1"
        },
        {
            title: "必看榜",
            value: "-6"
        },
        {
            title: "高分榜",
            value: "-4"
        },
        {
            title: "真人秀榜",
            value: "7220796148913633"
        },
        {
            title: "搞笑榜",
            value: "4749323172149933"
        },
        {
            title: "音乐榜",
            value: "1733179584798033"
        },
        {
            title: "情感榜",
            value: "5844279554260833"
        },
        {
            title: "游戏榜",
            value: "2709415421448933"
        },
        {
            title: "旅行榜",
            value: "4529529729880233"
        },
        {
            title: "美食榜",
            value: "1295197031954033"
        },
        {
            title: "文化榜",
            value: "1026471472974333"
        },
        {
            title: "访谈榜",
            value: "7119723252103433"
        },
        {
            title: "益智榜",
            value: "8540358968380133"
        }
    ],
    cartoon: [
        {
            title: "热播榜",
            value: "0"
        },
        {
            title: "飙升榜",
            value: "-1"
        },
        {
            title: "热搜榜",
            value: "-10"
        },
        {
            title: "国漫榜",
            value: "8052642132978633"
        },
        {
            title: "日漫榜",
            value: "6234934322090433"
        },
        {
            title: "必看榜",
            value: "-6"
        },
        {
            title: "高分榜",
            value: "-4"
        },
        {
            title: "免费榜",
            value: "-18"
        },
        {
            title: "期待榜",
            value: "-8"
        },
        {
            title: "热血榜",
            value: "1521407801005233"
        },
        {
            title: "奇幻榜",
            value: "8035796650176933"
        },
        {
            title: "动作榜",
            value: "7086834452347833"
        },
        {
            title: "推理榜",
            value: "7174270529747233"
        },
        {
            title: "恋爱榜",
            value: "1843878471780633"
        },
        {
            title: "冒险榜",
            value: "5354958387163433"
        },
        {
            title: "搞笑榜",
            value: "1708312443519433"
        },
        {
            title: "校园榜",
            value: "4022560914133933"
        },
        {
            title: "日常榜",
            value: "7226411309847633"
        },
        {
            title: "泡面榜",
            value: "5139977939979833"
        }
    ],
    doco: [
        {
            title: "热播榜",
            value: "0"
        },
        {
            title: "飙升榜",
            value: "-1"
        },
        {
            title: "高分榜",
            value: "-4"
        },
        {
            title: "人文榜",
            value: "7692469667361233"
        },
        {
            title: "自然榜",
            value: "3254086032037333"
        },
        {
            title: "探秘榜",
            value: "5384638523528433"
        },
        {
            title: "历史榜",
            value: "5641331594792433"
        },
        {
            title: "军事榜",
            value: "8868444800089633"
        },
        {
            title: "美食榜",
            value: "5083826330640833"
        },
        {
            title: "社会榜",
            value: "4868043717609733"
        }
    ],
    child: [
        {
            title: "热播榜",
            value: "0"
        },
        {
            title: "飙升榜",
            value: "-1"
        },
        {
            title: "高分榜",
            value: "-4"
        },
        {
            title: "动画片榜",
            value: "7418128947447833"
        },
        {
            title: "少儿电影榜",
            value: "4633009124233433"
        },
        {
            title: "益智榜",
            value: "3822019452208733"
        },
        {
            title: "儿歌榜",
            value: "2475985159768133"
        },
        {
            title: "百科榜",
            value: "3087235535715533"
        }
    ]
};
function di(e) {
    let t = null == e ? void 0 : e.trim();
    if (t) return t.startsWith("//") ? `https:${t}` : t.startsWith("http://") ? `https://${t.slice(7)}` : t;
}
class da {
    fetchChart(e, t, n) {
        var r;
        return (r = function*() {
            var r, i, a;
            let o, l, s = dn(e), u = (i = s.key, o = dr[i], l = String(null != t ? t : "").trim(), null != (a = o.find((e)=>e.value === l)) ? a : o[0]).value, c = null != (r = (yield this.fetch.get("https://mesh.if.iqiyi.com/portal/pcw/rankList/comSecRankList", {
                params: {
                    v: c6,
                    refresh: "0",
                    server: "false",
                    page_st: u,
                    tag: u,
                    category_id: s.channelId,
                    channelId: s.channelId,
                    date: "",
                    pg_num: String(n),
                    version: c6
                },
                headers: {
                    Referer: `https://www.iqiyi.com/ranks1/${s.channelId}/${u}`
                },
                schema: c3,
                successStatus: [
                    200
                ],
                cache: {
                    cacheKey: `charts:iqiyi:rank:${s.channelId}:${u}:${n}`,
                    ttl: 300000
                }
            })).data) ? r : [], d = [];
            for(let e = 0; e < c.length; e += 1){
                let t = (n - 1) * 25 + e + 1, r = function(e, t, n) {
                    var r, i, a, o;
                    let l = (e.aid || e.id || e.tvid).trim(), s = e.title.trim();
                    if (!l || !s) return null;
                    let u = function(e) {
                        switch(e){
                            case 1:
                                return {
                                    mediaType: "movie"
                                };
                            case 2:
                            case 4:
                            case 6:
                            case 15:
                            case 35:
                            case 37:
                            case 10010:
                                return {
                                    mediaType: "tv"
                                };
                            case 3:
                                return {
                                    mediaType: "tv",
                                    allowMovieFallback: !0
                                };
                            default:
                                return {};
                        }
                    }(e.channelId), c = null != (r = n.mediaType) ? r : u.mediaType, d = null != (i = n.allowMovieFallback) ? i : u.allowMovieFallback, { releaseDate: p, genreTitle: f } = function(e) {
                        let t, n = String(null != e ? e : "").split("/").map((e)=>e.trim()).filter(Boolean);
                        if (!n.length) return {};
                        let r = 0;
                        /^\d{4}$/.test(n[0]) && (t = n[0], r = 1);
                        let i = n[r], a = i ? i.split(/\s+/).map((e)=>e.trim()).filter(Boolean).slice(0, 3).join(" / ") : void 0;
                        return c4({}, t ? {
                            releaseDate: t
                        } : {}, a ? {
                            genreTitle: a
                        } : {});
                    }(e.tags), m = (e.promptDesc || e.badgeIndex || e.recIndex).trim() || void 0, h = e.desc.trim() || void 0, g = di(e.img), b = di(e.imageCover);
                    return c4((a = c4({
                        platform: "iqiyi",
                        nativeId: l,
                        title: s
                    }, m ? {
                        subtitle: m
                    } : {}, h ? {
                        description: h
                    } : {}, c ? {
                        mediaType: c
                    } : {}, d ? {
                        allowMovieFallback: d
                    } : {}), o = o = {
                        rank: t
                    }, Object.getOwnPropertyDescriptors ? Object.defineProperties(a, Object.getOwnPropertyDescriptors(o)) : (function(e) {
                        var t = Object.keys(e);
                        if (Object.getOwnPropertySymbols) {
                            var n = Object.getOwnPropertySymbols(e);
                            t.push.apply(t, n);
                        }
                        return t;
                    })(Object(o)).forEach(function(e) {
                        Object.defineProperty(a, e, Object.getOwnPropertyDescriptor(o, e));
                    }), a), g ? {
                        posterUrl: g
                    } : {}, b ? {
                        backdropUrl: b
                    } : {}, p ? {
                        releaseDate: p
                    } : {}, f ? {
                        genreTitle: f
                    } : {});
                }(c[e], t, s);
                r && d.push(r);
            }
            return d;
        }, function() {
            var e = this, t = arguments;
            return new Promise(function(n, i) {
                var a = r.apply(e, t);
                function o(e) {
                    c9(a, n, i, o, l, "next", e);
                }
                function l(e) {
                    c9(a, n, i, o, l, "throw", e);
                }
                o(void 0);
            });
        }).call(this);
    }
    constructor(){
        c5(this, "fetch", new tB({
            headers: c8
        }));
    }
}
function dl(e, t, n, r, i, a, o) {
    try {
        var l = e[a](o), s = l.value;
    } catch (e) {
        n(e);
        return;
    }
    l.done ? t(s) : Promise.resolve(s).then(r, i);
}
let ds = c7.map((e)=>({
        title: e.title,
        value: e.key
    })), du = aA({
    clipId: aI([
        i$(),
        au()
    ]).transform((e)=>String(e)),
    title: i$().optional().default(""),
    subtitle: i$().optional().default(""),
    story: i$().optional().default(""),
    img: i$().optional().default(""),
    imgUrlH: i$().optional().default(""),
    imgV: i$().optional().default(""),
    updateInfo: i$().optional().default(""),
    year: aI([
        i$(),
        au()
    ]).optional().transform((e)=>null == e ? "" : String(e)),
    kind: ay(i$()).optional().default([]),
    rightCorner: aA({
        text: i$().optional()
    }).optional()
}), dc = aA({
    code: au().optional(),
    msg: i$().optional(),
    data: aA({
        hasMore: af().optional(),
        totalHits: au().optional(),
        hitDocs: ay(du).optional().default([])
    }).optional()
}), dd = aA({
    jumpId: aI([
        i$(),
        au()
    ]).optional().transform((e)=>null == e ? "" : String(e)),
    jumpKind: aI([
        i$(),
        au()
    ]).optional(),
    name: i$().optional().default(""),
    subName: i$().optional().default(""),
    updateInfo: i$().optional().default(""),
    imageV: i$().optional().default(""),
    imageH: i$().optional().default(""),
    imageNew: i$().optional().default(""),
    videoUrl: i$().optional().default("")
}), dp = aA({
    data: aA({
        title: i$().optional(),
        items: ay(dd).optional().default([])
    }).optional()
}), df = aA({
    moduleTitle: i$().optional().default(""),
    DSLList: ay(dp).optional().default([])
}), dm = aA({
    code: au().optional(),
    msg: i$().optional(),
    data: ay(df).optional().default([])
});
function dh(e, t, n, r, i, a, o) {
    try {
        var l = e[a](o), s = l.value;
    } catch (e) {
        n(e);
        return;
    }
    l.done ? t(s) : Promise.resolve(s).then(r, i);
}
function dg(e) {
    return function() {
        var t = this, n = arguments;
        return new Promise(function(r, i) {
            var a = e.apply(t, n);
            function o(e) {
                dh(a, r, i, o, l, "next", e);
            }
            function l(e) {
                dh(a, r, i, o, l, "throw", e);
            }
            o(void 0);
        });
    };
}
function db(e, t, n) {
    return t in e ? Object.defineProperty(e, t, {
        value: n,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = n, e;
}
function dy(e) {
    for(var t = 1; t < arguments.length; t++){
        var n = null != arguments[t] ? arguments[t] : {}, r = Object.keys(n);
        "function" == typeof Object.getOwnPropertySymbols && (r = r.concat(Object.getOwnPropertySymbols(n).filter(function(e) {
            return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }))), r.forEach(function(t) {
            db(e, t, n[t]);
        });
    }
    return e;
}
function dv(e, t) {
    return t = null != t ? t : {}, Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : (function(e) {
        var t = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
            var n = Object.getOwnPropertySymbols(e);
            t.push.apply(t, n);
        }
        return t;
    })(Object(t)).forEach(function(n) {
        Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
    }), e;
}
let dE = {
    Accept: "application/json, text/plain, */*",
    "Accept-Language": "zh-CN,zh;q=0.9",
    Origin: "https://www.mgtv.com",
    Referer: "https://www.mgtv.com/",
    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36"
}, dA = [
    {
        key: "tv",
        title: "电视剧",
        channelId: "2",
        mediaType: "tv"
    },
    {
        key: "variety",
        title: "综艺",
        channelId: "1",
        mediaType: "tv"
    },
    {
        key: "movie",
        title: "电影",
        channelId: "3",
        mediaType: "movie"
    },
    {
        key: "cartoon",
        title: "动漫",
        channelId: "50",
        mediaType: "tv"
    },
    {
        key: "doco",
        title: "纪录片",
        channelId: "51",
        mediaType: "tv",
        allowMovieFallback: !0
    },
    {
        key: "child",
        title: "少儿",
        channelId: "10",
        mediaType: "tv"
    }
], dS = dA[0], dI = new Map(dA.map((e)=>[
        e.key,
        e
    ]));
function d_(e) {
    var t;
    let n = String(null != e ? e : "").trim();
    return null != (t = dI.get(n)) ? t : dS;
}
let dN = {
    tv: [
        {
            title: "热播榜",
            value: "pianku:c2:a1:a1:a1"
        },
        {
            title: "正在热播",
            value: "dc:4:热播剧集"
        },
        {
            title: "最新榜",
            value: "pianku:c1:a1:a1:a1"
        },
        {
            title: "免费榜",
            value: "pianku:c2:a1:b1:a1"
        },
        {
            title: "爱情榜",
            value: "pianku:c2:3094:a1:a1"
        },
        {
            title: "都市榜",
            value: "pianku:c2:3093:a1:a1"
        },
        {
            title: "古装榜",
            value: "pianku:c2:148:a1:a1"
        },
        {
            title: "悬疑榜",
            value: "pianku:c2:3002:a1:a1"
        },
        {
            title: "青春榜",
            value: "pianku:c2:3003:a1:a1"
        },
        {
            title: "奇幻榜",
            value: "pianku:c2:3092:a1:a1"
        },
        {
            title: "家庭榜",
            value: "pianku:c2:3007:a1:a1"
        },
        {
            title: "武侠榜",
            value: "pianku:c2:3090:a1:a1"
        }
    ],
    variety: [
        {
            title: "热播榜",
            value: "pianku:c2:a1:a1:a1"
        },
        {
            title: "王牌节目",
            value: "dc:6:王牌节目"
        },
        {
            title: "最新榜",
            value: "pianku:c1:a1:a1:a1"
        },
        {
            title: "免费榜",
            value: "pianku:c2:a1:b1:a1"
        },
        {
            title: "推理榜",
            value: "pianku:c2:3075:a1:a1"
        },
        {
            title: "音乐榜",
            value: "pianku:c2:8:a1:a1"
        },
        {
            title: "生活榜",
            value: "pianku:c2:9:a1:a1"
        },
        {
            title: "情感榜",
            value: "pianku:c2:7:a1:a1"
        },
        {
            title: "旅游榜",
            value: "pianku:c2:170:a1:a1"
        },
        {
            title: "文化榜",
            value: "pianku:c2:3143:a1:a1"
        }
    ],
    movie: [
        {
            title: "热播榜",
            value: "pianku:c2:a1:a1:a1"
        },
        {
            title: "最新榜",
            value: "pianku:c1:a1:a1:a1"
        },
        {
            title: "院线大片",
            value: "pianku:c2:a1:a1:182"
        },
        {
            title: "独播影院",
            value: "pianku:c2:a1:a1:183"
        },
        {
            title: "免费榜",
            value: "pianku:c2:a1:b1:a1"
        },
        {
            title: "爱情榜",
            value: "pianku:c2:175:a1:a1"
        },
        {
            title: "喜剧榜",
            value: "pianku:c2:176:a1:a1"
        },
        {
            title: "剧情榜",
            value: "pianku:c2:3028:a1:a1"
        },
        {
            title: "科幻榜",
            value: "pianku:c2:178:a1:a1"
        },
        {
            title: "奇幻榜",
            value: "pianku:c2:3027:a1:a1"
        },
        {
            title: "青春榜",
            value: "pianku:c2:39:a1:a1"
        }
    ],
    cartoon: [
        {
            title: "热播榜",
            value: "pianku:c2:a1:a1:a1"
        },
        {
            title: "最新榜",
            value: "pianku:c1:a1:a1:a1"
        },
        {
            title: "TV 版",
            value: "pianku:c2:a1:a1:57"
        },
        {
            title: "剧场版",
            value: "pianku:c2:a1:a1:165"
        },
        {
            title: "恋爱榜",
            value: "pianku:c2:84:a1:a1"
        },
        {
            title: "冒险榜",
            value: "pianku:c2:87:a1:a1"
        },
        {
            title: "玄幻榜",
            value: "pianku:c2:3150:a1:a1"
        },
        {
            title: "搞笑榜",
            value: "pianku:c2:62:a1:a1"
        },
        {
            title: "魔法榜",
            value: "pianku:c2:64:a1:a1"
        },
        {
            title: "武侠榜",
            value: "pianku:c2:195:a1:a1"
        }
    ],
    doco: [
        {
            title: "热播榜",
            value: "pianku:c2:a1:a1:a1"
        },
        {
            title: "最新榜",
            value: "pianku:c1:a1:a1:a1"
        },
        {
            title: "文化榜",
            value: "pianku:c2:98:a1:a1"
        },
        {
            title: "历史榜",
            value: "pianku:c2:100:a1:a1"
        },
        {
            title: "生活榜",
            value: "pianku:c2:97:a1:a1"
        },
        {
            title: "励志榜",
            value: "pianku:c2:99:a1:a1"
        },
        {
            title: "乡村榜",
            value: "pianku:c2:3147:a1:a1"
        },
        {
            title: "职业榜",
            value: "pianku:c2:3148:a1:a1"
        }
    ],
    child: [
        {
            title: "热播榜",
            value: "pianku:c2:a1:a1:a1"
        },
        {
            title: "最新榜",
            value: "pianku:c1:a1:a1:a1"
        },
        {
            title: "冒险榜",
            value: "pianku:c2:87:a1:a1"
        },
        {
            title: "益智榜",
            value: "pianku:c2:83:a1:a1"
        },
        {
            title: "魔法榜",
            value: "pianku:c2:3103:a1:a1"
        },
        {
            title: "机甲榜",
            value: "pianku:c2:3104:a1:a1"
        },
        {
            title: "儿歌榜",
            value: "pianku:c2:184:a1:a1"
        },
        {
            title: "经典榜",
            value: "pianku:c2:95:a1:a1"
        }
    ]
};
function dk(e) {
    let t = null == e ? void 0 : e.trim();
    if (t) return t.startsWith("//") ? `https:${t}` : t.startsWith("http://") ? `https://${t.slice(7)}` : t;
}
let dV = /(?:花絮|特辑|专访|预告|官宣|杀青|片花|看点|抢先看)/;
class dZ {
    fetchDynamicShelf(e, t, n, r) {
        return dg(function*() {
            var i, a, o;
            if (r > 1) return [];
            let l = (null != (i = null == (o = (yield this.fetch.get(`https://dc.bz.mgtv.com/dynamic/v1/channel/index/e9255ee8-25e8-4908-8db7-d308581b4c34/9.1.4/10_15/10000000/space/0/4/${e}`, {
                params: {
                    osType: "mac",
                    seqId: "e9255ee8-25e8-4908-8db7-d308581b4c34",
                    device: "pc",
                    playList: "",
                    cxid: "8kpqp21m4cm"
                },
                schema: dm,
                successStatus: [
                    200
                ],
                cache: {
                    cacheKey: `charts:mgtv:dc:${e}`,
                    ttl: 300000
                }
            })).data) ? void 0 : o.data) ? i : []).find((e)=>e.moduleTitle.trim() === t), s = (null != (a = null == l ? void 0 : l.DSLList) ? a : []).flatMap((e)=>{
                var t, n;
                return null != (t = null == (n = e.data) ? void 0 : n.items) ? t : [];
            }), u = new Set(), c = [];
            for (let e of s){
                let t = function(e, t, n) {
                    let r = e.jumpId.trim(), i = e.name.trim();
                    if (!/^\d+$/.test(r) || !i || dV.test(i)) return null;
                    let a = e.subName.trim() || void 0, o = dk(e.imageV || e.imageNew), l = dk(e.imageH);
                    return dy(dv(dy(dv(dy({
                        platform: "mgtv",
                        nativeId: r,
                        title: i
                    }, a ? {
                        subtitle: a
                    } : {}), {
                        mediaType: n.mediaType
                    }), n.allowMovieFallback ? {
                        allowMovieFallback: !0
                    } : {}), {
                        rank: t
                    }), o ? {
                        posterUrl: o
                    } : {}, l ? {
                        backdropUrl: l
                    } : {});
                }(e, c.length + 1, n);
                !t || u.has(t.nativeId) || (u.add(t.nativeId), c.push(t));
            }
            return c;
        }).call(this);
    }
    fetchChart(e, t, n) {
        return dg(function*() {
            var r, i, a, o, l;
            let s, u, c = d_(e), d = (o = c.key, s = dN[o], u = String(null != t ? t : "").trim(), null != (l = s.find((e)=>e.value === u)) ? l : s[0]).value.split(":");
            if ("dc" === d[0] && d[1] && d[2]) return this.fetchDynamicShelf(d[1], d.slice(2).join(":"), c, n);
            let p = d[1] || "c2", f = d[2] || "a1", m = d[3] || "a1", h = d[4] || "a1", g = null != (r = null == (a = (yield this.fetch.get("https://pianku.api.mgtv.com/rider/list/pcweb/v3", {
                params: dv(dy({
                    allowedRC: "1",
                    platform: "pcweb",
                    channelId: c.channelId,
                    pn: String(n),
                    pc: String(20),
                    hudong: "1",
                    _support: "10000000",
                    kind: f,
                    area: "a1",
                    year: "all",
                    chargeInfo: m
                }, "a1" !== h ? {
                    edition: h
                } : {}), {
                    sort: p
                }),
                schema: dc,
                successStatus: [
                    200
                ],
                cache: {
                    cacheKey: `charts:mgtv:pianku:${c.channelId}:${p}:${f}:${m}:${h}:${n}`,
                    ttl: 300000
                }
            })).data) || null == (i = a.data) ? void 0 : i.hitDocs) ? r : [], b = [];
            for(let e = 0; e < g.length; e += 1){
                let t = (n - 1) * 20 + e + 1, r = function(e, t, n) {
                    let r = e.clipId.trim(), i = e.title.trim();
                    if (!r || !i) return null;
                    let a = e.kind.map((e)=>e.trim()).filter((e)=>e && "芒果出品" !== e).slice(0, 3), o = a.length ? a.join(" / ") : void 0, l = /^\d{4}$/.test(e.year.trim()) ? e.year.trim() : void 0, s = e.story.trim() || void 0, u = function(e) {
                        let t = String(null != e ? e : "").trim();
                        if (t) {
                            if (/[,，]/.test(t)) {
                                let e = t.split(/[,，]/).map((e)=>e.trim()).filter(Boolean).slice(0, 3);
                                return e.length ? e.join(" · ") : void 0;
                            }
                            return t;
                        }
                    }(e.subtitle) || s || o || void 0, c = dk(e.img || e.imgV), d = dk(e.imgUrlH);
                    return dy(dv(dy(dv(dy({
                        platform: "mgtv",
                        nativeId: r,
                        title: i
                    }, u ? {
                        subtitle: u
                    } : {}, s ? {
                        description: s
                    } : {}), {
                        mediaType: n.mediaType
                    }), n.allowMovieFallback ? {
                        allowMovieFallback: !0
                    } : {}), {
                        rank: t
                    }), c ? {
                        posterUrl: c
                    } : {}, d ? {
                        backdropUrl: d
                    } : {}, l ? {
                        releaseDate: l
                    } : {}, o ? {
                        genreTitle: o
                    } : {});
                }(g[e], t, c);
                r && b.push(r);
            }
            return b;
        }).call(this);
    }
    constructor(){
        db(this, "fetch", new tB({
            headers: dE
        }));
    }
}
function dR(e, t, n, r, i, a, o) {
    try {
        var l = e[a](o), s = l.value;
    } catch (e) {
        n(e);
        return;
    }
    l.done ? t(s) : Promise.resolve(s).then(r, i);
}
let dT = dA.map((e)=>({
        title: e.title,
        value: e.key
    }));
function dw(e) {
    let t = [];
    for(let n = 0; n < e.length; n++){
        let r = e[n];
        r && t.push(r);
    }
    return t;
}
let dO = aE({
    page_strategy_id: i$().optional().default(""),
    page_module_id: i$().optional().default(""),
    module_strategy_id: ak(i$(), ah()).optional().default({}),
    sub_module_id: i$().optional().default(""),
    flip_params: ak(i$(), i$()).optional().default({}),
    relace_children_key: ay(i$()).optional().default([])
}), dF = aE({
    tab_name: i$(),
    tab_type: i$(),
    tab_mvl_sub_mod_id: i$().optional(),
    tab_vl_data_src: i$().optional(),
    rank_channel_id: i$().optional(),
    rank_name: i$().optional(),
    rank_page_size: i$().optional(),
    is_recommend_type: i$().optional()
}).passthrough(), dW = aE({
    cid: i$().optional(),
    item_id: i$().optional(),
    title: i$().optional(),
    mz_title: i$().optional(),
    priority_title: i$().optional(),
    sub_title: i$().optional(),
    mz_sub_title: i$().optional(),
    rec_subtitle: i$().optional(),
    rec_normal_reason: i$().optional(),
    image_url: i$().optional(),
    ready_image_url: i$().optional(),
    image_url_vertical: i$().optional(),
    rank_num: i$().optional(),
    publish_date: i$().optional(),
    type: i$().optional(),
    media_firstid: i$().optional(),
    main_genre: i$().optional(),
    topic_label: i$().optional()
}).passthrough(), dC = aE({
    id: i$().optional(),
    type: i$().optional(),
    params: ak(i$(), i$()).optional().default({}),
    flip_infos: ak(i$(), dO).optional(),
    children_list: ak(i$(), aE({
        cards: ay(aE({
            params: ah().transform((e)=>{
                var t;
                return null != (t = dW.safeParse(e).data) ? t : null;
            })
        }).transform((e)=>e.params)).transform((e)=>dw(e)).optional().default([])
    })).optional()
}), dU = aE({
    ret: au().optional(),
    data: aE({
        CardList: ay(dC).optional().default([])
    }).optional()
}).transform((e)=>{
    var t, n, r;
    for (let i of null != (t = null == (n = e.data) ? void 0 : n.CardList) ? t : []){
        let e = i.params.multi_tab, t = null == (r = i.flip_infos) ? void 0 : r.change;
        if (!e || !t) continue;
        let n = tY(e);
        if (!Array.isArray(n)) continue;
        let a = dw(n.map((e)=>{
            var t;
            return null != (t = dF.safeParse(e).data) ? t : null;
        }));
        if (a.length) return {
            flipInfo: t,
            tabs: a
        };
    }
    return null;
}), dX = aE({
    ret: au().optional(),
    data: aE({
        card: dC.optional()
    }).optional()
}).transform((e)=>{
    var t, n, r, i, a, o, l, s;
    return {
        items: null != (t = null == (a = e.data) || null == (i = a.card) || null == (r = i.children_list) || null == (n = r.list) ? void 0 : n.cards) ? t : [],
        nextFlipInfo: null == (s = e.data) || null == (l = s.card) || null == (o = l.flip_infos) ? void 0 : o.change
    };
}), dB = aE({
    Query: i$().optional().default(""),
    ID: i$().optional().default(""),
    SecondTitle: i$().optional().default(""),
    HzImgURL: i$().optional().default(""),
    VideoType: cp().optional().default(""),
    HotLevel: au().optional()
}), dY = aE({
    data: aE({
        ErrCode: au().optional(),
        Results: ay(aE({
            ChannelID: cp().optional(),
            ChannelName: i$().optional(),
            Result: aE({
                TotalNum: au().optional(),
                ListInfo: ay(dB).optional().default([])
            }).optional()
        })).optional().default([])
    }).optional()
}).transform((e)=>{
    var t, n, r, i, a;
    return null != (t = null == (a = e.data) || null == (i = a.Results) || null == (r = i[0]) || null == (n = r.Result) ? void 0 : n.ListInfo) ? t : [];
});
function dG(e, t, n, r, i, a, o) {
    try {
        var l = e[a](o), s = l.value;
    } catch (e) {
        n(e);
        return;
    }
    l.done ? t(s) : Promise.resolve(s).then(r, i);
}
function dx(e) {
    return function() {
        var t = this, n = arguments;
        return new Promise(function(r, i) {
            var a = e.apply(t, n);
            function o(e) {
                dG(a, r, i, o, l, "next", e);
            }
            function l(e) {
                dG(a, r, i, o, l, "throw", e);
            }
            o(void 0);
        });
    };
}
function dz(e, t, n) {
    return t in e ? Object.defineProperty(e, t, {
        value: n,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = n, e;
}
function dD(e) {
    for(var t = 1; t < arguments.length; t++){
        var n = null != arguments[t] ? arguments[t] : {}, r = Object.keys(n);
        "function" == typeof Object.getOwnPropertySymbols && (r = r.concat(Object.getOwnPropertySymbols(n).filter(function(e) {
            return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }))), r.forEach(function(t) {
            dz(e, t, n[t]);
        });
    }
    return e;
}
function dL(e, t) {
    return t = null != t ? t : {}, Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : (function(e) {
        var t = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
            var n = Object.getOwnPropertySymbols(e);
            t.push.apply(t, n);
        }
        return t;
    })(Object(t)).forEach(function(n) {
        Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
    }), e;
}
let dP = "https://pbaccess.video.qq.com/trpc.vector_layout.page_view.PageService/getCard?video_appid=3000010&vversion_platform=2", dJ = {
    Accept: "application/json, text/plain, */*",
    "Accept-Language": "zh-CN,zh;q=0.9",
    Origin: "https://v.qq.com",
    Referer: "https://v.qq.com/",
    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36"
}, d$ = "100113", dK = [
    {
        key: "all",
        title: "全站",
        refererPath: "/ranks/pages/index.html?t=hotsearch"
    },
    {
        key: "tv",
        title: "电视剧",
        pageId: "100113",
        refererPath: "/channel/tv",
        mediaType: "tv"
    },
    {
        key: "movie",
        title: "电影",
        pageId: "100173",
        refererPath: "/channel/movie",
        mediaType: "movie"
    },
    {
        key: "variety",
        title: "综艺",
        pageId: "100109",
        refererPath: "/channel/variety",
        mediaType: "tv"
    },
    {
        key: "cartoon",
        title: "动漫",
        pageId: "100119",
        refererPath: "/channel/cartoon",
        mediaType: "tv"
    },
    {
        key: "doco",
        title: "纪录片",
        pageId: "100105",
        refererPath: "/channel/doco",
        mediaType: "tv",
        allowMovieFallback: !0
    },
    {
        key: "child",
        title: "少儿",
        pageId: "100150",
        refererPath: "/channel/child",
        mediaType: "tv"
    }
], dj = dK[1], dM = new Map(dK.map((e)=>[
        e.key,
        e
    ]));
function dQ(e) {
    var t;
    let n = String(null != e ? e : "").trim();
    return null != (t = dM.get(n)) ? t : dj;
}
let dH = {
    all: [
        {
            title: "热搜总榜",
            value: "hotsearch:0"
        }
    ],
    tv: [
        {
            title: "热播榜",
            value: "hot_rank:HotPlay"
        },
        {
            title: "飙升榜",
            value: "hot_rank:Soar"
        },
        {
            title: "热搜榜",
            value: "hot_rank:HotSearch"
        },
        {
            title: "N 刷榜",
            value: "hot_rank:WatchNtimes"
        },
        {
            title: "女频榜",
            value: "hot_rank:FemaleLike"
        },
        {
            title: "男频榜",
            value: "hot_rank:MaleLike"
        },
        {
            title: "即将上线",
            value: "tab:coming_soon"
        }
    ],
    movie: [
        {
            title: "热播榜",
            value: "hot_rank:HotPlay"
        },
        {
            title: "热搜榜",
            value: "hotsearch:1"
        },
        {
            title: "最新",
            value: "tab:new_film"
        },
        {
            title: "高分",
            value: "tab:high_score"
        },
        {
            title: "免费",
            value: "tab:free_film"
        },
        {
            title: "即将上线",
            value: "tab:coming_soon"
        }
    ],
    variety: [
        {
            title: "热播榜",
            value: "hot_rank:HotPlay"
        },
        {
            title: "飙升榜",
            value: "hot_rank:Soar"
        },
        {
            title: "热搜榜",
            value: "hot_rank:HotSearch"
        },
        {
            title: "游戏综艺榜",
            value: "hot_rank:Game"
        },
        {
            title: "情感综艺榜",
            value: "hot_rank:Emotion"
        },
        {
            title: "音乐舞台榜",
            value: "hot_rank:Music"
        },
        {
            title: "喜剧综艺榜",
            value: "hot_rank:Comedy"
        },
        {
            title: "脱口秀综艺榜",
            value: "hot_rank:Talkshow"
        },
        {
            title: "即将上线",
            value: "tab:coming_soon"
        }
    ],
    cartoon: [
        {
            title: "热播榜",
            value: "hot_rank:HotPlay"
        },
        {
            title: "热搜榜",
            value: "hotsearch:3"
        },
        {
            title: "即将上线",
            value: "tab:coming_soon"
        }
    ],
    doco: [
        {
            title: "热播榜",
            value: "hot_rank:HotPlay"
        },
        {
            title: "热搜榜",
            value: "hotsearch:9"
        },
        {
            title: "近期上新",
            value: "tab:recent"
        },
        {
            title: "豆瓣高分",
            value: "rec:豆瓣高分"
        },
        {
            title: "腾讯出品",
            value: "rec:腾讯出品"
        },
        {
            title: "央视",
            value: "rec:央视"
        },
        {
            title: "BBC",
            value: "rec:BBC"
        },
        {
            title: "国家地理",
            value: "rec:国家地理"
        }
    ],
    child: [
        {
            title: "热播榜",
            value: "hot_rank:HotPlay"
        },
        {
            title: "热搜榜",
            value: "hotsearch:106"
        }
    ]
};
function dq(e) {
    switch(e){
        case "1":
            return {
                mediaType: "movie"
            };
        case "2":
        case "3":
        case "10":
        case "106":
            return {
                mediaType: "tv"
            };
        case "9":
            return {
                mediaType: "tv",
                allowMovieFallback: !0
            };
        default:
            return {};
    }
}
function d0(e) {
    let t = null == e ? void 0 : e.trim();
    if (t) return t.startsWith("//") ? `https:${t}` : t;
}
function d1(e, t) {
    var n, r, i, a;
    let o = (e.cid || e.item_id || "").trim(), l = (e.mz_title || e.title || e.priority_title || "").trim();
    if (!o || !l) return null;
    let s = dq(e.type || e.media_firstid), u = null != (n = t.mediaType) ? n : s.mediaType, c = null != (r = t.allowMovieFallback) ? r : s.allowMovieFallback, d = e.rank_num ? Number(e.rank_num) : 0 / 0, p = (e.mz_sub_title || e.sub_title || e.rec_subtitle || "").trim() || void 0, f = (e.rec_normal_reason || e.rec_subtitle || "").trim() || void 0, m = (null == (i = e.main_genre) ? void 0 : i.trim()) || (e.topic_label ? e.topic_label.split("|").map((e)=>e.trim()).filter(Boolean).slice(0, 3).join(" / ") : void 0);
    return dD({
        platform: "tencent",
        nativeId: o,
        title: l
    }, p ? {
        subtitle: p
    } : {}, f ? {
        description: f
    } : {}, u ? {
        mediaType: u
    } : {}, c ? {
        allowMovieFallback: c
    } : {}, Number.isSafeInteger(d) && d > 0 ? {
        rank: d
    } : {}, d0(e.image_url_vertical) ? {
        posterUrl: d0(e.image_url_vertical)
    } : {}, d0(e.ready_image_url || e.image_url) ? {
        backdropUrl: d0(e.ready_image_url || e.image_url)
    } : {}, (null == (a = e.publish_date) ? void 0 : a.trim()) ? {
        releaseDate: e.publish_date.trim()
    } : {}, m ? {
        genreTitle: m
    } : {});
}
function d2(e) {
    return dL(dD({}, e), {
        module_strategy_id: dD({}, e.module_strategy_id),
        flip_params: dD({}, e.flip_params),
        relace_children_key: [
            ...e.relace_children_key
        ]
    });
}
class d3 {
    getShelfMeta(e) {
        return dx(function*() {
            let t = `charts:tencent:shelf:${e}`, n = yield aJ.getJson(t);
            if (n) return n;
            let r = yield this.fetch.post("https://pbaccess.video.qq.com/trpc.vector_layout.page_view.PageService/getPage?video_appid=3000010&vversion_platform=2", {
                page_params: {
                    page_type: "channel",
                    page_id: e,
                    scene: "channel",
                    new_mark_label_enabled: "1"
                },
                page_bypass_params: {
                    params: {
                        platform_id: "2",
                        caller_id: "3000010",
                        data_mode: "default",
                        user_mode: "default",
                        specified_strategy: "",
                        page_type: "channel",
                        page_id: e,
                        scene: "channel",
                        new_mark_label_enabled: "1"
                    },
                    scene: "channel",
                    app_version: "",
                    abtest_bypass_id: ""
                },
                page_context: null
            }, {
                headers: {
                    "Content-Type": "application/json"
                },
                schema: dU,
                successStatus: [
                    200
                ]
            });
            if (!r.data) throw Error(`未获取到腾讯视频频道 ${e} 的榜单配置`);
            return aJ.setJson(t, r.data, {
                ttl: 7200000
            }), r.data;
        }).call(this);
    }
    fetchHotSearch(e, t, n) {
        return dx(function*() {
            var r;
            let i = t - 1, a = null != (r = (yield this.fetch.get("https://pbaccess.video.qq.com/trpc.tencentvideohotlistdata.hotlistdata.DoSearchHotListHttp/getSearchHotListHttp", {
                params: {
                    ChannelID: e,
                    PageSize: 20,
                    PageNum: i,
                    SceneID: 2
                },
                headers: {
                    Referer: `https://v.qq.com${n.refererPath}`
                },
                schema: dY,
                successStatus: [
                    200
                ],
                cache: {
                    cacheKey: `charts:tencent:hotsearch:${e}:${t}`,
                    ttl: 300000
                }
            })).data) ? r : [], o = [];
            for(let e = 0; e < a.length; e += 1){
                let t = function(e, t, n) {
                    var r, i;
                    let a = e.ID.trim(), o = e.Query.trim();
                    if (!a || !o) return null;
                    let l = dq(e.VideoType), s = null != (r = n.mediaType) ? r : l.mediaType, u = null != (i = n.allowMovieFallback) ? i : l.allowMovieFallback, c = e.SecondTitle.trim() || void 0, d = d0(e.HzImgURL);
                    return dD(dL(dD({
                        platform: "tencent",
                        nativeId: a,
                        title: o
                    }, c ? {
                        subtitle: c
                    } : {}, s ? {
                        mediaType: s
                    } : {}, u ? {
                        allowMovieFallback: u
                    } : {}), {
                        rank: t
                    }), d ? {
                        backdropUrl: d
                    } : {});
                }(a[e], 20 * i + e + 1, n);
                t && o.push(t);
            }
            return o;
        }).call(this);
    }
    fetchHotRank(e, t, n, r) {
        return dx(function*() {
            var i, a, o, l;
            let s = e.pageId;
            if (!s) throw Error(`频道 ${e.title} 不支持 hot_rank 榜单`);
            let u = yield this.getShelfMeta(s), c = null != (i = u.tabs.find((e)=>"hot_rank" === e.tab_type && e.rank_name === t)) ? i : u.tabs.find((e)=>"hot_rank" === e.tab_type);
            if (c || s === d$ || (c = (u = yield this.getShelfMeta(d$)).tabs.find((e)=>"hot_rank" === e.tab_type)), !c) throw Error(`未找到腾讯视频 ${e.title} 的榜单模板`);
            let d = r - 1, p = d2(u.flipInfo);
            p.flip_params.source_key = s, p.flip_params.page_num = String(d), d > 0 && (p.sub_module_id = "", p.flip_params.flip_context = `page_num=${d}&offset=${12 * d}`);
            let f = dL(dD(dL(dD({
                rank_channel_id: s,
                rank_name: t,
                rank_page_size: String(12)
            }, c.tab_mvl_sub_mod_id ? {
                tab_mvl_sub_mod_id: c.tab_mvl_sub_mod_id
            } : {}), {
                tab_name: n,
                tab_type: "hot_rank"
            }), c.tab_vl_data_src ? {
                tab_vl_data_src: c.tab_vl_data_src
            } : {}), {
                page_id: "scms_shake",
                page_type: "scms_shake",
                source_key: "",
                tag_id: "",
                tag_type: "",
                new_mark_label_enabled: "1"
            }), m = null != (a = null == (o = (yield this.fetch.post(dP, {
                page_params: f,
                page_context: 0 === d ? {
                    page_index: "1"
                } : {},
                flip_info: p
            }, {
                headers: {
                    "Content-Type": "application/json",
                    Referer: `https://v.qq.com${e.refererPath}`
                },
                schema: dX,
                successStatus: [
                    200
                ],
                cache: {
                    cacheKey: `charts:tencent:hot_rank:${s}:${t}:${r}`,
                    ttl: 300000
                }
            })).data) ? void 0 : o.items) ? a : [];
            return !m.length || r > 1 && (null == (l = m[0]) ? void 0 : l.rank_num) === "1" ? [] : m.map((t)=>d1(t, e)).filter((e)=>null !== e);
        }).call(this);
    }
    fetchShelfTab(e, t, n, r) {
        return dx(function*() {
            var i, a;
            let o = e.pageId;
            if (!o) return [];
            let l = yield this.getShelfMeta(o), s = l.tabs.find(t);
            if (!s) return this.logger.warn(`频道 ${e.title} 未找到目标 Tab`, n), [];
            let u = "coming_soon" === s.tab_type;
            if (!u && r > 1) return [];
            let c = r - 1, d = d2(l.flipInfo);
            d.flip_params.page_num = String(c), u && c > 0 && (d.sub_module_id = "", d.flip_params.flip_context = `offset=${36 * c}`);
            let p = dL(dD({}, Object.fromEntries(Object.entries(s).filter((e)=>"string" == typeof e[1]))), {
                page_id: "scms_shake",
                page_type: "scms_shake",
                source_key: "",
                tag_id: "",
                tag_type: "",
                new_mark_label_enabled: "1"
            });
            return (null != (i = null == (a = (yield this.fetch.post(dP, {
                page_params: p,
                page_context: 0 === c ? {
                    page_index: "1"
                } : {},
                flip_info: d
            }, {
                headers: {
                    "Content-Type": "application/json",
                    Referer: `https://v.qq.com${e.refererPath}`
                },
                schema: dX,
                successStatus: [
                    200
                ],
                cache: {
                    cacheKey: `charts:tencent:tab:${o}:${n}:${r}`,
                    ttl: 300000
                }
            })).data) ? void 0 : a.items) ? i : []).map((t)=>d1(t, e)).filter((e)=>null !== e);
        }).call(this);
    }
    fetchChart(e, t, n) {
        return dx(function*() {
            var r, i;
            let a, o, l = dQ(e), s = (r = l.key, a = dH[r], o = String(null != t ? t : "").trim(), null != (i = a.find((e)=>e.value === o)) ? i : a[0]), [u, ...c] = s.value.split(":"), d = c.join(":");
            switch(u){
                case "hotsearch":
                    return this.fetchHotSearch(d, n, l);
                case "hot_rank":
                    return this.fetchHotRank(l, d, s.title, n);
                case "tab":
                    return this.fetchShelfTab(l, (e)=>e.tab_type === d, `tab:${d}`, n);
                case "rec":
                    return this.fetchShelfTab(l, (e)=>"rec" === e.tab_type && e.tab_name === d, `rec:${d}`, n);
                default:
                    throw Error(`不支持的腾讯视频榜单类型: ${s.value}`);
            }
        }).call(this);
    }
    constructor(){
        dz(this, "logger", new ci("腾讯视频")), dz(this, "fetch", new tB({
            headers: dJ
        }));
    }
}
function d9(e, t, n, r, i, a, o) {
    try {
        var l = e[a](o), s = l.value;
    } catch (e) {
        n(e);
        return;
    }
    l.done ? t(s) : Promise.resolve(s).then(r, i);
}
let d5 = dK.map((e)=>({
        title: e.title,
        value: e.key
    })), d4 = [
    7,
    12,
    17,
    22,
    7,
    12,
    17,
    22,
    7,
    12,
    17,
    22,
    7,
    12,
    17,
    22,
    5,
    9,
    14,
    20,
    5,
    9,
    14,
    20,
    5,
    9,
    14,
    20,
    5,
    9,
    14,
    20,
    4,
    11,
    16,
    23,
    4,
    11,
    16,
    23,
    4,
    11,
    16,
    23,
    4,
    11,
    16,
    23,
    6,
    10,
    15,
    21,
    6,
    10,
    15,
    21,
    6,
    10,
    15,
    21,
    6,
    10,
    15,
    21
], d6 = Array.from({
    length: 64
}, (e, t)=>Math.floor(0x100000000 * Math.abs(Math.sin(t + 1))) >>> 0);
function d8(e) {
    let t = "";
    for(let n = 0; n < 4; n += 1)t += (e >>> 8 * n & 0xff).toString(16).padStart(2, "0");
    return t;
}
let d7 = aA({
    uiType: au().optional(),
    text: aA({
        title: i$().optional()
    }).optional()
}), pe = aA({
    title: i$().optional().default(""),
    subtitle: i$().optional().default(""),
    desc: i$().optional().default(""),
    summary: i$().optional().default(""),
    img: i$().optional().default(""),
    hImg: i$().optional().default(""),
    tags: ay(d7).optional().default([]),
    trackShow: aA({
        id: i$().optional()
    }).optional(),
    action: aA({
        type: i$().optional(),
        value: i$().optional()
    }).optional(),
    topLeftMark: aA({
        text: aA({
            title: i$().optional()
        }).optional()
    }).optional()
}), pt = aA({
    id: aI([
        au(),
        i$()
    ]).optional(),
    level: au().optional(),
    data: pe.optional()
}), pn = aA({
    subIndex: au().optional(),
    level: au().optional(),
    index: au().optional(),
    pageId: au().optional(),
    id: au().optional(),
    scene: i$().optional(),
    spmA: i$().optional(),
    spmB: i$().optional(),
    spmC: i$().optional(),
    pageName: i$().optional()
}), pr = aA({
    more: af().optional(),
    typeName: i$().optional(),
    data: aA({
        session: pn.optional()
    }).optional(),
    nodes: ay(pt).optional().default([])
}), pi = aA({
    more: af().optional(),
    data: aA({
        session: pn.optional()
    }).optional(),
    nodes: ay(ah()).optional().default([])
}), pa = aA({
    ret: ay(i$()).optional().default([]),
    data: aA({
        2019041100: aA({
            data: pi.optional()
        }).optional()
    }).optional()
});
function po(e, t, n, r, i, a, o) {
    try {
        var l = e[a](o), s = l.value;
    } catch (e) {
        n(e);
        return;
    }
    l.done ? t(s) : Promise.resolve(s).then(r, i);
}
function pl(e) {
    return function() {
        var t = this, n = arguments;
        return new Promise(function(r, i) {
            var a = e.apply(t, n);
            function o(e) {
                po(a, r, i, o, l, "next", e);
            }
            function l(e) {
                po(a, r, i, o, l, "throw", e);
            }
            o(void 0);
        });
    };
}
function ps(e, t, n) {
    return t in e ? Object.defineProperty(e, t, {
        value: n,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = n, e;
}
function pu(e) {
    for(var t = 1; t < arguments.length; t++){
        var n = null != arguments[t] ? arguments[t] : {}, r = Object.keys(n);
        "function" == typeof Object.getOwnPropertySymbols && (r = r.concat(Object.getOwnPropertySymbols(n).filter(function(e) {
            return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }))), r.forEach(function(t) {
            ps(e, t, n[t]);
        });
    }
    return e;
}
let pc = "24679788", pd = "charts:youku:mtop-cookie:v1", pp = {
    Accept: "application/json",
    "Accept-Language": "zh-CN,zh;q=0.9",
    Origin: "https://www.youku.com",
    Referer: "https://www.youku.com/",
    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36"
}, pf = JSON.stringify({
    device: "pcweb",
    os: "pcweb",
    ver: "1.0.0.0",
    guid: "1590141704165YXe",
    appPackageKey: "com.youku.pcweb",
    appkey: pc
}), pm = [
    {
        key: "all",
        title: "全站"
    },
    {
        key: "tv",
        title: "电视剧",
        mediaType: "tv"
    },
    {
        key: "movie",
        title: "电影",
        mediaType: "movie"
    },
    {
        key: "variety",
        title: "综艺",
        mediaType: "tv"
    },
    {
        key: "cartoon",
        title: "动漫",
        mediaType: "tv"
    },
    {
        key: "doco",
        title: "纪录片",
        mediaType: "tv",
        allowMovieFallback: !0
    },
    {
        key: "child",
        title: "少儿",
        mediaType: "tv"
    }
], ph = pm[1], pg = new Map(pm.map((e)=>[
        e.key,
        e
    ]));
function pb(e) {
    var t;
    let n = String(null != e ? e : "").trim();
    return null != (t = pg.get(n)) ? t : ph;
}
let py = {
    all: [
        {
            title: "热度榜",
            value: "6912"
        },
        {
            title: "热搜榜",
            value: "10469"
        }
    ],
    tv: [
        {
            title: "热度榜",
            value: "6906"
        },
        {
            title: "必看榜",
            value: "10390"
        },
        {
            title: "7日畅销榜",
            value: "10423"
        },
        {
            title: "年度畅销榜",
            value: "10422"
        },
        {
            title: "热搜榜",
            value: "10470"
        },
        {
            title: "预约榜",
            value: "9806"
        },
        {
            title: "独播榜",
            value: "6983"
        },
        {
            title: "弹幕榜",
            value: "9053"
        },
        {
            title: "古装榜",
            value: "6992"
        },
        {
            title: "甜宠榜",
            value: "792"
        }
    ],
    movie: [
        {
            title: "热度榜",
            value: "6905"
        },
        {
            title: "必看榜",
            value: "10389"
        },
        {
            title: "畅销榜",
            value: "10419"
        },
        {
            title: "热搜榜",
            value: "10472"
        }
    ],
    variety: [
        {
            title: "热度榜",
            value: "6929"
        },
        {
            title: "热搜榜",
            value: "10471"
        },
        {
            title: "预约榜",
            value: "10055"
        },
        {
            title: "弹幕榜",
            value: "9057"
        },
        {
            title: "真人秀榜",
            value: "350"
        },
        {
            title: "德云榜",
            value: "6933"
        },
        {
            title: "搞笑榜",
            value: "7637"
        },
        {
            title: "歌舞榜",
            value: "7636"
        },
        {
            title: "嗑糖榜",
            value: "7638"
        },
        {
            title: "旅行榜",
            value: "10379"
        }
    ],
    cartoon: [
        {
            title: "热度榜",
            value: "6938"
        },
        {
            title: "7日畅销榜",
            value: "10468"
        },
        {
            title: "年度畅销榜",
            value: "10460"
        },
        {
            title: "热搜榜",
            value: "10473"
        },
        {
            title: "新番榜",
            value: "6943"
        },
        {
            title: "国创榜",
            value: "6942"
        },
        {
            title: "男生榜",
            value: "6941"
        },
        {
            title: "热血榜",
            value: "375"
        }
    ],
    doco: [
        {
            title: "热度榜",
            value: "6899"
        },
        {
            title: "纪录片电影榜",
            value: "6920"
        }
    ],
    child: [
        {
            title: "热度榜",
            value: "6900"
        },
        {
            title: "必看榜",
            value: "10393"
        },
        {
            title: "热搜榜",
            value: "10474"
        }
    ]
};
function pv(e) {
    let t = null == e ? void 0 : e.trim();
    if (t) return t.startsWith("//") ? `https:${t}` : t.startsWith("http://") ? `https://${t.slice(7)}` : t;
}
class pE {
    loadCachedCookie() {
        return pl(function*() {
            if (this.fetch.getCookie("_m_h5_tk")) return;
            let e = yield aJ.getJson(pd);
            (null == e ? void 0 : e._m_h5_tk) && this.fetch.setCookie(pu({
                _m_h5_tk: e._m_h5_tk
            }, e._m_h5_tk_enc ? {
                _m_h5_tk_enc: e._m_h5_tk_enc
            } : {}));
        }).call(this);
    }
    persistCurrentCookie(e) {
        return pl(function*() {
            let t = function(e) {
                if (!e) return null;
                let t = e["set-cookie"] || e["Set-Cookie"] || "";
                if (!t) return null;
                let n = /(?:^|[,\s;])_m_h5_tk=([^;\s,]+)/.exec(t);
                if (!(null == n ? void 0 : n[1])) return null;
                let r = /(?:^|[,\s;])_m_h5_tk_enc=([^;\s,]+)/.exec(t);
                return pu({
                    _m_h5_tk: n[1]
                }, (null == r ? void 0 : r[1]) ? {
                    _m_h5_tk_enc: r[1]
                } : {});
            }(e);
            t && this.fetch.setCookie(pu({
                _m_h5_tk: t._m_h5_tk
            }, t._m_h5_tk_enc ? {
                _m_h5_tk_enc: t._m_h5_tk_enc
            } : {}));
            let n = this.fetch.getCookie("_m_h5_tk");
            if (!n) return !1;
            let r = this.fetch.getCookie("_m_h5_tk_enc");
            return yield aJ.setJson(pd, pu({
                _m_h5_tk: n
            }, r ? {
                _m_h5_tk_enc: r
            } : {}), {
                ttl: 1800
            }), !0;
        }).call(this);
    }
    executeGateway(e) {
        return pl(function*() {
            var t;
            yield this.loadCachedCookie();
            let n = ()=>pl(function*() {
                    var t, n, r, i, a;
                    let o = String(Date.now()), l = (a = (n = this.fetch.getCookie("_m_h5_tk")) && null != (r = null == (i = n.split("_")[0]) ? void 0 : i.trim()) ? r : "", function(e) {
                        let t = new TextEncoder().encode(e), n = 8 * t.length, r = ((t.length + 8 >> 6) + 1) * 64, i = new Uint8Array(r);
                        i.set(t), i[t.length] = 0x80;
                        let a = new DataView(i.buffer);
                        a.setUint32(r - 8, n >>> 0, !0), a.setUint32(r - 4, Math.floor(n / 0x100000000) >>> 0, !0);
                        let o = 0x67452301, l = 0xefcdab89, s = 0x98badcfe, u = 0x10325476, c = new Uint32Array(16);
                        for(let e = 0; e < r; e += 64){
                            for(let t = 0; t < 16; t += 1)c[t] = a.getUint32(e + 4 * t, !0);
                            let t = o, n = l, r = s, i = u;
                            for(let e = 0; e < 64; e += 1){
                                let a, o;
                                e < 16 ? (a = n & r | ~n & i, o = e) : e < 32 ? (a = i & n | ~i & r, o = (5 * e + 1) % 16) : e < 48 ? (a = n ^ r ^ i, o = (3 * e + 5) % 16) : (a = r ^ (n | ~i), o = 7 * e % 16);
                                let l = t + a + d6[e] + c[o] >>> 0, s = d4[e], u = (l << s | l >>> 32 - s) >>> 0;
                                t = i, i = r, r = n, n = n + u >>> 0;
                            }
                            o = o + t >>> 0, l = l + n >>> 0, s = s + r >>> 0, u = u + i >>> 0;
                        }
                        return `${d8(o)}${d8(l)}${d8(s)}${d8(u)}`;
                    }(`${a}&${o}&${pc}&${e}`)), s = yield this.fetch.get("https://acs.youku.com/h5/mtop.youku.columbus.gateway.new.execute/1.0/", {
                        params: {
                            jsv: "2.6.1",
                            appKey: pc,
                            t: o,
                            sign: l,
                            api: "mtop.youku.columbus.gateway.new.execute",
                            v: "1.0",
                            dataType: "json",
                            type: "originaljson",
                            data: e
                        },
                        schema: pa,
                        successStatus: [
                            200
                        ]
                    }), u = yield this.persistCurrentCookie(s.headers);
                    return {
                        data: null != (t = s.data) ? t : {
                            ret: []
                        },
                        updated: u
                    };
                }).call(this), r = yield n();
            return (null == (t = r.data.ret) ? void 0 : t.length) && t.some((e)=>e.includes("FAIL_SYS_TOKEN")) && r.updated ? (yield n()).data : r.data;
        }).call(this);
    }
    fetchChart(e, t, n) {
        return pl(function*() {
            var r, i, a, o, l, s;
            let u, c, d, p = pb(e), f = Number((l = p.key, c = py[l], d = String(null != t ? t : "").trim(), null != (s = c.find((e)=>e.value === d)) ? s : c[0]).value);
            if (!Number.isSafeInteger(f) || f <= 0) return [];
            let m = `charts:youku:billboard:${p.key}:${f}:${n}`, h = yield aJ.getJson(m);
            if (h) return h;
            if (n > 1) {
                let e = `charts:youku:session:${f}:${n}`, t = yield aJ.getJson(e);
                if (null == t ? void 0 : t.ended) return [];
                u = null != (o = null == t ? void 0 : t.session) ? o : {
                    subIndex: (n - 1) * 20,
                    level: 2,
                    index: 1,
                    pageId: 8721,
                    id: 298348,
                    scene: "search_component_paging",
                    spmA: "a2h8d",
                    spmB: "BANGDAN_BILLBOARD",
                    spmC: "drawer1",
                    pageName: "page_guidenode_BANGDAN_BILLBOARD"
                };
            }
            let g = {
                debug: 0,
                appPackageKey: "com.youku.pcweb",
                appPackageId: "com.youku.pcweb",
                reqSubNode: 1,
                gray: "0",
                pageNo: n,
                bizKey: "kuflix_node_page",
                showNodeList: 0,
                nodeKey: "BANGDAN_BILLBOARD",
                appKey: pc,
                ip: "127.0.0.1",
                bizContext: JSON.stringify({
                    clarity: "4",
                    billboardId: f
                })
            };
            u && (g.session = JSON.stringify(u));
            let b = JSON.stringify({
                ms_codes: "2019041100",
                params: JSON.stringify(g),
                system_info: pf
            }), y = function(e, t) {
                var n, r, i;
                let a = null == (i = e.data) || null == (r = i["2019041100"]) ? void 0 : r.data;
                if (!a) return null;
                if (t > 1) {
                    let e = pr.safeParse(a);
                    return e.success ? e.data : null;
                }
                let o = [
                    ...null != (n = a.nodes) ? n : []
                ];
                for(; o.length > 0;){
                    let e = o.shift();
                    if (e && "object" == typeof e) {
                        if ("KU_FLIX_V_GRID_BILLOARD_COMPONENT" === e.typeName) {
                            let t = pr.safeParse(e);
                            return t.success ? t.data : null;
                        }
                        if (Array.isArray(e.nodes)) for (let t of e.nodes)o.push(t);
                    }
                }
                return null;
            }((yield this.executeGateway(b)), n), v = null != (r = null == y ? void 0 : y.nodes) ? r : [], E = `charts:youku:session:${f}:${n + 1}`;
            (null == y ? void 0 : y.more) === !1 || 0 === v.length ? yield aJ.setJson(E, {
                ended: !0
            }, {
                ttl: 300000
            }) : (null == y || null == (a = y.data) ? void 0 : a.session) && (yield aJ.setJson(E, {
                ended: !1,
                session: y.data.session
            }, {
                ttl: 300000
            }));
            let A = n > 1 ? null != (i = null == u ? void 0 : u.subIndex) ? i : (n - 1) * 20 : 0, S = [];
            for(let e = 0; e < v.length; e += 1){
                let t = function(e, t, n) {
                    var r, i, a, o;
                    let l = e.data;
                    if (!l) return null;
                    let s = ((null == (r = l.action) ? void 0 : r.value) || (null == (i = l.trackShow) ? void 0 : i.id) || "").trim(), u = l.title.trim();
                    if (!s || !u) return null;
                    let { updateStatus: c, genreTitle: d } = function(e) {
                        let t, n, r;
                        for (let o of null != e ? e : []){
                            var i, a;
                            let e = null == (a = o.text) || null == (i = a.title) ? void 0 : i.trim();
                            e && (1 !== o.uiType || t ? 2 !== o.uiType || n ? 11 !== o.uiType && 12 !== o.uiType || r || (r = e) : n = e.split(/[·/]/).map((e)=>e.trim()).filter(Boolean).slice(0, 3).join(" / ") : t = e);
                        }
                        return pu({}, t ? {
                            updateStatus: t
                        } : {}, n ? {
                            genreTitle: n
                        } : {}, r ? {
                            badge: r
                        } : {});
                    }(l.tags), p = n.mediaType;
                    !p && c && /[集期话]/.test(c) && (p = "tv");
                    let f = l.desc.trim() || void 0, m = l.subtitle.trim() || f || d || void 0, h = pv(l.img), g = pv(l.hImg);
                    return pu((a = pu({
                        platform: "youku",
                        nativeId: s,
                        title: u
                    }, m ? {
                        subtitle: m
                    } : {}, f ? {
                        description: f
                    } : {}, p ? {
                        mediaType: p
                    } : {}, n.allowMovieFallback ? {
                        allowMovieFallback: !0
                    } : {}), o = o = {
                        rank: t
                    }, Object.getOwnPropertyDescriptors ? Object.defineProperties(a, Object.getOwnPropertyDescriptors(o)) : (function(e) {
                        var t = Object.keys(e);
                        if (Object.getOwnPropertySymbols) {
                            var n = Object.getOwnPropertySymbols(e);
                            t.push.apply(t, n);
                        }
                        return t;
                    })(Object(o)).forEach(function(e) {
                        Object.defineProperty(a, e, Object.getOwnPropertyDescriptor(o, e));
                    }), a), h ? {
                        posterUrl: h
                    } : {}, g ? {
                        backdropUrl: g
                    } : {}, d ? {
                        genreTitle: d
                    } : {});
                }(v[e], A + e + 1, p);
                t && S.push(t);
            }
            return (S.length > 0 || null !== y) && (yield aJ.setJson(m, S, {
                ttl: 300000
            })), S;
        }).call(this);
    }
    constructor(){
        ps(this, "fetch", new tB({
            headers: pp
        }));
    }
}
function pA(e, t, n, r, i, a, o) {
    try {
        var l = e[a](o), s = l.value;
    } catch (e) {
        n(e);
        return;
    }
    l.done ? t(s) : Promise.resolve(s).then(r, i);
}
let pS = pm.map((e)=>({
        title: e.title,
        value: e.key
    }));
function pI(e, t, n, r, i, a, o) {
    try {
        var l = e[a](o), s = l.value;
    } catch (e) {
        n(e);
        return;
    }
    l.done ? t(s) : Promise.resolve(s).then(r, i);
}
function p_(e) {
    return function() {
        var t = this, n = arguments;
        return new Promise(function(r, i) {
            var a = e.apply(t, n);
            function o(e) {
                pI(a, r, i, o, l, "next", e);
            }
            function l(e) {
                pI(a, r, i, o, l, "throw", e);
            }
            o(void 0);
        });
    };
}
function pN(e) {
    for(var t = 1; t < arguments.length; t++){
        var n = null != arguments[t] ? arguments[t] : {}, r = Object.keys(n);
        "function" == typeof Object.getOwnPropertySymbols && (r = r.concat(Object.getOwnPropertySymbols(n).filter(function(e) {
            return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }))), r.forEach(function(t) {
            var r;
            r = n[t], t in e ? Object.defineProperty(e, t, {
                value: r,
                enumerable: !0,
                configurable: !0,
                writable: !0
            }) : e[t] = r;
        });
    }
    return e;
}
function pk(e, t) {
    return t = null != t ? t : {}, Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : (function(e) {
        var t = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
            var n = Object.getOwnPropertySymbols(e);
            t.push.apply(t, n);
        }
        return t;
    })(Object(t)).forEach(function(n) {
        Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
    }), e;
}
let pV = [
    {
        key: "bilibili",
        title: "B站国创",
        weight: 0.25,
        fetch: ()=>new cq().fetchChart("guochuang", "rank:3", 1)
    },
    {
        key: "tencent",
        title: "腾讯热搜",
        weight: 0.25,
        fetch: ()=>new d3().fetchChart("cartoon", "hotsearch:3", 1)
    },
    {
        key: "iqiyi",
        title: "爱奇艺热播",
        weight: 0.2,
        fetch: ()=>new da().fetchChart("cartoon", "0", 1)
    },
    {
        key: "youku",
        title: "优酷国创",
        weight: 0.2,
        fetch: ()=>new pE().fetchChart("cartoon", "6942", 1)
    },
    {
        key: "mgtv",
        title: "芒果热播",
        weight: 0.1,
        fetch: ()=>new dZ().fetchChart("cartoon", "pianku:c2:a1:a1:a1", 1)
    }
];
function pZ(e, t, n, r, i, a, o) {
    try {
        var l = e[a](o), s = l.value;
    } catch (e) {
        n(e);
        return;
    }
    l.done ? t(s) : Promise.resolve(s).then(r, i);
}
function pR(e) {
    return function() {
        var t = this, n = arguments;
        return new Promise(function(r, i) {
            var a = e.apply(t, n);
            function o(e) {
                pZ(a, r, i, o, l, "next", e);
            }
            function l(e) {
                pZ(a, r, i, o, l, "throw", e);
            }
            o(void 0);
        });
    };
}
function pT(e, t) {
    return e.map((e)=>{
        var n, r, i, a;
        return {
            name: `chart_${e.value}`,
            title: "榜单",
            type: "enumeration",
            value: null != (n = null == (a = t[e.value]) || null == (i = a[0]) ? void 0 : i.value) ? n : "",
            belongTo: {
                paramName: "channel",
                value: [
                    e.value
                ]
            },
            enumOptions: [
                ...null != (r = t[e.value]) ? r : []
            ]
        };
    });
}
function pw(e) {
    var t, n, r;
    let i = String(null != (t = e.channel) ? t : "");
    return String(null != (n = null != (r = e[`chart_${i}`]) ? r : e.chart) ? n : "");
}
WidgetMetadata = {
    id: "baranwang.charts.universal",
    title: "通用榜单",
    description: "通用影视榜单插件，支持腾讯视频、爱奇艺、优酷视频、芒果 TV、哔哩哔哩等主流视频平台热门榜单",
    author: "Baran / 清水",
    version: "0.2.4",
    site: "https://github.com/2698228164/rex-modules",
    iconurl: "https://fastly.jsdelivr.net/gh/baranwang/rex-widget@main/apps/charts-universal/assets/icon.png",
    requiredVersion: "0.0.6",
    i18n: {
        "zh-Hant": {
            通用榜单: "通用排行榜",
            腾讯视频: "騰訊視頻",
            爱奇艺: "愛奇藝",
            优酷视频: "優酷視頻",
            "芒果 TV": "芒果 TV",
            哔哩哔哩: "嗶哩嗶哩",
            频道: "頻道",
            榜单: "排行榜",
            页码: "頁碼",
            语言: "語言",
            全站: "全站",
            电视剧: "電視劇",
            电影: "電影",
            综艺: "綜藝",
            动漫: "動漫",
            番剧: "番劇",
            国创: "國創",
            纪录片: "紀錄片",
            少儿: "少兒",
            "跳过未匹配 TMDB 的条目": "略過未匹配 TMDB 的項目",
            开启: "開啟",
            关闭: "關閉"
        },
        en: {
            通用榜单: "Universal Charts",
            腾讯视频: "Tencent Video",
            爱奇艺: "iQIYI",
            优酷视频: "Youku",
            "芒果 TV": "Mango TV",
            哔哩哔哩: "Bilibili",
            频道: "Channel",
            榜单: "Chart",
            页码: "Page",
            语言: "Language",
            全站: "All",
            电视剧: "TV Shows",
            电影: "Movies",
            综艺: "Variety",
            动漫: "Anime",
            番剧: "Anime",
            国创: "Donghua",
            纪录片: "Documentary",
            少儿: "Kids",
            "跳过未匹配 TMDB 的条目": "Skip unmatched TMDB items",
            开启: "On",
            关闭: "Off"
        }
    },
    globalParams: [
        {
            name: "language",
            title: "语言",
            type: "language"
        },
        {
            name: "global.tmdb.skipUnmatched",
            title: "跳过未匹配 TMDB 的条目",
            description: "开启后仅展示匹配到 TMDB 的影视条目；关闭后会以平台信息保留未匹配条目",
            value: "true",
            type: "enumeration",
            enumOptions: [
                {
                    title: "开启",
                    value: "true"
                },
                {
                    title: "关闭",
                    value: "false"
                }
            ]
        },
        {
            name: "global.mediaRef.apiKey",
            title: "MediaRef API Key",
            description: "留空使用内置 key；填写后改用自己的 key",
            value: "",
            type: "input"
        }
    ],
    modules: [
        {
            id: "tencent",
            title: "腾讯视频",
            subtitle: "热播榜、飙升榜、热搜榜与分类榜单",
            functionName: "loadTencentCharts",
            cacheDuration: 1800,
            params: [
                {
                    name: "channel",
                    title: "频道",
                    type: "enumeration",
                    value: "tv",
                    enumOptions: d5
                },
                ...pT(d5, dH),
                {
                    name: "page",
                    title: "页码",
                    type: "page",
                    value: "1"
                }
            ]
        },
        {
            id: "iqiyi",
            title: "爱奇艺",
            subtitle: "热播榜、飙升榜、必看榜、高分榜与题材榜",
            functionName: "loadIqiyiCharts",
            cacheDuration: 1800,
            params: [
                {
                    name: "channel",
                    title: "频道",
                    type: "enumeration",
                    value: "tv",
                    enumOptions: ds
                },
                ...pT(ds, dr),
                {
                    name: "page",
                    title: "页码",
                    type: "page",
                    value: "1"
                }
            ]
        },
        {
            id: "youku",
            title: "优酷视频",
            subtitle: "热度榜、必看榜、畅销榜、热搜榜与分类榜单",
            functionName: "loadYoukuCharts",
            cacheDuration: 1800,
            params: [
                {
                    name: "channel",
                    title: "频道",
                    type: "enumeration",
                    value: "tv",
                    enumOptions: pS
                },
                ...pT(pS, py),
                {
                    name: "page",
                    title: "页码",
                    type: "page",
                    value: "1"
                }
            ]
        },
        {
            id: "mgtv",
            title: "芒果 TV",
            subtitle: "热播榜、王牌节目、最新榜与题材榜单",
            functionName: "loadMgtvCharts",
            cacheDuration: 1800,
            params: [
                {
                    name: "channel",
                    title: "频道",
                    type: "enumeration",
                    value: "tv",
                    enumOptions: dT
                },
                ...pT(dT, dN),
                {
                    name: "page",
                    title: "页码",
                    type: "page",
                    value: "1"
                }
            ]
        },
        {
            id: "bilibili",
            title: "哔哩哔哩",
            subtitle: "番剧、国创、电影、剧集、纪录片与综艺热播/高分榜",
            functionName: "loadBilibiliCharts",
            cacheDuration: 1800,
            params: [
                {
                    name: "channel",
                    title: "频道",
                    type: "enumeration",
                    value: "bangumi",
                    enumOptions: c1
                },
                ...pT(c1, cK),
                {
                    name: "page",
                    title: "页码",
                    type: "page",
                    value: "1"
                }
            ]
        },
        {
            id: "anime-total",
            title: "动漫总榜",
            subtitle: "聚合 B站国创、腾讯、爱奇艺、优酷、芒果动漫榜的综合排行",
            functionName: "loadAnimeTotalCharts",
            cacheDuration: 1800,
            params: [
                {
                    name: "page",
                    title: "页码",
                    type: "page",
                    value: "1"
                }
            ]
        }
    ]
}, loadTencentChartOptions = (e)=>[
        ...dH[dQ(null == e ? void 0 : e.channel).key]
    ], loadTencentCharts = (e)=>pR(function*() {
        var t, n;
        let r = cO(e), i = cF(e.page);
        return t = {
            channel: e.channel,
            chart: pw(e),
            page: i
        }, (n = function*() {
            var e;
            let n = dQ(t.channel), i = new d3();
            return cT((yield i.fetchChart(n.key, null != (e = t.chart) ? e : "", t.page)), r);
        }, function() {
            var e = this, t = arguments;
            return new Promise(function(r, i) {
                var a = n.apply(e, t);
                function o(e) {
                    d9(a, r, i, o, l, "next", e);
                }
                function l(e) {
                    d9(a, r, i, o, l, "throw", e);
                }
                o(void 0);
            });
        })();
    })(), loadIqiyiChartOptions = (e)=>[
        ...dr[dn(null == e ? void 0 : e.channel).key]
    ], loadIqiyiCharts = (e)=>pR(function*() {
        var t, n;
        let r = cO(e), i = cF(e.page);
        return t = {
            channel: e.channel,
            chart: pw(e),
            page: i
        }, (n = function*() {
            var e;
            let n = dn(t.channel), i = new da();
            return cT((yield i.fetchChart(n.key, null != (e = t.chart) ? e : "", t.page)), r);
        }, function() {
            var e = this, t = arguments;
            return new Promise(function(r, i) {
                var a = n.apply(e, t);
                function o(e) {
                    dl(a, r, i, o, l, "next", e);
                }
                function l(e) {
                    dl(a, r, i, o, l, "throw", e);
                }
                o(void 0);
            });
        })();
    })(), loadYoukuChartOptions = (e)=>[
        ...py[pb(null == e ? void 0 : e.channel).key]
    ], loadYoukuCharts = (e)=>pR(function*() {
        var t, n;
        let r = cO(e), i = cF(e.page);
        return t = {
            channel: e.channel,
            chart: pw(e),
            page: i
        }, (n = function*() {
            var e;
            let n = pb(t.channel), i = new pE();
            return cT((yield i.fetchChart(n.key, null != (e = t.chart) ? e : "", t.page)), r);
        }, function() {
            var e = this, t = arguments;
            return new Promise(function(r, i) {
                var a = n.apply(e, t);
                function o(e) {
                    pA(a, r, i, o, l, "next", e);
                }
                function l(e) {
                    pA(a, r, i, o, l, "throw", e);
                }
                o(void 0);
            });
        })();
    })(), loadMgtvChartOptions = (e)=>[
        ...dN[d_(null == e ? void 0 : e.channel).key]
    ], loadMgtvCharts = (e)=>pR(function*() {
        var t, n;
        let r = cO(e), i = cF(e.page);
        return t = {
            channel: e.channel,
            chart: pw(e),
            page: i
        }, (n = function*() {
            var e;
            let n = d_(t.channel), i = new dZ();
            return cT((yield i.fetchChart(n.key, null != (e = t.chart) ? e : "", t.page)), r);
        }, function() {
            var e = this, t = arguments;
            return new Promise(function(r, i) {
                var a = n.apply(e, t);
                function o(e) {
                    dR(a, r, i, o, l, "next", e);
                }
                function l(e) {
                    dR(a, r, i, o, l, "throw", e);
                }
                o(void 0);
            });
        })();
    })(), loadBilibiliChartOptions = (e)=>[
        ...cK[c$(null == e ? void 0 : e.channel).key]
    ], loadBilibiliCharts = (e)=>pR(function*() {
        var t, n;
        let r = cO(e), i = cF(e.page);
        return t = {
            channel: e.channel,
            chart: pw(e),
            page: i
        }, (n = function*() {
            var e;
            let n = c$(t.channel), i = new cq();
            return cT((yield i.fetchChart(n.key, null != (e = t.chart) ? e : "", t.page)), r);
        }, function() {
            var e = this, t = arguments;
            return new Promise(function(r, i) {
                var a = n.apply(e, t);
                function o(e) {
                    c0(a, r, i, o, l, "next", e);
                }
                function l(e) {
                    c0(a, r, i, o, l, "throw", e);
                }
                o(void 0);
            });
        })();
    })(), loadAnimeTotalCharts = (e)=>pR(function*() {
        var t;
        let n = cO(e);
        return t = {
            page: cF(e.page)
        }, p_(function*() {
            let e = yield Promise.all(pV.map((e)=>p_(function*() {
                    try {
                        return {
                            title: e.title,
                            weight: e.weight,
                            list: yield e.fetch()
                        };
                    } catch (t) {
                        return {
                            title: e.title,
                            weight: e.weight,
                            list: []
                        };
                    }
                })()));
            if (e.every((e)=>0 === e.list.length)) throw Error("动漫总榜各来源均加载失败，请稍后重试");
            let r = function(e) {
                let t = new Map();
                for (let { title: n, weight: r, list: i } of e){
                    let e = i.length;
                    i.forEach((i, a)=>{
                        var o;
                        let l = null != (o = i.rank) ? o : a + 1, s = i.title.replace(/[\u200B-\u200D\uFEFF]/g, "").toLowerCase().replace(/[\s·•・:：,，.。!！?？'"“”‘’\-_~～()（）\[\]《》<>「」『』、;；\\\/×]/g, "");
                        if (!s) return;
                        let u = e ? (e + 1 - l) / e * 100 : 0, c = t.get(s);
                        c || (c = {
                            item: i,
                            score: 0,
                            ranks: [],
                            bestRank: l
                        }, t.set(s, c)), l < c.bestRank && (c.item = i, c.bestRank = l), !c.item.posterUrl && i.posterUrl && (c.item = pk(pN({}, c.item), {
                            posterUrl: i.posterUrl
                        })), c.ranks.push({
                            title: n,
                            rank: l
                        }), c.score += r * u;
                    });
                }
                return [
                    ...t.values()
                ].map((e)=>{
                    let { bestRank: t } = e, n = function(e, t) {
                        if (null == e) return {};
                        var n, r, i, a = {};
                        if ("u" > typeof Reflect && Reflect.ownKeys) {
                            for(n = Reflect.ownKeys(Object(e)), i = 0; i < n.length; i++)r = n[i], !(t.indexOf(r) >= 0) && Object.prototype.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
                            return a;
                        }
                        if (a = function(e, t) {
                            if (null == e) return {};
                            var n, r, i = {}, a = Object.getOwnPropertyNames(e);
                            for(r = 0; r < a.length; r++)n = a[r], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
                            return i;
                        }(e, t), Object.getOwnPropertySymbols) for(n = Object.getOwnPropertySymbols(e), i = 0; i < n.length; i++)r = n[i], !(t.indexOf(r) >= 0) && Object.prototype.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
                        return a;
                    }(e, [
                        "bestRank"
                    ]);
                    return pk(pN({}, n), {
                        score: Math.round(10 * n.score) / 10
                    });
                }).sort((e, t)=>t.score - e.score || t.ranks.length - e.ranks.length || e.item.title.localeCompare(t.item.title, "zh"));
            }(e), i = Math.max(1, t.page);
            return cT(r.slice((i - 1) * 20, 20 * i).map((e, t)=>{
                let n = e.ranks.map((e)=>`${e.title}第${e.rank}`).join("、");
                return pk(pN({}, e.item), {
                    rank: (i - 1) * 20 + t + 1,
                    subtitle: `综合分 ${e.score} · ${n}`,
                    description: `动漫总榜综合分 ${e.score}（排名分加权：B站国创 25%、腾讯热搜 25%、爱奇艺热播 20%、优酷国创 20%、芒果热播 10%）\n${n}`
                });
            }), pk(pN({}, n), {
                skipUnmatched: !1
            }));
        })();
    })(), loadDetail = (e)=>pR(function*() {
        let t = yield ck(function*() {
            let t = e.trim();
            if (!/^(?:tencent|youku|iqiyi|mgtv|bilibili):[a-zA-Z0-9_-]+$/.test(t)) throw Error(`无法识别的详情链接: ${e}`);
            return aJ.getJson(`${cZ}${t}`);
        })();
        return null != t ? t : [];
    })();
