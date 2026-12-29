/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useMemo, useState} from 'react';
import {ArrowRight, ArrowUpRight, Check, Instagram} from 'lucide-react';
import {
  IMAGES,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PLANS,
  PROCESS_STEPS,
  PROJECTS,
  SERVICES,
  type DemoType,
  type PlanId,
} from './data/ntpData';
import {Header} from './components/Header';
import {ResilientImage} from './components/ResilientImage';
import {BrasaNorteDemoModal} from './components/BrasaNorteDemoModal';
import {QuoteSection} from './components/QuoteSection';

type WorkFilter = 'all' | DemoType;

const WORK_FILTERS: {id: WorkFilter; label: string}[] = [
  {id: 'all', label: 'Todos'},
  {id: 'web', label: 'Páginas web'},
  {id: 'menu', label: 'Menús digitales'},
  {id: 'catalog', label: 'Catálogos'},
];

const DEMO_TO_PLAN: Record<DemoType, PlanId> = {
  web: 'professional',
  menu: 'standard',
  catalog: 'catalog',
};

export default function App() {
  const [workFilter, setWorkFilter] = useState<WorkFilter>('all');
  const [activeDemo, setActiveDemo] = useState<DemoType | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<PlanId>('professional');

  const filteredProjects = useMemo(() => {
    if (workFilter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.type === workFilter);
  }, [workFilter]);

  const scrollToContact = (planId?: PlanId) => {
    if (planId) setSelectedPlan(planId);
    const el = document.getElementById('contacto');
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const handleRequestSimilar = (demoType: DemoType) => {
    setActiveDemo(null);
    setSelectedPlan(DEMO_TO_PLAN[demoType]);
    setTimeout(() => {
      const el = document.getElementById('contacto');
      if (el) {
        el.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-[#141210] text-[#F6F3EC] flex flex-col">
      <Header onRequestQuote={() => scrollToContact()} />

      <main className="flex-1">
        {/* HERO — Carbón oscuro */}
        <section id="inicio" className="bg-[#141210] pt-12 pb-0 md:pt-16">
          <div className="mx-auto max-w-[1280px] px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch pb-14 md:pb-16">
              {/* Left typography column */}
              <div className="lg:col-span-6 flex flex-col justify-between gap-10">
                <div className="space-y-6">
                  <p className="text-xs sm:text-[13px] font-medium text-[#D4704E] tracking-wide">
                    Norte Tecnología Parral · Diseño web para negocios
                  </p>
                  <h1 className="font-display text-[clamp(2.5rem,4.5vw,4.1rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#F6F3EC]">
                    Tu negocio merece algo más que una red social.
                  </h1>
                  <p className="text-base sm:text-[17px] leading-[1.65] text-[#C4BCB2] max-w-[50ch]">
                    Creamos páginas web, menús digitales y catálogos
                    personalizados para que tus clientes conozcan lo que ofreces
                    desde cualquier dispositivo.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-2">
                  <button
                    type="button"
                    onClick={() => scrollToContact()}
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium bg-[#B84F2D] hover:bg-[#9E4224] text-[#F6F3EC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Solicitar cotización
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                  </button>
                  <a
                    href="#trabajo"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#F6F3EC] hover:text-[#D4704E] transition-colors border-b border-[#5C544C] hover:border-[#D4704E] pb-1 whitespace-nowrap shrink-0"
                  >
                    Explorar demostraciones
                  </a>
                </div>
              </div>

              {/* Right editorial image column */}
              <div className="lg:col-span-6 min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] overflow-hidden bg-[#1C1917] border border-[#2F2A25]">
                <ResilientImage
                  src={IMAGES.heroStudio}
                  alt="Estudio de diseño web NTP con escritorio de carbón oscuro, computadora portátil editorial y taza de terracota"
                  className="w-full h-full object-cover"
                  fallbackTitle="NTP — Norte Tecnología Parral"
                />
              </div>
            </div>

            {/* Full-width manifesto hairline strip */}
            <div className="border-t border-[#2F2A25] py-7 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <p className="font-display text-xl sm:text-2xl text-[#F6F3EC]">
                Dale a tu negocio su propio espacio en internet.
              </p>
              <div className="text-xs sm:text-sm text-[#B8B0A6] flex flex-wrap items-center gap-x-3 gap-y-1">
                <span>Diseño</span>
                <span aria-hidden="true">·</span>
                <span>Desarrollo</span>
                <span aria-hidden="true">·</span>
                <span>Soluciones digitales</span>
                <span className="hidden sm:inline text-[#5C544C]" aria-hidden="true">
                  |
                </span>
                <span className="text-[#D4704E]">
                  Parral, Chihuahua · México
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* LO QUE HACEMOS — Marfil */}
        <section
          id="servicios"
          className="bg-[#F6F3EC] text-[#1C1917] py-20 md:py-28"
        >
          <div className="mx-auto max-w-[1280px] px-6 md:px-10">
            <div className="max-w-2xl mb-14 md:mb-16">
              <p className="text-xs font-medium text-[#9E4224] tracking-wide mb-3">
                Lo que hacemos
              </p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-normal leading-[1.12] tracking-[-0.015em] text-[#1C1917]">
                Herramientas digitales claras para negocios locales.
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
              {/* Asymmetric numbered service list */}
              <div className="lg:col-span-7 divide-y divide-[#DED7C9] border-t border-b border-[#DED7C9]">
                {SERVICES.map((service) => (
                  <div
                    key={service.id}
                    className="py-8 md:py-9 flex flex-col sm:flex-row gap-4 sm:gap-8 items-start"
                  >
                    <span className="font-display text-2xl text-[#9E4224] tabular-nums shrink-0 leading-none pt-1">
                      {service.number}.
                    </span>
                    <div className="flex-1 space-y-3">
                      <h3 className="font-display text-2xl font-normal text-[#1C1917]">
                        {service.title}
                      </h3>
                      <p className="text-[15px] leading-[1.65] text-[#5C544C] max-w-[54ch]">
                        {service.summary}
                      </p>
                      <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                        <p className="text-xs text-[#6E665E]">
                          {service.deliverables}
                        </p>
                        <button
                          type="button"
                          onClick={() => setActiveDemo(service.id)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1917] hover:text-[#B84F2D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Ver demostración
                          <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Companion editorial photograph */}
              <div className="lg:col-span-5 space-y-4">
                <div className="overflow-hidden border border-[#DED7C9] bg-[#EFEAE0]">
                  <ResilientImage
                    src={IMAGES.servicesMobile}
                    alt="Persona consultando un menú digital editorial en su teléfono celular en una cafetería"
                    className="w-full aspect-[4/3] object-cover"
                    fallbackTitle="Experiencia optimizada para celular"
                  />
                </div>
                <p className="text-sm text-[#5C544C] leading-relaxed">
                  Todo lo que diseñamos se adapta primero al teléfono: carga
                  rápida, tipografía fácil de leer y botones pensados para usar
                  con una sola mano.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* NUESTRO TRABAJO — Carbón oscuro */}
        <section
          id="trabajo"
          className="bg-[#141210] text-[#F6F3EC] py-20 md:py-28 border-t border-[#2F2A25]"
        >
          <div className="mx-auto max-w-[1280px] px-6 md:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 md:mb-14">
              <div className="max-w-xl">
                <p className="text-xs font-medium text-[#D4704E] tracking-wide mb-3">
                  Nuestro trabajo
                </p>
                <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-normal leading-[1.12] tracking-[-0.015em] text-[#F6F3EC]">
                  Demostraciones reales: caso BRASA NORTE.
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-[#B8B0A6]">
                  Abre cualquiera de las tres piezas para probar cómo funcionan
                  en computadora o celular antes de contratar.
                </p>
              </div>

              {/* Interactive filter tabs */}
              <div
                className="flex items-center gap-1 p-1 bg-[#1C1917] border border-[#2F2A25] overflow-x-auto max-w-full"
                role="group"
                aria-label="Filtrar demostraciones"
              >
                {WORK_FILTERS.map((filter) => {
                  const active = workFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      onClick={() => setWorkFilter(filter.id)}
                      aria-pressed={active}
                      className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#B84F2D] text-[#F6F3EC]'
                          : 'text-[#B8B0A6] hover:text-[#F6F3EC]'
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Asymmetric showcase grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredProjects.map((project, index) => {
                const isFeaturedWide =
                  workFilter === 'all' && project.featured && index === 0;
                return (
                  <article
                    key={project.id}
                    className={`group bg-[#1C1917] border border-[#2F2A25] hover:border-[#5C544C] transition-colors flex flex-col overflow-hidden ${
                      isFeaturedWide ? 'md:col-span-2 md:grid md:grid-cols-12' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveDemo(project.type)}
                      className={`block overflow-hidden bg-[#141210] text-left cursor-pointer ${
                        isFeaturedWide
                          ? 'md:col-span-7 aspect-[16/9] md:aspect-auto md:min-h-[380px]'
                          : 'aspect-[4/3]'
                      }`}
                      aria-label={`Abrir demostración interactiva: ${project.client} — ${project.title}`}
                    >
                      <ResilientImage
                        src={project.image}
                        alt={project.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        fallbackTitle={`${project.client} · ${project.categoryLabel}`}
                      />
                    </button>

                    <div
                      className={`p-6 sm:p-8 flex flex-col justify-between gap-6 ${
                        isFeaturedWide ? 'md:col-span-5 md:p-10' : ''
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-center flex-wrap gap-x-2 gap-y-1 text-xs text-[#B8B0A6]">
                          <span className="text-[#D4704E] font-medium">
                            {project.client}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{project.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{project.year}</span>
                        </div>

                        <h3
                          className={`font-display font-normal text-[#F6F3EC] leading-snug ${
                            isFeaturedWide ? 'text-2xl sm:text-3xl' : 'text-2xl'
                          }`}
                        >
                          {project.title}
                        </h3>

                        <p className="text-sm leading-relaxed text-[#B8B0A6]">
                          {project.summary}
                        </p>
                      </div>

                      <div className="pt-5 border-t border-[#2F2A25] flex items-center justify-between gap-4">
                        <span className="text-xs text-[#8F877D]">
                          {project.metrics}
                        </span>
                        <button
                          type="button"
                          onClick={() => setActiveDemo(project.type)}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F6F3EC] hover:text-[#D4704E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Probar demo
                          <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* PLANES — Marfil */}
        <section
          id="planes"
          className="bg-[#F6F3EC] text-[#1C1917] py-20 md:py-28"
        >
          <div className="mx-auto max-w-[1280px] px-6 md:px-10">
            <div className="max-w-2xl mb-14 md:mb-16">
              <p className="text-xs font-medium text-[#9E4224] tracking-wide mb-3">
                Planes de servicio
              </p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-normal leading-[1.12] tracking-[-0.015em] text-[#1C1917]">
                Tres caminos claros para lanzar tu negocio en línea.
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {PLANS.map((plan) => {
                const isDark = Boolean(plan.highlighted);
                return (
                  <div
                    key={plan.id}
                    className={`flex flex-col justify-between p-7 sm:p-9 border transition-colors ${
                      isDark
                        ? 'bg-[#141210] text-[#F6F3EC] border-[#141210]'
                        : 'bg-[#F6F3EC] text-[#1C1917] border-[#DED7C9]'
                    }`}
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-4 mb-2">
                        <h3 className="font-display text-2xl font-normal">
                          {plan.name}
                        </h3>
                        {isDark && (
                          <span className="text-xs font-medium text-[#D4704E]">
                            Más solicitado
                          </span>
                        )}
                      </div>

                      <div className="mt-5 mb-2 flex items-baseline gap-2">
                        <span className="font-display text-4xl sm:text-[2.75rem] font-normal tracking-tight tabular-nums">
                          {plan.price}
                        </span>
                      </div>
                      <p
                        className={`text-xs mb-6 ${
                          isDark ? 'text-[#B8B0A6]' : 'text-[#5C544C]'
                        }`}
                      >
                        {plan.subtitle}
                      </p>

                      <p
                        className={`text-sm leading-relaxed pb-6 border-b ${
                          isDark
                            ? 'text-[#C4BCB2] border-[#2F2A25]'
                            : 'text-[#5C544C] border-[#DED7C9]'
                        }`}
                      >
                        {plan.idealFor}
                      </p>

                      <ul className="mt-6 space-y-3.5 text-sm">
                        {plan.includes.map((line) => (
                          <li key={line} className="flex items-start gap-3">
                            <Check
                              className={`w-4 h-4 mt-0.5 shrink-0 ${
                                isDark ? 'text-[#D4704E]' : 'text-[#B84F2D]'
                              }`}
                              strokeWidth={2}
                            />
                            <span
                              className={
                                isDark ? 'text-[#E8E2D8]' : 'text-[#2E2924]'
                              }
                            >
                              {line}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => scrollToContact(plan.id)}
                      className={`mt-10 w-full py-3.5 text-sm font-medium transition-colors cursor-pointer ${
                        isDark
                          ? 'bg-[#B84F2D] hover:bg-[#9E4224] text-[#F6F3EC]'
                          : 'bg-[#1C1917] hover:bg-[#B84F2D] text-[#F6F3EC]'
                      }`}
                    >
                      {plan.ctaLabel}
                    </button>
                  </div>
                );
              })}
            </div>

            <p className="mt-8 text-xs sm:text-sm text-[#5C544C] max-w-2xl leading-relaxed">
              Los precios mostrados son nuestra propuesta inicial; antes de
              iniciar definimos juntos exactamente qué incluye tu proyecto según
              las necesidades de tu negocio.
            </p>
          </div>
        </section>

        {/* CÓMO TRABAJAMOS — Marfil suave */}
        <section className="bg-[#EFEAE0] text-[#1C1917] py-16 md:py-20 border-t border-[#DED7C9]">
          <div className="mx-auto max-w-[1280px] px-6 md:px-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
              {PROCESS_STEPS.map((step) => (
                <div key={step.number} className="space-y-2.5">
                  <p className="font-display text-lg text-[#9E4224] tabular-nums">
                    {step.number}.
                  </p>
                  <h3 className="font-display text-xl text-[#1C1917]">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#5C544C]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACTO — Carbón oscuro */}
        <QuoteSection
          selectedPlan={selectedPlan}
          onPlanChange={setSelectedPlan}
        />
      </main>

      {/* QUIET FOOTER */}
      <footer className="bg-[#0F0D0C] text-[#B8B0A6] border-t border-[#26221E] py-12">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-1.5">
            <a
              href="#inicio"
              className="font-display text-2xl font-semibold tracking-tight text-[#F6F3EC] inline-block"
            >
              NTP<span className="text-[#B84F2D]">.</span>
            </a>
            <p className="text-xs text-[#8F877D]">
              Norte Tecnología Parral · Parral, Chihuahua, México
            </p>
          </div>

          <nav
            aria-label="Enlaces del pie de página"
            className="flex flex-wrap items-center gap-x-7 gap-y-2 text-sm"
          >
            <a href="#servicios" className="hover:text-[#F6F3EC] transition-colors">
              Servicios
            </a>
            <a href="#trabajo" className="hover:text-[#F6F3EC] transition-colors">
              Trabajo
            </a>
            <a href="#planes" className="hover:text-[#F6F3EC] transition-colors">
              Planes
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#F6F3EC] transition-colors"
            >
              <Instagram className="w-4 h-4" strokeWidth={1.6} />
              {INSTAGRAM_HANDLE}
            </a>
          </nav>

          <p className="text-xs text-[#8F877D]">
            © 2026 Norte Tecnología Parral
          </p>
        </div>
      </footer>

      {/* Interactive BRASA NORTE demo modal */}
      <BrasaNorteDemoModal
        activeDemo={activeDemo}
        onSelectDemo={setActiveDemo}
        onClose={() => setActiveDemo(null)}
        onRequestSimilar={handleRequestSimilar}
      />
    </div>
  );
}
