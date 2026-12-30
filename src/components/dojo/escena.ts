import * as THREE from "three";
import { CINTURON, PARCHES, PROJECTS, SECCIONES } from "@/lib/data";
import { GI, KIMONO } from "@/lib/kimono";

// Sala del dojo en metros. La calle está en z > 0, la fachada en z = 0 y la sala va de z = 0 a z = -18.
const ANCHO = 14;
const FONDO = 18;
const ALTO = 3.6;
const PX = 0.028; // tamaño de un píxel del kimono colgado

const LETRAS: Record<string, string> = {
  B: "11110 10001 10001 11110 10001 10001 11110",
  D: "11110 10001 10001 10001 10001 10001 11110",
  O: "01110 10001 10001 10001 10001 10001 01110",
  N: "10001 11001 10101 10011 10001 10001 10001",
  S: "01111 10000 10000 01110 00001 00001 11110",
};

type Punto = [number, number, number];
type Pose = { t: number; pos: Punto; mira: Punto };

const zKimono = (i: number) => -3.4 - i * 1.35;

/** Recorrido de la cámara: t es el número de sección (0 entrada … 4 contacto). */
function recorrido(proyecto: number): Pose[] {
  const z = zKimono(proyecto) - 1.15;
  return [
    { t: 0, pos: [0, 1.75, 9.5], mira: [0, 0.65, 0] },
    { t: 0.45, pos: [2.3, 1.65, 1.6], mira: [1.9, 1.6, -6] },
    { t: 0.65, pos: [1.9, 1.6, -1.6], mira: [-1.5, 1.5, -7] },
    { t: 1, pos: [-1.5, 1.6, z], mira: [-6.2, 1.55, z] },
    { t: 2, pos: [-0.3, 3.1, -7.1], mira: [-0.2, 0, -9.7] },
    { t: 3, pos: [0, 1.6, -12.4], mira: [0, 1.55, -FONDO] },
    { t: 3.5, pos: [-1, 1.6, -9], mira: [5, 1.5, -10] },
    { t: 4, pos: [-0.8, 1.6, -4.5], mira: [5.5, 1.35, -4.3] },
  ];
}

const suave = (x: number) => x * x * (3 - 2 * x);
const limitar = (x: number) => Math.min(1, Math.max(0, x));

