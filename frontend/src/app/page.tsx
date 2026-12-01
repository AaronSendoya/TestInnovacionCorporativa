import Image from "next/image";
import Link from "next/link";
import HeroTakeoffVideo from "@/components/HeroTakeoffVideo";
import MobileNav from "@/components/MobileNav";
import RevealOnScroll from "@/components/RevealOnScroll";
import ContadorNumero from "@/components/ContadorNumero";
import Footer from "@/components/Footer";

const ESTADISTICAS = [
  { valor: 18, sufijo: "", etiqueta: "Preguntas" },
  { valor: 6, sufijo: "", etiqueta: "Dimensiones evaluadas" },
  { valor: 10, sufijo: " min", etiqueta: "Tiempo promedio" },
  { valor: 100, sufijo: "%", etiqueta: "Gratuito" },
];

const PASOS_PROCESO = [
  { numero: "0", titulo: "Identifica quién responde", descripcion: "Lo responde un tomador de decisiones de la empresa." },
  { numero: "1", titulo: "Responde el cuestionario", descripcion: "En 10 minutos responde las 18 preguntas." },
  {
    numero: "2",
    titulo: "Recibe un diagnóstico de la empresa",
    descripcion: "El documento incluye score de madurez, arquetipo de innovación y perfil por dimensión.",
  },
  { numero: "3", titulo: "Activa un plan de acción", descripcion: "Identifica acciones concretas para desplegarlas." },
];

const DIMENSIONES = [
  { letra: "A", titulo: "Cultura", descripcion: "Prioridad estratégica y tolerancia al error." },
  { letra: "B", titulo: "Equipos", descripcion: "Estructuras multidisciplinarias con mandato claro." },
  { letra: "C", titulo: "Proyectos", descripcion: "Procesos de pilotaje y medición de impacto." },
  { letra: "D", titulo: "Toma de Decisiones", descripcion: "Agilidad, criterios y presupuesto para innovar." },
  { letra: "E", titulo: "Colaboración Externa", descripcion: "Alianzas, scouting e innovación abierta." },
  { letra: "F", titulo: "Estrategia & Portafolio", descripcion: "Vínculo con el plan estratégico y balance de horizontes." },
];

