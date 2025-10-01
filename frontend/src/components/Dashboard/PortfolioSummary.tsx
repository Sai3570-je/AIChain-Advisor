import { Shield } from "lucide-react";
import { Card } from "@/components/shared/Card";
import { formatCurrency, formatPercentage } from "@/utils/format";

interface PortfolioSummaryProps {
  totalValue: number;
  averageApy: number;
  privacyVerified: boolean;
}

export const PortfolioSummary = ({
  totalValue,
  averageApy,
  privacyVerified
}: PortfolioSummaryProps) => {
  return (
    <Card
      gradientBorder
      padding="lg"
      className="relative overflow-hidden bg-gradient-to-br from-[#0a1628]/80 via-[#050d18]/90 to-[#00162b]/80"
    >
      <div className="absolute right-10 top-10 h-32 w-32 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="grid gap-8 md:grid-cols-3">
        <div>
          <p className="text-xs uppercase tracking-[0.5em] text-cyan-200/70">Portfolio Value</p>
          <p className="mt-3 text-4xl font-semibold text-white">{formatCurrency(totalValue)}</p>
          <p className="mt-1 text-sm text-cyan-100/70">
            Aggregated across AIChain-managed vaults.
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.5em] text-cyan-200/70">Avg APY</p>
          <p className="mt-3 text-3xl font-semibold text-white">{formatPercentage(averageApy)}</p>
          <p className="mt-1 text-sm text-cyan-100/70">Projected yield factoring risk curve.</p>
        </div>
        <div className="flex flex-col items-start justify-center gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-500/10 px-4 py-2 text-xs uppercase tracking-[0.4em] text-cyan-100">
            <Shield className="h-4 w-4" /> Privacy Verified
          </div>
          <p className="text-sm text-cyan-100/70">
            {privacyVerified
              ? "Zero-knowledge attestations confirm private execution routes."
              : "Privacy proofs pending. Awaiting notarization."}
          </p>
        </div>
      </div>
    </Card>
  );
};
