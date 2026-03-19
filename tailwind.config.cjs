/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#F05A28",
        black: "#000000",
        white: "#FFFFFF",
      },
      fontFamily: {
        inter: ["var(--font-inter)", "sans-serif"],
        dm: ["var(--font-dm)", "sans-serif"],
        grotesk: ["var(--font-grotesk)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
