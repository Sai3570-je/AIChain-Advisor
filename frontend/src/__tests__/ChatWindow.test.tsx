import { fireEvent, render, screen } from "@testing-library/react";
import { vi } from "vitest";
import { ChatWindow } from "@/components/Chatbot/ChatWindow";
import type { StrategyPlan } from "@/types";

const resizeObserverMock = vi.fn(() => ({
  observe: vi.fn(),
  unobserve: vi.fn(),
  disconnect: vi.fn()
}));

vi.stubGlobal("ResizeObserver", resizeObserverMock);

Element.prototype.scrollIntoView = vi.fn();

const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
const consoleWarn = vi.spyOn(console, "warn").mockImplementation(() => {});

const mockSendMessage = vi.fn();
const mockPushAssistantMessage = vi.fn();
const mockClearPlan = vi.fn();
const mockExecuteStrategy = vi.fn();

const demoPlan: StrategyPlan = {
  id: "plan-1",
  title: "Demo Plan",
  summary: "Summary",
  riskLevel: "Medium",
  expectedApy: 9.2,
  allocations: [
    { name: "Stablecoins", percentage: 40, color: "#00ff88" },
    { name: "RWAs", percentage: 30, color: "#00b7ff" },
    { name: "DeFi", percentage: 30, color: "#8d4cff" }
  ],
  steps: ["Step 1"],
  timestamp: new Date().toISOString()
};

vi.mock("@/hooks/useWallet", () => ({
  useWallet: () => ({
    address: "0x111",
    isConnected: false
  })
}));

vi.mock("@/hooks/useChatbot", () => ({
  useChatbot: () => ({
    messages: [
      {
        id: "1",
        role: "assistant",
        content: "Hello",
        createdAt: new Date().toISOString()
      },
      {
        id: "2",
        role: "assistant",
        content: "Plan incoming",
        createdAt: new Date().toISOString(),
        plan: demoPlan
      }
    ],
    sendMessage: mockSendMessage,
    isLoading: false,
    activePlan: demoPlan,
    pushAssistantMessage: mockPushAssistantMessage,
    clearPlan: mockClearPlan
  })
}));

vi.mock("@/hooks/useContract", () => ({
  useContract: () => ({
    executeStrategy: mockExecuteStrategy,
    isExecuting: false,
    lastTxHash: null
  })
}));

describe("ChatWindow", () => {
  beforeEach(() => {
    mockSendMessage.mockClear();
    mockPushAssistantMessage.mockClear();
    mockClearPlan.mockClear();
    mockExecuteStrategy.mockClear();
  });

  afterAll(() => {
    consoleError.mockRestore();
    consoleWarn.mockRestore();
  });

  it("calls sendMessage when submitting input", () => {
    render(<ChatWindow onRequireWallet={vi.fn()} />);

    const input = screen.getByPlaceholderText(/Ask for a rebalancing/i);
    fireEvent.change(input, { target: { value: "Allocate to RWAs" } });
    fireEvent.submit(input.closest("form")!);

    expect(mockSendMessage).toHaveBeenCalledWith("Allocate to RWAs");
  });

  it("requests wallet connection before approving plan", () => {
    const requestWallet = vi.fn();
    render(<ChatWindow onRequireWallet={requestWallet} />);

    fireEvent.click(screen.getByText(/Approve Strategy/i));
    expect(requestWallet).toHaveBeenCalled();
  });
});
