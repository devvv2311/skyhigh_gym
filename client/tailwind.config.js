/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        accent: "#A3FF12",
        panel: "#111827",
        borderSoft: "rgba(255, 255, 255, 0.08)",
      },
      boxShadow: {
        soft: "0 20px 60px rgba(0, 0, 0, 0.25)",
      },
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
      },
    },
  },
  plugins: [],
};

