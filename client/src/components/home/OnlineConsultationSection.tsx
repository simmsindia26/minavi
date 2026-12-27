import SectionHeading from "./SectionHeading";
import { onlineSteps } from "./homeData";
import { ArrowRight, Video, ShieldCheck } from "./Icons";

export default function OnlineConsultationSection() {
  return (
    <section id="online-consultation" className="relative overflow-hidden bg-[#123c39] py-20 text-white sm:py-28">
      <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border-[45px] border-white/[.04]" />
      <div className="absolute -bottom-36 -left-24 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <SectionHeading align="left" light eyebrow="Care from wherever you are" title="Consult From Wherever You Are" description="Connect with the clinic through a convenient online consultation and stay in touch for follow-up." />
            <div className="mt-9 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a href="/book-appointment" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-teal-300 px-6 py-4 text-sm font-extrabold text-teal-950 shadow-[0_6px_0_#6db7a6] transition hover:-translate-y-1 hover:bg-teal-200">Book Online Consultation <ArrowRight className="h-4 w-4" /></a>
              <a href="/contact" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/25 px-6 py-4 text-sm font-bold text-white transition hover:bg-white/10">Contact the Clinic</a>
            </div>
            <div className="mt-7 flex items-center gap-3 text-xs leading-5 text-teal-100"><ShieldCheck className="h-5 w-5 shrink-0" />Your health information should be shared only through clinic-approved channels.</div>
          </div>
          <div className="rounded-[2rem] border border-white/15 bg-white/[.07] p-6 shadow-[0_25px_60px_rgba(0,0,0,.18)] backdrop-blur sm:p-9">
            <div className="mb-8 flex items-center gap-4">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-teal-300 text-teal-950 shadow-[0_6px_0_#6db7a6]"><Video className="h-6 w-6" /></span>
              <div><h3 className="font-serif text-2xl">Your online consultation journey</h3><p className="mt-1 text-sm text-teal-100/70">A simple, guided process</p></div>
            </div>
            <div className="space-y-7">
              {onlineSteps.map((step, index) => <div key={step.number} className="flex gap-5">
                <div className="flex flex-col items-center"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-teal-200/40 bg-teal-300/15 text-xs font-extrabold text-teal-200">{step.number}</span>{index !== onlineSteps.length - 1 && <span className="mt-2 h-full w-px bg-white/15" />}</div>
                <div className="pb-2"><h4 className="font-bold text-white">{step.title}</h4><p className="mt-1 text-sm leading-6 text-teal-100/70">{step.description}</p></div>
              </div>)}
            </div>
            <p className="mt-5 border-t border-white/10 pt-5 text-xs leading-6 text-teal-100/60">Availability of video/phone appointments, digital communication and medicine dispatch should be confirmed with the clinic before booking.</p>
          </div>
        </div>
      </div>
    </section>
  );
}