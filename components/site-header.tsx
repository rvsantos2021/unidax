"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowIcon, MenuIcon, XIcon } from "./icons";
import { assetPath } from "@/lib/assets";
import { dict, routeMap, type Locale } from "@/lib/i18n";
import { LanguageSwitcher } from "@/components/language-switcher";

interface SiteHeaderProps {
  lang?: Locale;
}

export function SiteHeader({ lang = "pt-BR" }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  const nav = dict[lang].nav;
  const ctaHref = routeMap["contact"][lang];

  const links: [string, string][] = [
    [nav.home,      lang === "en-US" ? "/en"          : "/"],
    [nav.ia,        lang === "en-US" ? "/en/ai"       : "/ia"],
    [nav.services,  lang === "en-US" ? "/en/services" : "/servicos"],
    [nav.solutions, lang === "en-US" ? "/en/solutions": "/solucoes"],
    [nav.about,     lang === "en-US" ? "/en/about"    : "/empresa"],
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (open) navRef.current?.querySelector<HTMLElement>("a")?.focus();
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Focus trap: cycle focus within nav when menu is open
  function handleNavKeyDown(e: React.KeyboardEvent<HTMLElement>) {
    if (!open || e.key !== "Tab") return;

    const focusable = Array.from(
      navRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button, [tabindex]:not([tabindex="-1"])'
      ) ?? []
    ).filter((el) => !el.closest('[aria-hidden="true"]'));

    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  function closeMenu() {
    setOpen(false);
    toggleRef.current?.focus();
  }

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container nav">
        <Link href="/" className="brand" aria-label="UNIDAX — início">
          <Image src={assetPath("/assets/img/UNIDAX-branco.png")} alt="UNIDAX" width={160} height={48} priority className="logo logo-white" />
          <Image src={assetPath("/assets/img/UNIDAX.png")} alt="UNIDAX" width={160} height={49} priority className="logo logo-dark" />
        </Link>
        <nav
          ref={navRef}
          id="main-navigation"
          className={open ? "nav-links open" : "nav-links"}
          aria-label="Navegação principal"
          onKeyDown={handleNavKeyDown}
        >
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              onClick={closeMenu}
              aria-current={pathname === href ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
          <LanguageSwitcher currentLang={lang} currentPath={pathname} />
          <Link href={ctaHref} className="header-cta" onClick={closeMenu}>
            {nav.cta} <ArrowIcon />
          </Link>
        </nav>
        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          onClick={() => {
            if (open) {
              setOpen(false);
              toggleRef.current?.focus();
            } else {
              setOpen(true);
            }
          }}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="main-navigation"
        >
          {open ? <XIcon /> : <MenuIcon />}
        </button>
      </div>
    </header>
  );
}
