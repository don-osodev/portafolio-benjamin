import { TECH_STACK } from "@/lib/data";
import { ALTO, ALTO_COSA, CINTURONES, SUELO, type Cosa, type Partida } from "@/lib/juego";
import { BUG, COLOR_BUG, COLOR_PERSONAJE, KIMONO, PERSONAJE } from "@/lib/kimono";

const MURO = "#e6eae7";
const RODAPIE = 436;
const ANCHO_CAMPO = 440;
const COLOR_PARCHE = ["#2563eb", "#10172b", "#6f7552"];

/** Matías de cuerpo entero. `pie`: 0 quieto, 1 y 2 los dos pasos al caminar. */
function cuerpo(pie: number) {
  const filas = [...PERSONAJE.slice(0, 23), ...KIMONO.slice(3, 34).map((f, i) => PERSONAJE[23 + i] ?? f)];
  while (filas.length < 68) filas.push(".".repeat(44));
  const g = filas.map((f) => [...f]);
  const rect = (x: number, y: number, w: number, h: number, c: string) => {
    for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) g[j][i] = c;
  };
  rect(1, 48, 5, 4, "f");
  rect(38, 48, 5, 4, "f");
  // Pantalón y pies
  [11, 24].forEach((x, i) => {
    const alto = pie === i + 1 ? 8 : 11;
    rect(x, 54, 9, alto, "b");
    rect(x, 54, 1, alto, "l");
    rect(x + 8, 54, 1, alto, "l");
    rect(x, 54, 9, 1, "s");
    rect(x, 54 + alto, 8, 3, "f");
  });
  // Cinturón: z la tela, y la barra de la punta
  rect(8, 44, 28, 1, "l");
  rect(8, 45, 28, 4, "z");
  rect(8, 49, 28, 1, "l");
  rect(16, 43, 6, 8, "l");
  rect(17, 44, 4, 6, "z");
  rect(12, 50, 5, 8, "l");
  rect(21, 50, 5, 8, "l");
  rect(13, 50, 3, 7, "z");
  rect(13, 54, 3, 2, "y");
  rect(22, 50, 3, 7, "z");
  rect(22, 54, 3, 2, "y");
  return g.map((f) => f.join(""));
}

function lamina(filas: readonly string[], color: Record<string, string>) {
  const c = document.createElement("canvas");
  c.width = filas[0].length;
  c.height = filas.length;
  const x = c.getContext("2d")!;
  filas.forEach((fila, j) =>
    [...fila].forEach((letra, i) => {
      if (letra === ".") return;
      x.fillStyle = color[letra];
      x.fillRect(i, j, 1, 1);
    })
  );
  return c;
}

export function crearLienzo(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!;
  const familia = getComputedStyle(canvas).fontFamily;
  const letra = (px: number) => `800 ${px}px ${familia}`;
  const pies = [0, 1, 2].map(cuerpo);
  const matias = CINTURONES.map(({ color, nombre }) =>
    pies.map((filas) => lamina(filas, { ...COLOR_PERSONAJE, z: color, y: nombre === "negro" ? "#d3222a" : "#0d0e12" }))
  );
  const bug = lamina(BUG, COLOR_BUG);
  let k = 1;
  let ancho = ANCHO_CAMPO;

  function anchos() {
    ctx.font = letra(28);
    return TECH_STACK.map((t) => ctx.measureText(t).width + 20);
  }

  return {
    /** Ajusta el lienzo a la pantalla y devuelve el ancho del campo. */
    medir() {
      const dpr = Math.min(2, devicePixelRatio || 1);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      k = canvas.height / ALTO;
      ancho = canvas.width / k;
      return Math.min(ANCHO_CAMPO, ancho);
    },
    anchos,
    /** Lo que se ve cayendo antes de empezar. Arriba solo si hay espacio al lado del texto. */
    muestra(campo: number): Cosa[] {
      const largo = anchos();
      const puestos = [[0, 0.17, 388], [-1, 0.83, 384]];
      if (ancho > campo * 1.5) puestos.push([1, 0.84, 255], [2, 0.62, 145], [-1, 0.95, 90]);
      return puestos.map(([que, x, y]) => ({ que, centro: 0, x: x * campo, y, ancho: largo[que] ?? 0, v: 0 }));
    },
    /** De un punto de la pantalla a una posición en el campo. */
    aCampo(clientX: number, campo: number) {
      const r = canvas.getBoundingClientRect();
      return ((clientX - r.left) / r.width) * ancho - (ancho - campo) / 2;
    },
    dibujar(p: Partida, jugando: boolean) {
      const px = (n: number) => Math.round(n * k) / k;
      // El píxel del dibujo mide siempre un número entero de píxeles de la pantalla
      const celda = (n: number) => Math.max(1, Math.round(n * k)) / k;
      const margen = px((ancho - p.ancho) / 2);
      ctx.setTransform(k, 0, 0, k, 0, 0);
      ctx.imageSmoothingEnabled = false;

      ctx.fillStyle = MURO;
      ctx.fillRect(0, 0, ancho, ALTO);
      if (jugando) {
        const nombre = CINTURONES[p.cinturon].nombre.toUpperCase();
        ctx.font = letra(100);
        ctx.font = letra(Math.min((ancho * 90) / ctx.measureText(nombre).width, 300));
        ctx.textAlign = "center";
        ctx.textBaseline = "alphabetic";
        ctx.fillStyle = p.subida > 0 && p.cinturon ? CINTURONES[p.cinturon].color : "#d3d9d6";
        ctx.fillText(nombre, ancho / 2, 330);
      }
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, RODAPIE - 12, ancho, 12);
      ctx.fillStyle = "#5b6143";
      ctx.fillRect(0, RODAPIE, ancho, ALTO - RODAPIE);
      ctx.fillStyle = "#6f7552";
      ctx.fillRect(margen, RODAPIE, p.ancho, ALTO - RODAPIE);
      ctx.fillStyle = "#666c4a";
      for (let x = p.ancho / 4; x < p.ancho; x += p.ancho / 4) ctx.fillRect(px(margen + x), RODAPIE, 2, ALTO - RODAPIE);
      ctx.fillRect(margen, SUELO + 34, p.ancho, 2);

      const lado = celda(1.4);
      const [w, h] = [44 * lado, 68 * lado];
      const x = px(margen + p.x);
      ctx.fillStyle = "#565c3f";
      ctx.fillRect(px(x - w * 0.36), SUELO - 3, px(w * 0.72), 8);
      const pie = p.camina ? 1 + (Math.floor(p.x / 22) & 1) : 0;
      ctx.save();
      ctx.translate(x, px(SUELO - h + (pie ? -lado : 0)));
      ctx.scale(-p.mira, 1);
      if (p.golpe > 0 && Math.floor(p.golpe * 6) % 2) ctx.globalAlpha = 0.35;
      ctx.drawImage(matias[p.cinturon][pie], -w / 2, 0, w, h);
      ctx.restore();

      if (!jugando && p.tiempo) return;
      ctx.font = letra(28);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const c of p.cosas) {
        const [cx, cy] = [px(margen + c.x), px(c.y)];
        if (c.que < 0) {
          const l = celda(3);
          ctx.drawImage(bug, cx - 6.5 * l, cy, 13 * l, 12 * l);
        } else {
          ctx.fillStyle = COLOR_PARCHE[c.que % 3];
          ctx.fillRect(px(cx - c.ancho / 2), cy, c.ancho, ALTO_COSA);
          ctx.fillStyle = "#ffffff";
          ctx.fillText(TECH_STACK[c.que], cx, cy + ALTO_COSA / 2 + 2);
        }
      }
    },
  };
}
