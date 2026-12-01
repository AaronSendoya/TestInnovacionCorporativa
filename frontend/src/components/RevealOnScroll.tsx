"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import clsx from "clsx";

type Variante = "arriba" | "izquierda" | "derecha" | "escala-x" | "escala-y";

interface RevealOnScrollProps {
  children?: ReactNode;
  className?: string;
  retrasoMs?: number;
  variante?: Variante;
  "aria-hidden"?: boolean | "true" | "false";
}

const ESTADOS: Record<Variante, { oculto: string; visible: string }> = {
  arriba: { oculto: "translate-y-8 opacity-0", visible: "translate-y-0 opacity-100" },
  izquierda: { oculto: "-translate-x-8 opacity-0", visible: "translate-x-0 opacity-100" },
  derecha: { oculto: "translate-x-8 opacity-0", visible: "translate-x-0 opacity-100" },
  "escala-x": { oculto: "scale-x-0", visible: "scale-x-100" },
  "escala-y": { oculto: "scale-y-0", visible: "scale-y-100" },
};

const ORIGEN: Partial<Record<Variante, string>> = {
  "escala-x": "origin-left",
  "escala-y": "origin-top",
};

export default function RevealOnScroll({
  children,
  className,
  retrasoMs = 0,
  variante = "arriba",
  "aria-hidden": ariaHidden,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  // Visible por defecto: el contenido permanece accesible aunque falle
  // JavaScript o IntersectionObserver.
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const nodo = ref.current;
    if (!nodo) return;

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisible(true);
          observador.disconnect();
        } else {
          setVisible(false);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );

    observador.observe(nodo);
    return () => observador.disconnect();
  }, []);

  const estado = ESTADOS[variante];

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${retrasoMs}ms` } as CSSProperties}
      aria-hidden={ariaHidden}
      className={clsx(
        "pista8-reveal",
        ORIGEN[variante],
        visible ? estado.visible : estado.oculto,
        className
      )}
    >
      {children}
    </div>
  );
}
