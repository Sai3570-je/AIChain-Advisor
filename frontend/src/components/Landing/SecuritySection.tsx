import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

const badges = [
  "🔒 End-to-End Encrypted",
  "✅ ZK Privacy Verified"
];

const compliance = [
  "GDPR compliant",
  "DPDP Act aligned",
  "SOC2 controls mapped"
];

export const SecuritySection = () => {
  return (
    <section id="security" className="relative overflow-hidden py-24">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,_rgba(0,212,255,0.18),transparent_65%)]" />
      <div className="absolute inset-0 -z-[5] bg-gradient-to-br from-[#001122] via-transparent to-[#001f3f] opacity-80" />

      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.5em] text-cyan-200/70">Security Stack</p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Privacy-first, compliance ready
          </h2>
          <p className="text-base text-cyan-100/75">
            AIChain Advisor encrypts every prompt locally, executes strategies via multi-party computation, and notarizes proofs on the BlockDAG ledger.
          </p>

          <div className="flex flex-wrap gap-3">
            {badges.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-2 rounded-full border border-cyan-500/40 bg-cyan-500/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-cyan-100/80"
              >
                {badge}
              </span>
            ))}
          </div>

          <div className="mt-6 grid gap-3 text-sm text-cyan-100/60 sm:grid-cols-3">
            {compliance.map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                {item}
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -6 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mx-auto flex h-[320px] w-[320px] items-center justify-center rounded-[32px] border border-cyan-400/40 bg-gradient-to-br from-[#0e1d33]/80 via-[#050d18]/90 to-[#092233]/80 shadow-[0_0_50px_rgba(0,212,255,0.25)]"
        >
          <motion.div
            animate={{ rotate: [0, 4, 0, -4, 0] }}
            transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
            className="flex h-28 w-28 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-500/15"
          >
            <ShieldCheck className="h-16 w-16 text-cyan-200" />
          </motion.div>
          <div className="absolute inset-4 rounded-[24px] border border-white/10" />
          <div className="absolute inset-0 rounded-[32px] bg-gradient-to-br from-transparent via-white/5 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
};
