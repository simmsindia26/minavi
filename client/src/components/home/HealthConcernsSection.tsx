
import { useState, type ElementType } from "react";

import SectionHeading from "./SectionHeading";
import { concernGroups } from "./homeData";

import {
  ChevronDown,
  HeartPulse,
  Baby,
  Leaf,
  Activity,
  Brain,
  Bone,
  Flower2,
  Stethoscope,
} from "./Icons";

/* ==========================================
   ICON MAPPING
========================================== */

const icons: Record<string, ElementType> = {
  heart: HeartPulse,
  baby: Baby,
  leaf: Leaf,
  lungs: Activity,
  activity: Activity,
  brain: Brain,
  bone: Bone,
  mind: Flower2,
};

/* ==========================================
   HEALTH CONCERNS SECTION
========================================== */

export default function HealthConcernsSection() {
  const [expanded, setExpanded] = useState<string | null>(
    "Women's Health"
  );

  return (
    <section
      id="concerns"
      className="relative overflow-hidden bg-[#f4f9f9] py-20 sm:py-28"
    >
      {/* ======================================
          BACKGROUND DECORATION
      ====================================== */}

      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-teal-100/40 blur-3xl" />

      <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-cyan-100/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">

        {/* ======================================
            SECTION HEADING
        ====================================== */}

        <SectionHeading
          eyebrow="Areas of consultation"
          title="Health Concerns We See"
          description="Explore the areas patients commonly seek consultation for. Every case is individual, and an appropriate medical assessment may be needed."
        />

        {/* ======================================
            BRANCHING PATHWAY
        ====================================== */}

        <div className="relative mx-auto mt-16 max-w-6xl">

          {/* ======================================
              CENTRAL ROOT
          ====================================== */}

          <div className="relative z-10 mx-auto mb-12 flex w-fit flex-col items-center">

            <div className="grid h-16 w-16 place-items-center rounded-2xl border border-teal-200 bg-white text-[#0f766e] shadow-[0_7px_0_#cce5dc,0_15px_30px_rgba(15,70,58,.10)]">
              <HeartPulse className="h-8 w-8" />
            </div>

            <span className="mt-4 rounded-full border border-teal-200 bg-white px-5 py-2 text-xs font-extrabold uppercase tracking-[.18em] text-teal-800 shadow-sm">
              Healthcare pathways
            </span>

            {/* Root Connector */}

            <div className="h-10 w-px bg-gradient-to-b from-teal-400 to-teal-200" />

            <div className="h-2.5 w-2.5 rounded-full border-2 border-teal-500 bg-white" />

          </div>

          {/* ======================================
              DESKTOP BRANCH CONNECTOR
          ====================================== */}

          <div className="pointer-events-none absolute left-1/2 top-[145px] hidden h-px w-[82%] -translate-x-1/2 bg-gradient-to-r from-transparent via-teal-300 to-transparent lg:block" />

          {/* ======================================
              CONCERN GROUPS
          ====================================== */}

          <div className="relative grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">

            {concernGroups.map((group, index) => {

              const isOpen = expanded === group.title;

              const Icon = icons[group.icon] || Stethoscope;

              const number = String(index + 1).padStart(2, "0");

              return (

                <article
                  key={group.title}
                  className={`relative pt-5 transition-all duration-300 ${
                    index % 2 === 0
                      ? "lg:translate-y-0"
                      : "lg:translate-y-8"
                  }`}
                >

                  {/* ======================================
                      BRANCH CONNECTOR
                  ====================================== */}

                  <div className="absolute left-8 top-0 flex h-7 flex-col items-center">

                    <div className="h-5 w-px bg-teal-300" />

                    <div
                      className={`h-3 w-3 rounded-full border-2 bg-white transition-colors ${
                        isOpen
                          ? "border-teal-600 bg-teal-100"
                          : "border-teal-300"
                      }`}
                    />

                  </div>

                  {/* ======================================
                      MAIN BRANCH CARD
                  ====================================== */}

                  <div
                    className={`relative overflow-hidden rounded-[1.6rem] border transition-all duration-300 ${
                      isOpen
                        ? "border-teal-300 bg-white shadow-[0_8px_0_#d3e8df,0_22px_40px_rgba(15,70,58,.10)]"
                        : "border-white bg-white/90 shadow-[0_5px_0_#e1eee8,0_14px_28px_rgba(15,70,58,.05)] hover:-translate-y-1 hover:border-teal-200"
                    }`}
                  >

                    {/* Top Accent */}

                    <div
                      className={`h-1.5 transition-all ${
                        isOpen
                          ? "bg-gradient-to-r from-teal-700 via-teal-500 to-cyan-400"
                          : "bg-gradient-to-r from-teal-100 to-cyan-100"
                      }`}
                    />

                    {/* ======================================
                        GROUP HEADER BUTTON
                    ====================================== */}

                    <button
                      type="button"
                      className="flex w-full items-start gap-4 p-5 text-left sm:p-6"
                      onClick={() =>
                        setExpanded(isOpen ? null : group.title)
                      }
                      aria-expanded={isOpen}
                    >

                      {/* Group Icon */}

                      <span
                        className={`relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl transition-all duration-300 ${
                          isOpen
                            ? "bg-[#0f766e] text-white shadow-[0_5px_0_#0b514d] -translate-y-0.5"
                            : "bg-teal-50 text-[#0f766e]"
                        }`}
                      >

                        <Icon className="h-6 w-6" />

                        <span className="absolute -right-1.5 -top-1.5 grid h-6 w-6 place-items-center rounded-full border-2 border-white bg-cyan-500 text-[9px] font-black text-white">
                          {number}
                        </span>

                      </span>

                      {/* Group Information */}

                      <span className="min-w-0 flex-1">

                        <span className="mb-2 block text-[9px] font-extrabold uppercase tracking-[.18em] text-teal-700">
                          Consultation area
                        </span>

                        <span className="block text-lg font-bold leading-snug text-slate-900">
                          {group.title}
                        </span>

                        <span className="mt-2 block text-sm leading-6 text-slate-500">
                          {group.description}
                        </span>

                        <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-teal-700">

                          {isOpen
                            ? "Hide concerns"
                            : "Explore concerns"}

                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-300 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />

                        </span>

                      </span>

                    </button>

                    {/* ======================================
                        EXPANDED SUB-POINTS
                    ====================================== */}

                    <div
                      className={`grid transition-all duration-300 ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >

                      <div className="overflow-hidden">

                        <div className="mx-5 border-t border-teal-100 sm:mx-6" />

                        {/* ======================================
                            INDIVIDUAL CONCERN CARDS
                        ====================================== */}

                        <div className="grid grid-cols-1 gap-3 px-5 py-5 sm:grid-cols-2 sm:px-6">

                          {group.concerns.map(
                            (concern, concernIndex) => (

                              <div
                                key={`${group.title}-${concern}-${concernIndex}`}
                                className="group relative flex min-h-[76px] items-center gap-3 overflow-hidden rounded-xl border border-teal-100 bg-gradient-to-br from-white to-[#f5fbfa] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-teal-300 hover:shadow-[0_5px_15px_rgba(15,118,110,0.08)]"
                              >

                                {/* Card Number */}

                                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-teal-50 text-xs font-extrabold text-teal-700 transition-all duration-300 group-hover:bg-teal-600 group-hover:text-white">

                                  {String(concernIndex + 1).padStart(2, "0")}

                                </span>

                                {/* Concern Name */}

                                <span className="flex-1 text-sm font-semibold leading-6 text-slate-700 transition-colors group-hover:text-teal-800">

                                  {concern}

                                </span>

                                {/* Decorative Indicator */}

                                <span className="h-2 w-2 shrink-0 rounded-full bg-teal-300 transition-all group-hover:scale-125 group-hover:bg-teal-600" />

                              </div>

                            )
                          )}

                        </div>

                        {/* ======================================
                            INDIVIDUAL CARE NOTE
                        ====================================== */}

                        <div className="mx-5 mb-5 rounded-xl border border-teal-100 bg-[#f0fdfa] px-4 py-3 sm:mx-6">

                          <p className="text-xs leading-5 text-teal-800">

                            <span className="font-bold">
                              Individual care:
                            </span>{" "}

                            Consultation and treatment decisions depend on
                            individual medical assessment.

                          </p>

                        </div>

                      </div>

                    </div>

                  </div>

                </article>

              );

            })}

          </div>

        </div>

        {/* ======================================
            MEDICAL DISCLAIMER
        ====================================== */}

        <div className="mx-auto mt-20 flex max-w-4xl items-start gap-3 rounded-2xl border border-teal-100 bg-white/80 p-5 shadow-sm">

          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-teal-50 text-teal-700">

            <Stethoscope className="h-5 w-5" />

          </span>

          <p className="text-xs leading-6 text-slate-500">

            These are areas for consultation, not claims of cure or guaranteed
            outcomes. Homeopathy should not replace urgent or evidence-based
            medical care. Please consult an appropriately qualified healthcare
            professional for diagnosis and treatment decisions.

          </p>

        </div>

      </div>

    </section>
  );
}
