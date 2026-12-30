import { GI, KIMONO, type ColorGi } from "@/lib/kimono";

// Un path por color: cada tramo horizontal de píxeles iguales es un rectángulo.
const TRAZOS: Record<string, string> = {};
KIMONO.forEach((fila, y) => {
  for (const { 0: tramo, index: x } of fila.matchAll(/([a-z])\1*/g)) {
    TRAZOS[tramo[0]] = `${TRAZOS[tramo[0]] ?? ""}M${x} ${y}h${tramo.length}v1h-${tramo.length}z`;
  }
});

interface KimonoProps {
  gi: ColorGi;
  parche?: string;
  className?: string;
}

export function Kimono({ gi, parche, className }: KimonoProps) {
  const color: Record<string, string> = { ...GI[gi], p: parche ?? GI[gi].b };
  return (
    <svg viewBox="0 0 44 38" shapeRendering="crispEdges" aria-hidden className={className}>
      {Object.entries(TRAZOS).map(([letra, d]) => (
        <path key={letra} d={d} fill={color[letra]} />
      ))}
    </svg>
  );
}
