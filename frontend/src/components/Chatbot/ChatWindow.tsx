import { FormEvent, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { SendHorizonal } from "lucide-react";
import { ChatMessage } from "./ChatMessage";
import { VoiceInput } from "./VoiceInput";
import { Button } from "@/components/shared/Button";
import { useChatbot } from "@/hooks/useChatbot";
import { useWallet } from "@/hooks/useWallet";
import { useContract } from "@/hooks/useContract";
import type { StrategyPlan } from "@/types";

interface ChatWindowProps {
  onRequireWallet: () => void;
}

export const ChatWindow = ({ onRequireWallet }: ChatWindowProps) => {
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const { address, isConnected } = useWallet();
  const {
    messages,
    sendMessage,
    isLoading,
    activePlan,
    pushAssistantMessage,
    clearPlan
  } = useChatbot(address);
  const { executeStrategy, isExecuting, lastTxHash } = useContract();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!input.trim()) return;
    sendMessage(input);
    setInput("");
  };

  const handleApprove = async (plan: StrategyPlan) => {
    if (!isConnected) {
      onRequireWallet();
      return;
    }

    try {
      const hash = await executeStrategy({
        strategyId: plan.id,
        allocations: plan.allocations
      });
      pushAssistantMessage(
        `Strategy sealed on-chain. Explorer hash: ${hash.slice(0, 10)}…`
      );
      clearPlan();
    } catch (error) {
      console.error(error);
      pushAssistantMessage(
        "Transaction reverted. Inspect wallet console and retry with adjusted gas or parameters."
      );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative mx-auto flex h-[600px] w-full max-w-4xl flex-col rounded-[32px] border border-cyan-500/30 bg-[#050d18]/90 p-6 shadow-[0_0_60px_rgba(0,212,255,0.25)] backdrop-blur-2xl"
    >
      <div className="pointer-events-none absolute inset-x-6 top-6 h-12 rounded-full bg-gradient-to-r from-[#00d4ff22] via-transparent to-[#0066ff22]" />
      <div className="flex items-center justify-between pb-4">
        <div>
          <p className="text-xs uppercase tracking-[0.45em] text-cyan-200/70">
            BlockDAG Copilot
          </p>
          <h2 className="text-lg font-semibold text-white">AIChain Advisor Chat</h2>
        </div>
        {lastTxHash && (
          <a
            href={`https://etherscan.io/tx/${lastTxHash}`}
            target="_blank"
            rel="noreferrer"
            className="text-xs text-cyan-100/70 underline"
          >
            View last tx
          </a>
        )}
      </div>

      <div
        ref={listRef}
        className="flex-1 space-y-4 overflow-y-auto pr-2"
      >
        {messages.map((message) => (
          <ChatMessage
            key={message.id}
            message={message}
            onApprove={handleApprove}
            approving={isExecuting}
          />
        ))}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={handleSubmit} className="mt-4 flex gap-4">
        <div className="flex flex-1 items-center gap-3 rounded-3xl border border-white/10 bg-white/5 px-4 py-3">
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-cyan-100/40"
            placeholder="Ask for a rebalancing play, risk guardrails, or liquidity plan"
          />
          <VoiceInput onResult={setInput} disabled={isLoading || isExecuting} />
        </div>
        <Button type="submit" disabled={isLoading || !input.trim()}>
          <SendHorizonal className="h-4 w-4" />
          Send
        </Button>
      </form>

      {isExecuting && (
        <div className="mt-4 text-center text-xs uppercase tracking-[0.4em] text-cyan-200">
          Executing strategy… Waiting for confirmations.
        </div>
      )}

      {activePlan && !isConnected && (
        <div className="mt-4 rounded-2xl border border-amber-400/40 bg-amber-500/10 p-4 text-xs text-amber-100">
          Connect your wallet to approve this strategy.
        </div>
      )}
    </motion.div>
  );
};