export async function crearEscena(canvas: HTMLCanvasElement, forzar: boolean) {
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Sin tarjeta gráfica real esto lanza un error y queda la versión simple.
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, failIfMajorPerformanceCaveat: !forzar });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;

  const escena = new THREE.Scene();
  escena.background = new THREE.Color("#0a1029");
  const camara = new THREE.PerspectiveCamera(45, 1, 0.05, 60);
  const tocables: { obj: THREE.Object3D; accion: () => void }[] = [];

  const fuente = getComputedStyle(document.querySelector(".dojo")!)
    .getPropertyValue("--fuente-letrero")
    .split(",")[0]; // sin la fuente de respaldo: apunta a Arial local y falla donde no existe
  await document.fonts.load(`800 100px ${fuente}`).catch(() => {});

  // ---------- piezas ----------
  const cubo = new THREE.BoxGeometry(1, 1, 1);
  const mate = (color: string) => new THREE.MeshLambertMaterial({ color });

  function caja(tam: Punto, pos: Punto, material: THREE.Material, sombra = true, padre: THREE.Object3D = escena) {
    const m = new THREE.Mesh(cubo, material);
    m.scale.set(...tam);
    m.position.set(...pos);
    m.castShadow = sombra;
    m.receiveShadow = true;
    padre.add(m);
    return m;
  }

  /** Dibuja filas de texto como bloques: cada tramo de letras iguales es una caja. */
  function bloques(filas: readonly string[], px: number, prof: number, color: Record<string, string>, material?: THREE.Material) {
    const tramos = filas.flatMap((fila, y) =>
      [...fila.matchAll(/([^.])\1*/g)].map((m) => ({ x: m.index, y, n: m[0].length, c: m[1] }))
    );
    const malla = new THREE.InstancedMesh(cubo, material ?? new THREE.MeshLambertMaterial(), tramos.length);
    const m4 = new THREE.Matrix4();
    const tono = new THREE.Color();
    tramos.forEach(({ x, y, n, c }, i) => {
      const d = c === "c" || c === "p" ? prof * 1.5 : prof;
      m4.makeScale(n * px, px, d).setPosition((x + n / 2 - filas[0].length / 2) * px, -(y + 0.5) * px, d / 2);
      malla.setMatrixAt(i, m4);
      malla.setColorAt(i, tono.set(color[c]));
    });
    malla.castShadow = true;
    malla.receiveShadow = true;
    return malla;
  }

  function palabra(texto: string, px: number, prof: number, color: string, material?: THREE.Material) {
    const filas = Array.from({ length: 7 }, (_, y) =>
      [...texto].map((l) => LETRAS[l].split(" ")[y].replaceAll("0", ".")).join(".")
    );
    return bloques(filas, px, prof, { "1": color }, material);
  }

  /** Texto plano con la letra del sitio, para vidrio y parches. */
  function texto(t: string, alto: number, color: string, fondo?: string) {
    const c = document.createElement("canvas");
    const g = c.getContext("2d")!;
    const f = `800 150px ${fuente}`;
    g.font = f;
    const aire = fondo ? 36 : 8;
    c.width = Math.ceil(g.measureText(t).width) + aire * 2;
    c.height = 180;
    if (fondo) {
      g.fillStyle = fondo;
      g.fillRect(0, 0, c.width, c.height);
    }
    g.font = f;
    g.fillStyle = color;
    g.textBaseline = "middle";
    g.fillText(t, aire, 98);
    const mapa = new THREE.CanvasTexture(c);
    mapa.colorSpace = THREE.SRGBColorSpace;
    mapa.anisotropy = 8;
    const malla = new THREE.Mesh(
      new THREE.PlaneGeometry((alto * c.width) / c.height, alto),
      new THREE.MeshBasicMaterial({ map: mapa, transparent: !fondo })
    );
    return malla;
  }

  // ---------- sala ----------
  const blanco = mate("#f2f4f2");
  const zocalo = mate("#d5dbd8");
  const oscuro = mate("#101a3c");
  const madera = mate("#8d6a4a");

  caja([ANCHO, 0.1, FONDO], [0, -0.09, -FONDO / 2], mate("#4b5137"));
  caja([ANCHO, 0.06, 2.4], [0, 0, -1.2], madera);
  caja([ANCHO, 0.1, FONDO], [0, ALTO + 0.05, -FONDO / 2], blanco, false);
  caja([0.2, ALTO, FONDO], [-ANCHO / 2 - 0.1, ALTO / 2, -FONDO / 2], blanco, false);
  caja([0.2, ALTO, FONDO], [ANCHO / 2 + 0.1, ALTO / 2, -FONDO / 2], blanco, false);
  caja([ANCHO, ALTO, 0.2], [0, ALTO / 2, -FONDO - 0.1], blanco, false);
  // muros acolchados hasta media altura
  caja([0.08, 1.1, FONDO - 2.4], [-ANCHO / 2 + 0.04, 0.55, -FONDO / 2 - 1.2], zocalo, false);
  caja([0.08, 1.1, FONDO - 5.4], [ANCHO / 2 - 0.04, 0.55, -FONDO / 2 - 2.7], zocalo, false);
  for (const [x, z] of [[3.4, -6.6], [3.4, -12], [-3.6, -15.4]]) {
    caja([0.5, ALTO, 0.5], [x, ALTO / 2, z], blanco);
    caja([0.62, 1.5, 0.62], [x, 0.75, z], zocalo);
  }

  // tatami: planchas de 2×1 separadas por su junta
  {
    const columnas = ANCHO / 2;
    const filas = Math.floor(FONDO - 2.4);
    const planchas = new THREE.InstancedMesh(cubo, new THREE.MeshLambertMaterial(), columnas * filas);
    const m4 = new THREE.Matrix4();
    const tono = new THREE.Color();
    for (let f = 0; f < filas; f++) {
      for (let c = 0; c < columnas; c++) {
        const i = f * columnas + c;
        const borde = c === 0 || c === columnas - 1 || f === 0 || f === filas - 1;
        m4.makeScale(1.985, 0.06, 1.025).setPosition(-ANCHO / 2 + c * 2 + 1, 0, -2.4 - 0.52 - f * 1.04);
        planchas.setMatrixAt(i, m4);
        planchas.setColorAt(i, tono.set(borde ? "#7d827d" : (f + c) % 2 ? "#7f865f" : "#787f59"));
      }
    }
    planchas.receiveShadow = true;
    escena.add(planchas);
  }

  // luces del techo: parten apagadas y se encienden de adelante hacia atrás
  const tubos = Array.from({ length: 5 }, (_, i) => {
    const z = -2 - i * 3.6;
    const material = new THREE.MeshBasicMaterial({ color: "#59607a" });
    caja([9.5, 0.05, 0.12], [0, ALTO - 0.03, z], material, false);
    const luz = new THREE.PointLight("#f4f7ff", 0, 10, 1.2);
    luz.position.set(0, ALTO - 1.3, z);
    escena.add(luz);
    return { material, luz, nivel: 0 };
  });
  const ambiente = new THREE.HemisphereLight("#f1f4ff", "#d3d6d0", 0.5);
  const sol = new THREE.DirectionalLight("#ffffff", 0);
  sol.position.set(3.5, 14, -5);
  sol.target.position.set(0, 0, -9);
  sol.castShadow = true;
  sol.shadow.mapSize.set(2048, 2048);
  sol.shadow.radius = 6;
  sol.shadow.bias = -0.0006;
  Object.assign(sol.shadow.camera, { left: -10, right: 10, top: 11, bottom: -11, near: 1, far: 24 });
  const recepcion = new THREE.PointLight("#ffd2a0", 20, 10, 1.4);
  recepcion.position.set(0, 2.9, -1.6);
  escena.add(ambiente, sol, sol.target, recepcion);

  // ---------- fachada ----------
  caja([40, 0.1, 24], [0, -0.1, 12], mate("#1b2446"), false);
  caja([40, 0.06, 3], [0, -0.02, 1.6], mate("#28335c"), false);
  caja([13, 9, 0.3], [-11.9, 4.5, 0], oscuro, false);
  caja([13, 9, 0.3], [9.9, 4.5, 0], oscuro, false);
  caja([10, 6, 0.3], [-0.9, 5.9, 0], oscuro, false);
  caja([6.4, 0.35, 0.3], [-2.2, 0.17, 0], oscuro, false);
  caja([0.14, 2.9, 0.2], [1.1, 1.45, 0], oscuro, false);
  caja([13, 1.05, 0.7], [-0.9, 3.4, 0.35], mate("#1c3fb0"), false);
  const cartel = palabra("BDONOSO", 0.085, 0.06, "#ffffff", new THREE.MeshBasicMaterial());
  cartel.position.set(-2.2, 3.7, 0.7);
  escena.add(cartel);
  const brillo = new THREE.PointLight("#6f95ff", 14, 9, 1.4);
  brillo.position.set(-0.9, 2.6, 2.6);
  escena.add(brillo);

  const vidrio = new THREE.MeshBasicMaterial({ color: "#a9c2ff", transparent: true, opacity: 0.1, depthWrite: false });
  caja([6.4, 2.6, 0.03], [-2.2, 1.6, 0], vidrio, false);
  const puerta = caja([2, 2.9, 0.04], [2.2, 1.45, 0.02], vidrio, false);
  caja([0.05, 0.45, 0.06], [-0.42, -0.08, 1], new THREE.MeshBasicMaterial({ color: "#ffffff" }), false, puerta);

  const irA = (id: string) => () =>
    document.getElementById(id)?.scrollIntoView({ behavior: quieto ? "auto" : "smooth" });
  tocables.push({ obj: puerta, accion: irA("proyectos") });
  SECCIONES.slice(1).forEach((s, i) => {
    const rotulo = texto(s.nombre.toUpperCase(), 0.44, "#ffffff");
    const ancho = (rotulo.geometry as THREE.PlaneGeometry).parameters.width;
    rotulo.position.set(0.8 - ancho / 2, 2.45 - i * 0.46, 0.05);
    escena.add(rotulo);
    tocables.push({ obj: rotulo, accion: irA(s.id) });
  });

  // ---------- perchero: un kimono por proyecto ----------
  const metal = mate("#2a3145");
  caja([0.05, 0.05, 11.2], [-6.25, 2.42, -8.1], metal);
  for (const z of [-2.7, -8.1, -13.5]) caja([0.75, 0.05, 0.05], [-6.6, 2.42, z], metal);
  const kimonos = PROJECTS.map((p, i) => {
    const grupo = new THREE.Group();
    const tela = bloques(KIMONO, PX, 0.1, { ...GI[p.gi], p: p.parche });
    tela.position.set(0, -0.14, -0.05);
    grupo.add(tela);
    caja([0.02, 0.2, 0.02], [0, -0.05, 0], metal, true, grupo);
    caja([0.62, 0.03, 0.05], [0, -0.17, 0], metal, true, grupo);
    grupo.rotation.y = Math.PI / 2;
    grupo.position.set(-6.25, 2.42, zKimono(i));
    escena.add(grupo);
    tocables.push({
      obj: tela,
      accion: () => window.dispatchEvent(new CustomEvent("dojo:elegir", { detail: i })),
    });
    return grupo;
  });

  // ---------- stack: kimono extendido con parches ----------
  {
    const px = 0.066;
    const grupo = new THREE.Group();
    grupo.add(bloques(KIMONO, px, 0.05, { ...GI.blanco, p: GI.blanco.b }));
    const tonos = ["#2563eb", "#10172b", "#5d6343"];
    let x = 0;
    let y = 0.72;
    const filas: THREE.Mesh[][] = [[]];
    PARCHES.forEach((t, i) => {
      const parche = texto(t, 0.27, "#ffffff", tonos[i % 3]);
      const ancho = (parche.geometry as THREE.PlaneGeometry).parameters.width;
      if (x + ancho > 1.72) {
        filas.push([]);
        x = 0;
      }
      filas.at(-1)!.push(parche);
      x += ancho + 0.07;
    });
    for (const fila of filas) {
      const anchos = fila.map((m) => (m.geometry as THREE.PlaneGeometry).parameters.width);
      let cx = -(anchos.reduce((a, b) => a + b, 0) + 0.07 * (fila.length - 1)) / 2;
      fila.forEach((m, i) => {
        m.position.set(cx + anchos[i] / 2, -y, 0.085);
        cx += anchos[i] + 0.07;
        grupo.add(m);
      });
      y += 0.34;
    }
    grupo.rotation.x = -Math.PI / 2;
    grupo.position.set(0.72, 0.04, -10.95);
    escena.add(grupo);
  }

  // ---------- saco: se mueve al tocarlo ----------
  const saco = new THREE.Group();
  {
    const cuero = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 1.35, 20), blanco);
    cuero.position.y = -1.55;
    cuero.castShadow = true;
    const marca = palabra("BD", 0.026, 0.05, CINTURON.color);
    marca.position.set(0, -1.35, 0.16);
    saco.add(cuero, marca);
    caja([0.02, 0.9, 0.02], [0, -0.45, 0], metal, true, saco);
    saco.position.set(1.3, ALTO, -6.6);
    escena.add(saco);
  }
  let angulo = 0;
  let impulso = 0;
  tocables.push({ obj: saco, accion: () => { impulso += 2.2; } });

  // ---------- muro del fondo ----------
  const relieve = palabra("BDONOSO", 0.15, 0.09, "#ffffff");
  relieve.position.set(0, 3.28, -FONDO);
  escena.add(relieve);
  const personaje = await new THREE.TextureLoader().loadAsync("/dojo/personaje.png");
  personaje.colorSpace = THREE.SRGBColorSpace;
  personaje.magFilter = THREE.NearestFilter;
  const recorte = (alto: number) =>
    new THREE.Mesh(
      new THREE.PlaneGeometry((alto * 120) / 112, alto),
      new THREE.MeshBasicMaterial({ map: personaje, transparent: true, alphaTest: 0.5 })
    );
  caja([1.7, 1.5, 0.08], [-2.35, 1, -FONDO + 0.05], mate("#10172b"));
  caja([1.58, 1.38, 0.02], [-2.35, 1, -FONDO + 0.1], new THREE.MeshBasicMaterial({ color: "#2563eb" }), false);
  const retrato = recorte(1.2);
  retrato.position.set(-2.35, 0.91, -FONDO + 0.12);
  escena.add(retrato);

  // cinturones en el muro derecho; el morado va más afuera
  ["#f4f4f2", "#1f4fb8", CINTURON.color, "#5a3a22", "#15161a"].forEach((color, i) => {
    const x = ANCHO / 2 - (color === CINTURON.color ? 0.14 : 0.06);
    caja([0.06, 0.13, 2.2], [x, 2.75 - i * 0.24, -9.4], mate(color));
    caja([0.07, 0.13, 0.3], [x, 2.75 - i * 0.24, -8.6], mate(i === 4 ? "#b3202a" : "#15161a"));
  });

  // ---------- mesón de contacto ----------
  caja([0.7, 1, 3], [4.7, 0.52, -3.2], mate("#2458d6"));
  for (let i = 0; i < 20; i++) caja([0.04, 0.94, 0.07], [4.34, 0.52, -4.62 + i * 0.15], mate("#1c49bb"), false);
  caja([0.9, 0.08, 3.2], [4.7, 1.06, -3.2], blanco);
  const recepcionista = recorte(1.35);
  recepcionista.position.set(5.5, 1.62, -3.1);
  recepcionista.rotation.y = -Math.PI / 2;
  escena.add(recepcionista);

  // ---------- movimiento ----------
  const portada = document.getElementById("entrada")!;
  let proyecto = 0;
  let destinoT = 0;
  let t = -1;
  let entro = 0;
  let cuadro = 0;
  let antes = 0;
  let lentos = 0;
  const pos = new THREE.Vector3();
  const mira = new THREE.Vector3();
  const destinoPos = new THREE.Vector3();
  const destinoMira = new THREE.Vector3();

  function calcularPose(en: number) {
    const base = Math.floor(en);
    const s = base + suave(en - base);
    const poses = recorrido(proyecto);
    const j = Math.max(1, poses.findIndex((p) => p.t >= s));
    const [a, b] = [poses[j - 1], poses[j]];
    const f = limitar((s - a.t) / (b.t - a.t));
    destinoPos.set(...a.pos).lerp(new THREE.Vector3(...b.pos), f);
    destinoMira.set(...a.mira).lerp(new THREE.Vector3(...b.mira), f);
  }

  function leerScroll() {
    const topes = SECCIONES.map((s) => document.getElementById(s.id)!.offsetTop);
    const y = window.scrollY + 1;
    const i = Math.max(0, topes.findLastIndex((tope) => y >= tope));
    destinoT = i >= topes.length - 1 ? topes.length - 1 : i + (y - topes[i]) / (topes[i + 1] - topes[i]);
    // el nombre se va antes de que la sala se ilumine detrás
    portada.style.opacity = String(1 - limitar((destinoT - 0.12) / 0.22));
    if (quieto) destinoT = Math.round(destinoT);
    pedir();
  }

  function pedir() {
    if (!cuadro) cuadro = requestAnimationFrame(dibujar);
  }

  function dibujar(ahora: number) {
    cuadro = 0;
    // 20 cuadros seguidos bajo 12 por segundo: el equipo no da y es mejor la versión simple
    lentos = antes && ahora - antes > 83 ? lentos + 1 : 0;
    if (lentos > 20 && !forzar) return canvas.dispatchEvent(new Event("dojo:lento"));
    const dt = Math.min(0.05, antes ? (ahora - antes) / 1000 : 0.016);
    antes = ahora;
    let sigue = false;

    calcularPose(destinoT);
    if (t < 0 || quieto) {
      pos.copy(destinoPos);
      mira.copy(destinoMira);
    } else {
      const k = 1 - Math.exp(-dt * 5);
      pos.lerp(destinoPos, k);
      mira.lerp(destinoMira, k);
      if (pos.distanceTo(destinoPos) > 0.002 || mira.distanceTo(destinoMira) > 0.002) sigue = true;
    }
    t = destinoT;
    camara.position.copy(pos);
    camara.lookAt(mira);

    // la puerta corre cuando la cámara se acerca
    const abierta = limitar((6 - pos.z) / 3.5);
    puerta.position.x = 2.2 + suave(abierta) * 1.9;

    // luces: una cada 160 ms desde que se cruza la puerta
    if (!entro && pos.z < 3.2) entro = ahora;
    tubos.forEach((tubo, i) => {
      const meta = entro && (quieto || ahora - entro > i * 160) ? 1 : 0;
      tubo.nivel = quieto ? meta : tubo.nivel + (meta - tubo.nivel) * (1 - Math.exp(-dt * 14));
      if (entro && tubo.nivel < 0.995) sigue = true;
      tubo.material.color.set("#59607a").lerp(new THREE.Color("#ffffff"), tubo.nivel);
      tubo.luz.intensity = tubo.nivel * 1.3;
    });
    const nivel = tubos.reduce((s, x) => s + x.nivel, 0) / tubos.length;
    ambiente.intensity = 0.5 + nivel * 2.05;
    recepcion.intensity = 20 - nivel * 16;
    sol.intensity = nivel * 1;

    kimonos.forEach((k, i) => {
      const meta = i === proyecto && destinoT > 0.4 && destinoT < 1.6 ? -5.75 : -6.25;
      const d = meta - k.position.x;
      k.position.x += quieto ? d : d * (1 - Math.exp(-dt * 9));
      if (Math.abs(d) > 0.002) sigue = true;
    });

    if (Math.abs(angulo) > 0.002 || Math.abs(impulso) > 0.002) {
      impulso += (-angulo * 14 - impulso * 0.9) * dt;
      angulo += impulso * dt;
      saco.rotation.x = -angulo;
      sigue = true;
    }

    renderer.render(escena, camara);
    if (sigue) pedir();
    else antes = 0;
  }

  function ajustar() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(w, h, false);
    camara.aspect = w / h;
    camara.updateProjectionMatrix();
    leerScroll();
  }

  // ---------- clics ----------
  const rayo = new THREE.Raycaster();
  function bajoElCursor(e: MouseEvent) {
    rayo.setFromCamera(
      new THREE.Vector2((e.clientX / window.innerWidth) * 2 - 1, 1 - (e.clientY / window.innerHeight) * 2),
      camara
    );
    const [toque] = rayo.intersectObjects(tocables.map((x) => x.obj));
    if (!toque) return;
    return tocables.find(({ obj }) => {
      let o: THREE.Object3D | null = toque.object;
      while (o && o !== obj) o = o.parent;
      return o === obj;
    });
  }
  const alMover = (e: MouseEvent) => { canvas.style.cursor = bajoElCursor(e) ? "pointer" : ""; };
  const alTocar = (e: MouseEvent) => { bajoElCursor(e)?.accion(); pedir(); };
  const alCambiar = (e: Event) => { proyecto = (e as CustomEvent<number>).detail; pedir(); };

  canvas.addEventListener("pointermove", alMover);
  canvas.addEventListener("click", alTocar);
  window.addEventListener("dojo:proyecto", alCambiar);
  window.addEventListener("scroll", leerScroll, { passive: true });
  window.addEventListener("resize", ajustar);
  renderer.shadowMap.needsUpdate = true;
  ajustar();

  return function destruir() {
    cancelAnimationFrame(cuadro);
    canvas.removeEventListener("pointermove", alMover);
    canvas.removeEventListener("click", alTocar);
    window.removeEventListener("dojo:proyecto", alCambiar);
    window.removeEventListener("scroll", leerScroll);
    window.removeEventListener("resize", ajustar);
    portada.style.opacity = "";
    renderer.dispose();
  };
}
