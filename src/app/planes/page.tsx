import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { PERSONAL_INFO } from "@/lib/data";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Planes — Matías Guajardo Donoso",
  description: "Páginas web simples para pymes que venden por WhatsApp e Instagram.",
  robots: { index: false, follow: false },
};

const PLANS = [
  {
    name: "Básico",
    price: "$70.000 – $100.000",
    period: "pago único",
    featured: false,
    features: [
      "Una página con catálogo de productos o servicios",
      "Botón directo a WhatsApp",
      "Link a Instagram y redes",
      "Subdominio gratis",
    ],
  },
  {
    name: "Estándar",
    price: "$130.000 – $180.000",
    period: "pago único",
    featured: true,
    features: [
      "Todo lo del plan Básico",
      "Dominio .cl propio incluido (primer año)",
      "Catálogo con categorías y más fotos",
      "Ajustes de textos y fotos por 30 días",
    ],
  },
  {
    name: "+ Mantención",
    price: "$10.000 – $15.000",
    period: "al mes, sobre el plan Estándar",
    featured: false,
    features: [
      "Cambios de contenido cuando los necesites",
      "Nuevos productos, precios y fotos",
      "Soporte directo por WhatsApp",
    ],
  },
] as const;

export default function PlanesPage() {
  return (
    <main className="flex-1">
      <Section className="pt-24 sm:pt-28">
        <div className="mx-auto max-w-2xl text-center">
          <Badge>Planes 2026</Badge>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            Tu negocio, con una página propia
          </h1>
          <p className="mt-4 text-base text-muted">
            Páginas simples y rápidas para negocios que venden por WhatsApp e Instagram.
            Un solo link para tu bio, con todo tu catálogo y contacto directo.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "flex flex-col rounded-3xl border border-border bg-card p-6 sm:p-8",
                plan.featured && "border-accent bg-card-hover"
              )}
            >
              {plan.featured && (
                <span className="mb-4 inline-flex w-fit items-center rounded-full bg-accent px-3 py-1 text-[11px] font-mono font-medium text-white">
                  Recomendado
                </span>
              )}
              <h2 className="font-display text-xl font-semibold text-foreground">
                {plan.name}
              </h2>
              <p className="mt-3 font-display text-2xl font-bold text-foreground sm:text-3xl">
                {plan.price}
                <span className="text-sm font-normal text-muted"> CLP</span>
              </p>
              <p className="mt-1 text-sm text-muted">{plan.period}</p>

              <ul className="mt-6 flex flex-1 flex-col gap-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2 text-sm text-muted">
                    <span className="text-accent">＋</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-14 flex max-w-lg flex-col items-center gap-4 text-center">
          <p className="text-sm text-muted">
            ¿Te interesa? Escríbeme y te preparo un ejemplo con tu negocio, sin compromiso.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground transition-all hover:border-accent"
            >
              <Mail className="h-4 w-4 text-accent" />
              {PERSONAL_INFO.email}
            </a>
            <a
              href={PERSONAL_INFO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted transition-all hover:border-accent hover:text-foreground"
            >
              <InstagramIcon className="h-4 w-4" />
              Instagram
            </a>
          </div>
        </div>
      </Section>
    </main>
  );
}
