import {useEffect, useState} from 'react';
import {ArrowUpRight, Check, Copy, Instagram} from 'lucide-react';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PLANS,
  type PlanId,
} from '../data/ntpData';

interface QuoteSectionProps {
  selectedPlan: PlanId;
  onPlanChange: (plan: PlanId) => void;
}

export function QuoteSection({selectedPlan, onPlanChange}: QuoteSectionProps) {
  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [details, setDetails] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const activePlanObj =
    PLANS.find((p) => p.id === selectedPlan) || PLANS[1];

  useEffect(() => {
    setPreparedMessage(null);
  }, [selectedPlan]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !business.trim()) {
      setError('Escribe tu nombre y el nombre de tu negocio para preparar tu mensaje.');
      return;
    }
    setError(null);

    const extra = details.trim()
      ? `\nLo que necesito: ${details.trim()}`
      : '';

    const message = `Hola NTP, soy ${name.trim()} de "${business.trim()}".\nMe interesa cotizar el plan ${activePlanObj.name} (${activePlanObj.price} MXN propuesta inicial).${extra}\n¿Podemos revisar los detalles?`;
    setPreparedMessage(message);
  };

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
    } catch {
      // Clipboard fallback silently handled
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="contacto"
      className="bg-[#141210] text-[#F6F3EC] py-20 md:py-28 border-t border-[#2F2A25]"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: Direct Instagram invitation */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-medium text-[#D4704E] tracking-wide">
              Contacto directo
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.12] text-[#F6F3EC]">
              Cuéntanos sobre tu negocio y armemos tu propuesta.
            </h2>
            <p className="text-[15px] leading-relaxed text-[#B8B0A6] max-w-md">
              Atendemos cotizaciones directamente por Instagram para platicar de
              manera ágil, resolver dudas y definir exactamente qué incluye tu
              página, menú o catálogo.
            </p>

            <div className="pt-6 border-t border-[#2F2A25] space-y-4">
              <div>
                <p className="text-xs text-[#8F877D] mb-1">Instagram oficial</p>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-display text-xl text-[#F6F3EC] hover:text-[#D4704E] transition-colors"
                >
                  <Instagram className="w-5 h-5" strokeWidth={1.6} />
                  {INSTAGRAM_HANDLE}
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
                </a>
              </div>
              <div className="text-sm text-[#B8B0A6] flex items-center flex-wrap gap-x-2">
                <span>Parral, Chihuahua</span>
                <span aria-hidden="true">·</span>
                <span>México</span>
              </div>
            </div>
          </div>

          {/* Right column: Quote message builder */}
          <div className="lg:col-span-7 bg-[#1C1917] border border-[#2F2A25] p-6 sm:p-10">
            <h3 className="font-display text-2xl text-[#F6F3EC] mb-1">
              Prepara tu cotización
            </h3>
            <p className="text-sm text-[#B8B0A6] mb-7">
              Completa estos datos para generar un mensaje claro y copiarlo en
              Instagram.
            </p>

            {preparedMessage ? (
              <div className="space-y-6">
                <div className="p-5 bg-[#141210] border border-[#2F2A25] space-y-2">
                  <div className="flex items-center gap-2 text-xs text-[#D4704E] font-medium">
                    <Check className="w-4 h-4" strokeWidth={2} />
                    Mensaje listo para enviar por Instagram
                  </div>
                  <p className="text-sm text-[#F6F3EC] whitespace-pre-line leading-relaxed pt-1">
                    {preparedMessage}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium bg-[#B84F2D] hover:bg-[#9E4224] text-[#F6F3EC] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" />
                        Mensaje copiado
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copiar mensaje
                      </>
                    )}
                  </button>

                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium border border-[#474039] hover:border-[#F6F3EC] text-[#F6F3EC] transition-colors"
                  >
                    Abrir Instagram
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => setPreparedMessage(null)}
                  className="text-xs text-[#B8B0A6] hover:text-[#F6F3EC] underline underline-offset-4 cursor-pointer"
                >
                  Editar mis datos
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Plan selector */}
                <div>
                  <label className="block text-xs text-[#B8B0A6] mb-2">
                    Plan de interés
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {PLANS.map((plan) => {
                      const active = selectedPlan === plan.id;
                      return (
                        <button
                          key={plan.id}
                          type="button"
                          onClick={() => onPlanChange(plan.id)}
                          aria-pressed={active}
                          className={`px-3.5 py-2.5 text-left border transition-colors cursor-pointer ${
                            active
                              ? 'border-[#B84F2D] bg-[#B84F2D]/15 text-[#F6F3EC]'
                              : 'border-[#2F2A25] bg-[#141210] text-[#B8B0A6] hover:border-[#5C544C]'
                          }`}
                        >
                          <div className="text-sm font-medium whitespace-nowrap truncate">
                            {plan.name}
                          </div>
                          <div className="text-xs opacity-80 tabular-nums mt-0.5">
                            {plan.price} MXN
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-xs text-[#B8B0A6] mb-1.5"
                    >
                      Tu nombre
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ej. Carlos Mendoza"
                      className="w-full px-4 py-2.5 text-sm bg-[#141210] border border-[#2F2A25] text-[#F6F3EC] placeholder:text-[#6E665E] focus:border-[#B84F2D] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="quote-business"
                      className="block text-xs text-[#B8B0A6] mb-1.5"
                    >
                      Nombre de tu negocio
                    </label>
                    <input
                      id="quote-business"
                      type="text"
                      value={business}
                      onChange={(e) => setBusiness(e.target.value)}
                      placeholder="Ej. Café del Centro"
                      className="w-full px-4 py-2.5 text-sm bg-[#141210] border border-[#2F2A25] text-[#F6F3EC] placeholder:text-[#6E665E] focus:border-[#B84F2D] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-details"
                    className="block text-xs text-[#B8B0A6] mb-1.5"
                  >
                    ¿Qué te gustaría mostrar? (opcional)
                  </label>
                  <textarea
                    id="quote-details"
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Ej. Un menú digital con fotos para mesas y enlace a mi Instagram."
                    className="w-full px-4 py-2.5 text-sm bg-[#141210] border border-[#2F2A25] text-[#F6F3EC] placeholder:text-[#6E665E] focus:border-[#B84F2D] focus:outline-none resize-none"
                  />
                </div>

                {error && (
                  <p className="text-xs text-[#E58A6D]" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full sm:w-auto px-7 py-3 text-sm font-medium bg-[#B84F2D] hover:bg-[#9E4224] text-[#F6F3EC] transition-colors cursor-pointer"
                >
                  Generar mensaje para Instagram
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
