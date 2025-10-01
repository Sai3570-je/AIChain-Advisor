import { useMemo, useState } from "react";
import { Navbar } from "@/components/Landing/Navbar";
import { Footer } from "@/components/Landing/Footer";
import { WalletConnectModal } from "@/components/shared/WalletConnect";
import { PortfolioSummary } from "@/components/Dashboard/PortfolioSummary";
import { AllocationChart } from "@/components/Dashboard/AllocationChart";
import { TransactionLog } from "@/components/Dashboard/TransactionLog";
import { AuditModal } from "@/components/Dashboard/AuditModal";
import { Button } from "@/components/shared/Button";
import { useDashboard } from "@/hooks/useDashboard";
import { useWallet } from "@/hooks/useWallet";
import type { AuditTrailRecord } from "@/types";

export const DashboardPage = () => {
  const [walletModalOpen, setWalletModalOpen] = useState(false);
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [auditRecords, setAuditRecords] = useState<AuditTrailRecord[]>([]);
  const [auditLoading, setAuditLoading] = useState(false);

  const { portfolio, transactions, isLoading, fetchAuditLogs } = useDashboard();
  const { isConnected } = useWallet();

  const allocations = useMemo(() => portfolio?.allocations ?? [], [portfolio]);

  const handleAuditView = async () => {
    if (!portfolio) return;
    setAuditLoading(true);
    setAuditModalOpen(true);
    const records = await fetchAuditLogs("demo-strategy");
    setAuditRecords(records);
    setAuditLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#050d18] text-white">
      <Navbar onConnectClick={() => setWalletModalOpen(true)} />

      <main className="relative pt-32 pb-24">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_10%,rgba(0,212,255,0.18),transparent_60%),radial-gradient(circle_at_85%_0%,rgba(0,102,255,0.18),transparent_60%)]" />
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.5em] text-cyan-200/70">
                Mission Control
              </p>
              <h1 className="text-3xl font-semibold text-white">AIChain Dashboard</h1>
              <p className="mt-2 text-sm text-cyan-100/70">
                Monitor allocations, audit trails, and execution health in real-time.
              </p>
            </div>
            <Button variant="secondary" onClick={handleAuditView}>
              View Audit Trail
            </Button>
          </div>

          {!isConnected && (
            <div className="mb-8 rounded-3xl border border-amber-400/30 bg-amber-500/10 p-5 text-sm text-amber-100">
              Connect your wallet to sync live balances and enable execution controls.
            </div>
          )}

          {portfolio && !isLoading ? (
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <PortfolioSummary
                totalValue={portfolio.totalValue}
                averageApy={portfolio.averageApy}
                privacyVerified={portfolio.privacyVerified}
              />
              <AllocationChart allocations={allocations} />
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="h-60 animate-pulse rounded-3xl bg-white/5" />
              <div className="h-60 animate-pulse rounded-3xl bg-white/5" />
            </div>
          )}

          <div className="mt-8">
            <TransactionLog transactions={transactions} />
          </div>
        </div>
      </main>

      <Footer />

      <WalletConnectModal
        open={walletModalOpen}
        onClose={() => setWalletModalOpen(false)}
      />

      <AuditModal
        open={auditModalOpen}
        onClose={() => setAuditModalOpen(false)}
        records={auditRecords}
        loading={auditLoading}
        strategyId="demo-strategy"
      />
    </div>
  );
};
