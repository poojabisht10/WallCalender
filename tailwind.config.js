/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        january: {
          50: "#f0f9ff",
          100: "#e0f2fe",
          500: "#0ea5e9",
          600: "#0284c7",
          700: "#0369a1",
        },
        april: {
          50: "#fdf2f8",
          100: "#fce7f3",
          500: "#ec4899",
          600: "#db2777",
          700: "#be185d",
        },
        july: {
          50: "#fffbeb",
          100: "#fef3c7",
          500: "#eab308",
          600: "#ca8a04",
          700: "#a16207",
        },
        october: {
          50: "#fef2f2",
          100: "#fee2e2",
          500: "#ef4444",
          600: "#dc2626",
          700: "#b91c1c",
        },
      },
      keyframes: {
        "page-flip": {
          "0%": { transform: "rotateY(0deg)", opacity: "1" },
          "100%": {
            transform: "rotateY(90deg) rotateZ(-10deg)",
            opacity: "0.5",
          },
        },
        "slide-in-next": {
          "0%": { transform: "translateX(100%)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        "slide-in-prev": {
          "0%": { transform: "translateX(-100%)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        "pulse-ring": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(239, 68, 68, 0.7)" },
          "50%": { boxShadow: "0 0 0 8px rgba(239, 68, 68, 0)" },
        },
      },
      animation: {
        "page-flip": "page-flip 0.6s ease-in-out",
        "slide-in-next": "slide-in-next 0.4s ease-out",
        "slide-in-prev": "slide-in-prev 0.4s ease-out",
        "pulse-ring": "pulse-ring 2s infinite",
      },
    },
  },
  plugins: [],
};
