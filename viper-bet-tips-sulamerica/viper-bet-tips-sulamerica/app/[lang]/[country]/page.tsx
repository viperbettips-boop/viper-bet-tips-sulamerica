import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import LangSelect from "@/components/LangSelect";
import { COUNTRIES, HOUSES, HOUSE_IDS, SOURCES, getCountry } from "@/lib/houses";
import { DICTS, LOCALES, betsIn, isLocale } from "@/lib/i18n";

type Params = Promise<{ lang: string; country: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => COUNTRIES.map((c) => ({ lang, country: c.code })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, country } = await params;
  const c = getCountry(country);
  if (!isLocale(lang) || !c) return {};
  const t = DICTS[lang];
  return {
    title: `${betsIn(t, c.code)} | VIPER BET TIPS`,
    description: t.sub,
    alternates: {
      canonical: `/${lang}/${c.code}`,
      languages: Object.fromEntries(LOCALES.map((l) => [DICTS[l].htmlLang, `/${l}/${c.code}`])),
    },
  };
}

export default async function CountryPage({ params }: { params: Params }) {
  const { lang, country } = await params;
  const c = getCountry(country);
  if (!isLocale(lang) || !c) notFound();
  const t = DICTS[lang];

  return (
    <>
      <header className="site-header">
        <div className="wrap bar">
          <Link className="logo" href={`/${lang}/br`}>
            <span className="logo-mark">V</span>
            <span>
              VIPER <b>BET</b> TIPS
            </span>
          </Link>
          <LangSelect current={lang} country={c.code} label={t.lang} />
        </div>
      </header>

      <nav className="tabs" aria-label={t.country}>
        <div className="wrap">
          {COUNTRIES.map((x) => (
            <Link
              key={x.code}
              href={`/${lang}/${x.code}`}
              className={`tab${x.code === c.code ? " active" : ""}`}
              aria-current={x.code === c.code ? "page" : undefined}
              scroll={false}
            >
              <span className="flag">{x.flag}</span> {t.names[x.code]}
            </Link>
          ))}
        </div>
      </nav>

      <main>
        <section className="hero">
          <div className="wrap">
            <span className="kicker">{t.kicker}</span>
            <h1>
              <span className="hero-flag">{c.flag}</span> {betsIn(t, c.code)}
            </h1>
            <p className="sub">{t.sub}</p>
          </div>
        </section>

        <div className="wrap">
          <h2>{t.houses}</h2>
          <div className="grid">
            {c.listings.map((l, i) => {
              const h = HOUSES[l.house];
              return (
                <article className="card" key={l.house}>
                  <div className="card-top">
                    <span className="rank">#{i + 1}</span>
                    <span className={`pill ${l.badge}`}>{t.badges[l.badge]}</span>
                  </div>
                  <div>
                    <h3>{h.name}</h3>
                    {h.group && <p className="group">{h.group}</p>}
                  </div>
                  <p className="desc">{t.desc[l.house]}</p>
                  <div className="meta">
                    <span className="label">{t.hq}</span>
                    <span>{t.hqs[h.hq]}</span>
                  </div>
                  <a className="btn" href={l.link} target="_blank" rel="sponsored nofollow noopener">
                    {t.btn} →
                  </a>
                </article>
              );
            })}
          </div>

          <section>
            <h2>{t.overview}</h2>
            <div className="table-wrap">
              <table className="matrix">
                <thead>
                  <tr>
                    <th>{t.house}</th>
                    {COUNTRIES.map((x) => (
                      <th key={x.code} className={x.code === c.code ? "current" : undefined}>
                        <Link href={`/${lang}/${x.code}`}>
                          {x.flag} {t.names[x.code]}
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {HOUSE_IDS.map((id) => (
                    <tr key={id}>
                      <td>{HOUSES[id].name}</td>
                      {COUNTRIES.map((x) => {
                        const l = x.listings.find((y) => y.house === id);
                        return (
                          <td key={x.code} className={x.code === c.code ? "current" : undefined}>
                            {l ? <span className={`pill ${l.badge}`}>{t.badges[l.badge]}</span> : <span className="none">—</span>}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="rg">
            <div className="age">18+</div>
            <div>
              <h3>{t.rgTitle}</h3>
              <p>{t.rg}</p>
              <p>{t.disc}</p>
            </div>
          </div>

          <section className="sources">
            <h3>{t.sources}</h3>
            <ol>
              {SOURCES.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener nofollow">
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </main>

      <footer>
        <div className="wrap">
          <span>© {new Date().getFullYear()} VIPER BET TIPS</span>
          <span>
            {t.contact}:{" "}
            <a href="https://t.me/viperbettips" target="_blank" rel="noopener">
              @viperbettips
            </a>
          </span>
        </div>
      </footer>
    </>
  );
}
