import { ArrowRight, Gauge, Search, ShieldCheck } from "lucide-react";

import { Button } from "@/shared/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/shared/ui/card";

const pillars = [
  {
    icon: Gauge,
    title: "Rendimiento",
    description:
      "Mira cuánto tarda tu web en mostrar el contenido y qué lo está frenando.",
  },
  {
    icon: Search,
    title: "SEO",
    description:
      "Comprueba si buscadores pueden entender, rastrear e indexar tu sitio.",
  },
  {
    icon: ShieldCheck,
    title: "Buenas prácticas",
    description:
      "Detecta problemas de seguridad, accesibilidad y calidad técnica.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 py-16 sm:px-6 lg:py-24">
      <p className="text-xs font-semibold tracking-widest text-accent-strong uppercase">
        Lighthouse App
      </p>
      <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        La salud de tu web, clara y accionable.
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-pretty text-muted-foreground">
        Audita rendimiento, SEO y buenas prácticas. Entiende qué mejorar primero
        y comparte el resultado con quien lo necesita.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Button size="lg">
          Auditar mi web
          <ArrowRight className="size-4" aria-hidden="true" />
        </Button>
        <Button size="lg" variant="outline">
          Ver un ejemplo
        </Button>
      </div>

      <div className="mt-14 grid gap-4 sm:grid-cols-3">
        {pillars.map(({ icon: Icon, title, description }) => (
          <Card key={title}>
            <CardHeader>
              <div className="flex size-10 items-center justify-center rounded-md bg-accent-soft text-accent-strong">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <CardTitle className="mt-4">{title}</CardTitle>
              <CardDescription>{description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </main>
  );
}
