import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../lib/motion";
import { CERTS } from "../lib/certs";
import { useLang } from "../context/LanguageContext";

const CTA_FR: Record<string, string> = { Certificate: "Certificat", Badge: "Badge", Award: "Prix" };

/**
 * A stacked deck of credentials. Hover lifts one card and parts the others; a holographic
 * sheen follows the cursor. Holding the cursor towards a side glides the deck that way.
 */
const CertDeck = () => {
  const { t } = useLang();
  const deckRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const deck = deckRef.current;
    if (!deck) return;
    const cards = Array.from(deck.querySelectorAll<HTMLElement>(".ccard"));
    const reduce = prefersReducedMotion();
    const fine = window.matchMedia("(hover: hover) and (min-width: 700px)").matches;
    const cleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      if (reduce) return;
      gsap.from(cards, {
        x: (i) => -i * 110,
        rotate: (i) => (i - 3) * -4,
        opacity: 0,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.07,
        scrollTrigger: { trigger: deck, start: "top 82%", once: true },
      });
    }, deck);

    if (fine && !reduce) {
      const fan = (i: number) =>
        cards.forEach((c, j) =>
          gsap.to(c, {
            x: j < i ? -20 : j > i ? 56 : 0,
            y: j === i ? -30 : 0,
            rotate: j === i ? 0 : (j - i) * 1.4,
            scale: j === i ? 1.06 : 1,
            zIndex: j === i ? 20 : 1,
            duration: 0.5,
            ease: "power3.out",
            overwrite: "auto",
          })
        );
      const rest = () =>
        cards.forEach((c) =>
          gsap.to(c, { x: 0, y: 0, rotate: 0, scale: 1, zIndex: 1, duration: 0.6, ease: "power3.out", overwrite: "auto" })
        );
      cards.forEach((card, i) => {
        const enter = () => fan(i);
        const move = (e: MouseEvent) => {
          const r = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
          card.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
        };
        card.addEventListener("mouseenter", enter);
        card.addEventListener("focusin", enter);
        card.addEventListener("mousemove", move);
        cleanups.push(() => {
          card.removeEventListener("mouseenter", enter);
          card.removeEventListener("focusin", enter);
          card.removeEventListener("mousemove", move);
        });
      });
      // The further the cursor is from the middle, the faster; the middle holds still for clicking.
      let speed = 0;
      let position = 0;
      const steer = (e: MouseEvent) => {
        const r = deck.getBoundingClientRect();
        const side = ((e.clientX - r.left) / r.width) * 2 - 1;
        const onCard = (e.target as Element).closest(".ccard"); // not while dragging the scrollbar
        if (!speed) position = deck.scrollLeft;
        speed = onCard && Math.abs(side) > 0.3 ? ((side - Math.sign(side) * 0.3) / 0.7) * 6 : 0;
      };
      const stop = () => { speed = 0; };
      // scrollLeft is rounded by the browser, so the exact position is kept here.
      const glide = () => {
        if (!speed) return;
        position = gsap.utils.clamp(0, deck.scrollWidth - deck.clientWidth, position + speed * gsap.ticker.deltaRatio());
        deck.scrollLeft = position;
      };
      gsap.ticker.add(glide);
      deck.addEventListener("mousemove", steer);
      deck.addEventListener("mouseleave", stop);
      cleanups.push(() => {
        gsap.ticker.remove(glide);
        deck.removeEventListener("mousemove", steer);
        deck.removeEventListener("mouseleave", stop);
      });
      deck.addEventListener("mouseleave", rest);
      deck.addEventListener("focusout", rest);
      cleanups.push(() => { deck.removeEventListener("mouseleave", rest); deck.removeEventListener("focusout", rest); });
    }

    return () => { ctx.revert(); cleanups.forEach((f) => f()); ScrollTrigger.refresh(); };
  }, []);

  return (
    <div className="deck" ref={deckRef}>
      {CERTS.map((c) => {
        const body = (
          <>
            <div className="ccard-sheen" />
            <div className="ccard-top">
              {c.logo ? (
                <img src={c.logo} alt="" />
              ) : c.issuer === "AWS" ? (
                <span className="ccard-aws">aws</span>
              ) : null}
              <span>{c.issuer}</span>
            </div>
            <div className="ccard-name">{c.name}</div>
            {c.sub && <div className="ccard-sub">{c.sub}</div>}
            {c.url && <div className="ccard-cta">{CTA_FR[c.cta ?? ""] ? t(c.cta!, CTA_FR[c.cta!]) : c.cta} ↗</div>}
          </>
        );
        return c.url ? (
          <a className="ccard" key={c.issuer + c.name} href={c.url} target="_blank" rel="noopener">{body}</a>
        ) : (
          <div className="ccard" key={c.issuer + c.name} tabIndex={0}>{body}</div>
        );
      })}
    </div>
  );
};

export default CertDeck;
