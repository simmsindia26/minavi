import SiteHeader from "../../components/home/SiteHeader";
import HeroSection from "../../components/home/HeroSection";
import WhyAhcSection from "../../components/home/WhyAhcSection";
import DoctorSection from "../../components/home/DoctorSection";
import HealthConcernsSection from "../../components/home/HealthConcernsSection";
import OnlineConsultationSection from "../../components/home/OnlineConsultationSection";
import PatientStoriesSection from "../../components/home/PatientStoriesSection";
import BookingCtaSection from "../../components/home/BookingCtaSection";
import SiteFooter from "../../components/home/SiteFooter";

export default function Home() {
  return (
    <main className="min-h-screen bg-white font-sans text-slate-900">
      <SiteHeader />
      <HeroSection />
      <WhyAhcSection />
      <DoctorSection />
      <HealthConcernsSection />
      <OnlineConsultationSection />
      <PatientStoriesSection />
      <BookingCtaSection />
      <SiteFooter />
    </main>
  );
}
