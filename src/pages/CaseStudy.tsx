import { LanguageProvider, useLang } from "../context/LanguageContext";
import Footer from "../components/Footer";
import { CASE_STUDIES, type CaseStudy as Study } from "../lib/caseStudies";
import { prefersReducedMotion } from "../lib/motion";

const Page = ({ study }: { study: Study }) => {
  const { lang, setLang, t, tr } = useLang();
  const { media } = study;
  return (
    <>
      <nav className="top">
        <a className="brand" href="/#projects"><span className="dot" /><span>Rayyan Oumlil</span></a>
        <div className="lang-toggle">
          <button className={lang === "en" ? "active" : ""} aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
          <button className={lang === "fr" ? "active" : ""} aria-pressed={lang === "fr"} onClick={() => setLang("fr")}>FR</button>
        </div>
      </nav>
      <main className="case">
        <p className="case-name">{study.title}</p>
        <h1>{tr(study.headline)}</h1>
        <p className="case-links">
          {study.links.map(({ label, href }) => <a key={href} href={href} target="_blank" rel="noopener">{tr(label)} ↗</a>)}
        </p>
        <figure>
          {media.video
            ? <video src={media.video} poster={media.src} aria-label={tr(media.alt)} autoPlay={!prefersReducedMotion()} controls muted loop playsInline />
            : <img src={media.src} alt={tr(media.alt)} />}
        </figure>

        <h2>{t("The problem", "Le problème")}</h2>
        <p className="case-lead">{tr(study.problem)}</p>

        <h2>{t("What I chose, and why", "Mes choix, et pourquoi")}</h2>
        <dl className="case-choices">
          {study.choices.map(({ what, why }) => <div key={what[0]}><dt>{tr(what)}</dt><dd>{tr(why)}</dd></div>)}
        </dl>

        <h2>{t("The result", "Le résultat")}</h2>
        <ul className="case-results">
          {study.results.map(({ figure, text }) => <li key={figure[0]}><strong>{tr(figure)}</strong><span>{tr(text)}</span></li>)}
        </ul>

        <h2>{t("What it does not do", "Ses limites")}</h2>
        <p>{tr(study.limits)}</p>

        <p className="case-more">
          {CASE_STUDIES.filter(({ slug }) => slug !== study.slug).map(({ slug, title }) => <a key={slug} href={`/work/${slug}`}>{title} →</a>)}
          <a href="/#contact">{t("Contact me", "Me contacter")} →</a>
        </p>
      </main>
      <Footer />
    </>
  );
};

const CaseStudy = ({ study }: { study: Study }) => (
  <LanguageProvider title={`${study.title} — Rayyan Oumlil`}>
    <Page study={study} />
  </LanguageProvider>
);

export default CaseStudy;
