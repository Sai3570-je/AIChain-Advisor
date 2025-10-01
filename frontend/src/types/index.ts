export type AllocationSegment = {
  name: string;
  percentage: number;
  color?: string;
};

export type StrategyPlan = {
  id: string;
  title: string;
  summary: string;
  riskLevel: string;
  expectedApy: number;
  allocations: AllocationSegment[];
  steps: string[];
  timestamp: string;
  reasoning?: string;
  risks?: string;
  tips?: string[];
};

export type ExecuteStrategyPayload = {
  strategyId: string;
  allocations: AllocationSegment[];
};

export type AuditTrailRecord = {
  strategyHash: string;
  timestamp: string;
  transactionHash: string;
  status: "Pending" | "Verified";
};