export default function Home() {
  return (
    <div className="pista8-landing min-h-screen bg-[#08090B] text-[#F3F2EE]">
      <header className="absolute inset-x-0 top-0 z-30 border-b border-white/10 bg-gradient-to-b from-[#08090B]/80 to-transparent">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8 lg:px-12">
          <Link href="/" aria-label="Corporate Innovation - Powered by Pista8" className="flex items-center gap-3 transition-opacity hover:opacity-80 sm:gap-3.5">
            <Image src="/pista8-rocket.png" alt="" width={113} height={212} priority className="h-[51px] w-auto sm:h-[52px]" />
            <span className="flex flex-col gap-1 leading-none">
              <span className="font-heading text-[13px] font-bold tracking-[0.16em] text-[#F3F2EE] sm:text-[15px]">CORPORATE INNOVATION</span>
              <span className="text-[11.5px] tracking-[0.16em] text-[#A8AEAD] sm:text-[13px]">
                POWERED BY <span className="font-semibold text-[#FF812B]">PISTA8</span>
              </span>
            </span>
          </Link>

          <nav aria-label="Navegación principal" className="hidden items-center gap-6 sm:flex lg:gap-8">
            <a href="#como-funciona" className="pista8-nav-link text-sm text-[#F3F2EE]/80">Cómo funciona</a>
            <a href="#dimensiones" className="pista8-nav-link text-sm text-[#F3F2EE]/80">Dimensiones</a>
            <Link href="/admin/login" className="rounded-full border border-white/30 px-5 py-2.5 text-sm text-[#F3F2EE] transition-colors hover:border-[#FF812B] hover:text-[#FF812B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF812B]">
              Iniciar Sesión
            </Link>
          </nav>
          <MobileNav />
        </div>
      </header>

      <main>
        <section id="inicio" aria-labelledby="hero-title" className="pista8-hero flex items-center">
          <HeroTakeoffVideo />
          <div className="pista8-hero-scrim" aria-hidden="true" />

          <div className="pista8-hero-content mx-auto w-full max-w-[1440px] px-6 pb-24 pt-36 sm:px-10 lg:px-12">
            <div className="max-w-[500px]">
              <h1 id="hero-title" className="pista8-display-title max-w-[500px] font-heading text-[clamp(2rem,4vw,3.5rem)] font-bold uppercase leading-[1.02] tracking-[-0.055em] text-[#F3F2EE]">
                <span className="block">Diagnóstico de</span>
                <span className="block text-[#FF4D12]">innovación</span>
                <span className="block">corporativa</span>
              </h1>

              <p className="mt-6 max-w-[500px] text-base leading-relaxed text-[#F3F2EE]/80 sm:text-lg">
                Una herramienta valiosa para identificar oportunidades y tomar decisiones sobre proyectos de innovación
              </p>

              <div className="pista8-hero-cta mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <Link href="/diagnostico" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#FF4D12] px-7 py-3 font-heading text-sm font-bold text-[#08090B] transition-transform hover:translate-y-[-2px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F3F2EE] sm:text-base">
                  Comenzar diagnóstico <span aria-hidden="true">→</span>
                </Link>
                <span className="text-sm text-[#F3F2EE]/75 sm:max-w-[210px]">10 min · Resultados al instante</span>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="Datos del diagnóstico" className="border-y border-white/10 bg-[#17191B]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 px-5 py-8 sm:grid-cols-4 sm:px-8 sm:py-10 lg:px-12">
            {ESTADISTICAS.map((estadistica, indice) => (
              <RevealOnScroll
                key={estadistica.etiqueta}
                retrasoMs={indice * 110}
                className={"border-white/10 px-3 py-4 text-center sm:py-2 " +
                  (indice % 2 === 0 ? "border-r " : "") +
                  (indice < 3 ? "sm:border-r " : "") +
                  (indice < 2 ? "border-b sm:border-b-0 " : "")}
              >
                <p className="font-heading text-3xl font-bold tracking-tight text-[#FF812B] sm:text-4xl">
                  <ContadorNumero valorFinal={estadistica.valor} />
                  {estadistica.sufijo}
                </p>
                <p className="mt-1.5 text-xs uppercase tracking-[0.11em] text-[#A8AEAD] sm:text-sm">{estadistica.etiqueta}</p>
              </RevealOnScroll>
            ))}
          </div>
        </section>

        <section id="como-funciona" aria-labelledby="process-title" className="scroll-mt-8 bg-[#F3F2EE] text-[#08090B]">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-24 lg:px-12 lg:py-28">
            <RevealOnScroll className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C94717]">Proceso</p>
              <h2 id="process-title" className="mt-4 font-heading text-[clamp(1.875rem,4vw,3rem)] font-bold leading-tight tracking-tight">
                Cómo funciona el diagnóstico
              </h2>
            </RevealOnScroll>

            <div className="relative mt-12 lg:mt-16">
              <RevealOnScroll
                variante="escala-x"
                retrasoMs={250}
                className="pista8-process-line hidden lg:block"
                aria-hidden="true"
              />
              <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {PASOS_PROCESO.map((paso, indice) => (
                  <li key={paso.numero} className="flex">
                    <RevealOnScroll retrasoMs={indice * 130} className="flex-1">
                      <div className="pista8-process-card h-full min-h-[228px] border-t-2 border-[#FF4D12] bg-white p-6 sm:p-7 lg:border-t-0">
                        <span className="font-heading text-sm font-bold tracking-[0.12em] text-[#C94717]">{paso.numero}</span>
                        <h3 className="mt-8 font-heading text-lg font-bold leading-snug sm:text-xl">{paso.titulo}</h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#45494A] sm:text-base">{paso.descripcion}</p>
                      </div>
                    </RevealOnScroll>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="dimensiones" aria-labelledby="dimensions-title" className="scroll-mt-8 bg-[#08090B]">
          <div className="mx-auto max-w-7xl px-6 pt-20 sm:px-10 sm:pt-24 lg:px-12 lg:pt-28">
            <RevealOnScroll>
              <div className="pista8-concept-block relative flex items-center justify-center bg-[#17191B] px-6 py-8 text-center sm:px-10 sm:py-10">
                <RevealOnScroll variante="escala-y" retrasoMs={140} className="pista8-concept-bar" aria-hidden="true" />
                <p className="max-w-4xl font-heading text-[clamp(1.25rem,2.6vw,1.75rem)] font-bold leading-snug text-[#F3F2EE]">
                  Impulsar la innovación a través de capacidades operativas y estratégicas sólidas
                </p>
              </div>
            </RevealOnScroll>
          </div>

          <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-20 pt-14 sm:px-10 sm:pb-24 sm:pt-16 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20 lg:px-12 lg:pb-28 lg:pt-20">
            <RevealOnScroll>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF812B]">Modelo</p>
              <h2 id="dimensions-title" className="mt-4 max-w-md font-heading text-[clamp(1.875rem,4vw,3rem)] font-bold leading-tight tracking-tight text-[#F3F2EE]">
                Evaluamos 6 dimensiones clave
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-[#A8AEAD]">
                Cada dimensión revela un aspecto distinto de la madurez en innovación.
              </p>
            </RevealOnScroll>

            <ol className="divide-y divide-white/10">
              {DIMENSIONES.map((dimension, indice) => (
                <li key={dimension.letra}>
                  <RevealOnScroll retrasoMs={indice * 100}>
                    <div className="pista8-dimension-row grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 py-5 sm:grid-cols-[48px_0.8fr_1.2fr] sm:items-center sm:gap-4 sm:py-6">
                      <span className="pista8-dimension-letter font-heading text-sm font-bold tracking-[0.16em] text-[#FF812B]">{dimension.letra}</span>
                      <h3 className="font-heading text-lg font-semibold text-[#F3F2EE] sm:text-xl">{dimension.titulo}</h3>
                      <p className="col-span-2 text-sm leading-relaxed text-[#A8AEAD] sm:col-span-1 sm:text-base">{dimension.descripcion}</p>
                    </div>
                  </RevealOnScroll>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="pista8-cta-section border-t border-white/10 bg-[#17191B]">
          <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-6 py-16 sm:px-10 sm:py-20 lg:flex-row lg:items-center lg:justify-between lg:px-12">
            <RevealOnScroll className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF812B]">Empieza hoy</p>
              <h2 className="mt-3 font-heading text-[clamp(1.875rem,4vw,3rem)] font-bold leading-tight text-[#F3F2EE]">
                Conoce el nivel de madurez en innovación
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A8AEAD] sm:text-base">
                Gratis. Resultados al instante.
              </p>
            </RevealOnScroll>
            <RevealOnScroll retrasoMs={150}>
              <Link href="/diagnostico" className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-3 rounded-full bg-[#FF4D12] px-7 py-3 font-heading text-sm font-bold text-[#08090B] transition-transform hover:translate-y-[-2px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F3F2EE] sm:text-base">
                Comenzar diagnóstico
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </RevealOnScroll>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
