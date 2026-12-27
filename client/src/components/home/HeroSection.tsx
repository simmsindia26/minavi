
import { Link } from "react-router-dom";

import {
  ArrowRight,
  Check,
  Video,
  HeartPulse,
  ShieldPlus,
  Activity,
  Sparkles,
  CalendarDays,
} from "./Icons";

const HeroSection = () => {
  return (
    <section className="relative isolate overflow-hidden bg-[#f4fbfa]">
      {/* BACKGROUND DECORATIONS */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-teal-200/30 blur-[100px]" />
        <div className="absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-cyan-200/30 blur-[100px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "radial-gradient(#0f766e 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-16 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:pb-28 lg:pt-24">

        {/* LEFT CONTENT */}
        <div className="relative z-10">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/80 px-4 py-2 shadow-sm backdrop-blur">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-teal-50 text-teal-700">
              <Sparkles size={15} />
            </span>

            <span className="text-xs font-bold uppercase tracking-[0.16em] text-teal-800">
              Compassionate Healthcare
            </span>
          </div>

          <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl lg:text-[64px]">
            A Holistic
            <br />
            Approach to Your
            <br />
            <span className="relative inline-block text-teal-700">
              Long-Term Wellness
              <span className="absolute -bottom-1 left-0 h-2 w-full rounded-full bg-teal-200/70" />
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            Personalized homeopathic care that looks beyond isolated symptoms
            to understand your physical health, emotional well-being and
            individual health journey.
          </p>

          {/* CTA BUTTONS */}
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/book-appointment"
              className="group inline-flex items-center justify-center gap-3 rounded-xl bg-teal-700 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-teal-700/20 transition-all duration-300 hover:-translate-y-1 hover:bg-teal-800 hover:shadow-xl"
            >
              Book an Appointment

              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/doctors-availability"
              className="group inline-flex items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-7 py-4 text-sm font-bold text-slate-800 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-300 hover:text-teal-700"
            >
              Meet Our Doctors

              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* TRUST POINTS */}
          <div className="mt-10 flex flex-wrap gap-x-7 gap-y-4">
            {[
              "Patient-first approach",
              "Personalised attention",
              "Compassionate care",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-teal-100 text-teal-700">
                  <Check size={12} strokeWidth={3} />
                </span>

                <span className="text-xs font-semibold text-slate-600">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT DOCTOR IMAGE */}
        <div className="relative mx-auto w-full max-w-[540px] lg:ml-auto">

          {/* DECORATIVE RINGS */}
          <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full border border-teal-200/70" />
          <div className="absolute -bottom-8 -left-8 h-36 w-36 rounded-full border border-cyan-200/70" />

          {/* MAIN DOCTOR IMAGE */}
          <div className="relative overflow-hidden rounded-[32px] border-[8px] border-white bg-teal-100 shadow-2xl shadow-teal-900/10">
            <img
              src="/dr-sujata-biswal.jpg"
              alt="Dr. Sujata Biswal - Advance Homeopathy Care"
              className="h-[420px] w-full object-cover object-top sm:h-[540px]"
              loading="eager"
              fetchPriority="high"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />

            {/* DOCTOR INFORMATION CARD */}
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/30 bg-white/90 p-5 shadow-xl backdrop-blur-md">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
                  <HeartPulse size={25} />
                </div>

                <div>
                  <p className="text-sm font-extrabold text-slate-900">
                    Dr. Sujata Biswal
                  </p>

                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Advance Homeopathy Care
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* FLOATING TOP CARD */}
          <div className="absolute -left-8 top-12 hidden w-52 rounded-2xl border border-white/80 bg-white p-4 shadow-xl shadow-slate-900/10 sm:block">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <ShieldPlus size={22} />
              </div>

              <div>
                <p className="text-xs font-extrabold text-slate-900">
                  Patient First
                </p>

                <p className="mt-1 text-[11px] text-slate-500">
                  Your wellbeing matters
                </p>
              </div>
            </div>
          </div>

          {/* FLOATING BOTTOM CARD */}
          <div className="absolute -right-5 top-1/2 hidden -translate-y-1/2 rounded-2xl border border-white/80 bg-white p-4 shadow-xl shadow-slate-900/10 sm:block">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                <Activity size={22} />
              </div>

              <div>
                <p className="text-xs font-extrabold text-slate-900">
                  Better Health
                </p>

                <p className="mt-1 text-[11px] text-slate-500">
                  A healthier tomorrow
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM FEATURE STRIP */}
      <div className="relative border-t border-teal-100 bg-white/70 backdrop-blur">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-5 py-7 sm:grid-cols-3 sm:px-8 lg:px-12">

          <div className="flex items-center justify-center gap-3 sm:justify-start">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <HeartPulse size={22} />
            </div>

            <div>
              <p className="text-sm font-bold text-slate-900">
                Personalised Care
              </p>

              <p className="text-xs text-slate-500">
                Focused on your wellbeing
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 sm:border-x sm:border-teal-100">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
              <Video size={22} />
            </div>

            <div>
              <p className="text-sm font-bold text-slate-900">
                Accessible Consultations
              </p>

              <p className="text-xs text-slate-500">
                Convenient appointment access
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 sm:justify-end">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <CalendarDays size={22} />
            </div>

            <div>
              <p className="text-sm font-bold text-slate-900">
                Easy Appointment Booking
              </p>

              <p className="text-xs text-slate-500">
                Plan your visit with ease
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
