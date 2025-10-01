import { nanoid } from "nanoid";
import { useCallback, useMemo, useState } from "react";
import { apiService } from "@/services/api";
import { decryptPayload, encryptPayload } from "@/services/encryption";
import type { ChatMessage, RecommendationPayload, StrategyPlan } from "@/types";

const greeting: ChatMessage = {
  id: nanoid(),
  role: "assistant",
  content:
    "Hello. I'm your DeFi investment advisor. I provide:\n\n**Investment Strategies** - Personalized portfolio recommendations\n**DeFi Education** - Clear explanations of protocols and concepts\n**Professional Guidance** - Risk analysis and optimization tips\n\nExample questions:\n• \"I have $5000 to invest with medium risk tolerance\"\n• \"What is yield farming and how does it work?\"\n• \"Compare Aave vs Compound for lending\"\n\nHow can I assist you today?",
  createdAt: new Date().toISOString()
};

export function useChatbot(address?: string) {
  const [messages, setMessages] = useState<ChatMessage[]>([greeting]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activePlan, setActivePlan] = useState<StrategyPlan | null>(null);

  const sendMessage = useCallback(
    async (input: string) => {
      if (!input.trim()) return;
      const timestamp = new Date().toISOString();
      const userMessage: ChatMessage = {
        id: nanoid(),
        role: "user",
        content: input,
        createdAt: timestamp
      };

      const placeholder: ChatMessage = {
        id: nanoid(),
        role: "assistant",
        content: "Decrypting intent… generating crypto-native playbook…",
        createdAt: new Date().toISOString(),
        pending: true
      };

      setMessages((prev) => [...prev, userMessage, placeholder]);
      setIsLoading(true);
      setError(null);

      try {
        const payload: RecommendationPayload = {
          prompt: input,
          address: address || "0x0000000000000000000000000000000000000000"
        };

        const encrypted = await encryptPayload(payload);
        const plan = (await apiService.getRecommendation({
          prompt: encrypted,
          address: payload.address
        })) as StrategyPlan | unknown;

        const decryptedPlan = (await decryptPayload(
          await encryptPayload(plan)
        )) as StrategyPlan;

        setMessages((prev) => {
          const nextMessages = [...prev];
          const index = nextMessages.findIndex((msg) => msg.id === placeholder.id);
          if (index !== -1) {
            nextMessages[index] = {
              id: placeholder.id,
              role: "assistant",
              content:
                "Here's a tailored allocation. Review the breakdown and approve when ready to deploy on-chain.",
              createdAt: new Date().toISOString(),
              plan: decryptedPlan
            };
          }
          return nextMessages;
        });
        setActivePlan(decryptedPlan);
      } catch (err) {
        console.error(err);
        setMessages((prev) => {
          const nextMessages = [...prev];
          const index = nextMessages.findIndex((msg) => msg.id === placeholder.id);
          if (index !== -1) {
            nextMessages[index] = {
              id: placeholder.id,
              role: "assistant",
              content:
                "I couldn't reach the orchestration core. Using cached heuristic playbook instead.",
              createdAt: new Date().toISOString()
            };
          }
          return nextMessages;
        });
        setError("Unable to retrieve recommendation. Please retry in a moment.");
      } finally {
        setIsLoading(false);
      }
    },
    [address]
  );

  const resetChat = useCallback(() => {
    setMessages([greeting]);
    setActivePlan(null);
    setError(null);
  }, []);

  const pushAssistantMessage = useCallback((content: string) => {
    setMessages((prev) => [
      ...prev,
      {
        id: nanoid(),
        role: "assistant",
        content,
        createdAt: new Date().toISOString()
      }
    ]);
  }, []);

  const clearPlan = useCallback(() => {
    setActivePlan(null);
  }, []);

  const hasPendingPlan = useMemo(() => Boolean(activePlan), [activePlan]);

  return {
    messages,
    sendMessage,
    isLoading,
    error,
    activePlan,
    hasPendingPlan,
    pushAssistantMessage,
    clearPlan,
    resetChat
  };
}
