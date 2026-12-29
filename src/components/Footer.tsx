import { useLang } from "../context/LanguageContext";

const Footer = () => {
  const { t } = useLang();
  return (
    <footer className="site-footer">
      <span>© {new Date().getFullYear()} Rayyan Oumlil · {t("Built in Montréal", "Fait à Montréal")}</span>
      <span>{t("Last deploy", "Mis en ligne le")} {__BUILD_DATE__}</span>
    </footer>
  );
};

export default Footer;
