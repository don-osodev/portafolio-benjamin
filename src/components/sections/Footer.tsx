import { PERSONAL_INFO } from "@/lib/data";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="font-mono text-xs text-muted">
          © {currentYear} {PERSONAL_INFO.fullName}. Hecho con cariño.
        </p>
      </div>
    </footer>
  );
}
