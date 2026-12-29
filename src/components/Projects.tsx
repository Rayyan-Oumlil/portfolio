import { useEffect, useRef, useState } from "react";
import { useLang } from "../context/LanguageContext";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../lib/motion";
import ProjectViewer, { type Shot } from "./ProjectViewer";

const PROJECTS: {
  tag: string;
  headline: string;
  line: string;
  chips: string[];
  proof?: string;
  host: string;
  shots: Shot[];
  title: string;
  links: { label: string; href: string }[];
}[] = [
  {
    tag: "B2B · Open source · Solo",
    title: "OpenProxyAI",
    host: "openproxyai.com",
    shots: [
      { src: "/projects/openproxyai-console.webp", alt: "Admin console: the model registry, with data class, regions and retention per model" },
      { src: "/projects/openproxyai-site.webp", alt: "openproxyai.com: an in-browser demo that stops a Social Security number before it reaches the model" },
    ],
    headline: "Enterprise LLM gateway",
    line: "One governed API in front of OpenAI, Anthropic, Azure and Mistral. Built solo and open source.",
    chips: ["SSO & SCIM", "Team budgets", "Stripe billing", "MCP guardrails"],
    links: [
      { label: "Site", href: "https://openproxyai.com" },
      { label: "GitHub", href: "https://github.com/Rayyan-Oumlil/OpenProxyAI" },
    ],
  },
  {
    tag: "Generative UI · Solo",
    title: "Keepup",
    host: "keepup.rayyanoumlil.com",
    shots: [{ src: "/projects/keepup-demo.webp", video: "/projects/keepup-demo.mp4", alt: "Demo: a landing page is described, drawn on screen and then changed part by part" }, 
      { src: "/projects/keepup-studio.webp", alt: "Keepup studio: a generated sales dashboard, the history of changes and the box for the next request" },
      { src: "/projects/keepup-code.webp", alt: "Keepup code view: the React source of the generated screen" },
    ],
    headline: "Describe a screen, watch it draw",
    line: "Type or talk, click any part to change it, then export a React project that builds.",
    chips: ["Next.js", "Streaming UI", "Sandboxed preview", "React export"],
    proof: "First change in under 3 s (median)",
    links: [{ label: "GitHub", href: "https://github.com/Rayyan-Oumlil/keepup" }],
  },
  {
    tag: "Open source · PyPI",
    title: "agent-jit",
    host: "pypi.org/project/agent-jit-runtime",
    shots: [{ src: "/projects/agent-jit-demo.webp", video: "/projects/agent-jit-demo.mp4", alt: "The toy demo: two runs with the model, a compiled run with no model calls, then fallbacks" }],
    headline: "Compiles LLM agents into code",
    line: "Repeated tool-call traces become guarded Python, with fallback to the agent when something drifts.",
    chips: ["Write-ahead journal", "Blocked 12/12 bad writes"],
    proof: "~24% fewer tokens on Claude Haiku",
    links: [{ label: "GitHub", href: "https://github.com/Rayyan-Oumlil/agent-jit" }],
  },
  {
    tag: "Datathon 2026 · Co-built",
    title: "Smart Finance Hub",
    host: "finance.rayyanoumlil.com",
    shots: [{ src: "/projects/smartfinancehub-demo.webp", video: "/projects/smartfinancehub-demo.mp4", alt: "The live site: the simulated investing hub and its four tools" }],
    headline: "An AI investor that can't invent numbers",
    line: "An orchestrator plus seven subagents. Every figure comes from tested code, and replies with unsourced numbers are rejected.",
    chips: ["Bedrock Guardrail", "Undoable actions"],
    proof: "PolyFinances Datathon finalist",
    links: [{ label: "Live", href: "https://finance.rayyanoumlil.com" }, { label: "GitHub", href: "https://github.com/Rayyan-Oumlil/Datathon2026-Next-Smart-Finance-Hub" }],
  },
  {
    tag: "C++ · Quant",
    title: "RiskEngine-CPP",
    host: "risk.rayyanoumlil.com",
    shots: [{ src: "/projects/riskengine-demo.webp", video: "/projects/riskengine-demo.mp4", alt: "The live pricer: raising the volatility, then pricing an American put" }],
    headline: "Options pricing & risk in C++",
    line: "Black-Scholes, binomial and Monte Carlo, with VaR and stress tests on the 2008 and 2020 crashes.",
    chips: ["Greeks", "Race-free under ThreadSanitizer"],
    proof: "3.67× speedup on 4 cores",
    links: [{ label: "Live", href: "https://risk.rayyanoumlil.com" }, { label: "GitHub", href: "https://github.com/Rayyan-Oumlil/RiskEngine-CPP" }],
  },
  {
    tag: "Mobile · Flutter",
    title: "Quintette",
    host: "ios · android · web",
    shots: [{ src: "/projects/quintette-demo.webp", video: "/projects/quintette-demo.mp4", alt: "Demo on a phone: signing up, choosing a time and meeting the table" }, { src: "/projects/quintette-screens.webp", alt: "Quintette on a phone: welcome, choosing a time for the week, the invitation to a table and the group chat" }],
    headline: "Five or six students, one table",
    line: "Weekly matching into small groups at a public place, in French and English. Built, not yet launched.",
    chips: ["Flutter", "Supabase", "PostgreSQL RLS", "FR / EN"],
    links: [{ label: "GitHub", href: "https://github.com/Rayyan-Oumlil/Quintette" }],
  },
  {
    tag: "Multi-agent",
    title: "CustoFlow",
    host: "custoflow.rayyanoumlil.com",
    shots: [{ src: "/projects/custoflow-demo.webp", video: "/projects/custoflow-demo.mp4", alt: "The live site: how a customer message travels through the agents" }, { src: "/projects/custoflow-dashboard.webp", alt: "Support dashboard: interactions, satisfaction and the five agents' workloads" }],
    headline: "Support that answers in seconds",
    line: "Five agents handle routing, memory and ticketing for customer queries.",
    chips: ["Google ADK", "FAISS"],
    proof: "80%+ of queries automated",
    links: [
      { label: "Live", href: "https://custoflow.rayyanoumlil.com" },
      { label: "GitHub", href: "https://github.com/Rayyan-Oumlil/CustoFlow" },
    ],
  },
  {
    tag: "Full-stack · Course project",
    title: "MaVille",
    host: "maville.rayyanoumlil.com",
    shots: [
      { src: "/projects/maville-demo.webp", video: "/projects/maville-demo.webm", alt: "Demo: a resident reports a pothole, a contractor applies, the city approves and the resident sees the progress" },
      { src: "/projects/maville-home.webp", alt: "MaVille first page: what the app does and one-click demo entry for each role" },
      { src: "/projects/maville-staff.webp", alt: "City staff view: contractor applications to accept or refuse" },
    ],
    headline: "Roadwork coordination for Montréal",
    line: "Residents report problems, providers apply, city agents validate. Every report is tracked from the street to the repair.",
    chips: ["Spring Boot", "Next.js", "PostgreSQL", "Docker"],
    links: [{ label: "Live", href: "https://maville.rayyanoumlil.com" }, { label: "GitHub", href: "https://github.com/Rayyan-Oumlil/MaVille-ift2255" }],
  },
  {
    tag: "Microservices",
    title: "Taskify",
    host: "taskify.rayyanoumlil.com",
    shots: [{ src: "/projects/taskify-demo.webp", video: "/projects/taskify-demo.mp4", alt: "The Taskify demo: ticking tasks, adding one, then projects, people, chats and documents" }],
    headline: "A task manager in Go microservices",
    line: "A gateway and seven Go services, one database each. The live demo runs on them, in a private workspace of sample data for each visitor.",
    chips: ["Go", "Gin", "Next.js", "PostgreSQL"],
    links: [{ label: "Live", href: "https://taskify.rayyanoumlil.com" }, { label: "GitHub", href: "https://github.com/Rayyan-Oumlil/Taskify" }],
  },
  {
    tag: "Multi-agent",
    title: "BuyBuddy",
    host: "langgraph",
    shots: [{ src: "/projects/buybuddy-demo.webp", video: "/projects/buybuddy-demo.webm", alt: "The app with made-up example prices: the landing page, then offers ranked with the cheapest first" }],
    headline: "A shopping assistant that compares prices",
    line: "LangGraph agents handle query understanding, product search and price comparison.",
    chips: ["FastAPI", "React", "LangGraph"],
    links: [{ label: "GitHub", href: "https://github.com/Rayyan-Oumlil/BuyBuddy" }],
  },
  {
    tag: "Computer vision",
    title: "Emotion Detection",
    host: "emotion.rayyanoumlil.com",
    shots: [{ src: "/projects/emotion-demo.webp", video: "/projects/emotion-demo.webm", alt: "A recorded run of the model, with a drawn face standing in for the webcam picture" }, { src: "/projects/emotion-confusion.webp", alt: "Confusion matrix of the emotion classifier on the test set" }],
    headline: "Real-time emotion detection",
    line: "A CNN trained on FER2013 classifies seven emotions from a webcam, in a desktop GUI or live in the browser.",
    chips: ["PyTorch", "OpenCV", "FastAPI"],
    links: [{ label: "Live", href: "https://emotion.rayyanoumlil.com" }, { label: "GitHub", href: "https://github.com/Rayyan-Oumlil/emotion-detection" }],
  },
];

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { lang, t } = useLang();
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
      const onFocus = (i: number) => () => {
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
            <article className="pcard" key={p.title} tabIndex={0} aria-label={`${p.title}: ${p.headline}`}>
              <div className="pcard-glow" />
              <div className="pcard-top">
                <span>{String(i + 1).padStart(2, "0")}</span>
                <span>{p.tag}</span>
              </div>
              <div className="pmedia">
                <div className="pmedia-bar"><i /><i /><i /><span>{p.host}</span></div>
                <button className="pmedia-view" onClick={() => setView({ p: i, i: 0 })} aria-label={`Open ${p.title} screenshots`}>
                  {p.shots[0].video
                    ? <video src={p.shots[0].video} poster={p.shots[0].src} aria-label={p.shots[0].alt} muted loop playsInline preload="none" />
                    : <img src={p.shots[0].src} alt={p.shots[0].alt} loading="lazy" decoding="async" width={1400} height={875} />}
                  <span className="pmedia-hint">{p.shots.length > 1 ? `${p.shots.length} ${t("shots", "captures")} ↗` : t("View ↗", "Voir ↗")}</span>
                </button>
              </div>
              <h3 className="pcard-headline">{p.headline}</h3>
              <p className="pcard-line">{p.line}</p>
              <div className="pcard-chips">
                {p.chips.map((c) => <span key={c}>{c}</span>)}
              </div>
              <div className="pcard-bottom">
                {p.proof && <div className="pcard-proof">{p.proof}</div>}
                <div className="pcard-title">{p.title}</div>
                <div className="pcard-links">
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener">{l.label} ↗</a>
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
