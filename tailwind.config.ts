import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#D4AF37",
          surface: "#0D0D0D",
          bg: "#050505",
          text: "#FFFFFF",
          muted: "#BDBDBD",
          accent: "#FFD700"
        }
      },
      boxShadow: {
        glow: "0 0 60px rgba(212, 175, 55, .18)"
      },
      fontFamily: {
        heading: ["Cinzel", "serif"],
        body: ["Poppins", "sans-serif"],
        button: ["Poppins", "sans-serif"]
      }
    }
  }
} satisfies Config;
