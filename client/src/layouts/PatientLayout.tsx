
import type { ReactNode } from "react";

import SiteHeader from "../components/home/SiteHeader";
import SiteFooter from "../components/home/SiteFooter";

interface PatientLayoutProps {
  children: ReactNode;
}

const PatientLayout = ({ children }: PatientLayoutProps) => {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader />

      <main className="w-full flex-1">
        {children}
      </main>

      <SiteFooter />
    </div>
  );
};

export default PatientLayout;
