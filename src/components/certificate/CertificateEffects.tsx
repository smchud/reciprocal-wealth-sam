"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Behaviour from "The Certificate" page: header shadow on scroll, section
 * reveals, tight bio rectangles, the coin chart and names matching the
 * Articles' width, and the header tabs tracking the section in view.
 * Runs on every route change; everything is cleaned up on the way out.
 */
export default function CertificateEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const off: Array<() => void> = [];
    const on = (t: EventTarget, ev: string, fn: EventListener, opts?: AddEventListenerOptions) => {
      t.addEventListener(ev, fn, opts);
      off.push(() => t.removeEventListener(ev, fn, opts));
    };
    const hd = document.querySelector<HTMLElement>(".rwc .top");

    // header height for anchor offsets, and the scrolled state
    const hh = () => {
      if (hd) document.documentElement.style.setProperty("--hdr", `${hd.getBoundingClientRect().height + 8}px`);
    };
    const scrolled = () => hd?.classList.toggle("scrolled", window.scrollY > 8);
    on(window, "scroll", scrolled, { passive: true });
    on(window, "resize", hh);
    hh();
    scrolled();
    // a page opened at an anchor scrolled before the header offset was known: settle it now
    if (window.location.hash) {
      try {
        const t = document.querySelector(decodeURIComponent(window.location.hash));
        if (t) requestAnimationFrame(() => t.scrollIntoView({ behavior: "instant" as ScrollBehavior }));
      } catch {
        /* not a valid selector */
      }
    }

    // reveals
    let io: IntersectionObserver | null = null;
    const revealEls = document.querySelectorAll<HTMLElement>(".rwc .rv, .rwc img.portrait");
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (es) => es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io?.unobserve(e.target);
          }
        }),
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => io!.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("in"));
    }
    document.querySelectorAll<HTMLImageElement>(".rwc img.portrait").forEach((im) =>
      on(im, "animationend", () => im.classList.add("done"))
    );

    // tight bio rectangles
    const rowsOf = (el: Element) => {
      const r = document.createRange();
      r.selectNodeContents(el);
      const rows: Record<number, [number, number]> = {};
      Array.from(r.getClientRects()).forEach((x) => {
        const k = Math.round(x.top);
        if (!rows[k]) rows[k] = [1e9, -1e9];
        rows[k][0] = Math.min(rows[k][0], x.left);
        rows[k][1] = Math.max(rows[k][1], x.right);
      });
      return Object.keys(rows).map(Number).sort((a, b) => a - b).map((k) => rows[k][1] - rows[k][0]);
    };
    const lastRatio = (el: Element) => {
      const ws = rowsOf(el);
      return ws.length ? ws[ws.length - 1] / Math.max(...ws) : 1;
    };
    const fit = (el: HTMLElement) => {
      el.style.maxWidth = "";
      const W = el.getBoundingClientRect().width;
      let best: { w: number; s: number } | null = null;
      for (let w = Math.floor(W); w >= Math.floor(W * 0.72); w -= 2) {
        el.style.maxWidth = `${w}px`;
        const s = lastRatio(el);
        if (!best || s > best.s + 0.02) best = { w, s };
        if (s > 0.88) break;
      }
      if (best) el.style.maxWidth = `${best.w}px`;
    };
    // investment cards: even line widths, card text shrink-wrapped
    const evenR = (el: Element) => {
      const ws = rowsOf(el);
      return ws.length ? Math.min(...ws) / Math.max(...ws) : 1;
    };
    const fitW = (group: HTMLElement[], W: number) => {
      let best: { w: number; s: number } | null = null;
      for (let w = Math.floor(W); w >= Math.floor(W * 0.7); w -= 2) {
        group.forEach((el) => { el.style.width = `${w}px`; });
        const s = Math.min(...group.map(evenR));
        if (!best || s > best.s + 0.005) best = { w, s };
      }
      if (best) group.forEach((el) => { el.style.width = `${best!.w}px`; });
    };
    const shrink = (el: HTMLElement) => {
      const r = document.createRange();
      r.selectNodeContents(el);
      let l = 1e9;
      let rt = -1e9;
      Array.from(r.getClientRects()).forEach((x) => { l = Math.min(l, x.left); rt = Math.max(rt, x.right); });
      if (rt > l) el.style.width = `${Math.ceil(rt - l + 1)}px`;
    };
    const inner = (el: HTMLElement) => {
      const c = el.parentElement!;
      const cs = getComputedStyle(c);
      return c.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    };
    const balC = () => {
      const cs = Array.from(document.querySelectorAll<HTMLElement>(".rwc .coupon p"));
      if (!cs.length) return;
      cs.forEach((el) => { el.style.width = ""; el.style.maxWidth = ""; });
      const side = cs.length > 1 && Math.abs(cs[0].parentElement!.getBoundingClientRect().top - cs[1].parentElement!.getBoundingClientRect().top) < 4;
      const W = Math.min(...cs.map(inner));
      if (side) fitW(cs, W);
      else cs.forEach((el) => fitW([el], inner(el)));
      cs.forEach(shrink);
    };
    const bal = () => {
      balC();
      document.querySelectorAll<HTMLElement>(".rwc .f p.bio").forEach(fit);
      // footer disclosure: no short last line at any width
      const fine = document.querySelector<HTMLElement>(".rwc footer p.fine");
      if (fine) {
        fine.style.marginLeft = "auto";
        fine.style.marginRight = "auto";
        fit(fine);
        // the copyright line below shares the disclosure's left edge
        const copy = fine.nextElementSibling as HTMLElement | null;
        if (copy && copy.matches("p.fine")) {
          copy.style.maxWidth = fine.style.maxWidth;
          copy.style.marginLeft = "auto";
          copy.style.marginRight = "auto";
        }
      }
    };

    // coin chart and names span the Articles' width
    const artw = () => {
      const a = document.querySelector(".rwc .cert .art");
      const t = document.querySelector<HTMLElement>(".rwc .cert .text");
      if (a && t) t.style.setProperty("--artw", `${Math.round(a.getBoundingClientRect().width)}px`);
    };

    let bt: ReturnType<typeof setTimeout> | undefined;
    on(window, "resize", () => {
      clearTimeout(bt);
      bt = setTimeout(() => { bal(); artw(); }, 120);
    });
    on(window, "load", artw);
    document.fonts?.ready.then(() => { bal(); artw(); hh(); });
    bal();
    artw();

    // header tabs track the section in view (homepage only)
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".rwc .top nav a"));
    const secs = links.map((a) => (a.hash ? document.querySelector<HTMLElement>(a.hash) : null));
    const spy = () => {
      if (!hd) return;
      const y = hd.getBoundingClientRect().height + 60;
      let cur = -1;
      secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top <= y) cur = i; });
      links.forEach((a, i) => a.classList.toggle("on", i === cur));
      if (cur >= 0) {
        const a = links[cur];
        const n = a.parentElement;
        if (n && n.scrollWidth > n.clientWidth) n.scrollLeft = a.offsetLeft - n.clientWidth / 2 + a.offsetWidth / 2;
      }
    };
    if (secs.some(Boolean)) {
      on(window, "scroll", spy, { passive: true });
      on(window, "resize", spy);
      spy();
    } else {
      links.forEach((a) => a.classList.remove("on"));
    }

    return () => {
      off.forEach((f) => f());
      io?.disconnect();
      clearTimeout(bt);
    };
  }, [pathname]);

  return null;
}
