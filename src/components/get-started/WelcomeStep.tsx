"use client";

import { INTAKE_PATHS, pathMinutes, type IntakePath } from "@/data/get-started-meta";

const CHOICES: { path: IntakePath; button: string; fit: string; detail: string }[] = [
  {
    path: "quick",
    button: "Start the Quick Risk Check",
    fit: "Faster, no frills, and right for most people.",
    detail: "A few basics about you, then the questions that measure your risk tolerance. Nothing else.",
  },
  {
    path: "full",
    button: "Start the Full Profile",
    fit: "For more complex financial situations, or if you have a few more minutes to give us fuller context.",
    detail:
      "The same risk questions, plus your career, assets, goals, investing background and how you'd like to work with us.",
  },
];

export default function WelcomeStep({ onChoose }: { onChoose: (path: IntakePath) => void }) {
  return (
    <div>
      <h1 className="text-[28px] sm:text-[32px] font-serif tracking-[-0.5px] text-near-black leading-tight">
        About You
      </h1>
      <p className="mt-4 text-sm text-near-black leading-relaxed max-w-[56ch]">
        Helping us understand you, your goals, and how we can serve you best. Choose the version that suits you.
        Both measure your risk tolerance with the same questions and the same method.
      </p>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {CHOICES.map((c) => {
          const meta = INTAKE_PATHS[c.path];
          return (
            <div
              key={c.path}
              className="flex flex-col rounded-sm border border-near-black/15 bg-white p-5 transition-colors hover:border-forest"
            >
              <p className="text-[11px] font-semibold uppercase tracking-wide text-forest">
                About {pathMinutes(c.path)} minutes · {meta.steps.length} sections
              </p>
              <h2 className="mt-2 text-[20px] font-serif tracking-[-0.3px] text-near-black">{meta.label}</h2>
              <p className="mt-2 text-sm font-medium text-near-black leading-relaxed">{c.fit}</p>
              <p className="mt-2 text-sm text-stone leading-relaxed">{c.detail}</p>
              <div className="mt-auto pt-5">
                <button
                  type="button"
                  onClick={() => onChoose(c.path)}
                  className={`w-full min-h-11 px-5 text-sm font-medium rounded-sm transition-colors cursor-pointer ${
                    c.path === "quick"
                      ? "text-white bg-forest hover:bg-deep-forest"
                      : "text-forest border border-forest hover:bg-forest-10"
                  }`}
                >
                  {c.button}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 rounded-r-sm border-l-[3px] border-forest bg-warm-gray/60 p-5 text-sm text-near-black leading-relaxed max-w-[60ch]">
        <p>
          There are no right or wrong answers. Your honest responses help us build a portfolio that fits your life,
          not a generic one. Anything you&rsquo;re unsure about, leave blank; we&rsquo;ll walk through it together.
        </p>
        <p className="mt-3">
          At the end, either way, you&rsquo;ll have the option to share a few recent statements through our secure
          link, so we can tailor our review and proposal to what you actually hold.
        </p>
        <p className="mt-3">
          If it makes sense to move forward after we talk, the next step is an advisory agreement to sign — nothing
          here commits you to that.
        </p>
        <p className="mt-3">
          You can save your progress and finish later any time — we&rsquo;ll email you a link to pick up right where
          you left off. You can also switch versions partway through without losing your answers.
        </p>
        <p className="mt-3">Everything you share is held in strict confidence under our fiduciary duty to you.</p>
      </div>
    </div>
  );
}
