import { motion } from "framer-motion";
import { Brain, Eye, Radar } from "lucide-react";

const features = [
  {
    title: "AI-Driven",
    description: "Reinforcement-tuned agents crunch on-chain order flow, BlockDAG mempool heatmaps, and macro signals in real-time.",
    icon: Brain
  },
  {
    title: "Privacy-First",
    description: "ZK-encrypted prompts and MPC execution keep your alpha shadowed while the network handles settlement.",
    icon: Eye
  },
  {
    title: "On-Chain Transparency",
    description: "Every move notarized with BlockDAG proofs, letting you audit allocations down to the last wei without exposing strategy DNA.",
    icon: Radar
  }
];

export const WhySection = () => {
  return (
    <section id="about" className="relative py-24">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_bottom,_rgba(0,212,255,0.15),transparent_60%),radial-gradient(circle_at_top_right,_rgba(0,102,255,0.18),transparent_55%)]" />
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 text-center">
          <p className="text-sm uppercase tracking-[0.5em] text-cyan-200/70">Why AIChain</p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
            Engineered for serious DeFi operators
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: index * 0.12, duration: 0.7 }}
                className="gradient-border relative overflow-hidden rounded-3xl bg-[#050d18]/80 p-[1px]"
              >
                <div className="h-full rounded-3xl bg-[#0a1628]/80 p-8">
                  <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/10">
                    <Icon className="h-7 w-7 text-cyan-200" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                  <p className="mt-4 text-sm text-cyan-100/75">{feature.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
