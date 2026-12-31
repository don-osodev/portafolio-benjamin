import { BUG, COLOR_BUG, COLOR_PERSONAJE, COLOR_ZORIS, GI, KIMONO, PERSONAJE, ZORIS, type ColorGi } from "@/lib/kimono";

// Un path por color: cada tramo horizontal de píxeles iguales es un rectángulo.
function trazar(filas: readonly string[]) {
  const trazos: Record<string, string> = {};
  filas.forEach((fila, y) => {
    for (const { 0: tramo, index: x } of fila.matchAll(/([a-z])\1*/g)) {
      trazos[tramo[0]] = `${trazos[tramo[0]] ?? ""}M${x} ${y}h${tramo.length}v1h-${tramo.length}z`;
    }
  });
  return Object.entries(trazos);
}

const TRAZOS_KIMONO = trazar(KIMONO);
const TRAZOS_PERSONAJE = trazar(PERSONAJE);
const TRAZOS_BUG = trazar(BUG);
const TRAZOS_ZORIS = trazar(ZORIS);

interface KimonoProps {
  gi: ColorGi;
  parche?: string;
  className?: string;
}

export function Kimono({ gi, parche, className }: KimonoProps) {
  const color: Record<string, string> = { ...GI[gi], p: parche ?? GI[gi].b };
  return (
    <svg viewBox="0 0 44 38" shapeRendering="crispEdges" aria-hidden className={className}>
      {TRAZOS_KIMONO.map(([letra, d]) => (
        <path key={letra} d={d} fill={color[letra]} />
      ))}
    </svg>
  );
}

/** Matías en kimono. Sin `titulo` es decorativo. */
export function Personaje({ titulo, className }: { titulo?: string; className?: string }) {
  return (
    <svg
      viewBox={`0 0 44 ${PERSONAJE.length}`}
      shapeRendering="crispEdges"
      role={titulo ? "img" : undefined}
      aria-label={titulo}
      aria-hidden={!titulo}
      className={className}
    >
      {TRAZOS_PERSONAJE.map(([letra, d]) => (
        <path key={letra} d={d} fill={COLOR_PERSONAJE[letra]} />
      ))}
    </svg>
  );
}

export function Bug({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 13 12" shapeRendering="crispEdges" aria-hidden className={className}>
      {TRAZOS_BUG.map(([letra, d]) => (
        <path key={letra} d={d} fill={COLOR_BUG[letra]} />
      ))}
    </svg>
  );
}

export function Zoris({ color, className }: { color: keyof typeof COLOR_ZORIS; className?: string }) {
  const colores: Record<string, string> = COLOR_ZORIS[color];
  return (
    <svg viewBox="0 0 11 12" shapeRendering="crispEdges" aria-hidden className={className}>
      {TRAZOS_ZORIS.map(([letra, d]) => (
        <path key={letra} d={d} fill={colores[letra]} />
      ))}
    </svg>
  );
}
