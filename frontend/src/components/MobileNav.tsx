"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const ENLACES = [
  { href: "#como-funciona", etiqueta: "Cómo funciona" },
  { href: "#dimensiones", etiqueta: "Dimensiones" },
];

export default function MobileNav() {
  const [abierto, setAbierto] = useState(false);
  const botonMenuRef = useRef<HTMLButtonElement>(null);
  const botonCerrarRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!abierto) return;

    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const enfocarBotonCerrar = window.requestAnimationFrame(() => {
      botonCerrarRef.current?.focus();
    });

    const manejarTeclado = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setAbierto(false);
      }
    };

    document.addEventListener("keydown", manejarTeclado);

    return () => {
      window.cancelAnimationFrame(enfocarBotonCerrar);
      document.removeEventListener("keydown", manejarTeclado);
      document.body.style.overflow = overflowAnterior;
      botonMenuRef.current?.focus();
    };
  }, [abierto]);

  const cerrarMenu = () => setAbierto(false);

  return (
    <div className="sm:hidden">
      <button
        ref={botonMenuRef}
        type="button"
        onClick={() => setAbierto(true)}
        aria-label="Abrir menú de navegación"
        aria-expanded={abierto}
        aria-controls="pista8-mobile-menu"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-[#F3F2EE] transition-colors hover:border-[#FF812B] hover:text-[#FF812B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF812B]"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </button>

      {abierto && (
        <div
          id="pista8-mobile-menu"
          className="pista8-mobile-menu fixed inset-0 z-[60] flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Menú de navegación"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
            <div className="flex flex-col gap-0.5">
              <span className="font-heading text-xs font-bold tracking-[0.14em] text-[#F3F2EE]">
                CORPORATE INNOVATION
              </span>
              <span className="text-[9px] font-semibold tracking-[0.2em] text-[#FF812B]">
                POWERED BY PISTA8
              </span>
            </div>

            <button
              ref={botonCerrarRef}
              type="button"
              onClick={cerrarMenu}
              aria-label="Cerrar menú de navegación"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-[#F3F2EE] transition-colors hover:border-[#FF812B] hover:text-[#FF812B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF812B]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Navegación principal móvil"
            className="flex flex-1 flex-col items-start justify-center gap-8 px-8 pb-20"
          >
            {ENLACES.map((enlace) => (
              <a
                key={enlace.href}
                href={enlace.href}
                onClick={cerrarMenu}
                className="font-heading text-3xl font-bold tracking-tight text-[#F3F2EE] transition-colors hover:text-[#FF812B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF812B]"
              >
                {enlace.etiqueta}
              </a>
            ))}

            <Link
              href="/admin/login"
              onClick={cerrarMenu}
              className="mt-2 inline-flex min-h-12 items-center rounded-full border border-white/35 px-7 py-3 text-sm font-semibold text-[#F3F2EE] transition-colors hover:border-[#FF812B] hover:text-[#FF812B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF812B]"
            >
              Iniciar Sesión
            </Link>
          </nav>

          <div className="border-t border-white/10 px-8 py-5">
            <span className="text-[10px] font-semibold tracking-[0.18em] text-white/45">
              CORPORATE INNOVATION · PISTA8
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
