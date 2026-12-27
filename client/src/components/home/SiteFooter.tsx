
import {
  ArrowRight,
  MapPin,
  PhoneCall,
  Mail,
  HeartPulse,
  MoveUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#102f2d] text-white">

      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-112.5 w-112.5 rounded-full border border-teal-400/10" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-75 w-75 rounded-full bg-teal-500/10 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-100 w-100 rounded-full bg-cyan-500/10 blur-[100px]" />

      {/* TOP CTA */}
      <div className="relative mx-auto max-w-7xl px-5 pt-16 sm:px-8 lg:px-8">
        <div className="flex flex-col justify-between gap-7 rounded-4xl border border-white/10 bg-white/4 p-7 backdrop-blur-sm sm:flex-row sm:items-center sm:p-9">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-[.25em] text-teal-300">
              Your Wellness Matters
            </span>

            <h2 className="mt-3 font-serif text-2xl font-semibold leading-tight sm:text-3xl">
              Take the first step towards
              <span className="block text-teal-300">
                personalised healthcare.
              </span>
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-7 text-teal-50/60">
              Connect with Advance Homeopathy Care for consultation
              information and appointment assistance.
            </p>
          </div>

          <Link
            to="/book-appointment"
            className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-teal-500 px-6 py-4 text-sm font-bold text-white shadow-[0_5px_0_#0b514d] transition hover:-translate-y-1 hover:bg-teal-400"
          >
            Book Consultation
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>

      {/* MAIN FOOTER */}
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.3fr_.7fr_1fr] lg:gap-16 lg:px-8">

        {/* BRAND */}
        <div>
          <Link to="/home" className="inline-flex items-center gap-3">
            <div className="flex h-15.5 w-15.5 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-white p-2 shadow-lg shadow-black/10">
              <img
                src="/logo.png"
                alt="Advance Homeopathy Care logo"
                className="h-full w-full object-contain"
              />
            </div>

            <div>
              <span className="block text-sm font-extrabold tracking-[.13em] text-white">
                ADVANCE
              </span>

              <span className="mt-1 block text-[10px] font-bold tracking-[.19em] text-teal-300">
                HOMEOPATHY CARE
              </span>

              <span className="mt-1 block text-[9px] tracking-[.12em] text-white/40">
                CARE WITH COMPASSION
              </span>
            </div>
          </Link>

          <p className="mt-7 max-w-sm text-sm leading-8 text-teal-50/60">
            Patient-centred homeopathic consultation with attention to
            individual health experiences, detailed case-taking and
            thoughtful follow-up.
          </p>

          <div className="mt-7 flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-teal-300">
              <HeartPulse size={18} />
            </span>

            <p className="text-xs font-medium tracking-wide text-teal-50/60">
              Thoughtful Care. Personal Attention.
            </p>
          </div>
        </div>

        {/* EXPLORE */}
        <div>
          <h3 className="text-sm font-extrabold tracking-wide text-white">
            Explore
          </h3>

          <div className="mt-6 flex flex-col gap-4 text-sm text-teal-50/60">
            {[
              { name: "Home", href: "/home" },
              { name: "Why AHC", href: "/home#why-ahc" },
              { name: "Our Doctor", href: "/doctor" },
              { name: "Health Concerns", href: "/home#concerns" },
              {
                name: "Online Consultation",
                href: "/home#online-consultation",
              },
              { name: "Book Appointment", href: "/book-appointment" },
            ].map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="group flex w-fit items-center gap-2 transition hover:translate-x-1 hover:text-teal-300"
              >
                <span className="h-1 w-1 rounded-full bg-teal-500 transition group-hover:scale-150" />
                {item.name}
              </Link>
            ))}
          </div>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="text-sm font-extrabold tracking-wide text-white">
            Connect With AHC
          </h3>

          <p className="mt-6 text-sm leading-7 text-teal-50/60">
            Have a question or need assistance with an appointment?
            We'd love to hear from you.
          </p>

          <div className="mt-6 space-y-5">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-500/10 text-teal-300">
                <MapPin size={17} />
              </span>

              <div>
                <p className="text-xs font-bold text-white">
                  Clinic Location
                </p>
                <p className="mt-1 text-xs leading-6 text-teal-50/50">
                  Contact the clinic for address and visiting details.
                </p>
              </div>
            </div>

            <Link
              to="/contact"
              className="group flex items-center gap-3 text-sm text-teal-50/65 transition hover:text-teal-300"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-500/10 text-teal-300">
                <PhoneCall size={17} />
              </span>

              Contact the Clinic

              <MoveUpRight
                size={14}
                className="ml-auto opacity-0 transition group-hover:opacity-100"
              />
            </Link>

            <Link
              to="/contact"
              className="group flex items-center gap-3 text-sm text-teal-50/65 transition hover:text-teal-300"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-500/10 text-teal-300">
                <Mail size={17} />
              </span>

              Send an Enquiry

              <MoveUpRight
                size={14}
                className="ml-auto opacity-0 transition group-hover:opacity-100"
              />
            </Link>
          </div>

          <Link
            to="/contact"
            className="mt-7 inline-flex items-center gap-2 text-xs font-extrabold text-teal-300 transition hover:gap-4 hover:text-white"
          >
            Get in touch
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>

      {/* BOTTOM FOOTER */}
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 text-[11px] leading-6 text-teal-50/40 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-8">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="font-bold text-teal-200">
              Advance Homeopathy Care.
            </span>{" "}
            All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link
              to="/privacy-policy"
              className="transition hover:text-white"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms-and-conditions"
              className="transition hover:text-white"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>

        <div className="border-t border-white/5 px-5 py-4 text-center">
          <p className="mx-auto max-w-5xl text-[10px] leading-6 text-teal-50/35">
            Homeopathic consultation is not a substitute for emergency
            medical care or necessary evidence-based treatment.
          </p>
        </div>
      </div>
    </footer>
  );
}
