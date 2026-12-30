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

// La cara va en la misma grilla y con colores planos, igual que el kimono.
// h pelo · j brillo · k trazo · f piel · g sombra · e oreja · m mejilla · w ojo · n cuello · r lycra
const CABEZA = [
  "..................hhhhhhhh..................",
  "................hhhhhhhhhhhh................",
  "...............hhhhhhjjjjhhhh...............",
  "..............hhhhhhjjjjjjhhhh..............",
  "..............hhhhhhhhhhhhhhhh..............",
  ".............hhhhhhhhhhhhhhkhhh.............",
  ".............hhhhhhhhhhhhkkfkhh.............",
  ".............hhkkkkhhkkkkffffkh.............",
  ".............hkffffkkfffffffffh.............",
  ".............hffkkkffffffkkkffh.............",
  "...........eehffffffffffffffffhee...........",
  "...........efhffwkkffffffkkwffhfe...........",
  "...........efgffwkkffffffkkwffgfe...........",
  "...........efgmmfffffeefffffmmgfe...........",
  "............eeggfkwwwwwwwwkfggee............",
  "...............gffkwwwwwwkffg...............",
  "...............ggffkkkkkkffgg...............",
  "................gggffffffggg................",
  ".................gggggggggg.................",
  "................clnnnnnnnnlc................",
  ".............bcccclnnnnnnnlcclb.............",
];

/** Matías con el kimono puesto: la cabeza reemplaza el cuello vacío y la lycra tapa el escote. */
export const PERSONAJE = [
  ...CABEZA,
  ...KIMONO.slice(3, 23).map((f) => f.replace(/l(\.+)l/, (_, v: string) => `l${"r".repeat(v.length)}l`)),
];

export const COLOR_PERSONAJE: Record<string, string> = {
  ...GI.blanco,
  p: "#2563eb",
  h: "#264fa6",
  j: "#3f72db",
  k: "#17357a",
  f: "#c3d3f7",
  g: "#a3bbf0",
  e: "#7f9de2",
  m: "#7f9de2",
  w: "#ffffff",
  n: "#8aa6e6",
  r: "#17357a",
};
