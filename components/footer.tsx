import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/assets";
import { dict, routeMap, type Locale } from "@/lib/i18n";

interface FooterProps {
  lang?: Locale;
}

export function Footer({ lang = "pt-BR" }: FooterProps) {
  const t = dict[lang].footer;
  const r = (key: string) => routeMap[key][lang];

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Image
            src={assetPath("/assets/img/UNIDAX-branco.png")}
            alt="UNIDAX"
            width={150}
            height={45}
            className="footer-logo"
          />
          <p>{t.tagline}</p>
        </div>

        <div>
          <h3>{t.ia}</h3>
          <Link href={`${r("ia")}#desenvolvimento`}>
            {lang === "en-US" ? "Custom AI Development" : "Desenvolvimento de IA"}
          </Link>
          <Link href={`${r("ia")}#consultoria`}>
            {lang === "en-US" ? "AI Strategy Consulting" : "Consultoria de IA"}
          </Link>
          <Link href={`${r("ia")}#agentes`}>
            {lang === "en-US" ? "Enterprise AI Agents" : "Agentes de IA"}
          </Link>
          <Link href={`${r("ia")}#metodologia`}>
            {lang === "en-US" ? "Our approach" : "Nossa abordagem"}
          </Link>
        </div>

        <div>
          <h3>{t.services}</h3>
          <Link href={r("services")}>
            {lang === "en-US" ? "Overview" : "Visão geral"}
          </Link>
          <Link href={`${r("services")}#erp`}>ERP &amp; Dynamics</Link>
          <Link href={`${r("services")}#dados`}>Data &amp; Analytics</Link>
          <Link href={`${r("services")}#power`}>Power Platform</Link>
          <Link href={`${r("services")}#squads`}>
            {lang === "en-US" ? "Outsourcing & Squads" : "Outsourcing & Squads"}
          </Link>
        </div>

        <div>
          <h3>{t.company}</h3>
          <Link href={r("about")}>
            {lang === "en-US" ? "About UNIDAX" : "A UNIDAX"}
          </Link>
          <Link href={r("contact")}>{t.contact}</Link>
          <Link href={r("privacy")}>{t.privacy}</Link>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} UNIDAX. {t.rights}</span>
        <span>{t.tagline}</span>
      </div>
    </footer>
  );
}
