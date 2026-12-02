import { StrictMode } from "react";
import { prerenderToNodeStream } from "react-dom/static";
import { StaticRouter } from "react-router-dom";
import App from "./App";

async function renderOnce(url: string): Promise<string> {
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>
  );
  const chunks: Buffer[] = [];
  for await (const chunk of prelude) chunks.push(Buffer.from(chunk));
  return Buffer.concat(chunks).toString("utf8");
}

/**
 * Renders one route to HTML. The first pass resolves the route's React.lazy
 * import; the second pass then renders it inline (no Suspense fallback and no
 * out-of-order swap script), so crawlers that don't run JS see the content.
 */
export async function render(url: string): Promise<string> {
  await renderOnce(url);
  return renderOnce(url);
}

export { allRoutes, SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE, canonicalUrl } from "./seo/routes";
