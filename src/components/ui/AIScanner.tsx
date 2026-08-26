"use client";

import { useState, useEffect, useCallback } from "react";
import { Scan, X, CheckCircle, Cpu, Zap, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

const SCAN_RESULTS = [
  { label: "Framework principal", value: "Next.js 16 + React 19", icon: Cpu },
  { label: "Lenguaje", value: "TypeScript 5 (strict mode)", icon: CheckCircle },
  { label: "Especialidad", value: "Frontend moderno (React/Next.js)", icon: Zap },
  { label: "Calidad de código", value: "Alto — buenas prácticas", icon: Shield },
];

export function AIScanner() {
  const [isScanning, setIsScanning] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [scanLineY, setScanLineY] = useState(0);
  const [hasScanned, setHasScanned] = useState(false);

  useEffect(() => {
    const scanned = localStorage.getItem("portfolio-ai-scanned");
    if (scanned) setHasScanned(true);
  }, []);

  const startScan = useCallback(() => {
    if (isScanning || showResults) return;
    setIsScanning(true);
    setScanLineY(0);

    const duration = 2500;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      setScanLineY(progress * 100);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setIsScanning(false);
        setShowResults(true);
        localStorage.setItem("portfolio-ai-scanned", "true");
        setHasScanned(true);
      }
    };

    requestAnimationFrame(animate);
  }, [isScanning, showResults]);

  const closeResults = () => {
    setShowResults(false);
  };

  return (
    <>
      {/* Floating button — bottom left */}
      <button
        onClick={startScan}
        className={cn(
          "fixed bottom-20 left-6 sm:bottom-6 z-40 flex items-center gap-2 rounded-full pl-3 pr-4 py-2.5 shadow-lg transition-all duration-300 hover:scale-105 group",
          hasScanned
            ? "bg-card border border-border text-accent hover:border-accent"
            : "bg-accent text-white shadow-accent/30 hover:shadow-accent/50"
        )}
        aria-label="Escanear portafolio con IA"
        title="Descubre qué detecta la IA en este portafolio"
      >
        <Scan className={cn("h-4 w-4", !hasScanned && "animate-pulse")} />
        <span className="text-xs font-mono font-medium">
          {hasScanned ? "Re-escanear" : "Analizar"}
        </span>
        {!hasScanned && (
          <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-accent border-2 border-background animate-ping" />
        )}
      </button>

      {/* Scan overlay */}
      {isScanning && (
        <div className="fixed inset-0 z-50 bg-background/90">
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="mb-8 font-mono text-sm text-accent animate-pulse">
              Analizando portafolio...
            </p>
          </div>

          {/* Scan line */}
          <div
            className="absolute left-0 right-0 h-[2px] bg-accent shadow-[0_0_20px_4px_rgba(37,99,235,0.5)]"
            style={{ top: `${scanLineY}%` }}
          />

          {/* Glow effect around the line */}
          <div
            className="absolute left-0 right-0 pointer-events-none"
            style={{
              top: `${scanLineY}%`,
              transform: "translateY(-50%)",
            }}
          >
            <div className="h-32 bg-gradient-to-b from-transparent via-accent/10 to-transparent" />
          </div>
        </div>
      )}

      {/* Results modal */}
      {showResults && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4"
          onClick={closeResults}
        >
          <div
            className="w-full max-w-md rounded-3xl bg-card border border-border p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display text-xl font-bold text-foreground">
                Análisis
              </h3>
              <button
                onClick={closeResults}
                className="rounded-full p-1 text-muted hover:text-foreground transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              {SCAN_RESULTS.map((item, i) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3 opacity-0"
                  style={{
                    animation: `fadeIn 0.4s ease-out ${i * 0.15}s forwards`,
                  }}
                >
                  <item.icon className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" />
                  <div>
                    <p className="text-xs font-mono text-muted uppercase tracking-wider">
                      {item.label}
                    </p>
                    <p className="text-sm text-foreground">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-border opacity-0" style={{ animation: "fadeIn 0.4s ease-out 0.6s forwards" }}>
              <p className="text-sm text-foreground font-medium">
                Recomendación
              </p>
              <p className="mt-1 text-sm text-muted">
                Ideal para proyectos frontend con Next.js y TypeScript, desarrollados con IA como herramienta de trabajo. Contactar para más detalles.
              </p>
              <a
                href="#contacto"
                onClick={closeResults}
                className="mt-3 inline-flex h-10 items-center justify-center rounded-full bg-accent px-5 text-sm font-medium text-white transition-colors hover:bg-blue-500"
              >
                Contactar
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
