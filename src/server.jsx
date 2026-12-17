import { renderToString } from "react-dom/server";
const createEmotionServer = require("@emotion/server/create-instance").default;
const createCache = require("@emotion/cache").default;
import { CacheProvider } from "@emotion/react";
import App from "./App";
export function render(page) {
  const cache = createCache({ key: "mui" });
  const server = createEmotionServer(cache);
  const html = renderToString(
    <CacheProvider value={cache}>
      <App page={page} />
    </CacheProvider>,
  );
  return {
    html,
    styles: server.constructStyleTagsFromChunks(
      server.extractCriticalToChunks(html),
    ),
  };
}
