import { useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiService } from "@/services/api";

export function useDashboard() {
  const {
    data,
    isLoading,
    isFetching,
    refetch,
    error
  } = useQuery({
    queryKey: ["dashboard"],
    queryFn: apiService.getPortfolio,
    staleTime: 60_000,
    retry: 1
  });

  const fetchAuditLogs = useCallback((strategyId: string) => {
    return apiService.getAuditTrail(strategyId);
  }, []);

  return {
    portfolio: data?.portfolio,
    transactions: data?.transactions ?? [],
    isLoading,
    refreshing: isFetching,
    refetch,
    error,
    fetchAuditLogs
  };
}
