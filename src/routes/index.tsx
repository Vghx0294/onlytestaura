import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Minus, Plus, ShoppingBag, X, Home, Sparkles, LifeBuoy, MessageCircle, Check, ArrowRight } from "lucide-react";

import heroRing from "@/assets/hero-ring.jpg";
import productRing from "@/assets/product-ring.jpg";
import productGlasses from "@/assets/product-glasses.jpg";
import productBand from "@/assets/product-band.jpg";
import conceptImg from "@/assets/concept.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AURA Minimal Tech — O Futuro é Invisível" },
      { name: "description", content: "Vitrine conceitual da AURA: anéis, óculos e bands de tecnologia vestível em titânio minimalista." },
      { property: "og:title", content: "AURA Minimal Tech" },
      { property: "og:description", content: "Tecnologia de ponta em design escandinavo. Aura Ring, Aura Glasses, Aura Band." },
    ],
  }),
  component: AuraStore,
});

type ColorOption = { name: string; hex: string };
type Product = {
  id: string;
  name: string;
  tagline: string;
  price: number;
  image: string;
  colors: ColorOption[];
};

const COLORS: ColorOption[] = [
  { name: "Preto Fosco", hex: "#0a0a0a" },
  { name: "Prata", hex: "#c8c9cc" },
  { name: "Ouro Rosa", hex: "#d8a39a" },
];

const PRODUCTS: Product[] = [
  { id: "ring", name: "Aura Ring Titanium", tagline: "Saúde e performance em titânio.", price: 1299, image: productRing, colors: COLORS },
  { id: "glasses", name: "Aura Glasses Air", tagline: "Realidade aumentada, peso pluma.", price: 2450, image: productGlasses, colors: COLORS },
  { id: "band", name: "Aura Band Pulse", tagline: "Pulso. Dados. Silêncio.", price: 890, image: productBand, colors: COLORS },
];

type CartItem = {
  key: string;
  productId: string;
  name: string;
  color: string;
  price: number;
  image: string;
  qty: number;
};

const brl = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 2 });

function AuraStore() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [orderModal, setOrderModal] = useState(false);

  const subtotal = useMemo(() => cart.reduce((s, i) => s + i.price * i.qty, 0), [cart]);
  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart]);

  useEffect(() => {
    document.body.style.overflow = cartOpen || orderModal ? "hidden" : "";
  }, [cartOpen, orderModal]);

  const addToCart = (p: Product, color: ColorOption) => {
    const key = `${p.id}-${color.name}`;
    setCart((prev) => {
      const found = prev.find((i) => i.key === key);
      if (found) return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { key, productId: p.id, name: p.name, color: color.name, price: p.price, image: p.image, qty: 1 }];
    });
    setCartOpen(true);
  };

  const updateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0),
    );
  };

  const removeItem = (key: string) => setCart((prev) => prev.filter((i) => i.key !== key));

  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <Header cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />
      <main className="pb-28 md:pb-0">
        <Hero />
        <Collection onAdd={addToCart} />
        <Concept />
        <Footer />
      </main>

      <MobileTabBar cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />
      <FloatingCart cartCount={cartCount} onClick={() => setCartOpen(true)} />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        subtotal={subtotal}
        onQty={updateQty}
        onRemove={removeItem}
        onCheckout={() => setOrderModal(true)}
      />

      {orderModal && (
        <OrderModal items={cart} subtotal={subtotal} onClose={() => setOrderModal(false)} />
      )}
    </div>
  );
}

