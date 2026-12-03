"use client";

import { INTAKE_PATHS, pathMinutes, type IntakePath } from "@/data/get-started-meta";

const CHOICES: { path: IntakePath; button: string; fit: string; detail: string }[] = [
  {
    path: "quick",
    button: "Start the Quick Risk Check",
    fit: "Faster, no frills, and right for most people.",
    detail: "The basics, then the questions that measure your risk tolerance. Nothing else.",
  },
  {
    path: "full",
    button: "Start the Full Profile",
    fit: "For complex finances, or if you have a few more minutes to give us fuller context.",
    detail: "The same risk questions, plus your career, assets, goals and preferences.",
  },
];

export default function WelcomeStep({ onChoose }: { onChoose: (path: IntakePath) => void }) {
  return (
    <div>
      <h1 className="text-[28px] sm:text-[32px] font-serif tracking-[-0.5px] text-near-black leading-tight">
        About You
      </h1>
      <p className="mt-4 text-sm text-near-black leading-relaxed">
        Choose a version. Both measure your risk tolerance the same way.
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
                About {pathMinutes(c.path)} Minutes · {meta.steps.length} Sections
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

      <ul className="mt-8 rounded-r-sm border-l-[3px] border-forest bg-warm-gray/60 py-4 pl-9 pr-5 text-sm text-near-black leading-relaxed list-disc space-y-2">
        <li>
          Questions marked <span className="text-forest">*</span> are required. Everything else is optional and
          labeled so.
        </li>
        <li>No right or wrong answers. Honest ones help us fit a portfolio to your life.</li>
        <li>Either way, you can share statements through our secure link at the end.</li>
        <li>You can save and finish later, or switch versions, without losing answers.</li>
        <li>Nothing here commits you. Moving forward starts with an advisory agreement.</li>
        <li>Everything you share stays confidential under our fiduciary duty to you.</li>
      </ul>
    </div>
  );
}
