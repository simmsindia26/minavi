import { useState } from "react";
import SectionHeading from "./SectionHeading";
import { concernGroups } from "./homeData";
import { ArrowRight, ChevronDown } from "./Icons";

export default function HealthConcernsSection() {
  const [expanded, setExpanded] = useState<string | null>("Women's Health");

  return (
    <section id="concerns" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow="Areas of consultation" title="Health Concerns We See" description="Explore the areas patients commonly seek consultation for. Every case is individual, and an appropriate medical assessment may be needed." />
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {concernGroups.map((group, index) => {
            const isOpen = expanded === group.title;
            return (
              <article key={group.title} className={`rounded-3xl border p-6 transition ${isOpen ? "border-teal-200 bg-teal-50/50 shadow-lg shadow-teal-900/5" : "border-slate-200 bg-white hover:border-teal-200"}`}>
                <button className="flex w-full items-start justify-between gap-4 text-left" onClick={() => setExpanded(isOpen ? null : group.title)} aria-expanded={isOpen}>
                  <span>
                    <span className="mb-3 block text-xs font-bold tracking-[0.16em] text-teal-700">0{index + 1}</span>
                    <span className="block text-lg font-bold text-slate-900">{group.title}</span>
                    <span className="mt-2 block text-sm leading-6 text-slate-500">{group.description}</span>
                  </span>
                  <ChevronDown className={`mt-1 h-5 w-5 shrink-0 text-teal-800 transition ${isOpen ? "rotate-180" : ""}`} />
                </button>
                {isOpen && (
                  <ul className="mt-5 space-y-2 border-t border-teal-100 pt-4">
                    {group.concerns.map((concern) => (
                      <li key={concern} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-700" />{concern}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            );
          })}
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-6 text-slate-500">
          These are areas for consultation, not claims of cure or guaranteed outcomes. Homeopathy should not replace urgent or evidence-based medical care. Please consult an appropriately qualified healthcare professional for diagnosis and treatment decisions.
        </p>
      </div>
    </section>
  );
}
