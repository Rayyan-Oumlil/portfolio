import { useEffect, useRef, useState } from "react";
import { useLang, type Pair } from "../context/LanguageContext";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../lib/motion";
import ProjectViewer, { type Shot } from "./ProjectViewer";

const PROJECTS: {
  tag: Pair;
  headline: Pair;
  line: Pair;
  chips: string[];
  proof?: Pair;
  host: string;
  shots: Shot[];
  title: string;
  /** Slug of the project's own page (lib/caseStudies.ts), when it has one. */
  study?: string;
  links: { label: string; href: string }[];
}[] = [
  {
    tag: ["B2B · Source-available · Solo", "B2B · Code source disponible · Solo"],
    title: "OpenProxyAI",
    study: "openproxyai",
    host: "openproxyai.com",
    shots: [
      { src: "/projects/openproxyai-console.webp", alt: ["Admin console: the model registry, with data class, regions and retention per model", "Console d'administration : le registre des modèles, avec classe de données, régions et rétention par modèle"] },
      { src: "/projects/openproxyai-site.webp", alt: ["openproxyai.com: an in-browser demo that stops a Social Security number before it reaches the model", "openproxyai.com : une démo dans le navigateur qui bloque un numéro de sécurité sociale avant qu'il n'atteigne le modèle"] },
    ],
    headline: ["Enterprise LLM gateway", "Passerelle LLM pour l'entreprise"],
    line: ["One governed API in front of OpenAI, Anthropic, Azure and Mistral. Built solo, source-available.", "Une seule API contrôlée devant OpenAI, Anthropic, Azure et Mistral. Construite en solo, code source disponible."],
    chips: ["SSO & SCIM", "Team budgets", "Audit trail", "MCP guardrails"],
    links: [
      { label: "Site", href: "https://openproxyai.com" },
      { label: "GitHub", href: "https://github.com/Rayyan-Oumlil/openproxyai" },
    ],
  },
  {
    tag: ["Generative UI · Solo", "UI générative · Solo"],
    title: "Keepup",
    study: "keepup",
    host: "keepup.rayyanoumlil.com",
    shots: [{ src: "/projects/keepup-demo.webp", video: "/projects/keepup-demo.mp4", alt: ["Demo: a landing page is drawn and a headline changed, then a second page, a new style, the code, the phone view and a share link", "Démo : une page d'accueil est dessinée et un titre modifié, puis une deuxième page, un nouveau style, le code, la vue téléphone et un lien de partage"] }, 
      { src: "/projects/keepup-studio.webp", alt: ["Keepup studio: a generated sales dashboard, the history of changes and the box for the next request", "Studio Keepup : un tableau de bord généré, l'historique des changements et la zone pour la prochaine demande"] },
      { src: "/projects/keepup-code.webp", alt: ["Keepup code view: the React source of the generated screen", "Vue code de Keepup : la source React de l'écran généré"] },
    ],
    headline: ["Describe a screen, watch it draw", "Décrivez un écran, regardez-le se dessiner"],
    line: ["Type or talk, click any part to change it, then export a React project that builds.", "Écrivez ou parlez, cliquez sur une partie pour la changer, puis exportez un projet React qui compile."],
    chips: ["Next.js", "Streaming UI", "Sandboxed preview", "React export"],
    proof: ["First change in under 3 s (median)", "Première modification en moins de 3 s (médiane)"],
    links: [{ label: "Live", href: "https://keepup.rayyanoumlil.com" }, { label: "GitHub", href: "https://github.com/Rayyan-Oumlil/keepup" }],
  },
  {
    tag: ["Open source · PyPI", "Open source · PyPI"],
    title: "agent-jit",
    study: "agent-jit",
    host: "pypi.org/project/agent-jit-runtime",
    shots: [{ src: "/projects/agent-jit-demo.webp", video: "/projects/agent-jit-demo.mp4", alt: ["The toy demo: two runs with the model, a compiled run with no model calls, then fallbacks", "La petite démo : deux exécutions avec le modèle, une exécution compilée sans appel au modèle, puis les replis"] }],
    headline: ["Compiles LLM agents into code", "Compile des agents LLM en code"],
    line: ["Repeated tool-call traces become guarded Python, with fallback to the agent when something drifts.", "Les appels d'outils répétés deviennent du Python protégé, avec retour à l'agent dès que quelque chose dévie."],
    chips: ["Write-ahead journal", "Blocked 12/12 bad writes"],
    proof: ["~24% fewer tokens on Claude Haiku", "~24 % de jetons en moins sur Claude Haiku"],
    links: [{ label: "PyPI", href: "https://pypi.org/project/agent-jit-runtime/" }, { label: "GitHub", href: "https://github.com/Rayyan-Oumlil/agent-jit" }],
  },
  {
    tag: ["Datathon 2026 · Co-built", "Datathon 2026 · En équipe"],
    title: "Smart Finance Hub",
    host: "finance.rayyanoumlil.com",
    shots: [{ src: "/projects/smartfinancehub-demo.webp", video: "/projects/smartfinancehub-demo.mp4", alt: ["The live site with simulated money: the day's summary, a rule alert, two assets compared, a time machine replay and its shared page", "Le site en ligne avec de l'argent fictif : le résumé du jour, une alerte de règle, deux actifs comparés, une relecture dans le temps et sa page partagée"] }],
    headline: ["An AI investor that can't invent numbers", "Un investisseur IA qui ne peut pas inventer de chiffres"],
    line: ["An orchestrator plus eight subagents. Every figure comes from tested code, and replies with unsourced numbers are rejected.", "Un orchestrateur et huit sous-agents. Chaque chiffre vient de code testé, et toute réponse avec un chiffre sans source est rejetée."],
    chips: ["Claude Agent SDK", "Undoable actions"],
    proof: ["PolyFinances Datathon finalist", "Finaliste du Datathon PolyFinances"],
    links: [{ label: "Live", href: "https://finance.rayyanoumlil.com" }, { label: "GitHub", href: "https://github.com/Rayyan-Oumlil/datathon2026-smart-finance-hub" }],
  },
  {
    tag: ["C++ · Quant", "C++ · Quant"],
    title: "RiskEngine-CPP",
    study: "risk-engine",
    host: "risk.rayyanoumlil.com",
    shots: [{ src: "/projects/riskengine-demo.webp", video: "/projects/riskengine-demo.mp4", alt: ["The live pricer: raising the volatility, then pricing an American put", "Le calculateur en ligne : hausse de la volatilité, puis prix d'une option de vente américaine"] }],
    headline: ["Options pricing & risk in C++", "Prix d'options et risque en C++"],
    line: ["Black-Scholes, binomial and Monte Carlo, with VaR, past crashes replayed and a fit to 104 real option prices.", "Black-Scholes, arbre binomial et Monte Carlo, avec VaR, krachs passés rejoués et ajustement à 104 vrais prix d'options."],
    chips: ["Greeks", "Race-free under ThreadSanitizer"],
    proof: ["3.67× speedup on 4 cores", "3,67× plus rapide sur 4 cœurs"],
    links: [{ label: "Live", href: "https://risk.rayyanoumlil.com" }, { label: "GitHub", href: "https://github.com/Rayyan-Oumlil/risk-engine-cpp" }],
  },
  {
    tag: ["Mobile · Flutter", "Mobile · Flutter"],
    title: "Quintette",
    study: "quintette",
    host: "quintette.rayyanoumlil.com",
    shots: [{ src: "/projects/quintette-demo.webp", video: "/projects/quintette-demo.mp4", alt: ["Demo on a phone: choosing a time, meeting the table and writing in its chat", "Démo sur téléphone : choisir une heure, rencontrer la table et écrire dans sa discussion"] }, { src: "/projects/quintette-screens.webp", alt: ["Quintette on a phone: welcome, choosing a time for the week, the invitation to a table and the group chat", "Quintette sur téléphone : accueil, choix d'une heure pour la semaine, invitation à une table et discussion de groupe"] }],
    headline: ["Five or six students, one table", "Cinq ou six étudiants, une table"],
    line: ["Weekly matching into small groups at a public place, in French and English. Built, not yet launched.", "Chaque semaine, de petits groupes formés autour d'un lieu public, en français et en anglais. Construit, pas encore lancé."],
    chips: ["Flutter", "Supabase", "PostgreSQL RLS", "FR / EN"],
    links: [{ label: "Live", href: "https://quintette.rayyanoumlil.com" }, { label: "GitHub", href: "https://github.com/Rayyan-Oumlil/quintette" }],
  },
  {
    tag: ["Multi-agent", "Multi-agents"],
    title: "CustoFlow",
    host: "custoflow.rayyanoumlil.com",
    shots: [{ src: "/projects/custoflow-demo.webp", video: "/projects/custoflow-demo.mp4", alt: ["The live site with made-up customers: a photo of a damaged parcel, a refund request, the return tracker, staff approval and a suggested reply", "Le site en ligne avec des clients inventés : la photo d'un colis abîmé, une demande de remboursement, le suivi du retour, l'approbation par l'équipe et une réponse proposée"] }, { src: "/projects/custoflow-dashboard.webp", alt: ["Support dashboard: messages handled, open and resolved requests, questions per day and what customers ask about", "Tableau de bord du support : messages traités, demandes ouvertes et résolues, questions par jour et sujets des clients"] }],
    headline: ["Support that answers in seconds", "Un support qui répond en quelques secondes"],
    line: ["Claude agents answer customers, read a photo of a damaged item, track returns and hand over to the team, in English and French.", "Des agents Claude répondent aux clients, lisent la photo d'un article abîmé, suivent les retours et passent la main à l'équipe, en français et en anglais."],
    chips: ["Claude Agent SDK", "FastAPI", "PostgreSQL"],
    links: [
      { label: "Live", href: "https://custoflow.rayyanoumlil.com" },
      { label: "GitHub", href: "https://github.com/Rayyan-Oumlil/custoflow" },
    ],
  },
  {
    tag: ["Full-stack · Course project", "Full-stack · Projet de cours"],
    title: "MaVille",
    host: "maville.rayyanoumlil.com",
    shots: [
      { src: "/projects/maville-demo.webp", video: "/projects/maville-demo.mp4", alt: ["Demo: the map of works, following a neighbourhood, reporting a pothole with a photo, and the city dashboard", "Démo : la carte des travaux, le suivi d'un quartier, le signalement d'un nid-de-poule avec photo et le tableau de bord de la ville"] },
      { src: "/projects/maville-home.webp", alt: ["MaVille first page: what the app does and one-click demo entry for each role", "Page d'accueil de MaVille : ce que fait l'app et un accès démo en un clic pour chaque rôle"] },
      { src: "/projects/maville-staff.webp", alt: ["City staff view: contractor applications to accept or refuse", "Vue de la ville : candidatures des prestataires à accepter ou refuser"] },
    ],
    headline: ["Roadwork coordination for Montréal", "Coordination des travaux routiers à Montréal"],
    line: ["Residents report problems, providers apply, city agents validate. Every report is tracked from the street to the repair.", "Les résidents signalent, les prestataires postulent, la ville valide. Chaque signalement est suivi de la rue à la réparation."],
    chips: ["Spring Boot", "Next.js", "PostgreSQL", "Docker"],
    links: [{ label: "Live", href: "https://maville.rayyanoumlil.com" }, { label: "GitHub", href: "https://github.com/Rayyan-Oumlil/ift2255-maville" }],
  },
  {
    tag: ["Microservices", "Microservices"],
    title: "Taskify",
    host: "taskify.rayyanoumlil.com",
    shots: [{ src: "/projects/taskify-demo.webp", video: "/projects/taskify-demo.mp4", alt: ["The Taskify demo: tasks moved on a board, a checklist and a comment, then a delete undone", "La démo de Taskify : des tâches déplacées sur un tableau, une liste à cocher et un commentaire, puis une suppression annulée"] }],
    headline: ["A task manager in Go microservices", "Un gestionnaire de tâches en microservices Go"],
    line: ["A gateway and seven Go services, one database each. The live demo runs on them, in a private workspace of sample data for each visitor.", "Une passerelle et sept services Go, une base de données chacun. La démo en ligne tourne dessus, avec un espace privé de données d'exemple pour chaque visiteur."],
    chips: ["Go", "Gin", "Next.js", "PostgreSQL"],
    links: [{ label: "Live", href: "https://taskify.rayyanoumlil.com" }, { label: "GitHub", href: "https://github.com/Rayyan-Oumlil/taskify" }],
  },
  {
    tag: ["Multi-agent", "Multi-agents"],
    title: "BuyBuddy",
    host: "buybuddy.rayyanoumlil.com",
    shots: [{ src: "/projects/buybuddy-demo.webp", video: "/projects/buybuddy-demo.mp4", alt: ["The app with made-up shops and prices: a search, the offers compared, the price with Quebec tax and two saved offers", "L'app avec des boutiques et des prix inventés : une recherche, les offres comparées, le prix avec les taxes du Québec et deux offres gardées"] }],
    headline: ["A shopping assistant that compares prices", "Un assistant d'achat qui compare les prix"],
    line: ["A LangGraph workflow reads the request, searches Google Shopping, has a model drop wrong offers, and puts the cheapest one first.", "Un flux LangGraph lit la demande, cherche sur Google Shopping, fait écarter les mauvaises offres par un modèle et place la moins chère en premier."],
    chips: ["FastAPI", "React", "LangGraph"],
    links: [{ label: "Live", href: "https://buybuddy.rayyanoumlil.com" }, { label: "GitHub", href: "https://github.com/Rayyan-Oumlil/buybuddy" }],
  },
  {
    tag: ["Computer vision", "Vision par ordinateur"],
    title: "Emotion Detection",
    host: "emotion.rayyanoumlil.com",
    shots: [{ src: "/projects/emotion-demo.webp", video: "/projects/emotion-demo.mp4", alt: ["A recorded run of the model, with a drawn face standing in for the webcam picture", "Un enregistrement du modèle, avec un visage dessiné à la place de l'image de la webcam"] }],
    headline: ["Real-time emotion detection", "Détection d'émotions en temps réel"],
    line: ["A CNN trained on FER2013 classifies seven emotions from a webcam, in a desktop GUI or live in the browser.", "Un CNN entraîné sur FER2013 reconnaît sept émotions par webcam, dans une app de bureau ou en direct dans le navigateur."],
    proof: ["67% right on 7,178 unseen faces", "67 % de bonnes réponses sur 7 178 visages jamais vus"],
    chips: ["PyTorch", "OpenCV", "FastAPI"],
    links: [{ label: "Live", href: "https://emotion.rayyanoumlil.com" }, { label: "GitHub", href: "https://github.com/Rayyan-Oumlil/emotion-detection" }],
  },
];

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { lang, t, tr } = useLang();
  const [view, setView] = useState<{ p: number; i: number } | null>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    const reduce = prefersReducedMotion();

    const revealObs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); revealObs.unobserve(e.target); }
      }),
      { threshold: 0.12 }
    );
    root.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));

    const cleanups: Array<() => void> = [];

    // Clips play only while on screen; with reduced motion the poster stays.
    const playObs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        const video = e.target as HTMLVideoElement;
        if (e.isIntersecting) video.play().catch(() => {});  // autoplay refused: the poster stays
        else video.pause();
      }),
      { threshold: 0.35 }
    );
    if (!reduce) root.querySelectorAll("video").forEach((v) => playObs.observe(v));
    cleanups.push(() => playObs.disconnect());

    // Card tilt + cursor spotlight
    if (window.matchMedia("(hover: hover)").matches && !reduce) {
      root.querySelectorAll<HTMLElement>(".pcard").forEach((card) => {
        const rx = gsap.quickTo(card, "rotationX", { duration: 0.5, ease: "power3.out" });
        const ry = gsap.quickTo(card, "rotationY", { duration: 0.5, ease: "power3.out" });
        const move = (e: MouseEvent) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          ry((px - 0.5) * 10);
          rx((0.5 - py) * 10);
          card.style.setProperty("--mx", `${px * 100}%`);
          card.style.setProperty("--my", `${py * 100}%`);
        };
        const leave = () => { rx(0); ry(0); };
        card.addEventListener("mousemove", move);
        card.addEventListener("mouseleave", leave);
        cleanups.push(() => {
          card.removeEventListener("mousemove", move);
          card.removeEventListener("mouseleave", leave);
        });
      });
    }

    // Horizontal scroll, pinned on desktop; native snap-scroll on small screens
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px)", () => {
      if (reduce) return;
      const stage = root.querySelector<HTMLElement>(".proj-stage")!;
      const track = root.querySelector<HTMLElement>(".proj-track")!;
      const bar = root.querySelector<HTMLElement>(".proj-progress i")!;
      const gutter = () => parseFloat(getComputedStyle(track.parentElement!).paddingLeft) || 40;
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 40 + gutter());
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage,
          pin: true,
          pinSpacing: true,
          scrub: 0.6,
          // centre the cards on screen; on short screens, pin just under the nav instead
          start: () => (stage.offsetHeight > window.innerHeight - 110 ? "top 90px" : "center center"),
          end: () => "+=" + distance(),
          invalidateOnRefresh: true,
        },
      })
        .to(track, { x: () => -distance() }, 0)
        .fromTo(bar, { scaleX: 0 }, { scaleX: 1 }, 0)
        .fromTo(root.querySelectorAll(".pmedia-view img"), { xPercent: -5 }, { xPercent: 5 }, 0);

      const cards = Array.from(root.querySelectorAll<HTMLElement>(".pcard"));
      // Keyboard only: scrolling on a mouse press would move the card away before the click lands.
      const onFocus = (i: number) => (e: FocusEvent) => {
        if (!(e.target as Element).matches(":focus-visible")) return;
        const st = tl.scrollTrigger;
        if (!st) return;
        window.scrollTo({ top: st.start + (st.end - st.start) * (i / Math.max(1, cards.length - 1)) });
      };
      const handlers = cards.map((c, i) => { const h = onFocus(i); c.addEventListener("focusin", h); return [c, h] as const; });
      return () => handlers.forEach(([c, h]) => c.removeEventListener("focusin", h));
    });
    return () => {
      revealObs.disconnect();
      cleanups.forEach((fn) => fn());
      mm.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="proj">
      <div className="section-header reveal">
        <span className="idx">04 /</span>
        <span>{t("Projects", "Projets")}</span>
        <span className="line" />
        <span>// {t("scroll →", "défiler →")}</span>
      </div>
      <h2 className="section-title reveal">
        {lang === "fr" ? <>Projets<em>.</em></> : <>Projects<em>.</em></>}
      </h2>

      <div className="proj-stage">
      <div className="proj-viewport">
        <div className="proj-track">
          {PROJECTS.map((p, i) => (
            <article className="pcard" key={p.title} tabIndex={0} aria-label={`${p.title}: ${tr(p.headline)}`}>
              <div className="pcard-glow" />
              <div className="pcard-top">
                <span>{String(i + 1).padStart(2, "0")}</span>
                <span>{tr(p.tag)}</span>
              </div>
              <div className="pmedia">
                <div className="pmedia-bar"><i /><i /><i /><span>{p.host}</span></div>
                <button className="pmedia-view" onClick={() => setView({ p: i, i: 0 })} aria-label={t(`Open ${p.title} screenshots`, `Ouvrir les captures de ${p.title}`)}>
                  {p.shots[0].video
                    ? <video src={p.shots[0].video} poster={p.shots[0].src} aria-label={tr(p.shots[0].alt)} muted loop playsInline preload="none" />
                    : <img src={p.shots[0].src} alt={tr(p.shots[0].alt)} loading="lazy" decoding="async" width={1400} height={875} />}
                  <span className="pmedia-hint">{p.shots.length > 1 ? `${p.shots.length} ${t("shots", "captures")} ↗` : t("View ↗", "Voir ↗")}</span>
                </button>
              </div>
              <h3 className="pcard-headline">{tr(p.headline)}</h3>
              <p className="pcard-line">{tr(p.line)}</p>
              <div className="pcard-chips">
                {p.chips.map((c) => <span key={c}>{c}</span>)}
              </div>
              <div className="pcard-bottom">
                {p.proof && <div className="pcard-proof">{tr(p.proof)}</div>}
                <div className="pcard-title">{p.title}</div>
                <div className="pcard-links">
                  {p.study && <a href={`/work/${p.study}`}>{t("The story", "L'histoire")} →</a>}
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener">{l.label === "Live" ? t("Live", "Essayer") : l.label} ↗</a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="proj-progress"><i /></div>
      </div>

      {view && (
        <ProjectViewer
          title={PROJECTS[view.p].title}
          shots={PROJECTS[view.p].shots}
          index={view.i}
          onIndex={(i) => setView({ p: view.p, i })}
          onClose={() => setView(null)}
        />
      )}
    </section>
  );
};

export default Projects;
