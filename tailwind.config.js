/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Outfit", "ui-sans-serif", "system-ui"],
        body: ["Inter Tight", "ui-sans-serif", "system-ui"],
      },
      colors: {
        brand: {
          500: "#3a92ff",
          600: "#2572f0",
          700: "#1e5ad0"
        }
      }
    },
  },
  plugins: [],
};
