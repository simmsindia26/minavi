import { ArrowRight } from "./Icons";

export default function SiteFooter() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_0.7fr] lg:px-8">
        <div>
          <a href="#home" className="inline-flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-teal-700 font-serif text-2xl">A</span>
            <span><span className="block text-sm font-extrabold tracking-[0.12em]">ADVANCE</span><span className="block text-[10px] font-semibold tracking-[0.2em] text-teal-300">HOMEOPATHY CARE</span></span>
          </a>
          <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">Patient-centred homeopathic consultation with attention to individual health experiences, detailed case-taking and follow-up.</p>
        </div>
        <div>
          <h3 className="font-semibold">Explore</h3>
          <div className="mt-5 flex flex-col gap-3 text-sm text-slate-400">
            <a href="#why-ahc" className="hover:text-white">Why AHC</a>
            <a href="#doctor" className="hover:text-white">Our Doctor</a>
            <a href="#concerns" className="hover:text-white">Health Concerns</a>
            <a href="#online-consultation" className="hover:text-white">Online Consultation</a>
          </div>
        </div>
        <div>
          <h3 className="font-semibold">Appointments</h3>
          <p className="mt-5 text-sm leading-7 text-slate-400">For appointment availability, consultation mode and clinic details, please contact the clinic.</p>
          <a href="/contact" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-teal-300 hover:text-white">Contact AHC <ArrowRight className="h-4 w-4" /></a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-5 text-xs leading-6 text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>© {new Date().getFullYear()} Advance Homeopathy Care. All rights reserved.</p>
          <p>Homeopathic consultation is not a substitute for emergency medical care or necessary evidence-based treatment.</p>
        </div>
      </div>
    </footer>
  );
}
