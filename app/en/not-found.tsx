import Link from "next/link";
import { dict } from "@/lib/i18n";

const t = dict["en-US"].notFound;

export default function NotFound() {
  return (
    <main>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <div className="eyebrow light">{t.eyebrow}</div>
          <h1>{t.title}</h1>
          <p>{t.body}</p>
          <Link className="btn btn-primary" href="/en">
            {t.back}
          </Link>
        </div>
      </section>
    </main>
  );
}
