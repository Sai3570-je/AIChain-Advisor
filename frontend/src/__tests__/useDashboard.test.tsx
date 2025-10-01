import { renderHook, waitFor } from "@testing-library/react";
import { vi } from "vitest";
import { useDashboard } from "@/hooks/useDashboard";
import { apiService } from "@/services/api";
import { createWrapper } from "@/test-utils";

vi.mock("@/services/api");

const mockedApi = vi.mocked(apiService);

describe("useDashboard", () => {
  it("fetches portfolio data via API", async () => {
    mockedApi.getPortfolio.mockResolvedValueOnce({
      portfolio: {
        totalValue: 1000,
        averageApy: 7.5,
        privacyVerified: true,
        allocations: []
      },
      transactions: []
    });

    const { result } = renderHook(() => useDashboard(), {
      wrapper: createWrapper()
    });

    await waitFor(() => expect(result.current.portfolio).toBeTruthy());
    expect(mockedApi.getPortfolio).toHaveBeenCalled();
    expect(result.current.portfolio?.totalValue).toBe(1000);
  });
});
