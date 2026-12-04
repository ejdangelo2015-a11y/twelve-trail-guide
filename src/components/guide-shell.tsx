import { createContext, useContext, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  BookOpen,
  ShieldCheck,
  LockKeyhole,
  Menu,
  X,
  ArrowUpRight,
  Baby,
  HeartHandshake,
  UsersRound,
  FilePenLine,
  Signature,
  Fingerprint,
  Scale,
  BookUser,
  type LucideIcon,
} from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
const AccessContext = createContext({ authorized: false, setAuthorized: (_value: boolean) => {} });
export const useAccess = () => useContext(AccessContext);
export const categoryIcons: Record<string, LucideIcon> = {
  baby: Baby,
  rings: HeartHandshake,
  users: UsersRound,
  file: FilePenLine,
  signature: Signature,
  identity: Fingerprint,
  scale: Scale,
  passport: BookUser,
};
const navigation = [
  { to: "/", label: "Inicio" },
  { to: "/categorias", label: "Categorías" },
  { to: "/fuentes", label: "Fuentes y actualización" },
  { to: "/consultas", label: "Consultas y derivación" },
  { to: "/uso-ia", label: "Uso responsable de IA" },
] as const;
export function GuideShell({ children }: { children: ReactNode }) {
  const [authorized, setAuthorized] = useState(false);
  const [menu, setMenu] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <AccessContext.Provider value={{ authorized, setAuthorized }}>
      <div className="app-shell">
        <div className="institution-bar">
          <div className="page-width institution-inner">
            <span>
              <span className="province-mark" aria-hidden="true">
                RN<span>•</span>
              </span>{" "}
              GOBIERNO DE RÍO NEGRO
            </span>
            <span className="institution-service">
              Registro Civil y Capacidad de las Personas <span className="bar-divider">|</span>{" "}
              Herramienta de consulta interna
            </span>
          </div>
        </div>
        <header className="main-header">
          <div className="page-width header-inner">
            <Link to="/" className="brand" aria-label="Guía Digital, inicio">
              <span className="brand-icon">
                <BookOpen size={25} />
              </span>
              <span>
                <strong>Guía Digital de Trámites</strong>
                <small>REGISTRO CIVIL · RÍO COLORADO</small>
              </span>
            </Link>
            <div className="header-label">
              <span className="status-dot" /> Edición piloto <span className="edition">2026</span>
            </div>
            <Button
              className="mobile-menu"
              variant="ghost"
              size="icon"
              aria-label={menu ? "Cerrar menú" : "Abrir menú"}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </Button>
          </div>
          <nav
            className={`page-width navigation ${menu ? "is-open" : ""}`}
            aria-label="Menú principal"
          >
            {navigation.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setMenu(false)}
                className={`nav-link ${pathname === n.to || (n.to === "/categorias" && pathname.startsWith("/tramites")) ? "active" : ""}`}
              >
                {n.label}
                {n.to === "/uso-ia" && <ShieldCheck size={15} />}
              </Link>
            ))}
          </nav>
        </header>
        <main>{children}</main>
        <footer className="global-footer">
          <div className="page-width">
            <div className="footer-top">
              <span className="footer-brand">
                <BookOpen size={19} /> Registro Civil · Delegación Río Colorado
              </span>
              <a href="https://registrocivil.rionegro.gov.ar/" target="_blank" rel="noreferrer">
                Portal oficial de Río Negro <ArrowUpRight size={14} />
              </a>
            </div>
            <div className="footer-privacy">
              <ShieldCheck size={16} />
              <p>
                Uso interno exclusivo · Cumplimiento Ley 25.326: No ingresar datos personales o
                reservados de ciudadanos.
              </p>
              <span>Prototipo · v1.0</span>
            </div>
          </div>
        </footer>
      </div>
    </AccessContext.Provider>
  );
}
export function AccessControl() {
  const { authorized, setAuthorized } = useAccess();
  return (
    <div className={`access-control ${authorized ? "authorized" : ""}`}>
      <span className="access-lock">
        <LockKeyhole size={20} />
      </span>
      <div>
        <label htmlFor="authorized-access">Acceso Personal Autorizado</label>
        <p>
          {authorized
            ? "Referencias internas habilitadas · acceso simulado"
            : "Referencias internas reservadas al personal"}
        </p>
      </div>
      <span className="simulation-tag">Simulado</span>
      <Switch id="authorized-access" checked={authorized} onCheckedChange={setAuthorized} />
    </div>
  );
}
export function PageHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="page-heading">
      <div className="eyebrow">{eyebrow}</div>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}
