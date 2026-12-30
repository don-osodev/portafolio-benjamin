import { Sofia_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google";
import { cn } from "@/lib/utils";

const texto = Sofia_Sans({ variable: "--fuente-texto", subsets: ["latin"] });
const letrero = Sofia_Sans_Extra_Condensed({ variable: "--fuente-letrero", subsets: ["latin"], weight: "800" });

export const FUENTES = cn(texto.variable, letrero.variable);
