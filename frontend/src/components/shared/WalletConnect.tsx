import { useState } from "react";
import { motion } from "framer-motion";
import { Wallet2, QrCode } from "lucide-react";
import { Button } from "./Button";
import { Modal } from "./Modal";
import { useWallet } from "@/hooks/useWallet";
import { shortenAddress } from "@/utils/strings";

interface WalletConnectProps {
  open: boolean;
  onClose: () => void;
}

export const WalletConnectModal = ({ open, onClose }: WalletConnectProps) => {
  const {
    address,
    isConnected,
    connectMetaMask,
    connectWalletConnect,
    disconnectWallet,
    pendingConnector,
    connectError
  } = useWallet();

  const [localError, setLocalError] = useState<string | null>(null);

  const handleMetaMaskConnect = async () => {
    setLocalError(null);
    try {
      await connectMetaMask();
    } catch (error: any) {
      setLocalError(error?.message || "Failed to connect MetaMask");
    }
  };

  const handleWalletConnectConnect = async () => {
    setLocalError(null);
    try {
      await connectWalletConnect();
    } catch (error: any) {
      setLocalError(error?.message || "Failed to connect WalletConnect");
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isConnected ? "Wallet Connected" : "Connect your wallet"}
      description="MetaMask and WalletConnect supported. Switch networks seamlessly across BlockDAG-compatible chains."
    >
      <div className="space-y-4 md:space-y-6">
        {(connectError || localError) && (
          <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs sm:text-sm text-red-200">
            {localError || connectError?.message || connectError?.toString()}
          </div>
        )}

        <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2">
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="rounded-xl sm:rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-5"
          >
            <Wallet2 className="mb-3 sm:mb-4 h-8 w-8 sm:h-10 sm:w-10 text-cyan-300" />
            <h3 className="text-sm sm:text-base font-semibold text-white">MetaMask</h3>
            <p className="mt-1 text-xs sm:text-sm text-cyan-100/70 line-clamp-2">
              Connect instantly with browser extension or MetaMask Mobile.
            </p>
            <Button
              className="mt-3 sm:mt-4 text-sm"
              fullWidth
              loading={pendingConnector === "injected"}
              onClick={handleMetaMaskConnect}
              disabled={!!pendingConnector}
            >
              Launch MetaMask
            </Button>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="rounded-xl sm:rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-5"
          >
            <QrCode className="mb-3 sm:mb-4 h-8 w-8 sm:h-10 sm:w-10 text-cyan-300" />
            <h3 className="text-sm sm:text-base font-semibold text-white">WalletConnect</h3>
            <p className="mt-1 text-xs sm:text-sm text-cyan-100/70 line-clamp-2">
              Scan QR code from any compatible mobile wallet to authenticate.
            </p>
            <Button
              className="mt-3 sm:mt-4 text-sm"
              fullWidth
              loading={pendingConnector === "walletConnect"}
              onClick={handleWalletConnectConnect}
              disabled={!!pendingConnector}
            >
              Open QR Modal
            </Button>
          </motion.div>
        </div>

        {isConnected && (
          <div className="rounded-xl sm:rounded-2xl border border-cyan-500/30 bg-cyan-500/10 p-4 sm:p-5 text-xs sm:text-sm text-cyan-50">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs uppercase tracking-widest text-cyan-200/70">Active Address</p>
                <p className="mt-1 text-base sm:text-lg font-semibold text-white break-all">
                  {address ? shortenAddress(address) : "Unknown"}
                </p>
              </div>
              <Button 
                variant="secondary" 
                onClick={disconnectWallet}
                className="w-full sm:w-auto text-sm"
              >
                Disconnect
              </Button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};
