/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        dssOrange: "#ea580c",
        dssGreen: "#15803d",
      },
    },
  },
  plugins: [],
};
