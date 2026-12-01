(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/ContadorNumero.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ContadorNumero
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.3.4_@babel+core@7.2_b1b1f7c1a5ed89a4ca291d48aeac5492/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.3.4_@babel+core@7.2_b1b1f7c1a5ed89a4ca291d48aeac5492/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function ContadorNumero({ valorFinal, duracionMs = 1400 }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // El valor final se muestra por defecto (SSR y sin JavaScript).
    const [valor, setValor] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(valorFinal);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ContadorNumero.useEffect": ()=>{
            const nodo = ref.current;
            if (!nodo) return;
            if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                return;
            }
            const observador = new IntersectionObserver({
                "ContadorNumero.useEffect": ([entrada])=>{
                    if (!entrada.isIntersecting) return;
                    observador.disconnect();
                    setValor(0);
                    const inicio = performance.now();
                    const animar = {
                        "ContadorNumero.useEffect.animar": (ahora)=>{
                            const progreso = Math.min((ahora - inicio) / duracionMs, 1);
                            const facilitado = 1 - Math.pow(1 - progreso, 3);
                            setValor(Math.round(facilitado * valorFinal));
                            if (progreso < 1) {
                                requestAnimationFrame(animar);
                            }
                        }
                    }["ContadorNumero.useEffect.animar"];
                    requestAnimationFrame(animar);
                }
            }["ContadorNumero.useEffect"], {
                threshold: 0.4
            });
            observador.observe(nodo);
            return ({
                "ContadorNumero.useEffect": ()=>observador.disconnect()
            })["ContadorNumero.useEffect"];
        }
    }["ContadorNumero.useEffect"], [
        valorFinal,
        duracionMs
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        ref: ref,
        children: valor
    }, void 0, false, {
        fileName: "[project]/src/components/ContadorNumero.tsx",
        lineNumber: 56,
        columnNumber: 10
    }, this);
}
_s(ContadorNumero, "OUqBpwEmWDhCrLzKxU/J1scmahU=");
_c = ContadorNumero;
var _c;
__turbopack_context__.k.register(_c, "ContadorNumero");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/HeroTakeoffVideo.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HeroTakeoffVideo
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.3.4_@babel+core@7.2_b1b1f7c1a5ed89a4ca291d48aeac5492/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.3.4_@babel+core@7.2_b1b1f7c1a5ed89a4ca291d48aeac5492/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
const VIDEO_SRC = "/videos/pista8-runway-takeoff.mp4";
const POSTER_SRC = "/media/pista8-runway-poster.webp";
function HeroTakeoffVideo() {
    _s();
    const videoRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HeroTakeoffVideo.useEffect": ()=>{
            const video = videoRef.current;
            if (!video) return;
            const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
            const syncMotionPreference = {
                "HeroTakeoffVideo.useEffect.syncMotionPreference": ()=>{
                    if (motionPreference.matches) {
                        // Con movimiento reducido se mantiene el póster estático (sin reproducción).
                        video.pause();
                        video.currentTime = 0;
                    } else if (!document.hidden) {
                        video.play().catch({
                            "HeroTakeoffVideo.useEffect.syncMotionPreference": ()=>{
                            // Autoplay bloqueado: el póster permanece visible.
                            }
                        }["HeroTakeoffVideo.useEffect.syncMotionPreference"]);
                    }
                }
            }["HeroTakeoffVideo.useEffect.syncMotionPreference"];
            const syncVisibility = {
                "HeroTakeoffVideo.useEffect.syncVisibility": ()=>{
                    if (document.hidden) {
                        // Se suspende la reproducción cuando la pestaña deja de estar visible.
                        video.pause();
                    } else if (!motionPreference.matches) {
                        video.play().catch({
                            "HeroTakeoffVideo.useEffect.syncVisibility": ()=>{
                            // Sin acción adicional.
                            }
                        }["HeroTakeoffVideo.useEffect.syncVisibility"]);
                    }
                }
            }["HeroTakeoffVideo.useEffect.syncVisibility"];
            syncMotionPreference();
            motionPreference.addEventListener("change", syncMotionPreference);
            document.addEventListener("visibilitychange", syncVisibility);
            return ({
                "HeroTakeoffVideo.useEffect": ()=>{
                    motionPreference.removeEventListener("change", syncMotionPreference);
                    document.removeEventListener("visibilitychange", syncVisibility);
                    video.pause();
                }
            })["HeroTakeoffVideo.useEffect"];
        }
    }["HeroTakeoffVideo.useEffect"], []);
    // Sin atributo `controls`: no se muestra ningún control audiovisual.
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
        ref: videoRef,
        className: "pista8-hero-video",
        src: VIDEO_SRC,
        poster: POSTER_SRC,
        autoPlay: true,
        loop: true,
        muted: true,
        playsInline: true,
        preload: "auto",
        disablePictureInPicture: true,
        "aria-hidden": "true",
        tabIndex: -1
    }, void 0, false, {
        fileName: "[project]/src/components/HeroTakeoffVideo.tsx",
        lineNumber: 54,
        columnNumber: 5
    }, this);
}
_s(HeroTakeoffVideo, "PdMsmLAy5JKU3vCrhAlqGYQfKuA=");
_c = HeroTakeoffVideo;
var _c;
__turbopack_context__.k.register(_c, "HeroTakeoffVideo");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/MobileNav.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MobileNav
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.3.4_@babel+core@7.2_b1b1f7c1a5ed89a4ca291d48aeac5492/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.3.4_@babel+core@7.2_b1b1f7c1a5ed89a4ca291d48aeac5492/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.3.4_@babel+core@7.2_b1b1f7c1a5ed89a4ca291d48aeac5492/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$2$2e$8$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.84.0_@types+react@19.3.3_react@19.2.8/node_modules/lucide-react/dist/esm/icons/menu.mjs [app-client] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$2$2e$8$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.84.0_@types+react@19.3.3_react@19.2.8/node_modules/lucide-react/dist/esm/icons/x.mjs [app-client] (ecmascript) <export default as X>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
const ENLACES = [
    {
        href: "#como-funciona",
        etiqueta: "Cómo funciona"
    },
    {
        href: "#dimensiones",
        etiqueta: "Dimensiones"
    }
];
function MobileNav() {
    _s();
    const [abierto, setAbierto] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const botonMenuRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const botonCerrarRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MobileNav.useEffect": ()=>{
            if (!abierto) return;
            const overflowAnterior = document.body.style.overflow;
            document.body.style.overflow = "hidden";
            const enfocarBotonCerrar = window.requestAnimationFrame({
                "MobileNav.useEffect.enfocarBotonCerrar": ()=>{
                    botonCerrarRef.current?.focus();
                }
            }["MobileNav.useEffect.enfocarBotonCerrar"]);
            const manejarTeclado = {
                "MobileNav.useEffect.manejarTeclado": (event)=>{
                    if (event.key === "Escape") {
                        setAbierto(false);
                    }
                }
            }["MobileNav.useEffect.manejarTeclado"];
            document.addEventListener("keydown", manejarTeclado);
            return ({
                "MobileNav.useEffect": ()=>{
                    window.cancelAnimationFrame(enfocarBotonCerrar);
                    document.removeEventListener("keydown", manejarTeclado);
                    document.body.style.overflow = overflowAnterior;
                    botonMenuRef.current?.focus();
                }
            })["MobileNav.useEffect"];
        }
    }["MobileNav.useEffect"], [
        abierto
    ]);
    const cerrarMenu = ()=>setAbierto(false);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "sm:hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                ref: botonMenuRef,
                type: "button",
                onClick: ()=>setAbierto(true),
                "aria-label": "Abrir menú de navegación",
                "aria-expanded": abierto,
                "aria-controls": "pista8-mobile-menu",
                className: "flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-[#F3F2EE] transition-colors hover:border-[#FF812B] hover:text-[#FF812B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF812B]",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$2$2e$8$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                    className: "h-5 w-5",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/src/components/MobileNav.tsx",
                    lineNumber: 56,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/MobileNav.tsx",
                lineNumber: 47,
                columnNumber: 7
            }, this),
            abierto && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                id: "pista8-mobile-menu",
                className: "pista8-mobile-menu fixed inset-0 z-[60] flex flex-col",
                role: "dialog",
                "aria-modal": "true",
                "aria-label": "Menú de navegación",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between border-b border-white/10 px-6 py-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col gap-0.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-heading text-xs font-bold tracking-[0.14em] text-[#F3F2EE]",
                                        children: "CORPORATE INNOVATION"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/MobileNav.tsx",
                                        lineNumber: 69,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[9px] font-semibold tracking-[0.2em] text-[#FF812B]",
                                        children: "POWERED BY PISTA8"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/MobileNav.tsx",
                                        lineNumber: 72,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/MobileNav.tsx",
                                lineNumber: 68,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                ref: botonCerrarRef,
                                type: "button",
                                onClick: cerrarMenu,
                                "aria-label": "Cerrar menú de navegación",
                                className: "flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-[#F3F2EE] transition-colors hover:border-[#FF812B] hover:text-[#FF812B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF812B]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$84$2e$0_$40$types$2b$react$40$19$2e$3$2e$3_react$40$19$2e$2$2e$8$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                    className: "h-5 w-5",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/MobileNav.tsx",
                                    lineNumber: 84,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/MobileNav.tsx",
                                lineNumber: 77,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/MobileNav.tsx",
                        lineNumber: 67,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        "aria-label": "Navegación principal móvil",
                        className: "flex flex-1 flex-col items-start justify-center gap-8 px-8 pb-20",
                        children: [
                            ENLACES.map((enlace)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: enlace.href,
                                    onClick: cerrarMenu,
                                    className: "font-heading text-3xl font-bold tracking-tight text-[#F3F2EE] transition-colors hover:text-[#FF812B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF812B]",
                                    children: enlace.etiqueta
                                }, enlace.href, false, {
                                    fileName: "[project]/src/components/MobileNav.tsx",
                                    lineNumber: 93,
                                    columnNumber: 15
                                }, this)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/admin/login",
                                onClick: cerrarMenu,
                                className: "mt-2 inline-flex min-h-12 items-center rounded-full border border-white/35 px-7 py-3 text-sm font-semibold text-[#F3F2EE] transition-colors hover:border-[#FF812B] hover:text-[#FF812B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF812B]",
                                children: "Iniciar Sesión"
                            }, void 0, false, {
                                fileName: "[project]/src/components/MobileNav.tsx",
                                lineNumber: 103,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/MobileNav.tsx",
                        lineNumber: 88,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "border-t border-white/10 px-8 py-5",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-[10px] font-semibold tracking-[0.18em] text-white/45",
                            children: "CORPORATE INNOVATION · PISTA8"
                        }, void 0, false, {
                            fileName: "[project]/src/components/MobileNav.tsx",
                            lineNumber: 113,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/MobileNav.tsx",
                        lineNumber: 112,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/MobileNav.tsx",
                lineNumber: 60,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/MobileNav.tsx",
        lineNumber: 46,
        columnNumber: 5
    }, this);
}
_s(MobileNav, "ZfNlBO+LXloyYnPFz+OwJ0D1XEE=");
_c = MobileNav;
var _c;
__turbopack_context__.k.register(_c, "MobileNav");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/RevealOnScroll.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>RevealOnScroll
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.3.4_@babel+core@7.2_b1b1f7c1a5ed89a4ca291d48aeac5492/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.3.4_@babel+core@7.2_b1b1f7c1a5ed89a4ca291d48aeac5492/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$clsx$40$2$2e$1$2e$1$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const ESTADOS = {
    arriba: {
        oculto: "translate-y-8 opacity-0",
        visible: "translate-y-0 opacity-100"
    },
    izquierda: {
        oculto: "-translate-x-8 opacity-0",
        visible: "translate-x-0 opacity-100"
    },
    derecha: {
        oculto: "translate-x-8 opacity-0",
        visible: "translate-x-0 opacity-100"
    },
    "escala-x": {
        oculto: "scale-x-0",
        visible: "scale-x-100"
    },
    "escala-y": {
        oculto: "scale-y-0",
        visible: "scale-y-100"
    }
};
const ORIGEN = {
    "escala-x": "origin-left",
    "escala-y": "origin-top"
};
function RevealOnScroll({ children, className, retrasoMs = 0, variante = "arriba", "aria-hidden": ariaHidden }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Visible por defecto: el contenido permanece accesible aunque falle
    // JavaScript o IntersectionObserver.
    const [visible, setVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RevealOnScroll.useEffect": ()=>{
            const nodo = ref.current;
            if (!nodo) return;
            if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                return;
            }
            const observador = new IntersectionObserver({
                "RevealOnScroll.useEffect": ([entrada])=>{
                    if (entrada.isIntersecting) {
                        setVisible(true);
                        observador.disconnect();
                    } else {
                        setVisible(false);
                    }
                }
            }["RevealOnScroll.useEffect"], {
                threshold: 0.15,
                rootMargin: "0px 0px -8% 0px"
            });
            observador.observe(nodo);
            return ({
                "RevealOnScroll.useEffect": ()=>observador.disconnect()
            })["RevealOnScroll.useEffect"];
        }
    }["RevealOnScroll.useEffect"], []);
    const estado = ESTADOS[variante];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$4_$40$babel$2b$core$40$7$2e$2_b1b1f7c1a5ed89a4ca291d48aeac5492$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        style: {
            transitionDelay: `${retrasoMs}ms`
        },
        "aria-hidden": ariaHidden,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$clsx$40$2$2e$1$2e$1$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("pista8-reveal", ORIGEN[variante], visible ? estado.visible : estado.oculto, className),
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/RevealOnScroll.tsx",
        lineNumber: 71,
        columnNumber: 5
    }, this);
}
_s(RevealOnScroll, "PxQjfpSd+w52ej2idcORUTEeN+M=");
_c = RevealOnScroll;
var _c;
__turbopack_context__.k.register(_c, "RevealOnScroll");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_components_0rfs6ay._.js.map