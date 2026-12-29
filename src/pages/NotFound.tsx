import { LanguageProvider, useLang } from "../context/LanguageContext";

const Message = () => {
  const { t } = useLang();
  return (
    <main className="nf">
      <span className="nf-code">404</span>
      <h1>{t("Nothing here.", "Rien ici.")}</h1>
      <a href="/">{t("Back to the portfolio", "Retour au portfolio")}</a>
    </main>
  );
};

const NotFound = () => (
  <LanguageProvider>
    <Message />
  </LanguageProvider>
);

export default NotFound;
