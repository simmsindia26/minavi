import { ArrowRight, Stethoscope } from "./Icons";

export default function DoctorSection() {
  return (
    <section id="doctor" className="overflow-hidden bg-[#f4f8f6] py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -left-6 -top-6 h-32 w-32 rounded-full border border-teal-200" />
          <div className="relative overflow-hidden rounded-[2rem] bg-[#dce9e3]">
            <img
              src="/images/dr-sujata-biswal-profile.jpg"
              alt="Portrait of Dr. Sujata Biswal"
              className="aspect-[4/5] w-full object-cover"
              onError={(event) => {
                event.currentTarget.src = "https://placehold.co/800x1000/e4eee9/315b50?text=Dr.+Sujata+Biswal";
              }}
            />
          </div>
          <div className="absolute -bottom-5 -right-5 rounded-2xl bg-white px-5 py-4 shadow-xl">
            <p className="font-serif text-xl text-teal-800">BHMS</p>
            <p className="text-xs text-slate-500">Homeopathic Physician</p>
          </div>
        </div>

        <div className="max-w-2xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-teal-700">Meet your doctor</p>
          <h2 className="font-serif text-4xl leading-tight text-slate-950 sm:text-5xl">A thoughtful approach to every health story.</h2>
          <p className="mt-7 text-lg leading-8 text-slate-600">
            Dr. Sujata Biswal combines classical and clinical homeopathic training with thoughtful case-taking and clinical counselling. Her approach focuses on understanding each patient's physical, emotional and individual health needs rather than considering symptoms in isolation.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <span className="rounded-full border border-teal-100 bg-white px-4 py-2 text-sm font-medium text-slate-700">BHMS</span>
            <span className="rounded-full border border-teal-100 bg-white px-4 py-2 text-sm font-medium text-slate-700">Clinical Counselling</span>
            <span className="rounded-full border border-teal-100 bg-white px-4 py-2 text-sm font-medium text-slate-700">Holistic Patient Care</span>
          </div>
          <a href="/doctor" className="mt-9 inline-flex items-center gap-3 rounded-full bg-teal-800 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-teal-900">
            Meet Dr. Sujata <ArrowRight className="h-4 w-4" />
          </a>
          <p className="mt-5 text-xs leading-6 text-slate-500">Please refer to the doctor's full profile for verified qualifications, training and professional details.</p>
        </div>
      </div>
    </section>
  );
}
