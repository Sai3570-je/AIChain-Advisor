import { motion } from "framer-motion";
import { Play, Sparkles, MessageSquare } from "lucide-react";
import { useNavigate } from "react-router-dom";
import logo from "@/assets/theta-logo.png";
import { Button } from "@/components/shared/Button";

interface HeroProps {
  onConnectClick: () => void;
}

export const Hero = ({ onConnectClick }: HeroProps) => {
  const navigate = useNavigate();
  
  return (
    <section className="relative overflow-hidden pt-24 sm:pt-28 md:pt-32 lg:pt-36">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(0,102,255,0.5),_transparent_55%),_radial-gradient(circle_at_bottom,_rgba(0,212,255,0.35),_transparent_60%)]" />
      <div className="absolute inset-x-0 top-0 -z-10 h-full bg-gradient-to-b from-cyan-500/10 via-transparent to-transparent" />

      <div className="mx-auto grid max-w-6xl items-center gap-8 sm:gap-10 md:gap-12 px-4 sm:px-6 pb-16 sm:pb-20 md:pb-24 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-5 sm:space-y-6 md:space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-500/10 px-3 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-xs uppercase tracking-[0.3em] sm:tracking-[0.5em] text-cyan-100/80"
          >
            <Sparkles className="h-3 w-3 sm:h-4 sm:w-4" />
            BlockDAG Native Automation
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.9 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight text-white"
          >
            Your AI-Powered DeFi Buddy on <span className="bg-gradient-to-r from-[#00d4ff] via-[#28f5ff] to-[#ffffff] bg-clip-text text-transparent">BlockDAG</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.9 }}
            className="max-w-xl text-base sm:text-lg text-cyan-100/80"
          >
            Personalized crypto strategies executed on-chain with fully encrypted prompts, confidential computation, and verifiable audit trails.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.9 }}
            className="flex flex-col gap-3 sm:gap-4 sm:flex-row"
          >
            <Button size="lg" onClick={() => navigate('/chat')} className="bg-gradient-to-r from-cyan-500 to-blue-500">
              <MessageSquare className="h-4 w-4" />
              Try AI Chat
            </Button>
            <Button size="lg" onClick={onConnectClick}>
              Connect Wallet
            </Button>
            <Button
              variant="secondary"
              size="lg"
              className="group"
              onClick={() => {
                const target = document.querySelector("#how");
                target?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <Play className="h-4 w-4" />
              Learn More
            </Button>
          </motion.div>
        </div>

        <div className="relative flex items-center justify-center mt-8 lg:mt-0">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ repeat: Infinity, duration: 26, ease: "linear" }}
            className="absolute h-48 w-48 sm:h-56 sm:w-56 md:h-64 md:w-64 rounded-full border border-cyan-500/30 bg-cyan-500/5 blur-3xl"
          />

          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="relative flex h-[240px] w-[240px] sm:h-[280px] sm:w-[280px] md:h-[320px] md:w-[320px] items-center justify-center rounded-[24px] sm:rounded-[32px] md:rounded-[36px] border border-cyan-500/40 bg-gradient-to-br from-[#0a1628]/60 via-[#050d18]/80 to-[#001728]/40 shadow-[0_0_40px_rgba(0,212,255,0.22)] sm:shadow-[0_0_60px_rgba(0,212,255,0.22)]"
          >
            <motion.img
              src={logo}
              alt="Theta crystal"
              className="h-32 w-32 sm:h-36 sm:w-36 md:h-44 md:w-44"
              animate={{ rotate: [0, 3, 0, -3, 0] }}
              transition={{ repeat: Infinity, duration: 14, ease: "easeInOut" }}
            />
            <div className="pointer-events-none absolute inset-0 rounded-[24px] sm:rounded-[32px] md:rounded-[36px] border border-white/10" />
            <div className="pointer-events-none absolute inset-2 sm:inset-3 rounded-[20px] sm:rounded-[24px] md:rounded-[28px] border border-white/5" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
