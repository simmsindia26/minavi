import { ArrowRight, CalendarDays } from "./Icons";

export default function BookingCtaSection() {
  return (
    <section className="bg-white px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-teal-800 px-7 py-12 text-center text-white sm:px-12 sm:py-16">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white/10"><CalendarDays /></span>
        <h2 className="mx-auto mt-6 max-w-3xl font-serif text-3xl leading-tight sm:text-5xl">Your health journey deserves time, attention and understanding.</h2>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-teal-100 sm:text-base">Take the next step and connect with Advance Homeopathy Care for an appointment.</p>
        <a href="/book-appointment" className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-teal-900 transition hover:-translate-y-1 hover:bg-teal-50">
          Book a Consultation <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
