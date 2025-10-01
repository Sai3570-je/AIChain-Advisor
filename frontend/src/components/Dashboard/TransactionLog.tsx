import { formatDateTime } from "@/utils/format";
import type { TransactionEntry } from "@/types";
import { Card } from "@/components/shared/Card";

interface TransactionLogProps {
  transactions: TransactionEntry[];
}

const statusStyles: Record<TransactionEntry["status"], string> = {
  Completed: "bg-emerald-500/15 text-emerald-200 border border-emerald-500/30",
  Pending: "bg-amber-500/15 text-amber-200 border border-amber-500/30",
  Failed: "bg-rose-500/15 text-rose-200 border border-rose-500/30"
};

export const TransactionLog = ({ transactions }: TransactionLogProps) => {
  return (
    <Card padding="lg" className="bg-[#050d18]/80">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="min-w-full text-left text-sm text-cyan-100/80">
          <thead className="text-xs uppercase tracking-[0.3em] text-cyan-200/60">
            <tr className="border-b border-white/10 text-cyan-100/60">
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Action</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">TX Hash</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((txn) => (
              <tr key={txn.id} className="border-b border-white/5 last:border-none">
                <td className="px-4 py-4 text-xs text-cyan-100/60">
                  {formatDateTime(txn.date)}
                </td>
                <td className="px-4 py-4 text-sm text-white">{txn.action}</td>
                <td className="px-4 py-4 text-sm text-cyan-100/80">{txn.amount}</td>
                <td className="px-4 py-4">
                  <span className={`inline-flex rounded-full px-3 py-1 text-xs ${statusStyles[txn.status]}`}>
                    {txn.status}
                  </span>
                </td>
                <td className="px-4 py-4 text-xs">
                  <a
                    href={`https://etherscan.io/tx/${txn.hash}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-cyan-200 hover:text-white"
                  >
                    {txn.hash.slice(0, 10)}…
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};
