import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import logo from "@/assets/theta-logo.png";
import { Button } from "@/components/shared/Button";

const navItems = [
  { label: "About", href: "#about" },
  { label: "How It Works", href: "#how" },
  { label: "Security", href: "#security" },
  { label: "AI Chat", href: "/chat" },
  { label: "Dashboard", href: "/dashboard" }
];

interface NavbarProps {
  onConnectClick: () => void;
}

export const Navbar = ({ onConnectClick }: NavbarProps) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-40 bg-[#050d18]/70 shadow-[0_0_40px_rgba(0,212,255,0.15)] backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-cyan-400/40 bg-cyan-500/10 shadow-[0_0_25px_rgba(0,212,255,0.35)]">
            <motion.img
              src={logo}
              alt="AIChain Advisor"
              className="h-9 w-9"
              initial={{ rotateY: -24 }}
              animate={{ rotateY: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>
          <div>
            <p className="text-lg font-semibold text-white">AIChain Advisor</p>
            <p className="text-xs uppercase tracking-[0.4em] text-cyan-200/70">
              Built on BlockDAG
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-cyan-100/80 lg:flex">
          {navItems.map((item) => {
            const isRoute = item.href.startsWith("/");
            if (isRoute) {
              return (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={closeMenu}
                  className="group relative transition-all hover:text-cyan-100"
                >
                  {item.label}
                  <span className="absolute -bottom-2 left-0 h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-cyan-400 to-blue-500 transition-transform duration-300 group-hover:scale-x-100" />
                </Link>
              );
            }
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={closeMenu}
                className="group relative transition-all hover:text-cyan-100"
              >
                {item.label}
                <span className="absolute -bottom-2 left-0 h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-cyan-400 to-blue-500 transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Button onClick={onConnectClick}>Connect Wallet</Button>
        </div>

        <button
          onClick={toggleMenu}
          className="inline-flex items-center justify-center rounded-full border border-white/10 p-2 text-white transition-colors hover:bg-white/10 lg:hidden"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-white/10 bg-[#050d18]/95 lg:hidden"
          >
            <div className="flex flex-col gap-3 px-6 py-4 text-sm text-cyan-100/80">
              {navItems.map((item) => {
                const isRoute = item.href.startsWith("/");
                if (isRoute) {
                  return (
                    <Link
                      key={item.label}
                      to={item.href}
                      onClick={closeMenu}
                      className="rounded-2xl border border-white/5 bg-white/5 px-4 py-3 hover:bg-white/10"
                    >
                      {item.label}
                    </Link>
                  );
                }

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={closeMenu}
                    className="rounded-2xl border border-white/5 bg-white/5 px-4 py-3 hover:bg-white/10"
                  >
                    {item.label}
                  </a>
                );
              })}
              <Button fullWidth onClick={onConnectClick}>
                Connect Wallet
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
