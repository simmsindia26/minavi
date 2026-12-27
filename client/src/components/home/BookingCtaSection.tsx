import { ArrowRight, CalendarDays, HeartPulse, ShieldCheck } from "./Icons";

export default function BookingCtaSection() {
  return (
    <section className="bg-white px-5 py-20 sm:py-24">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.2rem] border border-teal-700/30 bg-gradient-to-br from-teal-800 via-[#145e58] to-[#0d4541] px-7 py-14 text-center text-white shadow-[0_12px_0_#0a3936,0_35px_65px_rgba(15,70,58,.22)] sm:px-12 sm:py-20">
        <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border-[35px] border-white/[.06]" />
        <div className="pointer-events-none absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-teal-300/10 blur-2xl" />
        <div className="relative mx-auto max-w-3xl">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-white/20 bg-white/10 shadow-[0_7px_0_rgba(0,0,0,.12)]"><CalendarDays className="h-7 w-7" /></span>
          <p className="mt-7 text-[10px] font-extrabold uppercase tracking-[.24em] text-teal-200">Your next step starts here</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight sm:text-5xl">Your health journey deserves time, attention and understanding.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-teal-100 sm:text-base">Take the next step and connect with Advance Homeopathy Care for an appointment.</p>
          <a href="/book-appointment" className="mt-9 inline-flex items-center gap-3 rounded-2xl bg-white px-7 py-4 text-sm font-extrabold text-[#115e59] shadow-[0_6px_0_#c9ded5] transition hover:-translate-y-1 hover:bg-teal-50"><HeartPulse className="h-4 w-4" /> Book a Consultation <ArrowRight className="h-4 w-4" /></a>
          <p className="mt-6 inline-flex items-center gap-2 text-[11px] text-teal-100/80"><ShieldCheck className="h-4 w-4" /> Patient-first communication and thoughtful care</p>
        </div>
      </div>
    </section>
  );
}