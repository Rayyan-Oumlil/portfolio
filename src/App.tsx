import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import CaseStudy from "./pages/CaseStudy";
import { caseStudyAt } from "./lib/caseStudies";
import { Analytics } from "@vercel/analytics/react";

function page(pathname: string) {
  if (pathname === "/") return <Index />;
  const study = caseStudyAt(pathname);
  return study ? <CaseStudy study={study} /> : <NotFound />;
}

function App() {
  return (
    <>
      {page(window.location.pathname)}
      <Analytics />
    </>
  );
}

export default App;
