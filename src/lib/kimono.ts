// Kimono en pixel art. Se usa como SVG en la página
// y como vóxeles en la sala 3D. b base · s sombra · l línea · c solapa · p parche
export const KIMONO = [
  "..................ssssssss..................",
  "................blsssssssslb................",
  ".............bcccclssssssslcclb.............",
  "..........bbbbbcccl......lccclbbbb..........",
  "........bbbbbbbccccl.....lcclbbbbbbb........",
  "......bbbbbbbbbbcccl....lccclbbbbbbbbb......",
  ".....bbbbbbbbbbbccccl...lccclbbbbbbbbbb.....",
  "...bbbbbbbbbbbbbbcccl...lcclbbbbbbbbbbbbb...",
  ".bbbbbbbbbbbbbbbbccccl.lccclbbbbbbbbbbbbbbb.",
  ".bbbbbbbbbbbbbbbbbccccllccclbbbbbbbbbbbbbbb.",
  ".bbbbbbbbbbbbbbbbbcccclccclbbbbbbbbbbbbbbbb.",
  ".bbbbbbbbbbbbbbbbbbccclccclbbbbbbbbbbbbbbbb.",
  ".bbbbbbblbbbbbbbbbbccclccclbbbbbbbblbbbbbbb.",
  ".bbbbbbblbbbbbbbbbbbclccclbbbpppppblbbbbbbb.",
  ".bbbbbbblbbbbbbbbbbbclccclbbbpppppblbbbbbbb.",
  ".bbbbbbblbbbbbbbbbbbblccclbbbpppppblbbbbbbb.",
  ".bbbbbbblbbbbbbbbbbblcccllbbbpppppblbbbbbbb.",
  ".bbbbbbblbbbbbbbbbbblccclclbbpppppblbbbbbbb.",
  "bbbbbbbblbbbbbbbbbblcccclcclbbbbbbblbbbbbbbb",
  "bbbbbbbblbbbbbbbbbblccclccclbbbbbbblbbbbbbbb",
  "bbbbbbbblbbbbbbbbbblccclcccclbbbbbblbbbbbbbb",
  "bbbbbbbblbbbbbbbbblccclbcccclbbbbbblbbbbbbbb",
  "bbbbbbbblbbbbbbbbblccclbccccclbbbbblbbbbbbbb",
  "bbbbbbbblbbbbbbbblcccclbbcccclbbbbblbbbbbbbb",
  "bbbbbbb.lbbbbbbbblccclbbbccccclbbbbl.bbbbbbb",
  "sssssss.lbbbbbbbblccclbbbbbbbbbbbbbl.sssssss",
  "sssssss.lbbbbbbblcccclbbbbbbbbbbbbbl.sssssss",
  "sssssss.lbbbbbbblccclbbbbbbbbbbbbbbl.sssssss",
  "........lbbbbbblcccclbbbbbbbbbbbbbbl........",
  "........lbbbbbblcccclbbbbbbbbbbbbbbl........",
  "........lbbbbbblccclbbbbbbbbbbbbbbbl........",
  "........lbbbbblcccclbbbbbbbbbbbbbbbl........",
  "........lbbbbblcccclbbbbbbbbbbbbbbbl........",
  "........lbbbbblccclbbbbbbbbbbbbbbbbl........",
  "........ssssslcccclsssssssssssssssss........",
  "........lbbbblcccclbbbbbbbbbbbbbbbbl........",
  "........lbbblcccclbbbbbbbbbbbbbbbbbl........",
  "........sssslcccclssssssssssssssssss........",
] as const;

export const GI = {
  blanco: { b: "#f1f5fd", s: "#d0dcf4", l: "#96b0e8", c: "#ffffff" },
  azul: { b: "#2f5fc4", s: "#264fa6", l: "#17357a", c: "#3f72db" },
  negro: { b: "#262a33", s: "#1c1f26", l: "#0d0e12", c: "#343a46" },
} as const;

export type ColorGi = keyof typeof GI;

// La cabeza va en la misma grilla y con colores planos, igual que el kimono: de medio lado y sin boca.
// h pelo · j brillo · d pelo en sombra · k ojos · f piel · i luz · g sombra · e y n sombra fuerte · r lycra
const CABEZA = [
  "................hhhhhhhhhhh.................",
  ".............hhhhhhhhhhhhhhhh...............",
  "............hhhhhjjjjjjhhhhhhh..............",
  "...........hhhhjjjjjjjhhhhhhhhh.............",
  "...........hhhjjjhhhhhhhhhhhhhh.............",
  "...........hhhhhhhhhhhhhjjjhddd.............",
  "...........hhhhhhhhhhhhhhhhhddd.............",
  "...........hhhhhfffhhhhhhhhhddd.............",
  "...........hhiifffffffhhhhhhddd.............",
  "............iiifffffffggddhhddd.............",
  "............iikkffffkkggddhhddd.............",
  "............iikkffffkkgggggghhh.............",
  "............iikkffffkkggggeghhh.............",
  "............iikkffffkkggggeghhh.............",
  "............iiifffffffgggegghhh.............",
  "............iiifffffffggggeehhh.............",
  "............iiifffffffggggeedd..............",
  "............iiifffffffggggeeee..............",
  "............ffffffffffgggeeeee..............",
  "............ffffffffffeeeeee................",
  ".............gggggeeeeeeee..................",
  "................clnnnnnnnnlc................",
  ".............bcccclnnnnnnnlcclb.............",
];

/** Matías con el kimono puesto: la cabeza reemplaza el cuello vacío y la lycra tapa el escote. */
export const PERSONAJE = [
  ...CABEZA,
  ...KIMONO.slice(3, 21).map((f) => f.replace(/l(\.+)l/, (_, v: string) => `l${"r".repeat(v.length)}l`)),
];

export const COLOR_PERSONAJE: Record<string, string> = {
  ...GI.blanco,
  p: "#2563eb",
  r: "#17357a",
  f: "#e6b48c",
  i: "#eabe9c",
  g: "#d5a47f",
  e: "#c0916f",
  h: "#33261f",
  j: "#4e423c",
  d: "#271d18",
  k: "#1b1a20",
  n: "#c0916f",
};

// Bug del minijuego: de frente y cabeza abajo, porque viene cayendo
export const BUG = [
  "....rrkrr....",
  "...rrrkrrr...",
  "k.rrrrkrrrr.k",
  ".krrorkrorrk.",
  "..rrrrkrrrr..",
  "kkrrorkrorrkk",
  "..rrrrkrrrr..",
  ".k.kkkkkkk.k.",
  "k..kwkkkwk..k",
  "....kkkkk....",
  "...k.....k...",
  "..k.......k..",
];

export const COLOR_BUG: Record<string, string> = { r: "#d3222a", o: "#8f1418", k: "#0d0e12", w: "#ffffff" };

// Un par de zoris visto desde arriba, para el contador de visitas. a suela · b tira
export const ZORIS = [
  ".aaa...aaa.",
  "aaaaa.aaaaa",
  "aabaa.aabaa",
  "ababa.ababa",
  "baaab.baaab",
  "aaaaa.aaaaa",
  "aaaaa.aaaaa",
  "aaaaa.aaaaa",
  "aaaaa.aaaaa",
  "aaaaa.aaaaa",
  "aaaaa.aaaaa",
  ".aaa...aaa.",
] as const;

export const COLOR_ZORIS = {
  paja: { a: "#ecdcae", b: "#10172b" },
  tuyo: { a: "#ffffff", b: "#5b2c8c" },
} as const;