function Header({ cartCount, onCartOpen }: { cartCount: number; onCartOpen: () => void }) {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-6 md:h-20">
        <a href="#top" className="font-display text-sm font-bold tracking-aura text-foreground">
          A U R A
        </a>

        <nav className="hidden items-center gap-10 text-sm font-medium text-muted-foreground md:flex">
          <a href="#collection" className="transition-colors hover:text-foreground">Coleção</a>
          <a href="#concept" className="transition-colors hover:text-foreground">Conceito</a>
          <a href="#support" className="transition-colors hover:text-foreground">Suporte</a>
        </nav>

        <div className="flex justify-end">
          <button
            onClick={onCartOpen}
            aria-label="Abrir sacola"
            className="btn-press relative grid h-10 w-10 place-items-center rounded-full hover:bg-secondary"
          >
            <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-electric px-1 text-[10px] font-semibold text-electric-foreground">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 pt-16 md:pt-28">
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted-foreground">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-electric animate-pulse-dot" />
          Gen 5 · Disponível agora
        </div>

        <h1 className="font-display mt-6 text-[14vw] font-extrabold leading-[0.88] tracking-tight text-foreground md:text-[8.5rem]">
          O Futuro
          <br />
          é <span className="italic font-light">Invisível.</span>
        </h1>

        <div className="mt-10 grid items-end gap-10 md:grid-cols-[1fr_auto]">
          <p className="max-w-md text-base text-muted-foreground md:text-lg">
            Conheça o Aura Ring Gen 5. Tecnologia de ponta, saúde e performance em um anel de titânio
            minimalista. Pesa menos que um pensamento.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="#collection"
              className="btn-press group inline-flex items-center gap-3 rounded-full border border-foreground bg-background px-7 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:bg-foreground hover:text-background"
            >
              Compre Agora
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>

      <div className="relative mt-16 md:mt-24">
        <img
          src={heroRing}
          alt="Aura Ring Titanium flutuando em estúdio minimalista"
          className="mx-auto w-full max-w-6xl object-contain"
          width={1920}
          height={1080}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px border-y border-border bg-border text-foreground md:grid-cols-4">
        {[
          ["7d", "Bateria"],
          ["3.8g", "Titânio Grau 5"],
          ["IP68", "À prova d'água"],
          ["24/7", "Saúde contínua"],
        ].map(([v, l]) => (
          <div key={l} className="bg-background px-6 py-8">
            <div className="font-display text-3xl font-bold tracking-tight">{v}</div>
            <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Collection({ onAdd }: { onAdd: (p: Product, c: ColorOption) => void }) {
  return (
    <section id="collection" className="mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="flex items-end justify-between gap-6">
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Coleção 01</div>
          <h2 className="font-display mt-3 text-4xl font-bold tracking-tight md:text-6xl">
            Três objetos.<br />
            <span className="text-muted-foreground">Uma filosofia.</span>
          </h2>
        </div>
        <a href="#concept" className="hidden text-sm font-medium text-muted-foreground transition-colors hover:text-foreground md:inline">
          Sobre o design →
        </a>
      </div>

      <div className="no-scrollbar mt-12 -mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0">
        {PRODUCTS.map((p) => (
          <ProductCard key={p.id} product={p} onAdd={onAdd} />
        ))}
      </div>
    </section>
  );
}

function ProductCard({ product, onAdd }: { product: Product; onAdd: (p: Product, c: ColorOption) => void }) {
  const [color, setColor] = useState<ColorOption>(product.colors[0]);

  return (
    <article className="group flex min-w-[80vw] shrink-0 snap-start flex-col md:min-w-0">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-surface">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={1024}
          height={1024}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="font-display text-lg font-semibold tracking-tight">{product.name}</h3>
          <p className="mt-0.5 text-sm text-muted-foreground">{product.tagline}</p>
        </div>
        <div className="shrink-0 text-right">
          <div className="font-display text-base font-semibold">{brl(product.price)}</div>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-3">
        {product.colors.map((c) => {
          const active = c.name === color.name;
          return (
            <button
              key={c.name}
              onClick={() => setColor(c)}
              aria-label={c.name}
              className={`btn-press relative h-7 w-7 rounded-full border transition-all duration-200 ${
                active ? "border-foreground scale-110" : "border-border hover:border-foreground/40"
              }`}
              style={{ backgroundColor: c.hex }}
            >
              {active && (
                <span className="absolute inset-0 grid place-items-center">
                  <span className="h-1 w-1 rounded-full bg-background" />
                </span>
              )}
            </button>
          );
        })}
        <span className="ml-1 text-xs text-muted-foreground transition-opacity">{color.name}</span>
      </div>

      <button
        onClick={() => onAdd(product, color)}
        className="btn-press mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-foreground bg-background py-3 text-sm font-medium text-foreground transition-all duration-300 hover:bg-foreground hover:text-background"
      >
        Adicionar à Sacola
      </button>
    </article>
  );
}

function Concept() {
  return (
    <section id="concept" className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2 md:gap-20 md:py-32">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-background md:aspect-auto">
          <img
            src={conceptImg}
            alt="Mão usando o Aura Ring em luz natural"
            loading="lazy"
            width={1280}
            height={1536}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">
          <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Conceito</div>
          <h2 className="font-display mt-4 text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl">
            Tecnologia que<br />desaparece no corpo.
          </h2>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            <p>
              AURA nasceu de uma pergunta escandinava: <span className="text-foreground">e se a tecnologia mais avançada fosse a que você esquece que está usando?</span>
            </p>
            <p>
              Removemos botões. Removemos telas. Removemos ruído. O que sobrou foi titânio grau aeroespacial,
              sensores médicos e silêncio — moldados em objetos que pertencem ao corpo antes de pertencerem
              ao mercado.
            </p>
            <p>
              Cada peça é projetada em Estocolmo, montada à mão e calibrada para durar uma década.
            </p>
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-x-8 gap-y-3 text-sm">
            {["Titânio reciclado", "Garantia 10 anos", "Sem assinatura", "Privacidade total"].map((f) => (
              <li key={f} className="flex items-center gap-2 text-foreground">
                <Check className="h-4 w-4 text-electric" strokeWidth={2.5} />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="support" className="border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <div className="font-display text-sm font-bold tracking-aura">A U R A</div>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Minimal tech objects. Designed in Stockholm. Made to be forgotten.
            </p>
          </div>
          {[
            ["Loja", ["Aura Ring", "Aura Glasses", "Aura Band"]],
            ["Suporte", ["Entrega", "Garantia", "Contato"]],
            ["Marca", ["Conceito", "Imprensa", "Carreiras"]],
          ].map(([title, links]) => (
            <div key={title as string}>
              <div className="text-xs font-semibold uppercase tracking-widest text-foreground">{title}</div>
              <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                {(links as string[]).map((l) => (
                  <li key={l}><a href="#" className="hover:text-foreground transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-border pt-8 text-xs text-muted-foreground md:flex-row">
          <div>© {new Date().getFullYear()} AURA Minimal Tech. Todos os direitos reservados.</div>
          <div>Stockholm · São Paulo</div>
        </div>
      </div>
    </footer>
  );
}

function MobileTabBar({ cartCount, onCartOpen }: { cartCount: number; onCartOpen: () => void }) {
  const items = [
    { icon: Home, label: "Início", href: "#top" },
    { icon: Sparkles, label: "Coleção", href: "#collection" },
    { icon: LifeBuoy, label: "Suporte", href: "#support" },
  ];
  return (
    <nav className="fixed inset-x-3 bottom-3 z-40 md:hidden">
      <div className="grid grid-cols-4 items-center rounded-2xl border border-border bg-background/95 px-2 py-2 shadow-[0_8px_30px_rgba(0,0,0,0.08)] backdrop-blur-xl">
        ={items.map(({ icon: Icon, label, href }) => (
          <a key={label} href={href} className="btn-press flex flex-col items-center gap-1 rounded-xl py-2 text-[10px] font-medium text-muted-foreground active:bg-secondary">
            <Icon className="h-5 w-5" strokeWidth={1.5} />
            {label}
          </a>
        ))}
        <button onClick={onCartOpen} className="btn-press relative flex flex-col items-center gap-1 rounded-xl py-2 text-[10px] font-medium text-foreground active:bg-secondary">
          <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
          Sacola
          {cartCount > 0 && (
            <span className="absolute right-3 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-electric px-1 text-[9px] font-semibold text-electric-foreground">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}

function FloatingCart({ cartCount, onClick }: { cartCount: number; onClick: () => void }) {
  if (cartCount === 0) return null;
  return (
    <button
      onClick={onClick}
      className="btn-press fixed bottom-24 right-4 z-30 hidden h-14 w-14 place-items-center rounded-full bg-foreground text-background shadow-xl md:bottom-6 md:right-6 md:grid"
      aria-label="Carrinho rápido"
    >
      <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
      <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-electric px-1 text-[10px] font-semibold text-electric-foreground">
        {cartCount}
      </span>
    </button>
  );
}

function CartDrawer({
  open, onClose, items, subtotal, onQty, onRemove, onCheckout,
}: {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  subtotal: number;
  onQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onCheckout: () => void;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-foreground/30 backdrop-blur-sm" onClick={onClose} />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-background shadow-2xl+">
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Sua sacola</div>
            <div className="font-display mt-1 text-xl font-semibold tracking-tight">
              {items.length === 0 ? "Vazia" : `${items.reduce((s,i)=>s+i.qty,0)} ${items.reduce((s,i)=>s+i.qty,0)===1 ? "item" : "itens"}`}
            </div>
          </div>
          <button onClick={onClose} aria-label="Fechar" className="btn-press grid h-10 w-10 place-items-center rounded-full hover:bg-secondary">
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="grid h-16 w-16 place-items-center rounded-full bg-secondary">
                <ShoppingBag className="h-6 w-6 text-muted-foreground" strokeWidth={1.5} />
              </div>
              <p className="mt-4 max-w-[14rem] text-sm text-muted-foreground">
                Sua sacola está silenciosa. Escolha um objeto da coleção.
              </p>
              <button onClick={onClose} className="btn-press mt-6 rounded-full border border-foreground px-5 py-2 text-sm font-medium hover:bg-foreground hover:text-background transition-colors">
                Ver coleção
              </button>
            </div>
          ) : (
            <ul className="space-y-6">
              {items.map((i) => (
                <li key={i.key} className="flex gap-4">
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-surface">
                    <img src={i.image} alt={i.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold">{i.name}</div>
                        <div className="text-xs text-muted-foreground">{i.color}</div>
                      </div>
                      <button onClick={() => onRemove(i.key)} aria-label="Remover" className="text-muted-foreground hover:text-foreground transition-colors">
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="inline-flex items-center rounded-full border border-border">
                        <button onClick={() => onQty(i.key, -1)} className="btn-press grid h-8 w-8 place-items-center hover:bg-secondary rounded-l-full">
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium tabular-nums">{i.qty}</span>
                        <button onClick={() => onQty(i.key, 1)} className="btn-press grid h-8 w-8 place-items-center hover:bg-secondary rounded-r-full">
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="text-sm font-semibold tabular-nums">{brl(i.price * i.qty)}</div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-border bg-surface px-6 py-6">
            <div className="flex items-baseline justify-between">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Subtotal</div>
              <div className="font-display text-2xl font-bold tabular-nums">{brl(subtotal)}</div>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">Frete e impostos calculados na finalização.</p>
            <button
              onClick={onCheckout}
              className="btn-press mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground py-4 text-sm font-semibold text-background transition-all hover:bg-electric hover:text-electric-foreground"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={2} />
              Finalizar Pedido via WhatsApp
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

function OrderModal({ items, subtotal, onClose }: { items: CartItem[]; subtotal: number; onClose: () => void }) {
  const message = useMemo(() => {
    const lines = ["Olá! Gostaria de finalizar este pedido AURA:", ""];
    items.forEach((i) => lines.push(`• ${i.qty}× ${i.name} — ${i.color} — ${brl(i.price * i.qty)}`));
    lines.push("", `Subtotal: ${brl(subtotal)}`);
    return lines.join("\n");
  }, [items, subtotal]);

  // Função para abrir a rota real externa do WhatsApp
  const sendWhatsApp = () => {
    // Insira seu número de telefone com o código do país no lugar do XXXXXXXXXXX (ex: 5561999999999)
    const phone = "55XXXXXXXXXXX"; 
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center px-4">
      <div className="absolute inset-0 bg-foreground/40 backdrop-blur-md" onClick={onClose} />
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-border bg-background shadow-2xl">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <span className="inline-block h-2 w-2 rounded-full bg-electric animate-pulse-dot" />
            Confirmar Envio
          </div>
          <button onClick={onClose} className="btn-press grid h-9 w-9 place-items-center rounded-full hover:bg-secondary">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="px-6 py-6">
          <div className="rounded-xl border border-border bg-surface p-4">
            <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-foreground">{message}</pre>
          </div>
          <div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
            <Check className="h-4 w-4 text-electric" strokeWidth={2.5} />
            Seu pedido será enviado formatado diretamente para o WhatsApp.
          </div>
          <button
            onClick={sendWhatsApp}
            className="btn-press mt-6 inline-flex w-full items-center justify-center rounded-full bg-foreground py-3.5 text-sm font-semibold text-background hover:bg-electric hover:text-electric-foreground transition-colors"
          >
            Abrir WhatsApp e Enviar
          </button>
        </div>
      </div>
    </div>
  );
}