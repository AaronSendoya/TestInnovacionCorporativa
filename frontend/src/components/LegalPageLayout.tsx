import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Footer from "@/components/Footer";
import IndiceContenidos from "@/components/IndiceContenidos";

export type Capitulo = {
  id: string;
  titulo: string;
  parrafos: string[];
  lista?: string[];
};

interface LegalPageLayoutProps {
  titulo: string;
  descripcion: string;
  fecha: string;
  capitulos: Capitulo[];
}

export default function LegalPageLayout({
  titulo,
  descripcion,
  fecha,
  capitulos,
}: LegalPageLayoutProps) {
  const indice = capitulos.map((cap, i) => ({
    id: cap.id,
    titulo: `${i + 1}. ${cap.titulo}`,
  }));

  return (
    <div className="pista8-landing flex min-h-screen flex-col bg-[#F3F2EE] text-[#353D3E]">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#08090B]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-10 lg:px-12">
          <Link
            href="/"
            aria-label="Corporate Innovation - Powered by Pista8"
            className="flex min-w-0 items-center gap-3"
          >
            <Image
              src="/pista8-rocket.png"
              alt=""
              width={113}
              height={212}
              className="h-10 w-auto shrink-0"
            />
            <span className="flex min-w-0 flex-col gap-0.5 leading-none">
              <span className="truncate font-heading text-[12px] font-bold tracking-[0.14em] text-[#F3F2EE] sm:text-[13px]">
                CORPORATE INNOVATION
              </span>
              <span className="truncate text-[10px] tracking-[0.16em] text-[#A8AEAD] sm:text-[11px]">
                POWERED BY <span className="font-semibold text-[#FF812B]">PISTA8</span>
              </span>
            </span>
          </Link>

          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm text-[#F3F2EE] transition-colors hover:border-[#FF812B] hover:text-[#FF812B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF812B]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Volver a la plataforma</span>
            <span className="sm:hidden">Volver</span>
          </Link>
        </div>
      </header>

      <section className="border-b border-white/10 bg-[#08090B] text-[#F3F2EE]">
        <div className="mx-auto max-w-6xl px-6 py-12 sm:px-10 sm:py-16 lg:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF812B]">
            Corporate Innovation · Powered by Pista8
          </p>
          <h1 className="mt-4 max-w-3xl font-heading text-[clamp(1.875rem,4vw,3.25rem)] font-bold leading-tight tracking-tight">
            {titulo}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F3F2EE]/80 sm:text-lg">
            {descripcion}
          </p>
          <div className="mt-6 flex flex-col gap-1 text-sm text-[#A8AEAD] sm:flex-row sm:gap-8">
            <span>
              Titular: <span className="font-semibold text-[#F3F2EE]">Pista8</span>
            </span>
            <span>
              Última actualización: <span className="font-semibold text-[#F3F2EE]">{fecha}</span>
            </span>
          </div>
        </div>
      </section>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10 sm:px-10 sm:py-14 lg:px-12 lg:py-16">
        <div className="lg:grid lg:grid-cols-[264px_1fr] lg:gap-12">
          <details className="mb-8 rounded-xl border border-[#08090B]/10 bg-white/70 p-4 lg:hidden">
            <summary className="cursor-pointer text-sm font-bold text-[#08090B]">
              Índice de contenidos
            </summary>
            <ol className="mt-4 space-y-2.5">
              {indice.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-sm text-[#353D3E]/80 transition-colors hover:text-[#FF812B]"
                  >
                    {item.titulo}
                  </a>
                </li>
              ))}
            </ol>
          </details>

          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C94717]">Contenido</p>
              <div className="mt-4">
                <IndiceContenidos indice={indice} />
              </div>
            </div>
          </aside>

          <article className="min-w-0">
            {capitulos.map((cap, i) => (
              <section
                key={cap.id}
                id={cap.id}
                className="scroll-mt-28 border-b border-[#08090B]/10 py-8 first:pt-0 last:border-b-0"
              >
                <h2 className="font-heading text-xl font-bold tracking-tight text-[#08090B] sm:text-2xl">
                  <span className="mr-2 text-[#FF4D12]">{i + 1}.</span>
                  {cap.titulo}
                </h2>
                {cap.parrafos.map((parrafo, j) => (
                  <p key={j} className="mt-4 text-[15px] leading-relaxed text-[#353D3E] sm:text-base">
                    {parrafo}
                  </p>
                ))}
                {cap.lista && (
                  <ul className="mt-4 space-y-2 pl-5">
                    {cap.lista.map((elemento, k) => (
                      <li
                        key={k}
                        className="list-disc text-[15px] leading-relaxed text-[#353D3E] sm:text-base"
                      >
                        {elemento}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="mt-10">
              <p className="text-[15px] leading-relaxed text-[#353D3E] sm:text-base">
                Para consultas, información adicional o asistencia relacionada con la plataforma,
                contacta con Pista8 en{" "}
                <a
                  href="mailto:pista8aceleradora@gmail.com"
                  className="font-semibold text-[#FF812B] transition-colors hover:text-[#FF4D12]"
                >
                  pista8aceleradora@gmail.com
                </a>
                .
              </p>
              <Link
                href="/"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#FF4D12] px-6 py-3 font-heading text-sm font-bold text-[#08090B] transition-transform hover:translate-y-[-2px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF4D12]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Volver a la plataforma
              </Link>
            </div>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
}
