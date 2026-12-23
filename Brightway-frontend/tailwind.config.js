/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FBF8F2",
        sand: "#F3EBDA",
        line: "#E4DCCB",
        ink: "#14213D",
        "ink-2": "#1B2B4D",
        "ink-line": "#2A3A5E",
        muted: "#6B7185",
        amber: { DEFAULT: "#E39B1B", dark: "#A8700A" },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
