import axios from "axios";
import type {
  AuditTrailRecord,
  ExecuteStrategyPayload,
  PortfolioResponse,
  RecommendationPayload,
  StrategyPlan
} from "@/types";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000",
  timeout: 15000
});

let authToken: string | null = null;

api.interceptors.request.use((config) => {
  if (authToken) {
    config.headers.Authorization = `Bearer ${authToken}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      authToken = null;
    }
    return Promise.reject(error);
  }
);

export const setAuthToken = (token: string | null) => {
  authToken = token;
};

const fallbackPlan: StrategyPlan = {
  id: "demo-strategy",
  title: "Balanced Yield Matrix",
  summary:
    "Diversified allocations combining stable yields, real-world asset ramp, and curated DeFi opportunities with automated risk controls.",
  riskLevel: "Medium",
  expectedApy: 8.7,
  allocations: [
    { name: "Stablecoins", percentage: 40, color: "#00ff88" },
    { name: "RWAs", percentage: 30, color: "#00b7ff" },
    { name: "DeFi", percentage: 30, color: "#8d4cff" }
  ],
  steps: [
    "Deploy 40% into BlockDAG-powered stablecoin vault with daily settlement.",
    "Allocate 30% to tokenized green bonds yielding 9.1% APY.",
    "Stream remaining 30% through privacy-preserving perpetual strategy indexed to ETH/BTC momentum." 
  ],
  timestamp: new Date().toISOString()
};

const fallbackAuditTrail: AuditTrailRecord[] = [
  {
    strategyHash: "0x6f89...b3c1",
    timestamp: new Date().toISOString(),
    transactionHash: "0x21f0d5ae68c9412351fd8a163ca58b2c1927e4cdc3bc3f4925f894381a0fdef1",
    status: "Verified"
  }
];

export const apiService = {
  async getRecommendation(payload: RecommendationPayload): Promise<StrategyPlan> {
    try {
      const { data } = await api.post<{ plan: StrategyPlan }>("/recommendation", payload);
      return data.plan;
    } catch (error) {
      console.warn("Falling back to demo recommendation", error);
      return fallbackPlan;
    }
  },

  async sendChatMessage(message: string, conversationHistory?: Array<{role: string, content: string}>): Promise<string> {
    try {
      const { data } = await api.post<{ reply: string }>("/chat", { 
        message,
        conversationHistory 
      });
      return data.reply;
    } catch (error) {
      console.warn("Chat API error", error);
      return "I'm having trouble connecting right now. Please try asking for an investment recommendation instead! 💡";
    }
  },

  async executeStrategy(payload: ExecuteStrategyPayload): Promise<{ txHash: string }> {
    try {
      const { data } = await api.post<{ txHash: string }>("/execute", payload);
      return data;
    } catch (error) {
      console.warn("Simulating transaction execution", error);
      return { txHash: "0xfakehash" };
    }
  },

  async getPortfolio(): Promise<PortfolioResponse> {
    try {
      const { data } = await api.get<PortfolioResponse>("/portfolio");
      return data;
    } catch (error) {
      console.warn("Using mock portfolio data", error);
      return {
        portfolio: {
          totalValue: 5000,
          averageApy: 8.5,
          privacyVerified: true,
          allocations: fallbackPlan.allocations
        },
        transactions: [
          {
            id: "txn-1",
            date: new Date().toISOString(),
            action: "Executed Balanced Yield Matrix",
            amount: "$2,000",
            status: "Completed",
            hash: "0xfakehash1"
          },
          {
            id: "txn-2",
            date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
            action: "Rebalanced RWAs",
            amount: "$1,500",
            status: "Completed",
            hash: "0xfakehash2"
          },
          {
            id: "txn-3",
            date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
            action: "Auto-compound stablecoin vault",
            amount: "$800",
            status: "Pending",
            hash: "0xfakehash3"
          }
        ]
      };
    }
  },

  async getAuditTrail(strategyId: string): Promise<AuditTrailRecord[]> {
    try {
      const { data } = await api.get<{ audit: AuditTrailRecord[] }>(`/audit/${strategyId}`);
      return data.audit;
    } catch (error) {
      console.warn("Using fallback audit trail", error);
      return fallbackAuditTrail;
    }
  }
};
