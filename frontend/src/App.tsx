import { ReactNode } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WagmiProvider } from "wagmi";
import { wagmiConfig } from "@/services/web3";
import { LandingPage } from "@/pages/Landing";
import { ChatPage } from "@/pages/Chat";
import { DashboardPage } from "@/pages/Dashboard";
import { useWallet } from "@/hooks/useWallet";

const queryClient = new QueryClient();

const PageTransition = ({ children }: { children: ReactNode }) => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="min-h-screen"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { isConnected } = useWallet();
  if (!isConnected) {
    return <Navigate to="/" replace state={{ requireWallet: true }} />;
  }
  return <>{children}</>;
};

const AppRoutes = () => (
  <Routes>
    <Route
      path="/"
      element={
        <PageTransition>
          <LandingPage />
        </PageTransition>
      }
    />
    <Route
      path="/chat"
      element={
        <PageTransition>
          <ChatPage />
        </PageTransition>
      }
    />
    <Route
      path="/dashboard"
      element={
        <ProtectedRoute>
          <PageTransition>
            <DashboardPage />
          </PageTransition>
        </ProtectedRoute>
      }
    />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default function App() {
  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
