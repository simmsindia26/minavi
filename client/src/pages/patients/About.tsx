
import { useState } from "react";
import {
  HeartPulse,
  Stethoscope,
  Leaf,
  ShieldCheck,
  Users,
  BookOpen,
  Heart,
  Activity,
  ArrowRight,
  ChevronDown,
  CheckCircle2,
  Clock,
  ClipboardList,
  UserRound,
  Sparkles,
  MessageCircle,
  Scale,
  ShieldPlus,
  GraduationCap,
} from "lucide-react";
import { Link } from "react-router-dom";

const values = [
  {
    icon: Heart,
    title: "Compassion",
    description:
      "Every patient deserves kindness, patience and respect throughout their healthcare journey.",
  },
  {
    icon: UserRound,
    title: "Individual Attention",
    description:
      "We recognise that every person has a different health history, experience and set of concerns.",
  },
  {
    icon: ShieldCheck,
    title: "Transparency",
    description:
      "We believe in honest communication about healthcare options, limitations and expectations.",
  },
  {
    icon: Activity,
    title: "Responsibility",
    description:
      "Patient safety and appropriate medical care remain at the centre of our approach.",
  },
  {
    icon: GraduationCap,
    title: "Continuous Learning",
    description:
      "We value professional development, thoughtful practice and awareness of healthcare developments.",
  },
  {
    icon: HeartPulse,
    title: "Trust",
    description:
      "We aim to build lasting relationships through listening, understanding and responsible conduct.",
  },
];

const process = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Listening & Understanding",
    description:
      "We begin by listening carefully to your health concerns, experiences and expectations.",
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "Detailed Case History",
    description:
      "We explore relevant symptoms, medical history, lifestyle, previous treatments and other individual factors.",
  },
  {
    number: "03",
    icon: Stethoscope,
    title: "Individual Assessment",
    description:
      "Traditional homeopathic practice considers the patient's individual symptom picture during case assessment.",
  },
  {
    number: "04",
    icon: BookOpen,
    title: "Care Plan Discussion",
    description:
      "We encourage informed decisions and clear discussions about the purpose and limitations of complementary care.",
  },
  {
    number: "05",
    icon: CalendarDaysIcon,
    title: "Follow-up & Review",
    description:
      "Follow-up consultations provide an opportunity to review experiences and discuss appropriate next steps.",
  },
];

const faqs = [
  {
    question: "What is homeopathy?",
    answer:
      "Homeopathy is a traditional system of medicine developed by Samuel Hahnemann in the late eighteenth century. It is based on principles including like cures like and individualisation. Its traditional principles should be distinguished from established scientific evidence.",
  },
  {
    question: "Why does a homeopathic consultation take time?",
    answer:
      "Traditional homeopathic case-taking aims to understand a patient's symptoms, medical history, experiences and individual characteristics. A detailed conversation also gives patients time to communicate their concerns and ask questions.",
  },
  {
    question: "Can two patients with similar complaints receive different prescriptions?",
    answer:
      "Individualisation is an important principle in traditional homeopathic practice. Practitioners may consider differences in symptoms and patient history when making their assessments. This describes the practice philosophy and does not establish clinical effectiveness.",
  },
  {
    question: "Does homeopathy replace conventional medicine?",
    answer:
      "No. Homeopathy should not replace evidence-based diagnosis, emergency care, vaccination, surgery or prescribed medical treatment. Patients should discuss complementary approaches with appropriately qualified healthcare professionals.",
  },
  {
    question: "Is homeopathy scientifically proven to cure diseases?",
    answer:
      "Reliable scientific evidence has not demonstrated that homeopathic preparations effectively treat specific diseases beyond placebo effects. Patients deserve transparent information about this distinction.",
  },
  {
    question: "Can I continue my existing medication?",
    answer:
      "Do not stop or change prescribed medication because of a homeopathic consultation. Discuss any complementary treatment with your treating healthcare professional.",
  },
];

