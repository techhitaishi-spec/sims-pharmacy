"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * One small engine for every effect, driven by data attributes in the markup:
 * data-reveal (enter from a side, or open from a hexagon), data-parallax (drift),
 * data-pin (sets --p from 0 to 1 while a tall section is scrolled through) and data-count (numbers count up once).
 * Everything is visible without JavaScript and for visitors who prefer reduced motion.
 */
export function MotionRoot() {
  const path = usePathname();

  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const count = (el: HTMLElement) => {
      const end = Number(el.dataset.count), start = performance.now();
      if (calm) return;
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / 1400);
        el.textContent = String(Math.round(end * (1 - (1 - t) ** 4)));
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    // The tall top margin counts everything already scrolled past as seen, so fast jumps never leave gaps.
    const seen = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-in", "");
        if (entry.target instanceof HTMLElement && entry.target.dataset.count) count(entry.target);
        seen.unobserve(entry.target);
      }
    }, { rootMargin: "100000px 0px -10% 0px", threshold: 0.05 });
    const wanted = "[data-reveal]:not([data-in]), [data-count]:not([data-in])";
    const watch = (root: ParentNode) => root.querySelectorAll(wanted).forEach((el) => seen.observe(el));
    watch(document);
    const added = new MutationObserver((changes) => changes.forEach((c) => c.addedNodes.forEach((n) => {
      if (!(n instanceof HTMLElement)) return;
      if (n.matches(wanted)) seen.observe(n);
      watch(n);
    })));
    added.observe(document.body, { childList: true, subtree: true });
    return () => { seen.disconnect(); added.disconnect(); };
  }, [path]);

  useEffect(() => {
    const root = document.documentElement;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, last = scrollY;
    const paint = () => {
      frame = 0;
      const max = root.scrollHeight - innerHeight;
      root.style.setProperty("--scroll", String(max > 0 ? scrollY / max : 0));
      root.toggleAttribute("data-scrolled", scrollY > 30);
      if (Math.abs(scrollY - last) > 6) { root.toggleAttribute("data-down", scrollY > last && scrollY > 500); last = scrollY; }
      if (calm.matches) return;
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const box = (el.parentElement ?? el).getBoundingClientRect();
        if (box.bottom < -200 || box.top > innerHeight + 200) return;
        el.style.setProperty("--shift", `${((box.top + box.height / 2 - innerHeight / 2) * Number(el.dataset.parallax)).toFixed(1)}px`);
      });
      document.querySelectorAll<HTMLElement>("[data-pin]").forEach((el) => {
        const box = el.getBoundingClientRect(), travel = box.height - innerHeight;
        if (box.bottom < -200 || box.top > innerHeight + 200) return;
        el.style.setProperty("--p", travel > 0 ? Math.min(1, Math.max(0, -box.top / travel)).toFixed(4) : "1");
      });
    };
    const queue = () => { frame ||= requestAnimationFrame(paint); };
    // The page change only plays when moving between pages, never on the first load.
    const leaving = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.("a");
      if (link && link.origin === location.origin && link.pathname !== location.pathname && !link.target) root.setAttribute("data-nav", "");
    };
    paint();
    const sized = new ResizeObserver(queue);
    sized.observe(document.body);
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    document.addEventListener("click", leaving, true);
    return () => {
      cancelAnimationFrame(frame); sized.disconnect();
      removeEventListener("scroll", queue); removeEventListener("resize", queue);
      document.removeEventListener("click", leaving, true);
    };
  }, []);

  return null;
}
