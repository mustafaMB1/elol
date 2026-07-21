/** @type {import('tailwindcss').Config} */
const config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}", "./src/app/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        /* Used as font-cursive, font-cursive2 in components; load in globals.css */
        sans: ["Cairo", "sans-serif"],
        cursive: ["Cairo", "sans-serif"],
        cursive2: ["Cairo", "sans-serif"],
      },
      colors: {
        /* Brand colors: primary/secondary for buttons and gradients; brandDark for hero/banner bg */
        primary: "rgb(117 151 196)",
        secondary: "#4f6f9b",
        brandDark: "#18273d",
        brandSoft: "#e8eef7",
        brandMist: "#f6f9fd",
        dark: "#172033",
        light: "#ffffff",
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1rem",
          sm: "3rem",
        },
      },
      animation: {
        "spin-slow": "spin 40s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
