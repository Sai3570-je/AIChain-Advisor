import { createConfig, http } from "wagmi";
import { arbitrum, mainnet, polygon } from "wagmi/chains";
import { injected, walletConnect } from "wagmi/connectors";

const projectId = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID;

const chains = [mainnet, polygon, arbitrum] as const;

const appMetadata = {
  name: "AIChain Advisor",
  description: "AI-driven BlockDAG DeFi strategist",
  url: "https://aichain-advisor.app",
  icons: ["https://aichain-advisor.app/meta-icon.png"]
};

const connectorList = [
  // Allow any injected provider (MetaMask, Brave, etc.) for broader compatibility
  injected({ shimDisconnect: true }),
  ...(projectId
    ? [
        walletConnect({
          projectId,
          showQrModal: true,
          metadata: appMetadata,
          qrModalOptions: {
            themeMode: "dark"
          }
        })
      ]
    : [])
];

if (!projectId) {
  console.warn(
    "VITE_WALLETCONNECT_PROJECT_ID is not set. WalletConnect will be disabled."
  );
}

export const wagmiConfig = createConfig({
  chains,
  connectors: connectorList,
  transports: chains.reduce(
    (acc, chain) => {
      acc[chain.id] = http(chain.rpcUrls.default.http[0]);
      return acc;
    },
    {} as Record<number, ReturnType<typeof http>>
  ),
  ssr: false
});

export const supportedChains = chains;
