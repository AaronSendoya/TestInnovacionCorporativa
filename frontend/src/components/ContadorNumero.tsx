"use client";

import { useEffect, useRef, useState } from "react";

interface ContadorNumeroProps {
  valorFinal: number;
  duracionMs?: number;
}

export default function ContadorNumero({
  valorFinal,
  duracionMs = 1400,
}: ContadorNumeroProps) {
  const ref = useRef<HTMLSpanElement>(null);
  // El valor final se muestra por defecto (SSR y sin JavaScript).
  const [valor, setValor] = useState(valorFinal);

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
        if (!entrada.isIntersecting) return;
        observador.disconnect();

        setValor(0);

        const inicio = performance.now();

        const animar = (ahora: number) => {
          const progreso = Math.min((ahora - inicio) / duracionMs, 1);
          const facilitado = 1 - Math.pow(1 - progreso, 3);
          setValor(Math.round(facilitado * valorFinal));
          if (progreso < 1) {
            requestAnimationFrame(animar);
          }
        };

        requestAnimationFrame(animar);
      },
      { threshold: 0.4 }
    );

    observador.observe(nodo);
    return () => observador.disconnect();
  }, [valorFinal, duracionMs]);

  return <span ref={ref}>{valor}</span>;
}
