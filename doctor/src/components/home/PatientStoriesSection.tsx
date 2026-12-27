import SectionHeading from "./SectionHeading";
import { Play, ArrowRight } from "./Icons";

const stories = [
  { label: "A patient's perspective", title: "A journey of being heard", detail: "A patient shares their experience of the consultation and follow-up process.", media: "/videos/patient-story-1.mp4" },
  { label: "Consultation experience", title: "Understanding the whole picture", detail: "A patient's perspective on detailed case-taking and communication.", media: "/videos/patient-story-2.mp4" },
  { label: "Follow-up experience", title: "Staying connected through follow-up", detail: "A patient describes their experience of staying connected with the clinic.", media: "/videos/patient-story-3.mp4" },
];

export default function PatientStoriesSection() {
  return (
    <section className="bg-[#f4f8f6] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow="Patient voices" title="Experiences, Shared in Their Own Words" description="Hear directly from patients about their consultation experience and individual journey." />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {stories.map((story) => (
            <article key={story.title} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="relative grid aspect-[16/10] place-items-center bg-gradient-to-br from-teal-900 to-slate-800">
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, white 1px, transparent 1px)", backgroundSize: "18px 18px" }} />
                <span className="relative grid h-14 w-14 place-items-center rounded-full border border-white/40 bg-white/15 text-white backdrop-blur"><Play className="ml-1 h-5 w-5 fill-current" /></span>
                <span className="absolute bottom-4 left-5 text-xs font-semibold uppercase tracking-[0.16em] text-teal-100">{story.label}</span>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-2xl text-slate-900">{story.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{story.detail}</p>
                <p className="mt-5 text-xs text-slate-400">Add an approved patient video and consent details here.</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-6 text-slate-500">
          Patient experiences are individual and should not be interpreted as a guarantee of outcome. Testimonials must be published only with the patient's informed consent and must not imply guaranteed results.
        </p>
      </div>
    </section>
  );
}
