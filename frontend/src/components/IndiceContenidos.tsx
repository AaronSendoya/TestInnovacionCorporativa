"use client";

import { useEffect, useState } from "react";

type ItemIndice = {
  id: string;
  titulo: string;
};

export default function IndiceContenidos({ indice }: { indice: ItemIndice[] }) {
  const [seccionActiva, setSeccionActiva] = useState<string | null>(null);

  useEffect(() => {
    if (indice.length === 0) return;

    const ids = indice.map((item) => item.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visibles = entries.filter((entry) => entry.isIntersecting);
        if (visibles.length === 0) return;

        const masArriba = visibles.reduce((a, b) =>
          a.boundingClientRect.top <= b.boundingClientRect.top ? a : b
        );
        setSeccionActiva(masArriba.target.id);
      },
      { rootMargin: "-96px 0px -55% 0px", threshold: 0 }
    );

    ids.forEach((id) => {
      const elemento = document.getElementById(id);
      if (elemento) observer.observe(elemento);
    });

    return () => observer.disconnect();
  }, [indice]);

  return (
    <ol className="space-y-0.5">
      {indice.map((item) => {
        const esActiva = seccionActiva === item.id;
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={esActiva ? "true" : undefined}
              className={`block border-l-2 py-1.5 pl-3 text-sm leading-snug transition-colors ${
                esActiva
                  ? "border-[#FF4D12] font-semibold text-[#08090B]"
                  : "border-transparent text-[#353D3E]/75 hover:border-[#FF812B] hover:text-[#FF812B]"
              }`}
            >
              {item.titulo}
            </a>
          </li>
        );
      })}
    </ol>
  );
}
