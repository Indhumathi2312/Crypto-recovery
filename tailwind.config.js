/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#3E38F5",
          dark: "#2D27D4",
          light: "#6661F7",
        },
        secondary: {
          DEFAULT: "#D8FF4D",
          hover: "#C5F233",
        },
        dark: {
          DEFAULT: "#10131A",
          card: "#1A1E29",
        },
        light: "#FFFFFF",
        gray: "#F6F7FB",
        border: "#E8EAF2",
        text: "#5B6170",
      },
      fontFamily: {
        serif: ["var(--font-dm-serif)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        card: "24px",
        btn: "16px",
        input: "16px",
        img: "28px",
      },
      boxShadow: {
        soft: "0 10px 30px -5px rgba(62, 56, 245, 0.08), 0 4px 10px -2px rgba(16, 19, 26, 0.04)",
        floating: "0 20px 40px -10px rgba(16, 19, 26, 0.15), 0 10px 20px -5px rgba(62, 56, 245, 0.1)",
        glass: "0 8px 32px 0 rgba(31, 38, 135, 0.07)",
        hover: "0 15px 35px -5px rgba(62, 56, 245, 0.18), 0 5px 15px rgba(0, 0, 0, 0.07)",
      },
    },
  },
  plugins: [],
};
