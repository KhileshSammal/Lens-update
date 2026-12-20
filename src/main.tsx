import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App, { preloadRouteModule } from "./App.tsx";
import "./index.css";

/**
 * Browser Entry Point:
 * Chooses between hydrating server-rendered HTML (SSR/SSG) or mounting fresh in the browser.
 */
async function mountApp() {
  const rootEl = document.getElementById("root")!;
  // Detect whether the server or static build already populated #root with React markup
  const hasServerReactMarkup =
    rootEl.firstElementChild !== null &&
    !rootEl.firstElementChild.classList.contains("ssr-shell");

  // Always preload the active route's lazy module before rendering/hydrating to avoid Loading Dispatch flicker
  await preloadRouteModule(window.location.pathname, window.location.hash);

  if (hasServerReactMarkup) {
    hydrateRoot(
      rootEl,
      <StrictMode>
        <App />
      </StrictMode>
    );
  } else {
    // Plain client-side render fallback when #root starts empty
    createRoot(rootEl).render(
      <StrictMode>
        <App />
      </StrictMode>
    );
  }
}

void mountApp();

