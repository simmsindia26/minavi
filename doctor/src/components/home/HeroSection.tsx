import { ArrowRight, Check, Video } from "./Icons";

export default function HeroSection() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-[#f4f8f6]">
      <div className="absolute -right-32 -top-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-teal-100/60 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:pb-24 lg:pt-20">
        <div className="max-w-2xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-teal-100 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-teal-800">
            <span className="h-2 w-2 rounded-full bg-teal-600" />
            Patient-centred homeopathic consultation
          </div>
          <h1 className="font-serif text-5xl leading-[1.08] tracking-tight text-slate-950 sm:text-6xl xl:text-7xl">
            A Holistic Approach to Your <span className="italic text-teal-800">Long-Term Wellness</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
            Personalized homeopathic care that looks beyond isolated symptoms to understand your physical health, emotional well-being and individual health journey.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="/book-appointment" className="inline-flex items-center justify-center gap-3 rounded-full bg-teal-800 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-teal-900/15 transition hover:-translate-y-1 hover:bg-teal-900">
              Book a Consultation <ArrowRight className="h-4 w-4" />
            </a>
            <a href="/online-consultation" className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-4 text-sm font-bold text-slate-800 transition hover:border-teal-700 hover:text-teal-800">
              <Video className="h-4 w-4" /> Consult Online
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-xs font-semibold text-slate-600">
            {["Individualized Care", "Detailed Case-Taking", "Clinical Counselling Support"].map((item) => (
              <span key={item} className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-teal-700" />{item}</span>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[560px]">
          <div className="absolute -left-5 top-12 h-32 w-32 rounded-full border border-teal-200" />
          <div className="absolute -bottom-6 -right-4 h-40 w-40 rounded-full bg-[#d9eae2]" />
          <div className="relative overflow-hidden rounded-[2rem] bg-[#dce9e3] shadow-2xl shadow-slate-900/15">
            <img
              src="/images/dr-sujata-biswal.jpg"
              alt="Dr. Sujata Biswal in a professional clinic environment"
              className="aspect-[4/5] w-full object-cover object-center"
              onError={(event) => {
                event.currentTarget.src = "https://placehold.co/900x1100/e4eee9/315b50?text=Dr.+Sujata+Biswal";
              }}
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent p-7 pt-24 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-100">Your care, your story</p>
              <p className="mt-2 font-serif text-2xl">Dr. Sujata Biswal, BHMS</p>
              <p className="mt-1 text-sm text-white/80">Homeopathic Physician · Clinical Counselling</p>
            </div>
          </div>
          <div className="absolute -left-8 bottom-16 hidden rounded-2xl border border-white/70 bg-white/95 p-4 shadow-xl sm:block">
            <p className="font-serif text-2xl text-teal-800">Care that listens.</p>
            <p className="mt-1 text-xs text-slate-500">A thoughtful consultation experience</p>
          </div>
        </div>
      </div>
    </section>
  );
}
