import { ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import type { StrategyPlan } from "@/types";
import { Button } from "@/components/shared/Button";
import { motion } from "framer-motion";

const riskClasses: Record<StrategyPlan["riskLevel"], string> = {
  Low: "bg-emerald-500/15 text-emerald-200 border border-emerald-400/30",
  Medium: "bg-amber-500/15 text-amber-200 border border-amber-400/30",
  High: "bg-rose-500/15 text-rose-200 border border-rose-400/30"
};

interface PlanCardProps {
  plan: StrategyPlan;
  onApprove: (plan: StrategyPlan) => Promise<void> | void;
  approving?: boolean;
}

export const PlanCard = ({ plan, onApprove, approving }: PlanCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glassmorphism rounded-3xl border border-cyan-400/30 p-6 shadow-[0_0_40px_rgba(0,212,255,0.18)]"
    >
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.6em] text-cyan-200/70">Strategy</p>
          <h3 className="text-lg font-semibold text-white">{plan.title}</h3>
        </div>
        <div className={`rounded-full px-4 py-1 text-xs ${riskClasses[plan.riskLevel]}`}>
          {plan.riskLevel} risk
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="text-sm text-cyan-100/70">{plan.summary}</p>
          
          {plan.reasoning && (
            <div className="mt-4 rounded-xl bg-cyan-500/5 border border-cyan-400/20 p-4">
              <p className="text-xs uppercase tracking-wider text-cyan-300/80 mb-2">💡 Why This Strategy</p>
              <p className="text-sm text-cyan-100/70">{plan.reasoning}</p>
            </div>
          )}
          
          <ul className="mt-4 space-y-3 text-sm text-cyan-100/60">
            {plan.steps.map((step, idx) => (
              <li key={step} className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-cyan-400" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
          
          {plan.risks && (
            <div className="mt-4 rounded-xl bg-amber-500/5 border border-amber-400/20 p-4">
              <p className="text-xs uppercase tracking-wider text-amber-300/80 mb-2">⚠️ Risk Considerations</p>
              <p className="text-sm text-amber-100/70">{plan.risks}</p>
            </div>
          )}
          
          {plan.tips && plan.tips.length > 0 && (
            <div className="mt-4 rounded-xl bg-emerald-500/5 border border-emerald-400/20 p-4">
              <p className="text-xs uppercase tracking-wider text-emerald-300/80 mb-2">✨ Pro Tips</p>
              <ul className="space-y-2">
                {plan.tips.map((tip, idx) => (
                  <li key={idx} className="text-sm text-emerald-100/70 flex gap-2">
                    <span>•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="h-40 w-full">
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={plan.allocations}
                  dataKey="percentage"
                  nameKey="name"
                  innerRadius={50}
                  outerRadius={70}
                  stroke="none"
                >
                  {plan.allocations.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-3 text-xs text-cyan-100/70">
            {plan.allocations.map((allocation) => (
              <span
                key={allocation.name}
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: allocation.color }}
                />
                {allocation.name} — {allocation.percentage}%
              </span>
            ))}
          </div>
          <div className="text-center text-sm text-cyan-100/70">
            Expected APY
            <p className="text-2xl font-semibold text-white">{plan.expectedApy.toFixed(2)}%</p>
          </div>
        </div>
      </div>

      <Button
        className="mt-6"
        onClick={() => onApprove(plan)}
        fullWidth
        loading={approving}
      >
        Approve Strategy
      </Button>
    </motion.div>
  );
};
