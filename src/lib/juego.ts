// Reglas del minijuego, sin dibujo ni React. El campo mide ALTO de alto y `ancho` cambia con la pantalla.
export const CINTURONES = [
  { nombre: "blanco", color: "#ffffff" },
  { nombre: "azul", color: "#2563eb" },
  { nombre: "morado", color: "#5b2c8c" },
  { nombre: "café", color: "#74451f" },
  { nombre: "negro", color: "#16181f" },
] as const;
export const GRADOS = 4;
export const VIDAS = 3;
export const ALTO = 600;
/** Altura de los pies. Lo que queda debajo es tatami libre para apoyar el dedo. */
export const SUELO = 490;
export const ALTO_COSA = 34;

const ANCHO_BUG = 40;
const VELOCIDAD = 640;
const MEDIO_CUERPO = 26;
const CABEZA = SUELO - 92;

export interface Cosa {
  /** Índice de la tecnología que cae, o -1 si es un bug. */
  que: number;
  centro: number;
  x: number;
  y: number;
  ancho: number;
  v: number;
}

export interface Partida {
  ancho: number;
  anchos: number[];
  x: number;
  destino: number;
  mira: 1 | -1;
  camina: boolean;
  cinturon: number;
  grados: number;
  vidas: number;
  tiempo: number;
  /** Segundos que quedan sin recibir golpes. */
  golpe: number;
  /** Segundos que quedan de festejo por subir de cinturón. */
  subida: number;
  proxima: number;
  racha: number;
  siguiente: number;
  cosas: Cosa[];
  fin?: "gano" | "perdio";
}

/** `anchos`: ancho de cada tecnología, ya medido con su letra. */
export function crearPartida(ancho: number, anchos: number[]): Partida {
  return {
    ancho, anchos, x: ancho / 2, destino: ancho / 2, mira: -1, camina: false,
    cinturon: 0, grados: 0, vidas: VIDAS, tiempo: 0, golpe: 0, subida: 0,
    proxima: 0, racha: 0, siguiente: 0, cosas: [],
  };
}

const entre = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

function soltar(p: Partida, azar: () => number) {
  // Nunca caen más de cuatro bugs seguidos, para que siempre haya algo que atrapar
  const bug = p.racha < 4 && azar() < 0.55 + p.cinturon * 0.04;
  p.racha = bug ? p.racha + 1 : 0;
  const que = bug ? -1 : p.siguiente++ % p.anchos.length;
  const ancho = bug ? ANCHO_BUG : p.anchos[que];
  // Desde el morado los bugs zigzaguean, así que parten más lejos del borde
  const borde = ancho / 2 + (bug && p.cinturon > 1 ? 34 : 4);
  // Uno de cada tres bugs cae donde está parado el jugador: quedarse quieto no sirve
  const directo = bug && azar() < 0.3;
  const centro = directo ? entre(p.x, borde, p.ancho - borde) : borde + azar() * (p.ancho - borde * 2);
  p.cosas.push({ que, centro, x: centro, y: -ALTO_COSA, ancho, v: 180 + p.cinturon * 45 + azar() * 50 });
}

function toca(p: Partida, c: Cosa) {
  const holgura = c.que < 0 ? 7 : 0;
  return (
    Math.abs(c.x - p.x) < MEDIO_CUERPO + c.ancho / 2 - holgura &&
    c.y + ALTO_COSA - holgura > CABEZA && c.y + holgura < SUELO - 8
  );
}

export function paso(p: Partida, dt: number, azar: () => number = Math.random) {
  if (p.fin) return;
  p.tiempo += dt;
  p.golpe = Math.max(0, p.golpe - dt);
  p.subida = Math.max(0, p.subida - dt);

  const meta = entre(p.destino, MEDIO_CUERPO, p.ancho - MEDIO_CUERPO);
  const avance = entre(meta - p.x, -VELOCIDAD * dt, VELOCIDAD * dt);
  p.camina = Math.abs(avance) > 0.5;
  if (p.camina) p.mira = avance > 0 ? 1 : -1;
  p.x += avance;

  p.proxima -= dt;
  if (p.proxima <= 0) {
    soltar(p, azar);
    p.proxima = 1 - p.cinturon * 0.09;
  }

  let subio = false;
  p.cosas = p.cosas.filter((c) => {
    c.y += c.v * dt;
    if (c.que < 0 && p.cinturon > 1) c.x = c.centro + Math.sin(c.y / 42) * 30;
    if (!toca(p, c)) return c.y < SUELO - ALTO_COSA;
    if (c.que < 0) {
      if (p.golpe > 0) return true;
      p.golpe = 1.2;
      if (--p.vidas === 0) p.fin = "perdio";
    } else if (!p.fin && ++p.grados === GRADOS) {
      p.grados = 0;
      p.subida = 1.2;
      subio = true;
      if (++p.cinturon === CINTURONES.length - 1) p.fin = "gano";
    }
    return false;
  });
  // Al subir de cinturón se limpian los bugs: un respiro antes de la siguiente velocidad
  if (subio) p.cosas = p.cosas.filter((c) => c.que >= 0);
}
