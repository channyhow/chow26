import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { MotionConfig } from "motion/react";

import { App } from "@/app/App";
import "@/styles/main.scss";

const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
const colorScheme = window.matchMedia("(prefers-color-scheme: dark)");

function updateFavicon() {
  if (!favicon) return;
  favicon.sizes.value = "32x32";
  favicon.href = colorScheme.matches
    ? "/favicon-white-32x32.png?v=2"
    : "/favicon-32x32.png?v=2";
}

updateFavicon();
colorScheme.addEventListener("change", updateFavicon);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </MotionConfig>
  </React.StrictMode>,
);

if ("serviceWorker" in navigator && import.meta.env.PROD) {
  window.addEventListener(
    "load",
    () => {
      navigator.serviceWorker.register("/service-worker.js").catch((error: unknown) => {
        console.error("Service worker registration failed:", error);
      });
    },
    { once: true },
  );
}
