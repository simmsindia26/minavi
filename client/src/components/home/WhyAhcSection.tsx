import SectionHeading from "./SectionHeading";
import { careFeatures } from "./homeData";
import { FeatureIcon } from "./Icons";

export default function WhyAhcSection() {
  return (
    <section id="why-ahc" className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-teal-50 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow="The AHC approach" title="Care Designed Around You" description="Your health journey is personal. Our consultation approach makes space for your symptoms, history, lifestyle and individual experience." />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {careFeatures.map((feature) => (
            <article key={feature.number} className="group relative rounded-[1.7rem] border border-teal-100/80 bg-gradient-to-br from-white to-[#f5faf8] p-7 shadow-[0_7px_0_#e2efea,0_18px_35px_rgba(15,70,58,.06)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_12px_0_#cfe4da,0_28px_45px_rgba(15,70,58,.12)]">
              <div className="absolute right-6 top-5 font-serif text-4xl text-[#115e59]/[.07]">{feature.number}</div>
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#0f766e] text-white shadow-[0_6px_0_#0b514d,0_12px_20px_rgba(15,118,110,.18)] transition group-hover:-translate-y-1 group-hover:rotate-3">
                <FeatureIcon name={feature.icon} />
              </span>
              <h3 className="mt-8 text-lg font-bold text-slate-900">{feature.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{feature.description}</p>
              <div className="mt-6 h-1 w-12 rounded-full bg-teal-500 transition-all group-hover:w-20" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}