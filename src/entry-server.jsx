// Solo se usa al compilar: scripts/prerender.mjs renderiza la portada a HTML para que
// los rastreadores que no ejecutan JavaScript lean el contenido completo.
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";

import "./index.css";
import Landing from "./pages/Landing";

export function render() {
  return renderToString(
    <StaticRouter location="/">
      <Landing />
    </StaticRouter>,
  );
}
