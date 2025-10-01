import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "./Button";
import { cn } from "@/lib/utils";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: React.ReactNode;
  widthClass?: string;
}

export const Modal = ({
  open,
  onClose,
  title,
  description,
  children,
  widthClass = "max-w-lg"
}: ModalProps) => {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-[#050d18]/80 backdrop-blur-[18px]"
            onClick={onClose}
          />

          <motion.div
            className={cn(
              "relative z-[70] w-full rounded-2xl sm:rounded-3xl border border-cyan-500/20 bg-[#050d18]/95 p-5 sm:p-8 text-white shadow-[0_0_35px_rgba(0,212,255,0.25)] max-h-[90vh] overflow-y-auto",
              widthClass
            )}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ type: "spring", stiffness: 180, damping: 22 }}
          >
            <div className="absolute -top-10 left-1/2 -z-10 h-32 w-32 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />

            <div className="mb-4 sm:mb-6 flex items-start justify-between gap-3 sm:gap-4">
              <div className="flex-1 min-w-0">
                {title && <h2 className="text-lg sm:text-xl font-semibold text-white">{title}</h2>}
                {description && (
                  <p className="mt-1 text-xs sm:text-sm text-cyan-100/80 pr-2">{description}</p>
                )}
              </div>
              <Button
                aria-label="Close modal"
                onClick={onClose}
                variant="ghost"
                size="sm"
                className="rounded-full border border-white/10 bg-white/5 p-1.5 sm:p-2 text-white hover:bg-white/10 flex-shrink-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-3 sm:space-y-4 text-xs sm:text-sm text-cyan-50/90">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
