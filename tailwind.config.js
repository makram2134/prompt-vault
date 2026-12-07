/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}", "./lib/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FAF7F1",
          100: "#F4EEE3",
          200: "#EDE5D6",
          300: "#E3D8C2",
          400: "#D5C6A8",
        },
        ink: {
          DEFAULT: "#4A443B",
          soft: "#6E675C",
          faint: "#978E7F",
        },
        clay: {
          DEFAULT: "#B96A45",
          dark: "#9E5736",
          light: "#D08A63",
          soft: "#F3DFD2",
        },
        gold: {
          DEFAULT: "#C99B4A",
          soft: "#F2E3C2",
        },
        sage: {
          DEFAULT: "#7D8B6F",
          soft: "#E4E8DC",
        },
      },
      fontFamily: {
        sans: [
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      boxShadow: {
        neu: "9px 9px 18px rgba(176, 158, 130, 0.45), -9px -9px 18px rgba(255, 255, 255, 0.95)",
        "neu-sm":
          "5px 5px 10px rgba(176, 158, 130, 0.4), -5px -5px 10px rgba(255, 255, 255, 0.9)",
        "neu-xs":
          "3px 3px 6px rgba(176, 158, 130, 0.35), -3px -3px 6px rgba(255, 255, 255, 0.9)",
        "neu-inset":
          "inset 5px 5px 10px rgba(176, 158, 130, 0.35), inset -5px -5px 10px rgba(255, 255, 255, 0.9)",
        "neu-inset-sm":
          "inset 3px 3px 6px rgba(176, 158, 130, 0.3), inset -3px -3px 6px rgba(255, 255, 255, 0.85)",
        "neu-lg":
          "14px 14px 28px rgba(176, 158, 130, 0.5), -14px -14px 28px rgba(255, 255, 255, 0.95)",
        "neu-hover":
          "12px 12px 24px rgba(176, 158, 130, 0.5), -12px -12px 24px rgba(255, 255, 255, 1)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};
