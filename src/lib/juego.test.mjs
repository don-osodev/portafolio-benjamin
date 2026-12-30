// npm test: juega cientos de partidas con jugadores automáticos y revisa las reglas.
import assert from "node:assert/strict";
import { ALTO_COSA, CINTURONES, SUELO, VIDAS, crearPartida, paso } from "./juego.ts";

const ANCHOS = [62, 70, 96, 108, 74, 98, 66, 84, 108];
const DT = 1 / 60;

function semilla(n) {
  return () => {
    n = (n + 0x6d2b79f5) | 0;
    let t = Math.imul(n ^ (n >>> 15), 1 | n);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function jugar(n, ancho, pensar) {
  const azar = semilla(n);
  const p = crearPartida(ancho, ANCHOS);
  for (let i = 0; !p.fin && i < 60 * 600; i++) {
    pensar(p, i);
    const { vidas, cinturon } = p;
    paso(p, DT, azar);
    assert(p.x >= 0 && p.x <= p.ancho, "se salió del tatami");
    assert(vidas - p.vidas <= 1 && p.cinturon - cinturon <= 1, "cambió de a más de uno");
  }
  return p;
}

// Persona atenta: decide cada 0,2 s, va por la tecnología más baja y rodea los bugs cercanos.
const atento = (p, i) => {
  if (i % 12) return;
  const meta = p.cosas.filter((c) => c.que >= 0 && c.y < SUELO - 120).sort((a, b) => b.y - a.y)[0];
  let x = meta?.x ?? p.x;
  for (const b of p.cosas) {
    if (b.que >= 0 || b.y < SUELO - 260 || b.y > SUELO - ALTO_COSA) continue;
    if (Math.abs(b.x - x) < 62) x = b.x + (x < b.x ? -66 : 66);
  }
  p.destino = x;
};
// Persona distraída: persigue lo que cae sin mirar los bugs.
const distraido = (p, i) => {
  if (i % 24 === 0) p.destino = p.cosas.find((c) => c.que >= 0)?.x ?? p.x;
};

for (const ancho of [340, 440]) {
  const partidas = Array.from({ length: 300 }, (_, n) => jugar(n, ancho, atento));
  const ganadas = partidas.filter((p) => p.fin === "gano");
  const torpes = Array.from({ length: 300 }, (_, n) => jugar(n, ancho, distraido));
  const tiempo = ganadas.reduce((s, p) => s + p.tiempo, 0) / ganadas.length;
  const llegan = CINTURONES.map((_, c) => torpes.filter((p) => p.cinturon === c).length);
  console.log(`ancho ${ancho}: atento gana ${Math.round(ganadas.length / 3)}% en ${tiempo.toFixed(0)} s; distraído termina en ${llegan}`);
  assert([...partidas, ...torpes].every((p) => p.fin), "hay partidas que no terminan");
  assert(ganadas.length / 300 > 0.3, "demasiado difícil para alguien atento");
  assert(torpes.filter((p) => p.fin === "gano").length / 300 < 0.1, "demasiado fácil sin esquivar");
  assert(tiempo > 20 && tiempo < 90, "dura muy poco o demasiado");
}

// Quieto y con puros bugs encima: pierde justo al tercero
const p = crearPartida(340, ANCHOS);
let golpes = 0;
while (!p.fin) {
  if (!p.cosas.length) p.cosas.push({ que: -1, centro: p.x, x: p.x, y: 300, ancho: 40, v: 200 });
  p.proxima = 1;
  const antes = p.vidas;
  paso(p, DT);
  golpes += antes - p.vidas;
}
assert.equal(p.fin, "perdio");
assert.equal(golpes, VIDAS);
console.log("reglas ok");
