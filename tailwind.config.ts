/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        cormorant: ["'Cormorant Garamond'", "serif"],
        inter: ["'Inter'", "sans-serif"],
      },
      colors: {
        ay: {
          bg: "#0d0d12",
          accent: "#7b6fff",
          glow: "#4f3fff",
          text: "#e8e4ff",
          muted: "#6b6480",
          dim: "rgba(232,228,255,0.22)",
          past: "rgba(232,228,255,0.48)",
        },
        ft: {
          bg: "#f7efe2",
          accent: "#b85c38",
          text: "#261508",
          muted: "#9c7a5e",
          dim: "rgba(38,21,8,0.22)",
          past: "rgba(38,21,8,0.48)",
        },
      },
    },
  },
  plugins: [],
}
