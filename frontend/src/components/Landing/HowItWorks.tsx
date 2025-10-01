import { motion } from "framer-motion";
import { Bot, CheckCircle, ShieldHalf, Sparkles } from "lucide-react";

const steps = [
  {
    title: "Connect",
    description: "Link MetaMask or any WalletConnect client to sync balances and on-chain reputation.",
    icon: ShieldHalf
  },
  {
    title: "Chat",
    description: "Describe your thesis. Natural language prompts are encrypted before they leave your browser.",
    icon: Bot
  },
  {
    title: "Approve",
    description: "AIChain Advisor drafts allocations and awaits your explicit approval with full transparency.",
    icon: CheckCircle
  },
  {
    title: "Execute",
    description: "Smart contracts settle the strategy with auto-rebalancing and privacy-preserving proofs.",
    icon: Sparkles
  }
];

export const HowItWorks = () => {
  return (
    <section id="how" className="relative py-24">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_0%,rgba(0,212,255,0.12),transparent_55%),radial-gradient(circle_at_90%_10%,rgba(0,102,255,0.18),transparent_60%)]" />

      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.6em] text-cyan-200/70">Blueprint</p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">How it works</h2>
          <p className="mt-3 max-w-2xl mx-auto text-base text-cyan-100/70">
            Four encrypted steps from intent to fully executed DeFi strategy — optimized by BlockDAG throughput.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="relative overflow-hidden rounded-3xl border border-cyan-400/20 bg-[#0a1628]/70 p-6 shadow-[0_0_40px_rgba(0,212,255,0.15)] backdrop-blur-2xl"
              >
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-500/15">
                  <Icon className="h-7 w-7 text-cyan-200" />
                </div>
                <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-3 text-sm text-cyan-100/70">{step.description}</p>
                <div className="pointer-events-none absolute inset-0 rounded-3xl border border-white/5" />
                <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-white/5 via-transparent to-transparent" />
                <span className="absolute bottom-3 right-4 text-5xl font-black text-white/10 select-none">0{index + 1}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
