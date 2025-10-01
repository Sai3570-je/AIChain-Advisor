import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        blockdag: {
          primary: "#00d4ff",
          secondary: "#0a1628",
          background: "#050d18",
          card: "rgba(10, 22, 40, 0.8)",
          gradientStart: "#0066ff",
          gradientEnd: "#00d4ff",
          success: "#00ff88",
          warning: "#ffa500",
          danger: "#ff3366",
          text: "#ffffff",
          textSecondary: "#a0aec0"
        }
      },
      fontFamily: {
        heading: ['"Inter"', '"SF Pro Display"', "sans-serif"],
        body: ['"Inter"', "sans-serif"]
      },
      backgroundImage: {
        "blockdag-gradient": "linear-gradient(135deg, #0066ff 0%, #00d4ff 100%)",
        "blockdag-radial": "radial-gradient(circle at 20% 20%, rgba(0, 212, 255, 0.25), transparent), radial-gradient(circle at 80% 0%, rgba(0, 102, 255, 0.2), transparent 60%)",
        "blockdag-card": "linear-gradient(145deg, rgba(10, 22, 40, 0.8), rgba(5, 13, 24, 0.95))"
      },
      boxShadow: {
        neon: "0 0 30px rgba(0, 212, 255, 0.35)",
        soft: "0 10px 40px rgba(6, 14, 30, 0.45)"
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        neonPulse: {
          "0%, 100%": { boxShadow: "0 0 12px rgba(0, 212, 255, 0.35)" },
          "50%": { boxShadow: "0 0 28px rgba(0, 212, 255, 0.75)" }
        }
      },
      animation: {
        fadeIn: "fadeIn 0.8s ease-out forwards",
        slideUp: "slideUp 0.9s ease-out forwards",
        neonPulse: "neonPulse 2.5s ease-in-out infinite"
      }
    }
  },
  plugins: [
    plugin(({ addUtilities, theme }) => {
      addUtilities({
        ".glassmorphism": {
          backgroundColor: theme("colors.blockdag.card") as string,
          border: "1px solid rgba(0, 212, 255, 0.2)",
          backdropFilter: "blur(20px)",
          boxShadow: theme("boxShadow.neon") as string
        },
        ".glassmorphism-soft": {
          backgroundColor: "rgba(0, 212, 255, 0.08)",
          border: "1px solid rgba(0, 212, 255, 0.25)",
          backdropFilter: "blur(24px)",
          boxShadow: theme("boxShadow.soft") as string
        }
      });
    })
  ]
};

export default config;
