
import {
  ArrowRight,
  BadgeCheck,
  HeartPulse,
  Stethoscope,
} from "./Icons";

export default function DoctorSection() {
  return (
    <section
      id="doctor"
      className="relative overflow-hidden bg-white py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[.9fr_1.1fr] lg:px-8">

        {/* DOCTOR IMAGE */}
        <div className="relative mx-auto w-full max-w-md [perspective:1200px]">
          <div className="absolute -left-7 -top-7 h-36 w-36 rounded-full border-2 border-dashed border-teal-300/70" />

          <div className="absolute -bottom-7 -right-7 h-48 w-48 rounded-full bg-[#ccfbf1]" />

          <div className="relative overflow-hidden rounded-[2rem] border-[10px] border-white bg-[#ccfbf1] shadow-[0_25px_60px_rgba(15,70,58,.18)] [transform:rotateY(5deg)]">
            <img
              src="/dr-sujata-biswal.jpg"
              alt="Dr. Sujata Biswal - Advance Homeopathy Care"
              className="aspect-[4/5] w-full object-cover object-top"
              loading="lazy"
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src =
                  "https://placehold.co/800x1000/e4eee9/315b50?text=Dr.+Sujata+Biswal";
              }}
            />
          </div>

          {/* QUALIFICATION CARD */}
          <div className="absolute -bottom-5 -right-3 rounded-2xl border border-white bg-white px-5 py-4 shadow-[0_9px_0_#dcebe5,0_20px_35px_rgba(15,70,58,.12)]">
            <p className="font-serif text-2xl font-semibold text-[#0f766e]">
              BHMS
            </p>

            <p className="text-xs text-slate-500">
              Homeopathic Physician
            </p>
          </div>

          {/* FLOATING ICON */}
          <div className="absolute -left-4 top-1/3 hidden rounded-2xl bg-[#0f766e] p-4 text-white shadow-xl sm:block">
            <HeartPulse className="h-7 w-7" />
          </div>
        </div>

        {/* DOCTOR DETAILS */}
        <div className="max-w-2xl">
          <p className="mb-4 inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[.22em] text-teal-700">
            <Stethoscope className="h-4 w-4" />
            Meet your doctor
          </p>

          <h2 className="font-serif text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl">
            A thoughtful approach to every health story.
          </h2>

          <p className="mt-7 text-base leading-8 text-slate-600 sm:text-lg">
            Dr. Sujata Biswal combines classical and clinical homeopathic
            training with thoughtful case-taking and clinical counselling.
            Her approach focuses on understanding each patient's physical,
            emotional and individual health needs rather than considering
            symptoms in isolation.
          </p>

          {/* QUALIFICATION TAGS */}
          <div className="mt-7 flex flex-wrap gap-3">
            {[
              "BHMS",
              "Clinical Counselling",
              "Holistic Patient Care",
            ].map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-2 rounded-full border border-teal-100 bg-[#f4f9f9] px-4 py-2 text-xs font-semibold text-slate-700"
              >
                <BadgeCheck className="h-4 w-4 text-teal-700" />
                {tag}
              </span>
            ))}
          </div>

          {/* PROFILE BUTTON */}
          <a
            href="/book-appointment"
            className="mt-9 inline-flex items-center gap-3 rounded-2xl bg-[#0f766e] px-6 py-4 text-sm font-bold text-white shadow-[0_6px_0_#0b514d] transition hover:-translate-y-1 hover:bg-[#115e59]"
          >
            Meet Dr. Sujata
            <ArrowRight className="h-4 w-4" />
          </a>

          <p className="mt-5 text-xs leading-6 text-slate-500">
            Please refer to the doctor's full profile for verified
            qualifications, training and professional details.
          </p>
        </div>
      </div>
    </section>
  );
}
