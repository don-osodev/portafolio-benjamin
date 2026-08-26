"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Terminal, X, Minimize2, Maximize2, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { PERSONAL_INFO, PROJECTS, TECH_STACK } from "@/lib/data";

const COMMANDS: Record<string, string> = {
  help: `Comandos disponibles:\n  quien-es     → Información sobre Matías\n  proyectos    → Lista de proyectos\n  skills       → Tecnologías principales\n  contacto     → Información de contacto\n  experiencia  → Enfoque y especialidades\n  clear        → Limpiar terminal`,

  "quien-es": `Matías Guajardo Donoso\nDesarrollador Frontend\nUbicación: ${PERSONAL_INFO.location}\n\nConstruye experiencias web modernas con React, TypeScript y Next.js. Usa IA (LLMs) como herramienta de programación para desarrollar más rápido y con mejor calidad.`,

  proyectos: PROJECTS.map((p, i) => `${i + 1}. ${p.title}\n   ${p.tags.join(", ")}`).join("\n\n"),

  skills: `Tech Stack principal:\n${TECH_STACK.map((t) => `  • ${t}`).join("\n")}`,

  contacto: `Email: ${PERSONAL_INFO.email}\nLinkedIn: ${PERSONAL_INFO.linkedin}\nGitHub: ${PERSONAL_INFO.github}\nInstagram: ${PERSONAL_INFO.instagram}`,

  experiencia: `Especialidades:\n  • Frontend moderno (React, Next.js, TypeScript)\n  • UI/UX accesible\n  • Arquitectura full-stack con Supabase`,
};

const WELCOME = `Bienvenido al asistente de Matías.\nEscribe 'help' para ver los comandos disponibles.\n\nTip: prueba 'quien-es'\n`;

interface Message {
  type: "user" | "ai";
  text: string;
}

export function TerminalIA() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { type: "ai", text: WELCOME },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen && !isMinimized) {
      inputRef.current?.focus();
    }
  }, [isOpen, isMinimized]);

  const typeMessage = useCallback((text: string) => {
    setIsTyping(true);
    const chars = text.split("");
    let current = "";

    chars.forEach((char, i) => {
      setTimeout(() => {
        current += char;
        setMessages((prev) => {
          const newMessages = [...prev];
          const lastMsg = newMessages[newMessages.length - 1];
          if (lastMsg.type === "ai") {
            newMessages[newMessages.length - 1] = { ...lastMsg, text: current };
          }
          return newMessages;
        });

        if (i === chars.length - 1) {
          setIsTyping(false);
        }
      }, i * 12);
    });
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    setMessages((prev) => [...prev, { type: "user", text: `> ${cmd}` }]);
    setInput("");

    const response = COMMANDS[cmd] || `Comando no encontrado: '${cmd}'\nEscribe 'help' para ver los comandos disponibles.`;

    setMessages((prev) => [...prev, { type: "ai", text: "" }]);
    typeMessage(response);
  };

  const handleClear = () => {
    setMessages([{ type: "ai", text: "Terminal limpiada.\n" }]);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-20 right-6 sm:bottom-6 z-40 flex items-center gap-2 rounded-full bg-card border border-border pl-4 pr-3 py-2.5 text-accent shadow-lg transition-all duration-300 hover:scale-105 hover:border-accent group"
        aria-label="Abrir terminal IA"
        title="Pregúntame lo que quieras"
      >
        <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
        <span className="text-xs font-mono font-medium">Terminal</span>
        <Terminal className="h-4 w-4" />
      </button>
    );
  }

  return (
    <div
      className={cn(
        "fixed z-40 flex flex-col rounded-2xl border border-border bg-[#0d0d0d] shadow-2xl transition-all duration-300",
        isMinimized
          ? "bottom-20 right-6 sm:bottom-6 h-12 w-64 overflow-hidden"
          : "bottom-20 right-6 sm:bottom-6 h-[400px] w-[360px] sm:h-[450px] sm:w-[400px]"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-4 py-2">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-accent" />
          <span className="font-mono text-xs text-muted">terminal</span>
          <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="rounded p-1 text-muted hover:text-foreground transition-colors"
          >
            {isMinimized ? <Maximize2 className="h-3.5 w-3.5" /> : <Minimize2 className="h-3.5 w-3.5" />}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="rounded p-1 text-muted hover:text-foreground transition-colors"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 font-mono text-xs space-y-2">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={cn(
                  "whitespace-pre-wrap",
                  msg.type === "user" ? "text-accent" : "text-foreground/90"
                )}
              >
                {msg.type === "ai" && (
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500 mr-2 mt-1" />
                )}
                {msg.text}
                {msg.type === "ai" && i === messages.length - 1 && isTyping && (
                  <span className="inline-block w-2 h-4 bg-accent ml-0.5 animate-pulse" />
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              const cmd = input.trim().toLowerCase();
              if (cmd === "clear") {
                e.preventDefault();
                handleClear();
                setInput("");
              } else {
                handleSubmit(e);
              }
            }}
            className="border-t border-border px-3 py-2 flex items-center gap-2"
          >
            <span className="text-accent font-mono text-xs">&gt;</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-transparent font-mono text-sm sm:text-xs text-foreground outline-none placeholder:text-muted/50"
              placeholder="escribe un comando..."
              autoComplete="off"
              spellCheck={false}
            />
            <button
              type="submit"
              className="rounded p-1.5 text-muted hover:text-accent transition-colors"
              aria-label="Enviar comando"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </>
      )}
    </div>
  );
}
