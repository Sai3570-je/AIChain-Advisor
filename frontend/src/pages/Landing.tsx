import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Navbar } from "@/components/Landing/Navbar";
import { Hero } from "@/components/Landing/Hero";
import { HowItWorks } from "@/components/Landing/HowItWorks";
import { WhySection } from "@/components/Landing/WhySection";
import { SecuritySection } from "@/components/Landing/SecuritySection";
import { Footer } from "@/components/Landing/Footer";
import { WalletConnectModal } from "@/components/shared/WalletConnect";

export const LandingPage = () => {
  const location = useLocation();
  const [walletModalOpen, setWalletModalOpen] = useState(false);

  useEffect(() => {
    if ((location.state as { requireWallet?: boolean } | null)?.requireWallet) {
      setWalletModalOpen(true);
    }
  }, [location.state]);

  return (
    <div className="min-h-screen bg-[#050d18] text-white">
      <Navbar onConnectClick={() => setWalletModalOpen(true)} />
      <main>
        <Hero onConnectClick={() => setWalletModalOpen(true)} />
        <HowItWorks />
        <WhySection />
        <SecuritySection />
      </main>
      <Footer />

      <WalletConnectModal
        open={walletModalOpen}
        onClose={() => setWalletModalOpen(false)}
      />
    </div>
  );
};
