import { useEffect } from "react";
import { Modal } from "@/components/shared/Modal";
import type { AuditTrailRecord } from "@/types";
import { formatDateTime } from "@/utils/format";

interface AuditModalProps {
  open: boolean;
  onClose: () => void;
  records: AuditTrailRecord[];
  loading?: boolean;
  strategyId: string;
}

export const AuditModal = ({ open, onClose, records, loading, strategyId }: AuditModalProps) => {
  useEffect(() => {
    if (!open) return;
    const handler = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose, open]);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="On-chain Audit Trail"
      description={`Strategy reference: ${strategyId}`}
      widthClass="max-w-2xl"
    >
      {loading ? (
        <div className="py-10 text-center text-sm text-cyan-100/70">
          Fetching notarized commitments…
        </div>
      ) : (
        <div className="space-y-4">
          {records.map((record) => (
            <div
              key={`${record.transactionHash}-${record.timestamp}`}
              className="rounded-2xl border border-white/10 bg-white/5 p-4"
            >
              <p className="text-xs uppercase tracking-[0.45em] text-cyan-200/70">
                {formatDateTime(record.timestamp)}
              </p>
              <p className="mt-2 text-sm text-cyan-100/80">
                Strategy hash: <span className="text-white">{record.strategyHash}</span>
              </p>
              <p className="mt-1 text-sm text-cyan-100/80">
                Privacy check: <span className="text-white">{record.status}</span>
              </p>
              <a
                href={`https://etherscan.io/tx/${record.transactionHash}`}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex text-xs text-cyan-200 hover:text-white"
              >
                View on Explorer ↗
              </a>
            </div>
          ))}
        </div>
      )}
    </Modal>
  );
};
