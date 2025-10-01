import { fireEvent, screen } from "@testing-library/react";
import { vi } from "vitest";
import { renderWithProviders } from "@/test-utils";
import { WalletConnectModal } from "@/components/shared/WalletConnect";

const walletMocks = vi.hoisted(() => ({
  connectMetaMask: vi.fn(),
  connectWalletConnect: vi.fn(),
  disconnectWallet: vi.fn()
}));

vi.mock("@/hooks/useWallet", () => ({
  useWallet: () => ({
    address: "0x1234567890abcdef1234567890abcdef12345678",
    isConnected: true,
    connectMetaMask: walletMocks.connectMetaMask,
    connectWalletConnect: walletMocks.connectWalletConnect,
    disconnectWallet: walletMocks.disconnectWallet,
    pendingConnector: null,
    connectError: null
  })
}));

describe("WalletConnectModal", () => {
  beforeEach(() => {
    walletMocks.connectMetaMask.mockClear();
    walletMocks.connectWalletConnect.mockClear();
    walletMocks.disconnectWallet.mockClear();
  });

  it("shows active address and allows disconnect", () => {
    renderWithProviders(
      <WalletConnectModal open onClose={() => undefined} />
    );

    expect(screen.getByText(/0x1234/i)).toBeInTheDocument();

    fireEvent.click(screen.getByText(/Disconnect/i));
    expect(walletMocks.disconnectWallet).toHaveBeenCalled();
  });

  it("invokes MetaMask connect handler", () => {
    renderWithProviders(
      <WalletConnectModal open onClose={() => undefined} />
    );

    fireEvent.click(screen.getByText(/Launch MetaMask/i));
    expect(walletMocks.connectMetaMask).toHaveBeenCalled();
  });

  it("invokes WalletConnect handler", () => {
    renderWithProviders(
      <WalletConnectModal open onClose={() => undefined} />
    );

    fireEvent.click(screen.getByText(/Open QR Modal/i));
    expect(walletMocks.connectWalletConnect).toHaveBeenCalled();
  });
});
