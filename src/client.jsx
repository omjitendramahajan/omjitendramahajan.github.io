import "@fontsource/roboto/latin-300.css";
import "@fontsource/roboto/latin-400.css";
import "@fontsource/roboto/latin-500.css";
import "@fontsource/roboto/latin-700.css";
import "./art.css";
import { hydrateRoot } from "react-dom/client";
import createCache from "@emotion/cache";
import { CacheProvider } from "@emotion/react";
import App from "./App";
const root = document.getElementById("root");
hydrateRoot(
  root,
  <CacheProvider value={createCache({ key: "mui" })}>
    <App page={root.dataset.page} />
  </CacheProvider>,
);
