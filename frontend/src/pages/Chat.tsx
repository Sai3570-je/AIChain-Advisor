import { useState } from "react";
import { ChatWindow } from "@/components/Chatbot/ChatWindow";
import { Navbar } from "@/components/Landing/Navbar";
import { Footer } from "@/components/Landing/Footer";
import { WalletConnectModal } from "@/components/shared/WalletConnect";

export const ChatPage = () => {
  const [walletModalOpen, setWalletModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#050d18] text-white">
      <Navbar onConnectClick={() => setWalletModalOpen(true)} />

      <main className="relative pt-32 pb-24">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(0,212,255,0.18),transparent_65%),radial-gradient(circle_at_bottom,_rgba(0,102,255,0.16),transparent_60%)]" />
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h1 className="text-4xl font-semibold text-white">AI Strategy Chat</h1>
          <p className="mt-3 text-base text-cyan-100/70">
            Converse with your encrypted BlockDAG co-pilot. Every message is sealed client-side and executed with privacy guarantees.
          </p>
        </div>

        <div className="mt-12 px-4">
          <ChatWindow onRequireWallet={() => setWalletModalOpen(true)} />
        </div>
      </main>

      <Footer />

      <WalletConnectModal
        open={walletModalOpen}
        onClose={() => setWalletModalOpen(false)}
      />
    </div>
  );
};