function CalendarDaysIcon({
  className,
}: {
  className?: string;
}) {
  return <Clock className={className} />;
}

export default function About() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  return (
    <main className="overflow-hidden bg-[#f4f9f9] text-slate-700">

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#0f766e] via-[#115e59] to-[#164e63]">
        <div className="absolute -right-32 -top-40 h-[480px] w-[480px] rounded-full border border-white/10" />
        <div className="absolute -right-16 -top-24 h-[350px] w-[350px] rounded-full border border-white/10" />
        <div className="absolute -bottom-44 -left-32 h-[450px] w-[450px] rounded-full bg-cyan-300/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:py-32">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.2em] text-teal-50">
              <HeartPulse size={15} />
              About MINAVI Health Care
            </span>

            <h1 className="mt-7 max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Healthcare That Begins With{" "}
              <span className="text-cyan-200">Listening.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-teal-50/90 sm:text-lg">
              Every individual has a different health journey. We believe
              healthcare should make room for every story, every concern
              and every question.
            </p>

            <p className="mt-4 max-w-xl text-sm leading-7 text-teal-100/80">
              Discover our approach to traditional homeopathic consultation,
              individual attention and responsible healthcare.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/patient/book-appointment"
                className="group inline-flex items-center gap-3 rounded-xl bg-white px-6 py-4 text-sm font-bold text-teal-900 shadow-xl transition hover:-translate-y-1 hover:bg-cyan-50"
              >
                Book a Consultation
                <ArrowRight size={17} className="transition group-hover:translate-x-1" />
              </Link>

              <a
                href="#our-approach"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Discover Our Approach
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-5 rounded-[2.5rem] border border-white/10 rotate-3" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur-md">
              <div className="relative flex min-h-[390px] flex-col justify-between overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#dff8f1] via-white to-[#d9f5f5] p-7 sm:p-9">
                <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-teal-200/50 blur-2xl" />
                <div className="absolute -bottom-20 -left-12 h-64 w-64 rounded-full bg-cyan-200/60 blur-2xl" />

                <div className="relative">
                  <div className="grid h-16 w-16 place-items-center rounded-2xl bg-[#0f766e] text-white shadow-[0_7px_0_#0b514d]">
                    <HeartPulse size={32} />
                  </div>

                  <p className="mt-8 text-xs font-extrabold uppercase tracking-[.2em] text-teal-700">
                    Our philosophy
                  </p>

                  <h2 className="mt-3 max-w-sm text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
                    Understand the person. Respect the journey.
                  </h2>
                </div>

                <div className="relative mt-12 flex items-center justify-between gap-4 border-t border-teal-200 pt-5">
                  <div>
                    <p className="text-sm font-bold text-teal-900">
                      MINAVI Health Care
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Care with understanding
                    </p>
                  </div>
                  <div className="grid h-12 w-12 place-items-center rounded-full bg-white text-teal-700 shadow-md">
                    <Leaf size={23} />
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-5 hidden rounded-2xl border border-teal-100 bg-white p-4 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-teal-50 text-teal-700">
                  <Heart size={22} />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-slate-900">Patient First</p>
                  <p className="text-xs text-slate-500">Our guiding principle</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative h-2 bg-gradient-to-r from-teal-400 via-cyan-300 to-teal-500" />
      </section>

      {/* INTRODUCTION */}
      <section className="relative px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[.2em] text-teal-700">
              Who We Are
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
              A More Personal Approach to Healthcare.
            </h2>
            <div className="mt-6 h-1.5 w-20 rounded-full bg-gradient-to-r from-teal-600 to-cyan-400" />
          </div>

          <div className="space-y-5 text-sm leading-8 text-slate-600 sm:text-base">
            <p>
              MINAVI Health Care is guided by the belief that meaningful
              healthcare begins with listening. Every person brings a
              different health history, lifestyle, experiences and concerns
              to a consultation.
            </p>
            <p>
              Our approach draws upon the traditional principles of
              homeopathy, particularly detailed case-taking and
              individualisation. We aim to provide an environment where
              patients feel comfortable discussing their concerns and
              understanding their healthcare options.
            </p>
            <p className="font-semibold text-teal-800">
              For us, a consultation is an opportunity to listen, understand
              and communicate with responsibility.
            </p>
          </div>
        </div>
      </section>

      {/* HOMEOPATHY */}
      <section className="bg-white px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-[.2em] text-teal-700">
              Understanding Homeopathy
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl lg:text-5xl">
              A Traditional System With an Individualised Philosophy.
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base">
              Understanding the history, principles and scientific context
              of homeopathy helps patients make informed healthcare decisions.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-teal-800 to-[#164e63] p-7 text-white shadow-[0_9px_0_#cde5df] sm:p-10">
              <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full border border-white/10" />
              <div className="relative">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/10 text-cyan-200">
                  <Leaf size={29} />
                </div>
                <h3 className="mt-7 text-2xl font-bold">The Traditional Philosophy</h3>
                <p className="mt-5 text-sm leading-8 text-teal-50/90">
                  Homeopathy was developed by Samuel Hahnemann in the late
                  eighteenth century. It is traditionally associated with
                  the principle of <em>Similia Similibus Curentur</em>,
                  commonly translated as "like cures like".
                </p>
                <p className="mt-4 text-sm leading-8 text-teal-50/90">
                  Individualisation is another central principle. Traditional
                  homeopathic practitioners consider the patient's symptom
                  picture and individual characteristics when assessing a case.
                </p>
              </div>
            </div>

            <div className="rounded-[2rem] border border-teal-100 bg-[#f0fdfa] p-7 shadow-[0_9px_0_#d8ebe5] sm:p-10">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-teal-700 shadow-sm">
                <Scale size={29} />
              </div>
              <h3 className="mt-7 text-2xl font-bold text-slate-900">
                An Evidence-Informed Perspective
              </h3>
              <p className="mt-5 text-sm leading-8 text-slate-600">
                The traditional principles of homeopathy should be
                distinguished from established scientific evidence.
                Reliable scientific evidence has not demonstrated that
                homeopathic preparations effectively treat specific
                diseases beyond placebo effects.
              </p>
              <p className="mt-4 text-sm leading-8 text-slate-600">
                We believe patients deserve honest information about
                healthcare choices, limitations and the importance of
                appropriate medical care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY PEOPLE EXPLORE HOMEOPATHY */}
      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-[.2em] text-teal-700">
              A Personal Choice
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Why Do People Explore Homeopathy?
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
              People have different reasons for exploring traditional
              complementary healthcare approaches.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: UserRound,
                title: "Individual Attention",
                text: "An opportunity to discuss personal health history, experiences and concerns.",
              },
              {
                icon: HeartPulse,
                title: "Whole-Person Perspective",
                text: "Traditional case-taking may explore physical symptoms alongside lifestyle and other experiences.",
              },
              {
                icon: Clock,
                title: "Detailed Consultation",
                text: "Time to explain concerns, discuss questions and understand healthcare options.",
              },
              {
                icon: CalendarDaysIcon,
                title: "Continuity",
                text: "Follow-up discussions provide an opportunity to review a patient's experience.",
              },
              {
                icon: Leaf,
                title: "Traditional Philosophy",
                text: "An interest in the historical principles and individualised approach of homeopathy.",
              },
              {
                icon: MessageCircle,
                title: "Patient Participation",
                text: "An opportunity to take an active role in conversations about healthcare decisions.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group rounded-3xl border border-teal-100 bg-white p-7 shadow-[0_6px_0_#dcece7] transition duration-300 hover:-translate-y-2 hover:border-teal-300 hover:shadow-[0_10px_0_#cce5dc,0_20px_30px_rgba(15,70,58,.08)]"
                >
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-teal-50 text-teal-700 transition group-hover:bg-teal-700 group-hover:text-white">
                    <Icon size={26} />
                  </div>
                  <h3 className="mt-6 text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>

          <p className="mt-7 text-xs leading-6 text-slate-500">
            These are reasons people may seek consultation. They should not
            be interpreted as evidence that homeopathy is effective for
            treating particular diseases.
          </p>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section
        id="our-approach"
        className="relative overflow-hidden bg-gradient-to-br from-[#e7f8f3] via-white to-[#ecfeff] px-5 py-20 sm:px-8 sm:py-28"
      >
        <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-cyan-100/50 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-[.2em] text-teal-700">
              Our Consultation Process
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl lg:text-5xl">
              Every Conversation Has a Purpose.
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base">
              Our consultation approach is designed around attentive
              communication, organised case-taking and responsible discussion.
            </p>
          </div>

          <div className="relative mt-16">
            <div className="absolute bottom-12 left-8 top-12 hidden w-px bg-gradient-to-b from-teal-400 via-cyan-400 to-teal-200 lg:left-1/2 lg:block" />

            <div className="space-y-6">
              {process.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.number}
                    className={`relative grid items-center gap-5 lg:grid-cols-2 lg:gap-16 ${
                      index % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
                    }`}
                  >
                    <div className="group relative rounded-3xl border border-teal-100 bg-white p-6 shadow-[0_7px_0_#d8ebe5] transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8">
                      <div className="flex items-start gap-5">
                        <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-teal-50 text-teal-700 transition group-hover:bg-teal-700 group-hover:text-white">
                          <Icon size={25} />
                        </div>
                        <div>
                          <span className="text-xs font-extrabold tracking-[.2em] text-teal-600">
                            STEP {step.number}
                          </span>
                          <h3 className="mt-2 text-xl font-bold text-slate-900">
                            {step.title}
                          </h3>
                          <p className="mt-3 text-sm leading-7 text-slate-500">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="hidden items-center justify-center lg:flex">
                      <div className="relative z-10 grid h-16 w-16 place-items-center rounded-2xl border-4 border-white bg-[#0f766e] text-white shadow-[0_6px_0_#0b514d]">
                        <span className="text-lg font-extrabold">{step.number}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* MODERN MEDICINE */}
      <section className="bg-white px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[.2em] text-teal-700">
              A Responsible Perspective
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
              Homeopathy and Modern Healthcare Should Be Discussed Honestly.
            </h2>
            <p className="mt-6 text-sm leading-8 text-slate-500 sm:text-base">
              Modern medicine has made essential contributions through
              scientific research, diagnostic technology, surgery,
              vaccination, emergency medicine and effective treatments
              for many serious conditions.
            </p>
            <p className="mt-4 text-sm leading-8 text-slate-500 sm:text-base">
              Homeopathy is a traditional complementary system that some
              individuals choose to explore because of its individualised
              consultation philosophy. Its limitations and lack of reliable
              evidence for disease treatment must also be acknowledged.
            </p>
          </div>

          <div className="rounded-[2rem] border border-teal-100 bg-[#f0fdfa] p-7 shadow-[0_8px_0_#d8ebe5] sm:p-10">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-teal-700 shadow-sm">
              <ShieldPlus size={29} />
            </div>
            <h3 className="mt-6 text-2xl font-extrabold text-slate-900">
              Patient Safety Comes First.
            </h3>
            <div className="mt-7 space-y-5">
              {[
                "Never discontinue prescribed medicines without medical advice.",
                "Do not delay necessary investigations or evidence-based treatment.",
                "Seek immediate conventional medical care for emergencies.",
                "Discuss complementary approaches with your treating healthcare professional.",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
                  <p className="text-sm leading-6 text-slate-600">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-[.2em] text-teal-700">
              What Guides Us
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              The Values Behind Every Consultation.
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-500">
              Our values shape how we communicate, listen and approach
              every patient interaction.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="group relative overflow-hidden rounded-3xl border border-white bg-white p-7 shadow-[0_7px_0_#dcece7,0_15px_30px_rgba(15,70,58,.04)] transition duration-300 hover:-translate-y-2 hover:border-teal-200 hover:shadow-[0_10px_0_#cce5dc,0_20px_35px_rgba(15,70,58,.10)]"
                >
                  <span className="absolute -right-3 -top-5 text-7xl font-black text-teal-50">
                    0{index + 1}
                  </span>
                  <div className="relative">
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#0f766e] text-white shadow-[0_5px_0_#0b514d] transition group-hover:-translate-y-1">
                      <Icon size={25} />
                    </div>
                    <h3 className="mt-7 text-xl font-bold text-slate-900">
                      {value.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate-500">
                      {value.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[.2em] text-teal-700">
              Frequently Asked Questions
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
              Questions Deserve Clear Answers.
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-500">
              Explore common questions about homeopathy, individualised
              consultations and responsible healthcare.
            </p>

            <div className="mt-8 rounded-2xl bg-[#f0fdfa] p-5">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-white text-teal-700">
                  <MessageCircle size={21} />
                </div>
                <div>
                  <p className="font-bold text-slate-900">Still have questions?</p>
                  <p className="text-xs text-slate-500">We welcome your queries.</p>
                </div>
              </div>
              <Link
                to="/contact"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-teal-800 hover:text-teal-950"
              >
                Contact our team <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={faq.question}
                  className={`overflow-hidden rounded-2xl border transition ${
                    isOpen
                      ? "border-teal-300 bg-[#f0fdfa] shadow-[0_5px_0_#d8ebe5]"
                      : "border-slate-100 bg-white hover:border-teal-200"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
                  >
                    <span className="text-sm font-bold leading-6 text-slate-900 sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={20}
                      className={`shrink-0 text-teal-700 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    className={`grid transition-all duration-300 ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-6 text-sm leading-7 text-slate-600 sm:px-6">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMMITMENT */}
      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#0f766e] via-[#115e59] to-[#164e63] px-7 py-12 shadow-[0_10px_0_#cde5df] sm:px-12 sm:py-16 lg:px-16">
            <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full border border-white/10" />
            <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-cyan-300/10 blur-3xl" />

            <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
              <div className="max-w-2xl">
                <span className="text-xs font-extrabold uppercase tracking-[.2em] text-cyan-200">
                  Our Commitment to You
                </span>
                <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
                  Your Health Journey Deserves to Be Heard.
                </h2>
                <p className="mt-5 text-sm leading-8 text-teal-50/90 sm:text-base">
                  We believe in honest conversations, responsible practice
                  and respect for every patient's individual circumstances.
                  Learn more about our consultation approach and healthcare
                  services.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link
                  to="/patient/book-appointment"
                  className="inline-flex items-center justify-center gap-3 rounded-xl bg-white px-6 py-4 text-sm font-bold text-teal-900 shadow-lg transition hover:-translate-y-1 hover:bg-cyan-50"
                >
                  Book Consultation <ArrowRight size={17} />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/30 px-6 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DISCLAIMER */}
      <section className="border-t border-teal-100 bg-white px-5 py-10 sm:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Important Healthcare Disclaimer
              </h3>
              <p className="mt-2 text-xs leading-7 text-slate-500">
                MINAVI Health Care provides consultations relating to
                homeopathy, a complementary system of medicine. Homeopathy
                has not been reliably demonstrated to be effective for
                treating specific medical conditions beyond placebo effects.
                Information on this website is educational and does not
                constitute medical advice, diagnosis or treatment. Homeopathy
                should not replace evidence-based medical care. Do not stop
                prescribed medication or delay necessary medical treatment.
                Always consult an appropriately qualified healthcare
                professional regarding your health concerns.
              </p>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
