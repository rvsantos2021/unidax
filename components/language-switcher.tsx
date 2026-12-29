"use client";
import { useRouter } from "next/navigation";
import { dict, getAlternateRoute } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";

/** Brazil flag — green/yellow/blue circles */
function FlagBR() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 14" width="20" height="14" aria-hidden="true">
      <rect width="20" height="14" fill="#009c3b" rx="2" />
      <polygon points="10,1.4 18.5,7 10,12.6 1.5,7" fill="#FEDF00" />
      <circle cx="10" cy="7" r="3.2" fill="#002776" />
      <path d="M7.1 6.1 a3.2 3.2 0 0 1 5.8 0" fill="none" stroke="#fff" strokeWidth=".7" />
    </svg>
  );
}

/** USA flag — simplified red/white/blue */
function FlagUS() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 14" width="20" height="14" aria-hidden="true">
      <rect width="20" height="14" fill="#B22234" rx="2" />
      <rect y="1.08" width="20" height="1.08" fill="#fff" />
      <rect y="3.23" width="20" height="1.08" fill="#fff" />
      <rect y="5.38" width="20" height="1.08" fill="#fff" />
      <rect y="7.54" width="20" height="1.08" fill="#fff" />
      <rect y="9.69" width="20" height="1.08" fill="#fff" />
      <rect y="11.84" width="20" height="1.08" fill="#fff" />
      <rect width="8" height="7.54" fill="#3C3B6E" />
    </svg>
  );
}

interface Props {
  currentLang: Locale;
  currentPath: string;
}

export function LanguageSwitcher({ currentLang, currentPath }: Props) {
  const router = useRouter();

  function switchTo(targetLocale: Locale) {
    if (targetLocale === currentLang) return;

    const altRoute = getAlternateRoute(currentPath, targetLocale);

    // Persist preference as cookie (readable by Middleware server-side)
    document.cookie = `unidax-lang=${targetLocale}; path=/; max-age=31536000; SameSite=Lax`;

    // Mirror to localStorage for client-side analytics compatibility
    try {
      localStorage.setItem("unidax-lang", targetLocale);
    } catch {
      // localStorage blocked (private mode, storage quota, etc.) — cookie is enough
    }

    router.push(altRoute);
  }

  const labels = dict[currentLang].langSwitcher;

  return (
    <div className="lang-switcher" role="group" aria-label={currentLang === "pt-BR" ? "Seletor de idioma" : "Language selector"}>
      <button
        type="button"
        className={`lang-btn${currentLang === "pt-BR" ? " lang-btn--active" : ""}`}
        onClick={() => switchTo("pt-BR")}
        aria-label={labels.switchToPt}
        aria-pressed={currentLang === "pt-BR"}
      >
        <FlagBR />
      </button>
      <button
        type="button"
        className={`lang-btn${currentLang === "en-US" ? " lang-btn--active" : ""}`}
        onClick={() => switchTo("en-US")}
        aria-label={labels.switchToEn}
        aria-pressed={currentLang === "en-US"}
      >
        <FlagUS />
      </button>
    </div>
  );
}
