
import { useState } from "react";
import {
  ArrowRight,
  HeartPulse,
  Stethoscope,
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageCircle,
  CheckCircle,
} from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const message = `
Hello Advance Homeopathy Care,

Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email}
Subject: ${form.subject}

Message:
${form.message}
    `;

    const whatsappNumber = "91XXXXXXXXXX";

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank"
    );

    setSubmitted(true);
  };

  return (
    <main className="overflow-hidden bg-white">

      {/* HERO */}
      <section className="relative bg-[#f0f9f8] py-20 sm:py-28">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal-200/30 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-cyan-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 text-center sm:px-8">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-teal-700 shadow-lg shadow-teal-900/5">
            <MessageCircle size={30} />
          </div>

          <p className="mb-4 text-xs font-extrabold uppercase tracking-[.25em] text-teal-700">
            We're Here to Help
          </p>

          <h1 className="font-serif text-4xl font-semibold leading-tight text-slate-950 sm:text-6xl">
            Let's Start a
            <span className="block text-teal-700">
              Conversation.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            Have a question about your health or want to schedule a
            consultation? Reach out to Advance Homeopathy Care. We're
            happy to hear from you.
          </p>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="relative py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[.85fr_1.15fr] lg:px-8">

          {/* LEFT INFORMATION */}
          <div>
            <p className="mb-4 inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[.22em] text-teal-700">
              <Stethoscope size={16} />
              Contact Information
            </p>

            <h2 className="font-serif text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
              We're just a message away.
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-slate-600">
              Whether you need assistance with appointments, consultations
              or general enquiries, our team is here to guide you.
            </p>

            <div className="mt-9 space-y-5">

              {/* ADDRESS */}
              <div className="group flex gap-4 rounded-2xl border border-slate-100 bg-[#f8fbfa] p-5 transition hover:border-teal-200 hover:shadow-lg hover:shadow-teal-900/5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
                  <MapPin size={23} />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    Visit Our Clinic
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    [Enter clinic address]
                  </p>
                </div>
              </div>

              {/* PHONE */}
              <div className="group flex gap-4 rounded-2xl border border-slate-100 bg-[#f8fbfa] p-5 transition hover:border-teal-200 hover:shadow-lg hover:shadow-teal-900/5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
                  <Phone size={23} />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    Call Us
                  </h3>
                  <a
                    href="tel:+91XXXXXXXXXX"
                    className="mt-2 block text-sm text-slate-600 transition hover:text-teal-700"
                  >
                    +91 XXXXXXXXXX
                  </a>
                </div>
              </div>

              {/* EMAIL */}
              <div className="group flex gap-4 rounded-2xl border border-slate-100 bg-[#f8fbfa] p-5 transition hover:border-teal-200 hover:shadow-lg hover:shadow-teal-900/5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
                  <Mail size={23} />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    Email Us
                  </h3>
                  <a
                    href="mailto:your-email@example.com"
                    className="mt-2 block break-all text-sm text-slate-600 transition hover:text-teal-700"
                  >
                    your-email@example.com
                  </a>
                </div>
              </div>

              {/* TIMINGS */}
              <div className="group flex gap-4 rounded-2xl border border-slate-100 bg-[#f8fbfa] p-5 transition hover:border-teal-200 hover:shadow-lg hover:shadow-teal-900/5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
                  <Clock size={23} />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    Consultation Hours
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Please contact us for the latest consultation schedule.
                  </p>
                </div>
              </div>
            </div>

            {/* WHATSAPP CTA */}
            <a
              href="https://wa.me/91XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#0f766e] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-teal-900/10 transition hover:-translate-y-1 hover:bg-[#115e59] sm:w-auto"
            >
              <MessageCircle size={19} />
              Chat With Us
              <ArrowRight size={17} />
            </a>
          </div>

          {/* RIGHT CONTACT FORM */}
          <div className="rounded-[2rem] border border-teal-100 bg-white p-6 shadow-[0_20px_70px_rgba(15,70,58,.08)] sm:p-10">
            <div className="mb-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-xs font-bold text-teal-800">
                <HeartPulse size={15} />
                Get In Touch
              </span>

              <h2 className="mt-5 font-serif text-3xl font-semibold text-slate-950">
                Send Us a Message
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                Fill in the details below and our team will get back to you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-bold text-slate-700">
                    Your Name *
                  </label>
                  <input
                    required
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-slate-200 bg-[#f9fbfb] px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-slate-700">
                    Phone Number *
                  </label>
                  <input
                    required
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    className="w-full rounded-xl border border-slate-200 bg-[#f9fbfb] px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold text-slate-700">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  className="w-full rounded-xl border border-slate-200 bg-[#f9fbfb] px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold text-slate-700">
                  Subject *
                </label>
                <select
                  required
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 bg-[#f9fbfb] px-4 py-3.5 text-sm text-slate-700 outline-none transition focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10"
                >
                  <option value="">Select an enquiry type</option>
                  <option value="Appointment Booking">
                    Appointment Booking
                  </option>
                  <option value="Online Consultation">
                    Online Consultation
                  </option>
                  <option value="Treatment Enquiry">
                    Treatment Enquiry
                  </option>
                  <option value="General Enquiry">
                    General Enquiry
                  </option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold text-slate-700">
                  Your Message *
                </label>
                <textarea
                  required
                  rows={5}
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-[#f9fbfb] px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10"
                />
              </div>

              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#0f766e] px-6 py-4 text-sm font-bold text-white shadow-[0_5px_0_#0b514d] transition hover:-translate-y-1 hover:bg-[#115e59]"
              >
                <Send size={17} />
                Send Message
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>

              {submitted && (
                <div className="flex items-center gap-2 rounded-xl bg-teal-50 p-4 text-sm font-medium text-teal-800">
                  <CheckCircle size={18} />
                  WhatsApp has been opened with your message.
                </div>
              )}

              <p className="text-center text-xs leading-6 text-slate-400">
                By submitting this form, you agree to be contacted regarding
                your enquiry.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* MAP SECTION */}
      <section className="bg-[#f4f9f8] py-16">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-8 text-center">
            <p className="text-xs font-extrabold uppercase tracking-[.22em] text-teal-700">
              Find Us
            </p>

            <h2 className="mt-3 font-serif text-3xl font-semibold text-slate-950 sm:text-4xl">
              Visit Advance Homeopathy Care
            </h2>

            <p className="mt-3 text-sm text-slate-500">
              Get in touch to confirm our clinic location and consultation timings.
            </p>
          </div>

          <div className="flex min-h-[280px] flex-col items-center justify-center rounded-[2rem] border border-teal-100 bg-white p-8 text-center shadow-sm">
            <MapPin size={38} className="text-teal-700" />

            <h3 className="mt-4 text-lg font-bold text-slate-900">
              Our Clinic Location
            </h3>

            <p className="mt-2 max-w-md text-sm leading-7 text-slate-500">
              Add your clinic's Google Maps embed after confirming the
              complete clinic address.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#0f766e] px-5 py-16 text-center text-white sm:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-3xl font-semibold sm:text-4xl">
            Your Health Journey Matters.
          </h2>

          <p className="mt-4 text-sm leading-7 text-teal-50 sm:text-base">
            Take the next step towards personalised healthcare. Schedule
            your consultation with Advance Homeopathy Care.
          </p>

          <a
            href="/book-appointment"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-teal-800 shadow-lg transition hover:-translate-y-1 hover:bg-teal-50"
          >
            Book Your Consultation
            <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}
