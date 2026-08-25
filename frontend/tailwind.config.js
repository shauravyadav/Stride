/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#EEECE2",
        surface: "#FFFFFF",
        ink: {
          DEFAULT: "#1C2333",
          soft: "#565F72",
          faint: "#8A8F9C",
        },
        brass: {
          DEFAULT: "#A8791A",
          dark: "#8C6414",
          light: "#F3E8D2",
        },
        teal: {
          DEFAULT: "#2B5A52",
          dark: "#1E423C",
          light: "#DDE9E6",
        },
        line: "#DAD6C9",
        danger: "#B3261E",
        success: "#3B7A57",
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["'IBM Plex Mono'", "ui-monospace", "monospace"],
      },
      borderRadius: {
        card: "6px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(28,35,51,0.06), 0 1px 1px rgba(28,35,51,0.04)",
        raised: "0 4px 14px rgba(28,35,51,0.10)",
      },
    },
  },
  plugins: [],
};
