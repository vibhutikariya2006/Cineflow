/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cineflow: {
          dark: "#0B0B0F",
          card: "#16161D",
          primary: "#E50914",
          secondary: "#B20710",
          text: "#FFFFFF",
          muted: "#9CA3AF",
        },
      },
    },
  },
  plugins: [],
};