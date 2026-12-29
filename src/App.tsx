import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { Analytics } from "@vercel/analytics/react";

function App() {
  return (
    <>
      {window.location.pathname === "/" ? <Index /> : <NotFound />}
      <Analytics />
    </>
  );
}

export default App;
