import { useCallback, useMemo, useState } from "react";
import { usePublicClient, useWalletClient, useWriteContract } from "wagmi";
import { parseUnits } from "viem";
import { apiService } from "@/services/api";
import type { AllocationSegment, AuditTrailRecord } from "@/types";

const DEFAULT_CONTRACT_ADDRESS =
  (import.meta.env.VITE_STRATEGY_CONTRACT_ADDRESS as `0x${string}`) ||
  "0x1111111111111111111111111111111111111111";
const DEFAULT_CHAIN_ID = Number(import.meta.env.VITE_STRATEGY_CHAIN_ID || 1);

const contractAbi = [
  {
    type: "function",
    name: "executeStrategy",
    stateMutability: "nonpayable",
    inputs: [
      { name: "strategyId", type: "string" },
      {
        name: "allocations",
        type: "tuple[]",
        components: [
          { name: "name", type: "string" },
          { name: "bps", type: "uint256" }
        ]
      }
    ],
    outputs: [{ name: "txHash", type: "bytes32" }]
  },
  {
    type: "function",
    name: "getAuditTrail",
    stateMutability: "view",
    inputs: [{ name: "strategyId", type: "string" }],
    outputs: [
      {
        type: "tuple[]",
        components: [
          { name: "strategyHash", type: "bytes32" },
          { name: "timestamp", type: "uint256" },
          { name: "transactionHash", type: "bytes32" },
          { name: "status", type: "uint8" }
        ]
      }
    ]
  }
] as const;

type ExecuteArgs = {
  strategyId: string;
  allocations: AllocationSegment[];
};

const FALLBACK_STATUS: Record<number, "Pending" | "Verified"> = {
  0: "Pending",
  1: "Verified"
};

export function useContract() {
  const publicClient = usePublicClient();
  const { data: walletClient } = useWalletClient();
  const { writeContractAsync } = useWriteContract();

  const [isExecuting, setIsExecuting] = useState(false);
  const [lastTxHash, setLastTxHash] = useState<string | null>(null);

  const contractConfig = useMemo(
    () => ({
      abi: contractAbi,
      address: DEFAULT_CONTRACT_ADDRESS,
      chainId: DEFAULT_CHAIN_ID
    }),
    []
  );

  const executeStrategy = useCallback(
    async ({ strategyId, allocations }: ExecuteArgs) => {
      setIsExecuting(true);
      try {
        if (
          walletClient &&
          DEFAULT_CONTRACT_ADDRESS !== "0x1111111111111111111111111111111111111111"
        ) {
          const txHash = await writeContractAsync({
            ...contractConfig,
            functionName: "executeStrategy",
            args: [
              strategyId,
              allocations.map((allocation) => ({
                name: allocation.name,
                bps: parseUnits((allocation.percentage / 100).toString(), 4)
              }))
            ]
          });
          setLastTxHash(txHash as string);
          return txHash as string;
        }

        const { txHash } = await apiService.executeStrategy({
          strategyId,
          allocations
        });
        setLastTxHash(txHash);
        return txHash;
      } catch (error) {
        console.error("Failed to execute strategy", error);
        throw error;
      } finally {
        setIsExecuting(false);
      }
    },
    [contractConfig, walletClient, writeContractAsync]
  );

  const getAuditTrail = useCallback(
    async (strategyId: string): Promise<AuditTrailRecord[]> => {
      if (
        !publicClient ||
        DEFAULT_CONTRACT_ADDRESS === "0x1111111111111111111111111111111111111111"
      ) {
        return apiService.getAuditTrail(strategyId);
      }

      try {
        const rawAudit = (await publicClient.readContract({
          ...contractConfig,
          functionName: "getAuditTrail",
          args: [strategyId]
        })) as Array<{
          strategyHash: `0x${string}`;
          timestamp: bigint;
          transactionHash: `0x${string}`;
          status: number;
        }>;

        return rawAudit.map((entry) => ({
          strategyHash: entry.strategyHash,
          timestamp: new Date(Number(entry.timestamp) * 1000).toISOString(),
          transactionHash: entry.transactionHash,
          status: FALLBACK_STATUS[entry.status] ?? "Pending"
        }));
      } catch (error) {
        console.warn("Falling back to API audit data", error);
        return apiService.getAuditTrail(strategyId);
      }
    },
    [contractConfig, publicClient]
  );

  return {
    executeStrategy,
    getAuditTrail,
    isExecuting,
    lastTxHash
  };
}
