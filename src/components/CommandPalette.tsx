import { useEffect, useMemo, useRef, useState } from "react";
import { useLang } from "../context/LanguageContext";
import { gsap, prefersReducedMotion } from "../lib/motion";
import { pauseScroll, scrollToId } from "../lib/scroll";

type Item = { id: string; label: string; hint: string; run: () => void };

const CommandPalette = () => {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);
  const { lang, setLang, t } = useLang();

  const go = (id: string) => () => scrollToId(id);
  const ext = (href: string) => () => { window.open(href, "_blank", "noopener"); };

  const items: Item[] = useMemo(() => [
    { id: "about", label: t("About", "À propos"), hint: t("go", "aller"), run: go("about") },
    { id: "work", label: t("Experience", "Expérience"), hint: t("go", "aller"), run: go("work") },
    { id: "projects", label: t("Projects", "Projets"), hint: t("go", "aller"), run: go("projects") },
    { id: "awards", label: t("Competitions", "Compétitions"), hint: t("go", "aller"), run: go("awards") },
    { id: "skills", label: t("Stack & certifications", "Stack et certifications"), hint: t("go", "aller"), run: go("skills") },
    { id: "contact", label: "Contact", hint: t("go", "aller"), run: go("contact") },
    { id: "github", label: "GitHub", hint: t("open ↗", "ouvrir ↗"), run: ext("https://github.com/Rayyan-Oumlil") },
    { id: "linkedin", label: "LinkedIn", hint: t("open ↗", "ouvrir ↗"), run: ext("https://www.linkedin.com/in/rayyan-oumlil/") },
    { id: "cv-en", label: t("Résumé (EN)", "CV (EN)"), hint: "pdf ↗", run: ext("/Rayyan_Oumlil_Resume_EN.pdf") },
    { id: "cv-fr", label: "CV (FR)", hint: "pdf ↗", run: ext("/Rayyan_Oumlil_CV_FR.pdf") },
    { id: "mail", label: t("Email Rayyan", "Écrire à Rayyan"), hint: "mailto", run: () => { window.location.href = "mailto:rayyanoumlil@gmail.com"; } },
    { id: "lang", label: lang === "fr" ? "Switch to English" : "Passer en français", hint: "lang", run: () => setLang(lang === "fr" ? "en" : "fr") },
  ], [lang, setLang, t]);

  const shown = items.filter((i) => i.label.toLowerCase().includes(q.trim().toLowerCase()));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target instanceof Element ? e.target : null;
      const typing = el?.closest("input, textarea, select, [contenteditable]") || (el !== document.body && el?.closest("a, button, [tabindex]"));
      if ((e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-cmdk", onOpen);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("open-cmdk", onOpen); };
  }, []);

  useEffect(() => {
    pauseScroll(open);
    if (!open) {
      returnTo.current?.focus();
      returnTo.current = null;
      return;
    }
    returnTo.current = document.activeElement as HTMLElement | null;
    setQ(""); setSel(0);
    requestAnimationFrame(() => inputRef.current?.focus());
    if (!prefersReducedMotion() && panelRef.current) {
      gsap.fromTo(panelRef.current, { y: 18, scale: 0.97, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.35, ease: "power3.out" });
    }
  }, [open]);

  useEffect(() => { setSel(0); }, [q]);

  const choose = (i: number) => {
    const item = shown[i];
    if (!item) return;
    setOpen(false);
    setTimeout(item.run, 60);
  };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "Tab") { e.preventDefault(); return; }
    if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, shown.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
    else if (e.key === "Enter") { e.preventDefault(); choose(sel); }
  };

  return (
    <>
      {open && (
        <div className="cmdk-overlay" onMouseDown={() => setOpen(false)}>
          <div className="cmdk" ref={panelRef} onMouseDown={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={t("Command palette", "Palette de commandes")}>
            <input
              ref={inputRef}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={onInputKey}
              placeholder={t("Type a command or search…", "Tapez une commande ou cherchez…")}
              aria-label={t("Search commands", "Chercher une commande")}
              role="combobox"
              aria-expanded="true"
              aria-controls="cmdk-list"
              aria-activedescendant={shown[sel] ? `cmdk-${shown[sel].id}` : undefined}
              spellCheck={false}
            />
            <ul id="cmdk-list" role="listbox" aria-label={t("Commands", "Commandes")} data-lenis-prevent>
              {shown.map((it, i) => (
                <li
                  key={it.id}
                  id={`cmdk-${it.id}`}
                  role="option"
                  aria-selected={i === sel}
                  className={i === sel ? "on" : ""}
                  onMouseEnter={() => setSel(i)}
                  onClick={() => choose(i)}
                >
                  <span>{it.label}</span>
                  <small>{it.hint}</small>
                </li>
              ))}
              {shown.length === 0 && <li className="empty">{t("No match", "Aucun résultat")}</li>}
            </ul>
          </div>
        </div>
      )}
    </>
  );
};

export default CommandPalette;
