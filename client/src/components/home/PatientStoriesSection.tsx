import SectionHeading from "./SectionHeading";
import { Play, Quote } from "./Icons";

const stories = [
  { label: "A patient's perspective", title: "A journey of being heard", detail: "A patient shares their experience of the consultation and follow-up process.", media: "/videos/patient-story-1.mp4" },
  { label: "Consultation experience", title: "Understanding the whole picture", detail: "A patient's perspective on detailed case-taking and communication.", media: "/videos/patient-story-2.mp4" },
  { label: "Follow-up experience", title: "Staying connected through follow-up", detail: "A patient describes their experience of staying connected with the clinic.", media: "/videos/patient-story-3.mp4" },
];

export default function PatientStoriesSection() {
  return (
    <section className="bg-[#f4f9f9] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow="Patient voices" title="Experiences, Shared in Their Own Words" description="Hear directly from patients about their consultation experience and individual journey." />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {stories.map((story, index) => <article key={story.title} className="group overflow-hidden rounded-[1.7rem] border border-white bg-white shadow-[0_8px_0_#dcebe5,0_20px_35px_rgba(15,70,58,.07)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_12px_0_#cfe4da,0_28px_45px_rgba(15,70,58,.12)]">
            <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-teal-900 to-slate-800">
              <video className="h-full w-full object-cover" controls preload="metadata" poster="/images/patient-story-poster.jpg"><source src={story.media} type="video/mp4" /></video>
              <span className="pointer-events-none absolute left-4 top-4 rounded-full border border-white/20 bg-black/25 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur">{story.label}</span>
              <span className="pointer-events-none absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-xl bg-white/15 text-white backdrop-blur"><Quote className="h-4 w-4" /></span>
            </div>
            <div className="p-6"><p className="mb-2 text-[10px] font-extrabold tracking-[.18em] text-teal-700">PATIENT STORY 0{index + 1}</p><h3 className="font-serif text-2xl text-slate-900">{story.title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{story.detail}</p><p className="mt-5 text-[11px] leading-5 text-slate-400">Publish patient stories only with informed consent and approved media.</p></div>
          </article>)}
        </div>
        <p className="mx-auto mt-9 max-w-3xl text-center text-xs leading-6 text-slate-500">Patient experiences are individual and should not be interpreted as a guarantee of outcome. Testimonials must be published only with the patient's informed consent and must not imply guaranteed results.</p>
      </div>
    </section>
  );
}