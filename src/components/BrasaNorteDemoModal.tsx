import {useEffect, useMemo, useState} from 'react';
import {
  Check,
  Copy,
  Minus,
  Monitor,
  Plus,
  Search,
  Smartphone,
  X,
} from 'lucide-react';
import {
  BRASA_CATALOG_PRODUCTS,
  BRASA_MENU_ITEMS,
  IMAGES,
  type CatalogProduct,
  type DemoType,
  type MenuItem,
} from '../data/ntpData';
import {ResilientImage} from './ResilientImage';

interface BrasaNorteDemoModalProps {
  activeDemo: DemoType | null;
  onSelectDemo: (type: DemoType) => void;
  onClose: () => void;
  onRequestSimilar: (type: DemoType) => void;
}

const DEMO_TABS: {id: DemoType; label: string}[] = [
  {id: 'web', label: 'Sitio web'},
  {id: 'menu', label: 'Menú digital'},
  {id: 'catalog', label: 'Catálogo digital'},
];

export function BrasaNorteDemoModal({
  activeDemo,
  onSelectDemo,
  onClose,
  onRequestSimilar,
}: BrasaNorteDemoModalProps) {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');

  useEffect(() => {
    if (!activeDemo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeDemo, onClose]);

  useEffect(() => {
    if (activeDemo === 'menu') {
      setViewport('mobile');
    } else if (activeDemo === 'web' || activeDemo === 'catalog') {
      setViewport('desktop');
    }
  }, [activeDemo]);

  if (!activeDemo) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0D0B0A]/92 backdrop-blur-sm flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="Demostración interactiva Brasa Norte"
    >
      {/* Top viewer bar */}
      <div className="shrink-0 border-b border-[#2F2A25] bg-[#141210] px-4 md:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <span className="font-display text-base font-medium text-[#F6F3EC] whitespace-nowrap shrink-0">
            BRASA NORTE
          </span>
          <span className="hidden sm:inline text-[#5C544C]" aria-hidden="true">
            ·
          </span>
          <div
            className="hidden sm:flex items-center gap-1"
            role="tablist"
            aria-label="Cambiar demostración"
          >
            {DEMO_TABS.map((tab) => {
              const active = activeDemo === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectDemo(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#B84F2D] text-[#F6F3EC]'
                      : 'text-[#B8B0A6] hover:text-[#F6F3EC]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {/* Desktop / Mobile frame toggle */}
          <div className="hidden md:flex items-center border border-[#2F2A25]">
            <button
              type="button"
              onClick={() => setViewport('desktop')}
              aria-label="Vista escritorio"
              aria-pressed={viewport === 'desktop'}
              className={`px-3 py-1.5 inline-flex items-center gap-1.5 text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                viewport === 'desktop'
                  ? 'bg-[#2F2A25] text-[#F6F3EC]'
                  : 'text-[#B8B0A6] hover:text-[#F6F3EC]'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" strokeWidth={1.5} />
              Escritorio
            </button>
            <button
              type="button"
              onClick={() => setViewport('mobile')}
              aria-label="Vista celular"
              aria-pressed={viewport === 'mobile'}
              className={`px-3 py-1.5 inline-flex items-center gap-1.5 text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                viewport === 'mobile'
                  ? 'bg-[#2F2A25] text-[#F6F3EC]'
                  : 'text-[#B8B0A6] hover:text-[#F6F3EC]'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" strokeWidth={1.5} />
              Celular
            </button>
          </div>

          <button
            type="button"
            onClick={() => onRequestSimilar(activeDemo)}
            className="hidden lg:inline-flex items-center px-4 py-1.5 text-xs font-medium bg-[#B84F2D] hover:bg-[#9E4224] text-[#F6F3EC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Quiero algo similar
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar demostración"
            className="inline-flex items-center justify-center w-10 h-10 border border-[#2F2A25] text-[#F6F3EC] hover:border-[#B84F2D] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Mobile demo tab bar */}
      <div className="sm:hidden shrink-0 border-b border-[#2F2A25] bg-[#141210] px-4 py-2 flex items-center gap-2 overflow-x-auto">
        {DEMO_TABS.map((tab) => {
          const active = activeDemo === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectDemo(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#B84F2D] text-[#F6F3EC]'
                  : 'bg-[#1E1B18] text-[#B8B0A6]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Interactive demo viewport */}
      <div className="flex-1 overflow-y-auto px-3 py-4 md:p-8 flex justify-center items-start">
        <div
          className={`w-full transition-all duration-200 border border-[#2F2A25] bg-[#141210] shadow-2xl overflow-hidden ${
            viewport === 'mobile' ? 'max-w-[400px]' : 'max-w-[1080px]'
          }`}
        >
          {/* Simulated quiet browser bar */}
          <div className="px-4 py-2.5 border-b border-[#2F2A25] bg-[#191614] flex items-center justify-between text-xs text-[#B8B0A6]">
            <span className="truncate">
              brasanorte.mx
              {activeDemo === 'menu'
                ? '/menu'
                : activeDemo === 'catalog'
                  ? '/catalogo'
                  : ''}
            </span>
            <span className="whitespace-nowrap shrink-0 text-[#8F877D]">
              Vista de prueba interactiva
            </span>
          </div>

          {activeDemo === 'web' && (
            <BrasaWebDemo onSwitchToMenu={() => onSelectDemo('menu')} />
          )}
          {activeDemo === 'menu' && <BrasaMenuDemo />}
          {activeDemo === 'catalog' && <BrasaCatalogDemo />}
        </div>
      </div>
    </div>
  );
}

function BrasaWebDemo({onSwitchToMenu}: {onSwitchToMenu: () => void}) {
  const [name, setName] = useState('');
  const [guests, setGuests] = useState('4');
  const [time, setTime] = useState('20:00');
  const [reserved, setReserved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setReserved(true);
  };

  return (
    <div className="bg-[#141210] text-[#F6F3EC]">
      {/* Mini header */}
      <div className="px-6 py-4 flex items-center justify-between border-b border-[#2F2A25]">
        <span className="font-display text-lg tracking-tight">BRASA NORTE</span>
        <button
          type="button"
          onClick={onSwitchToMenu}
          className="text-xs font-medium text-[#D4704E] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
        >
          Ver menú digital
        </button>
      </div>

      {/* Hero */}
      <div className="relative h-[340px] sm:h-[380px] overflow-hidden">
        <ResilientImage
          src={IMAGES.brasaHero}
          alt="Parrilla de leña en Brasa Norte"
          className="w-full h-full object-cover"
          fallbackTitle="Brasa Norte · Parrilla de leña"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141210] via-[#141210]/55 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 max-w-2xl">
          <p className="text-xs text-[#D4704E] mb-2">
            Parral, Chihuahua · Cocina de humo y encino
          </p>
          <h3 className="font-display text-3xl sm:text-4xl font-normal leading-tight text-[#F6F3EC]">
            Fuego lento, cortes del norte y mesa larga.
          </h3>
          <p className="mt-3 text-sm text-[#D6CFC5] leading-relaxed">
            Abrimos de martes a domingo desde la 1:00 pm. Seleccionamos carne
            madurada en seco y vegetales de la región.
          </p>
        </div>
      </div>

      {/* Story + Hours + Reservation */}
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#2F2A25] border-t border-[#2F2A25]">
        <div className="p-6 sm:p-10 space-y-6">
          <div>
            <h4 className="font-display text-2xl text-[#F6F3EC] mb-2">
              La casa
            </h4>
            <p className="text-sm text-[#B8B0A6] leading-relaxed">
              En Brasa Norte trabajamos con leña de mezquite y encino de la
              sierra. Cada platillo sale directo del hierro a la mesa para
              compartir sin prisa.
            </p>
          </div>
          <div className="pt-4 border-t border-[#2F2A25] grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-xs text-[#8F877D] mb-1">Horarios</p>
              <p className="text-[#F6F3EC]">Mar – Dom</p>
              <p className="text-[#B8B0A6] tabular-nums">13:00 – 23:00 hrs</p>
            </div>
            <div>
              <p className="text-xs text-[#8F877D] mb-1">Dirección</p>
              <p className="text-[#F6F3EC]">Calle Mercaderes 48</p>
              <p className="text-[#B8B0A6]">Centro, Parral</p>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-10 bg-[#1B1815]">
          <h4 className="font-display text-2xl text-[#F6F3EC] mb-2">
            Reservar mesa
          </h4>
          {reserved ? (
            <div className="py-6 space-y-3">
              <div className="inline-flex items-center gap-2 text-[#D4704E] text-sm font-medium">
                <Check className="w-4 h-4" strokeWidth={2} />
                Solicitud recibida (ejemplo)
              </div>
              <p className="text-sm text-[#B8B0A6] leading-relaxed">
                Mesa para <span className="text-[#F6F3EC]">{guests} personas</span>{' '}
                a nombre de <span className="text-[#F6F3EC]">{name}</span> a las{' '}
                <span className="text-[#F6F3EC] tabular-nums">{time} hrs</span>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setReserved(false);
                  setName('');
                }}
                className="mt-2 text-xs text-[#F6F3EC] underline underline-offset-4 cursor-pointer"
              >
                Hacer otra prueba
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div>
                <label className="block text-xs text-[#B8B0A6] mb-1.5">
                  Nombre
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Tu nombre"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#141210] border border-[#2F2A25] text-[#F6F3EC] placeholder:text-[#6E665E] focus:border-[#B84F2D] focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#B8B0A6] mb-1.5">
                    Personas
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#141210] border border-[#2F2A25] text-[#F6F3EC] focus:border-[#B84F2D] focus:outline-none"
                  >
                    <option value="2">2 personas</option>
                    <option value="4">4 personas</option>
                    <option value="6">6 personas</option>
                    <option value="8">8 personas</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-[#B8B0A6] mb-1.5">
                    Hora
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#141210] border border-[#2F2A25] text-[#F6F3EC] focus:border-[#B84F2D] focus:outline-none tabular-nums"
                  >
                    <option value="14:00">14:00</option>
                    <option value="16:00">16:00</option>
                    <option value="19:00">19:00</option>
                    <option value="20:00">20:00</option>
                    <option value="21:30">21:30</option>
                  </select>
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-2.5 text-sm font-medium bg-[#B84F2D] hover:bg-[#9E4224] text-[#F6F3EC] transition-colors cursor-pointer"
              >
                Confirmar reserva de prueba
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

const MENU_CATEGORIES: MenuItem['category'][] = [
  'Entradas',
  'Cortes',
  'Bebidas',
  'Postres',
];

function BrasaMenuDemo() {
  const [category, setCategory] = useState<'Todos' | MenuItem['category']>(
    'Todos',
  );
  const [order, setOrder] = useState<Record<string, number>>({});

  const filteredItems = useMemo(() => {
    if (category === 'Todos') return BRASA_MENU_ITEMS;
    return BRASA_MENU_ITEMS.filter((item) => item.category === category);
  }, [category]);

  const totalItems = Object.values(order).reduce((sum, qty) => sum + qty, 0);
  const totalPrice = BRASA_MENU_ITEMS.reduce(
    (sum, item) => sum + (order[item.id] || 0) * item.price,
    0,
  );

  const adjustQty = (id: string, delta: number) => {
    setOrder((prev) => {
      const next = Math.max(0, (prev[id] || 0) + delta);
      if (next === 0) {
        const copy = {...prev};
        delete copy[id];
        return copy;
      }
      return {...prev, [id]: next};
    });
  };

  return (
    <div className="bg-[#F6F3EC] text-[#1C1917] min-h-[540px] flex flex-col">
      {/* Header banner */}
      <div className="relative h-44 overflow-hidden">
        <ResilientImage
          src={IMAGES.brasaMenu}
          alt="Platillos de la carta digital de Brasa Norte"
          className="w-full h-full object-cover"
          fallbackTitle="Carta digital Brasa Norte"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141210]/85 via-[#141210]/40 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 p-5 text-[#F6F3EC]">
          <p className="text-xs text-[#E8DDD0]">Carta digital · Precios en MXN</p>
          <h3 className="font-display text-2xl mt-0.5">BRASA NORTE</h3>
        </div>
      </div>

      {/* Interactive category filter */}
      <div className="px-5 py-3 border-b border-[#DED7C9] bg-[#EFEAE0] flex items-center gap-1.5 overflow-x-auto">
        {(['Todos', ...MENU_CATEGORIES] as const).map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'bg-[#1C1917] text-[#F6F3EC]'
                  : 'text-[#5C544C] hover:text-[#1C1917]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Dish rows */}
      <div className="flex-1 px-5 py-4 divide-y divide-[#DED7C9]">
        {filteredItems.map((item) => {
          const qty = order[item.id] || 0;
          return (
            <div
              key={item.id}
              className="py-4 flex items-start justify-between gap-4"
            >
              <div className="min-w-0">
                <div className="flex items-baseline flex-wrap gap-x-2 gap-y-0.5">
                  <h4 className="font-display text-lg text-[#1C1917]">
                    {item.name}
                  </h4>
                  {item.note && (
                    <span className="text-xs text-[#9E4224]">
                      · {item.note}
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#5C544C] leading-relaxed mt-1">
                  {item.description}
                </p>
                <p className="text-sm font-semibold text-[#1C1917] tabular-nums mt-2">
                  ${item.price.toLocaleString('es-MX')}
                </p>
              </div>

              <div className="shrink-0 flex items-center gap-1.5 pt-1">
                {qty > 0 ? (
                  <div className="inline-flex items-center border border-[#1C1917]">
                    <button
                      type="button"
                      onClick={() => adjustQty(item.id, -1)}
                      aria-label={`Quitar ${item.name}`}
                      className="w-8 h-8 inline-flex items-center justify-center hover:bg-[#EFEAE0] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-7 text-center text-xs font-semibold tabular-nums">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => adjustQty(item.id, 1)}
                      aria-label={`Agregar ${item.name}`}
                      className="w-8 h-8 inline-flex items-center justify-center hover:bg-[#EFEAE0] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => adjustQty(item.id, 1)}
                    className="px-3 py-1.5 text-xs font-medium border border-[#DED7C9] hover:border-[#1C1917] text-[#1C1917] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Sumar
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Live table tally */}
      <div className="px-5 py-4 bg-[#1C1917] text-[#F6F3EC] flex items-center justify-between gap-4">
        <div>
          <p className="text-xs text-[#B8B0A6]">
            {totalItems === 0
              ? 'Suma platillos para calcular tu cuenta'
              : `${totalItems} ${totalItems === 1 ? 'platillo seleccionado' : 'platillos seleccionados'}`}
          </p>
          <p className="text-base font-semibold tabular-nums">
            Total estimado: ${totalPrice.toLocaleString('es-MX')} MXN
          </p>
        </div>
        {totalItems > 0 && (
          <button
            type="button"
            onClick={() => setOrder({})}
            className="text-xs text-[#D4704E] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            Limpiar
          </button>
        )}
      </div>
    </div>
  );
}

const CATALOG_CATEGORIES: CatalogProduct['category'][] = [
  'Parrilla',
  'Despensa',
  'Accesorios',
];

function BrasaCatalogDemo() {
  const [category, setCategory] = useState<'Todos' | CatalogProduct['category']>(
    'Todos',
  );
  const [query, setQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<CatalogProduct | null>(
    null,
  );
  const [cart, setCart] = useState<Record<string, number>>({});
  const [copied, setCopied] = useState(false);

  const filteredProducts = useMemo(() => {
    return BRASA_CATALOG_PRODUCTS.filter((p) => {
      const matchCat = category === 'Todos' || p.category === category;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [category, query]);

  const cartEntries = BRASA_CATALOG_PRODUCTS.filter((p) => (cart[p.id] || 0) > 0);
  const cartTotal = cartEntries.reduce(
    (sum, p) => sum + (cart[p.id] || 0) * p.price,
    0,
  );

  const addProduct = (id: string) => {
    setCart((prev) => ({...prev, [id]: (prev[id] || 0) + 1}));
  };

  const removeProduct = (id: string) => {
    setCart((prev) => {
      const next = Math.max(0, (prev[id] || 0) - 1);
      if (next === 0) {
        const copy = {...prev};
        delete copy[id];
        return copy;
      }
      return {...prev, [id]: next};
    });
  };

  const handleCopyOrder = async () => {
    const lines = cartEntries.map(
      (p) => `- ${cart[p.id]}x ${p.name} ($${(p.price * cart[p.id]).toLocaleString('es-MX')} MXN)`,
    );
    const text = `Hola Brasa Norte, me gustaría apartar:\n${lines.join('\n')}\nTotal estimado: $${cartTotal.toLocaleString('es-MX')} MXN`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard fallback ignored if blocked in iframe
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="bg-[#F6F3EC] text-[#1C1917] min-h-[540px] flex flex-col">
      {/* Header */}
      <div className="px-6 py-5 border-b border-[#DED7C9] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs text-[#9E4224]">Catálogo digital · Ejemplo</p>
          <h3 className="font-display text-2xl text-[#1C1917]">
            Despensa y parrilla
          </h3>
        </div>
        <div className="relative w-full sm:w-60">
          <Search className="w-4 h-4 text-[#5C544C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar producto..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-[#EFEAE0] border border-[#DED7C9] text-[#1C1917] placeholder:text-[#786F66] focus:border-[#B84F2D] focus:outline-none"
          />
        </div>
      </div>

      {/* Category tabs */}
      <div className="px-6 py-3 border-b border-[#DED7C9] flex items-center gap-2 overflow-x-auto">
        {(['Todos', ...CATALOG_CATEGORIES] as const).map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'bg-[#B84F2D] text-[#F6F3EC]'
                  : 'text-[#5C544C] hover:text-[#1C1917]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Detail view or Product Grid */}
      <div className="flex-1 p-6">
        {selectedProduct ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <ResilientImage
              src={IMAGES.brasaCatalog}
              alt={selectedProduct.name}
              className="w-full aspect-[4/3] object-cover"
              fallbackTitle={selectedProduct.name}
            />
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="text-xs text-[#5C544C] hover:text-[#1C1917] underline underline-offset-4 cursor-pointer"
              >
                Volver al catálogo
              </button>
              <p className="text-xs text-[#9E4224]">
                {selectedProduct.category} · {selectedProduct.origin}
              </p>
              <h4 className="font-display text-2xl text-[#1C1917]">
                {selectedProduct.name}
              </h4>
              <p className="text-sm text-[#5C544C] leading-relaxed">
                {selectedProduct.details}
              </p>
              <p className="text-xl font-semibold tabular-nums text-[#1C1917]">
                ${selectedProduct.price.toLocaleString('es-MX')} MXN{' '}
                <span className="text-xs font-normal text-[#5C544C]">
                  / {selectedProduct.unit}
                </span>
              </p>
              <p className="text-xs text-[#5C544C]">{selectedProduct.stockNote}</p>
              <button
                type="button"
                onClick={() => {
                  addProduct(selectedProduct.id);
                  setSelectedProduct(null);
                }}
                className="w-full sm:w-auto px-6 py-2.5 text-sm font-medium bg-[#1C1917] hover:bg-[#B84F2D] text-[#F6F3EC] transition-colors cursor-pointer"
              >
                Agregar a la lista
              </button>
            </div>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="py-12 text-center text-sm text-[#5C544C]">
            No encontramos productos con “{query}”.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => {
              const qty = cart[product.id] || 0;
              return (
                <div
                  key={product.id}
                  className="border border-[#DED7C9] bg-[#F6F3EC] flex flex-col justify-between p-4"
                >
                  <div>
                    <div className="text-xs text-[#5C544C] flex items-center gap-1.5 mb-2">
                      <span>{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.origin}</span>
                    </div>
                    <h4 className="font-display text-lg text-[#1C1917] leading-snug">
                      {product.name}
                    </h4>
                    <p className="text-xs text-[#5C544C] leading-relaxed mt-2">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[#DED7C9] flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold tabular-nums">
                      ${product.price.toLocaleString('es-MX')}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="text-xs text-[#5C544C] hover:text-[#1C1917] underline underline-offset-4 cursor-pointer"
                      >
                        Detalle
                      </button>
                      {qty > 0 ? (
                        <button
                          type="button"
                          onClick={() => removeProduct(product.id)}
                          className="px-2.5 py-1 text-xs font-medium bg-[#1C1917] text-[#F6F3EC] tabular-nums cursor-pointer"
                          title="Quitar uno"
                        >
                          {qty} −
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => addProduct(product.id)}
                          className="px-2.5 py-1 text-xs font-medium border border-[#1C1917] text-[#1C1917] hover:bg-[#1C1917] hover:text-[#F6F3EC] transition-colors cursor-pointer"
                        >
                          Sumar
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom order summary */}
      <div className="px-6 py-4 bg-[#1C1917] text-[#F6F3EC] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-xs text-[#B8B0A6]">
            {cartEntries.length === 0
              ? 'Selecciona productos para armar tu pedido'
              : `${cartEntries.reduce((s, p) => s + (cart[p.id] || 0), 0)} artículo(s) en tu lista`}
          </p>
          <p className="text-base font-semibold tabular-nums">
            Total estimado: ${cartTotal.toLocaleString('es-MX')} MXN
          </p>
        </div>

        {cartEntries.length > 0 && (
          <button
            type="button"
            onClick={handleCopyOrder}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium bg-[#B84F2D] hover:bg-[#9E4224] text-[#F6F3EC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Pedido copiado
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copiar pedido para mensaje
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
