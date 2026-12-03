"use client";

import { useEffect } from "react";

/**
 * No lone word on the last line, at any width, in any browser.
 *
 * CSS does most of the work (`text-wrap: balance` on headings and copy), but
 * browsers only balance blocks of up to ~6 lines, so a long paragraph on a
 * phone can still end on one word. This joins the last two words of every
 * text block of four or more words with a non-breaking space. It changes no
 * wording and is width-independent, so it runs once per block and again only
 * when the DOM changes (questionnaire steps, accordions).
 */
const BLOCKS =
  "main :is(p, li, dd, dt, td, th, h1, h2, h3, h4, label, figcaption, blockquote, summary, legend, button > span, [data-glue]), footer p";
const NBSP = "\u00A0";
const MAX_TAIL = 30; // longest "last two words" worth gluing

function glue(el: Element) {
  if (el.closest("[data-no-glue], nav")) return;
  const nodes: Text[] = [];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (!(n.parentElement?.closest(".sr-only"))) nodes.push(n as Text);
  }
  const full = nodes.map((n) => n.data).join("");
  const words = full.trim().split(/[\s\u00A0]+/);
  if (words.length < 4) return;

  // Find the break opportunity before the final word.
  const trimmedEnd = full.replace(/[\s\u00A0]+$/, "").length;
  let gap = -1;
  for (let i = trimmedEnd - 1; i >= 0; i--) {
    if (/[\s\u00A0]/.test(full[i])) {
      gap = i;
      break;
    }
  }
  if (gap < 0 || full[gap] === NBSP) return; // nothing to do, or already glued
  const prevGap = full.slice(0, gap).search(/[\s\u00A0]\S*$/);
  if (trimmedEnd - (prevGap + 1) > MAX_TAIL) return;

  // Map the character index back to its text node.
  let offset = 0;
  for (const n of nodes) {
    if (gap < offset + n.data.length) {
      const at = gap - offset;
      n.data = n.data.slice(0, at) + NBSP + n.data.slice(at + 1);
      return;
    }
    offset += n.data.length;
  }
}

export default function SpillGuard() {
  useEffect(() => {
    let raf = 0;
    const run = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => document.querySelectorAll(BLOCKS).forEach(glue));
    };
    run();
    const mo = new MutationObserver(run);
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
    return () => {
      mo.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
