import { useCallback, useMemo, useState } from "react";
import {
  useAccount,
  useBalance,
  useChainId,
  useConnect,
  useDisconnect,
  useSwitchChain
} from "wagmi";
import { supportedChains } from "@/services/web3";

const WALLET_CONNECTOR_ID = "walletConnect";
const METAMASK_CONNECTOR_ID = "injected"; // generic injected, covers MetaMask/Brave/etc.

type ConnectFn = () => Promise<void>;

export function useWallet() {
  const { address, isConnected, connector, status: accountStatus } = useAccount();
  const chainId = useChainId();
  const { disconnectAsync } = useDisconnect();
  const { data: balanceData, refetch: refetchBalance } = useBalance({
    address
  });

  const {
    connectAsync,
    connectors,
    status: connectStatus,
    error: connectError,
    reset: resetConnect
  } = useConnect();

  const { switchChainAsync } = useSwitchChain();

  const [pendingConnector, setPendingConnector] = useState<string | null>(null);

  const isWrongNetwork = useMemo(() => {
    if (!chainId) return false;
    return !supportedChains.some((chain) => chain.id === chainId);
  }, [chainId]);

  const refetchWalletState = useCallback(() => {
    if (isConnected) {
      refetchBalance?.();
    }
  }, [isConnected, refetchBalance]);

  const getConnector = useCallback(
    (id: string) => connectors.find((item) => item.id === id),
    [connectors]
  );

  const connectWith: ConnectFn = useCallback(async () => {
    throw new Error("Connector id must be provided");
  }, []);

  const connectMetaMask: ConnectFn = useCallback(async () => {
    const metamask = getConnector(METAMASK_CONNECTOR_ID);
    if (!metamask) {
      // Check if an injected provider exists
      if (typeof window !== 'undefined' && !(window as any).ethereum) {
        window.open('https://metamask.io/download/', '_blank');
        throw new Error("MetaMask not detected. Opening installation page...");
      }
      throw new Error("Injected wallet not available. Please refresh the page or reinstall MetaMask.");
    }
    setPendingConnector(metamask.id);
    try {
      await connectAsync({ connector: metamask });
      resetConnect();
      refetchWalletState();
    } catch (error: any) {
      console.error("MetaMask connection error:", error);
      throw new Error(error?.message || "Failed to connect MetaMask. Please try again.");
    } finally {
      setPendingConnector(null);
    }
  }, [connectAsync, getConnector, refetchWalletState, resetConnect]);

  const connectWalletConnect: ConnectFn = useCallback(async () => {
    const wcConnector = getConnector(WALLET_CONNECTOR_ID);
    if (!wcConnector) {
      throw new Error("WalletConnect unavailable. Please check your internet connection and try again.");
    }
    setPendingConnector(wcConnector.id);
    try {
      await connectAsync({ connector: wcConnector });
      resetConnect();
      refetchWalletState();
    } catch (error: any) {
      console.error("WalletConnect connection error:", error);
      throw new Error(error?.message || "Failed to connect via WalletConnect. Please try again.");
    } finally {
      setPendingConnector(null);
    }
  }, [connectAsync, getConnector, refetchWalletState, resetConnect]);

  const disconnectWallet = useCallback(async () => {
    await disconnectAsync();
    setPendingConnector(null);
  }, [disconnectAsync]);

  const switchToSupportedChain = useCallback(async () => {
    if (!supportedChains.length) return;
    const preferred = supportedChains[0];
    try {
      await switchChainAsync({ chainId: preferred.id });
    } catch (error) {
      console.error("Failed to switch chain", error);
    }
  }, [switchChainAsync]);

  return {
    address,
    balance: balanceData?.formatted,
    connector,
    isConnected,
    chainId,
    isWrongNetwork,
    connectStatus,
    accountStatus,
    connectError,
    pendingConnector,
    connectMetaMask,
    connectWalletConnect,
    disconnectWallet,
    switchToSupportedChain
  };
}
