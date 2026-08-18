/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        metal: {
          950: "#0b0c0e",
          900: "#121317",
          800: "#1c1e24",
          700: "#2a2d35",
          600: "#3c4049",
          500: "#575c66",
          400: "#7d828c",
          300: "#a6abb3",
          200: "#cbced4",
          100: "#e6e7ea",
        },
        ember: {
          400: "#ff9d5c",
          500: "#ff7a3d",
          600: "#f2542d",
          700: "#d63a1f",
          800: "#b32a17",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "Avenir", "Helvetica", "Arial", "sans-serif"],
      },
      boxShadow: {
        metal: "0 1px 0 0 rgba(255,255,255,0.06) inset, 0 8px 24px -12px rgba(0,0,0,0.6)",
      },
    },
  },
  plugins: [],
}
