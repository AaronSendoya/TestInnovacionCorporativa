import Link from "next/link";
import RevealOnScroll from "@/components/RevealOnScroll";

type EnlaceExplorar = {
  etiqueta: string;
  href: string;
  tipo: "ancla" | "ruta";
};

type EnlaceInstitucional = {
  etiqueta: string;
  href: string;
};

const EXPLORAR: EnlaceExplorar[] = [
  { etiqueta: "Cómo funciona", href: "#como-funciona", tipo: "ancla" },
  { etiqueta: "Dimensiones", href: "#dimensiones", tipo: "ancla" },
  { etiqueta: "Comenzar diagnóstico", href: "/diagnostico", tipo: "ruta" },
  { etiqueta: "Iniciar sesión", href: "/admin/login", tipo: "ruta" },
];

const INSTITUCIONAL: EnlaceInstitucional[] = [
  { etiqueta: "Propiedad intelectual", href: "/propiedad-intelectual" },
  { etiqueta: "Administración de resultados", href: "/administracion-resultados" },
  { etiqueta: "Términos y condiciones", href: "/terminos" },
];

const ENLACE_FOCO =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF812B]";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#17191B] text-[#F3F2EE]">
      <div className="mx-auto max-w-7xl px-6 pb-12 pt-16 sm:px-10 sm:pt-20 lg:px-12 lg:pt-24">
        <RevealOnScroll className="grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2 xl:grid-cols-[1.7fr_1fr_1.15fr_1.25fr] xl:gap-x-12">
          {/* Columna 1 — Identidad */}
          <div className="min-w-0 md:col-span-2 xl:col-span-1">
            <div className="flex flex-col gap-1.5">
              <span className="font-heading text-base font-bold tracking-[0.16em] text-[#F3F2EE]">
                CORPORATE INNOVATION
              </span>
              <span className="text-xs tracking-[0.16em] text-[#A8AEAD]">
                POWERED BY <span className="font-semibold text-[#FF812B]">PISTA8</span>
              </span>
            </div>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#A8AEAD]">
              Una plataforma de diagnóstico de madurez en innovación corporativa, diseñada para
              identificar capacidades, oportunidades y áreas de mejora empresarial.
            </p>

            <div className="mt-6 border-l-2 border-[#FF4D12]/70 pl-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF812B]">
                Propiedad intelectual
              </p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#A8AEAD]">
                Pista8 es titular y autor intelectual de esta plataforma, incluyendo su diseño,
                estructura y desarrollo original.
              </p>
              <Link
                href="/propiedad-intelectual"
                className="mt-3 inline-block text-sm font-semibold text-[#FF812B] transition-colors hover:text-[#FF4D12] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF812B]"
              >
                Conocer más
              </Link>
            </div>
          </div>

          {/* Columna 2 — Explorar */}
          <nav aria-label="Navegación del pie de página" className="min-w-0">
            <h2 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#F3F2EE]">
              Explorar
            </h2>
            <ul className="mt-5 space-y-3">
              {EXPLORAR.map((enlace) => (
                <li key={enlace.href}>
                  {enlace.tipo === "ancla" ? (
                    <a href={enlace.href} className={`pista8-footer-link text-sm ${ENLACE_FOCO}`}>
                      {enlace.etiqueta}
                    </a>
                  ) : (
                    <Link href={enlace.href} className={`pista8-footer-link text-sm ${ENLACE_FOCO}`}>
                      {enlace.etiqueta}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Columna 3 — Información institucional */}
          <div className="min-w-0">
            <h2 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#F3F2EE]">
              Información institucional
            </h2>
            <ul className="mt-5 space-y-3">
              {INSTITUCIONAL.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={`pista8-footer-link text-sm ${ENLACE_FOCO}`}>
                    {item.etiqueta}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 4 — Contacto */}
          <div className="min-w-0 md:col-span-2 xl:col-span-1">
            <h2 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#F3F2EE]">
              Contacto institucional
            </h2>
            <a
              href="mailto:pista8aceleradora@gmail.com"
              className="mt-5 inline-block max-w-full break-words text-sm font-semibold text-[#FF812B] transition-colors [overflow-wrap:anywhere] hover:text-[#FF4D12] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF812B]"
            >
              pista8aceleradora@gmail.com
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#A8AEAD]">
              Para consultas, información adicional o asistencia relacionada con la plataforma,
              contacta con Pista8.
            </p>
          </div>
        </RevealOnScroll>

      </div>

      {/* Franja inferior */}
      <div className="border-t border-white/10 bg-[#08090B]">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-2 px-6 py-6 text-xs text-[#A8AEAD] sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-12">
          <span>© {year} Pista8. Todos los derechos reservados.</span>
          <span className="tracking-[0.02em] text-[#A8AEAD]/80">
            Corporate Innovation · Powered by Pista8.
          </span>
        </div>
      </div>
    </footer>
  );
}
