import SectionHeading from "./SectionHeading";
import { onlineSteps } from "./homeData";
import { ArrowRight, Video } from "./Icons";

export default function OnlineConsultationSection() {
  return (
    <section id="online-consultation" className="bg-slate-950 py-20 text-white sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading align="left" light eyebrow="Care from wherever you are" title="Consult From Wherever You Are" description="Connect with the clinic through a convenient online consultation and stay in touch for follow-up." />
            <div className="mt-9 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a href="/online-consultation" className="inline-flex items-center justify-center gap-2 rounded-full bg-teal-500 px-6 py-4 text-sm font-bold text-slate-950 transition hover:bg-teal-400">
                Book Online Consultation <ArrowRight className="h-4 w-4" />
              </a>
              <a href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-4 text-sm font-bold text-white transition hover:bg-white/10">
                Contact the Clinic
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 sm:p-9">
            <div className="mb-8 flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-500/15 text-teal-300"><Video /></span>
              <div>
                <h3 className="font-serif text-2xl">Your online consultation journey</h3>
                <p className="mt-1 text-sm text-slate-400">A simple, guided process</p>
              </div>
            </div>
            <div className="space-y-7">
              {onlineSteps.map((step, index) => (
                <div key={step.number} className="flex gap-5">
                  <div className="flex flex-col items-center">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-teal-400/40 bg-teal-400/10 text-xs font-bold text-teal-300">{step.number}</span>
                    {index !== onlineSteps.length - 1 && <span className="mt-2 h-full w-px bg-white/10" />}
                  </div>
                  <div className="pb-2">
                    <h4 className="font-semibold text-white">{step.title}</h4>
                    <p className="mt-1 text-sm leading-6 text-slate-400">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-5 border-t border-white/10 pt-5 text-xs leading-6 text-slate-400">
              Availability of video/phone appointments, digital communication and medicine dispatch should be confirmed with the clinic before booking.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
