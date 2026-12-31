"use client";

import { useEffect, useState } from "react";
import { Zoris } from "./Kimono";

// Función portafolio_visita del proyecto licencia-b en Supabase. La clave es pública: solo puede sumar 1 y leer el total.
const URL_VISITAS = "https://iutycgmintgnpnmbjyzr.supabase.co/rest/v1/rpc/portafolio_visita";
const CLAVE = "sb_publishable_W8hpvjTcHmo-BEAEH6HCKw_x6ZoFaGs";

/** Suma una visita por sesión del navegador, solo en el sitio publicado. Si no hay respuesta, quedan solo los zoris. */
export function Visitas() {
  const [total, setTotal] = useState<number | null>(null);

  useEffect(() => {
    let sumar = location.hostname.endsWith("bdonoso.dev");
    try {
      if (sessionStorage.getItem("visita")) sumar = false;
      else sessionStorage.setItem("visita", "1");
    } catch {
      // Sin sessionStorage (cookies bloqueadas) cada carga cuenta
    }
    fetch(URL_VISITAS, {
      method: "POST",
      headers: { apikey: CLAVE, "Content-Type": "application/json" },
      body: JSON.stringify({ sumar }),
    })
      .then((r) => (r.ok ? r.json() : null))
      .then(setTotal)
      .catch(() => {});
  }, []);

  // El último par es el de quien visita. El alto del texto queda reservado para que el pie no salte.
  return (
    <div className="mt-5">
      <div className="flex gap-3">
        {[0, 1, 2, 3].map((i) => (
          <Zoris key={i} color="paja" className="h-9" />
        ))}
        <Zoris color="tuyo" className="ml-1.5 h-9" />
      </div>
      <p className="mt-2.5 h-5 text-sm">
        {total ? `${total.toLocaleString("es-CL")} ${total === 1 ? "pasó" : "pasaron"} por el tatami` : null}
      </p>
    </div>
  );
}
