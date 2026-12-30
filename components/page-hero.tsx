import { ArrowIcon } from "./icons";
import Link from "next/link";
import { assetPath } from "@/lib/assets";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  text: string;
  cta?: string;
  ctaHref?: string;
  /** URL da imagem de fundo do hero. Sobrescreve a imagem padrão definida no CSS. */
  image?: string;
}

export function PageHero({
  eyebrow,
  title,
  text,
  cta = "Fale com um especialista",
  ctaHref = "/contato",
  image,
}: PageHeroProps) {
  const style = image
    ? ({ "--page-hero-image": `url('${assetPath(image)}')` } as React.CSSProperties)
    : undefined;
  return (
    <section className="page-hero" style={style}>
      <div className="page-hero-glow"/>
      <div className="container page-hero-inner">
        <div className="eyebrow light">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{text}</p>
        <Link className="btn btn-primary" href={ctaHref}>{cta} <ArrowIcon /></Link>
      </div>
    </section>
  );
}
