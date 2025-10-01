import { motion } from "framer-motion";
import type { ChatMessage as ChatMessageType, StrategyPlan } from "@/types";
import { PlanCard } from "./PlanCard";

interface ChatMessageProps {
  message: ChatMessageType;
  onApprove: (plan: StrategyPlan) => Promise<void> | void;
  approving?: boolean;
}

export const ChatMessage = ({ message, onApprove, approving }: ChatMessageProps) => {
  const isUser = message.role === "user";

  if (message.plan) {
    return <PlanCard plan={message.plan} onApprove={onApprove} approving={approving} />;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex ${isUser ? "justify-end" : "justify-start"}`}
    >
      <div
        className={
          isUser
            ? "max-w-[70%] rounded-3xl rounded-br-sm bg-gradient-to-r from-[#0066ff]/80 via-[#00b7ff]/80 to-[#00d4ff]/80 px-5 py-3 text-sm text-white shadow-[0_0_25px_rgba(0,212,255,0.25)]"
            : "max-w-[80%] rounded-3xl rounded-bl-sm border border-cyan-400/20 bg-white/5 px-5 py-3 text-sm text-cyan-100"
        }
      >
        {message.pending ? (
          <span className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 animate-ping rounded-full bg-cyan-300" />
            <span className="inline-flex h-2 w-2 animate-ping rounded-full bg-cyan-300 delay-150" />
            <span className="inline-flex h-2 w-2 animate-ping rounded-full bg-cyan-300 delay-300" />
            <span className="text-xs uppercase tracking-[0.4em] text-cyan-200/70">Synthesizing…</span>
          </span>
        ) : (
          <p className="leading-relaxed">{message.content}</p>
        )}
      </div>
    </motion.div>
  );
};
