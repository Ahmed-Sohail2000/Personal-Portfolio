import { useEffect, useRef } from "react";
import heatMap from "../assets/images/portrait-heat.webp";
import useReducedMotion from "../useReducedMotion";

const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

/** Fixed canvas behind the page. It takes the shape named by whichever
    [data-shape] element is crossing the middle of the screen. A [data-slot] inside that element
    pins the shape to its box, so it scrolls with the page. */
const Stage = () => {
  const host = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    let stage = null;
    let cancelled = false;
    let observer;
    let themeWatcher;
    const root = document.documentElement;
    const isLight = () => root.dataset.theme === "light";

    const sync = () => {
      const middle = window.innerHeight / 2;
      const hit = [...document.querySelectorAll("[data-shape]")].find((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= middle && r.bottom > middle;
      });
      stage?.go(hit?.dataset.shape ?? "field", hit?.querySelector("[data-slot]"));
    };

    Promise.all([import("./createStage"), loadImage(heatMap)])
      .then(([{ createStage }, image]) => {
        if (cancelled) return;
        stage = createStage(host.current, { image, reduced, light: isLight() });
        sync();
        window.addEventListener("scroll", sync, { passive: true });
        window.addEventListener("resize", sync);
        // Pages load lazily, so look again when their content arrives.
        themeWatcher = new MutationObserver(() => stage.setLight(isLight()));
        themeWatcher.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
        observer = new MutationObserver(sync);
        observer.observe(document.getElementById("root"), { childList: true, subtree: true });
      })
      .catch(() => {
        // No WebGL: the hero shows the photo instead.
        if (!cancelled) root.dataset.stage = "off";
      });

    return () => {
      cancelled = true;
      observer?.disconnect();
      themeWatcher?.disconnect();
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
      stage?.dispose();
    };
  }, [reduced]);

  return <div ref={host} aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-0 h-lvh" />;
};

export default Stage;
