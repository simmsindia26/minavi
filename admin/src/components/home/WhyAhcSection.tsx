import SectionHeading from "./SectionHeading";
import { careFeatures } from "./homeData";
import { FeatureIcon } from "./Icons";

export default function WhyAhcSection() {
  return (
    <section id="why-ahc" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow="The AHC approach" title="Care Designed Around You" description="Your health journey is personal. Our consultation approach makes space for your symptoms, history, lifestyle and individual experience." />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {careFeatures.map((feature) => (
            <article key={feature.number} className="group rounded-3xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl hover:shadow-teal-900/5">
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-50 text-teal-800 transition group-hover:bg-teal-800 group-hover:text-white">
                  <FeatureIcon name={feature.icon} />
                </span>
                <span className="font-serif text-3xl text-slate-200">{feature.number}</span>
              </div>
              <h3 className="mt-7 text-lg font-bold text-slate-900">{feature.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
