import { Link } from "react-router-dom";
import { Twitter, MessageCircle, Send } from "lucide-react";

const socials = [
  { icon: Twitter, label: "Twitter", href: "https://twitter.com" },
  { icon: MessageCircle, label: "Discord", href: "https://discord.com" },
  { icon: Send, label: "Telegram", href: "https://telegram.org" }
];

const legalLinks = [
  { label: "Terms", href: "#" },
  { label: "Privacy", href: "#" },
  { label: "Docs", href: "#" }
];

export const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#040a16]/90 py-12 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">AIChain Advisor</h3>
          <p className="mt-2 text-sm text-cyan-100/70">
            Built on BlockDAG. Autonomous crypto co-pilot for privacy-native capital allocators.
          </p>
        </div>

        <div className="flex items-center gap-4">
          {socials.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:-translate-y-1 hover:border-cyan-400/60 hover:bg-cyan-500/20"
                aria-label={item.label}
              >
                <Icon className="h-5 w-5" />
              </a>
            );
          })}
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-6 px-6 border-t border-white/5 pt-6 md:flex-row md:items-center md:justify-between">
        <p className="text-xs text-cyan-100/60">
          © 2025 AIChain Advisor. Built on BlockDAG.
        </p>
        <div className="flex items-center gap-6 text-xs text-cyan-100/70">
          {legalLinks.map((item) => (
            <Link key={item.label} to={item.href} className="hover:text-white">
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
};
