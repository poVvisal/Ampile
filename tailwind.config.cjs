/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{astro,ts}"],
  theme: {
    extend: {
      colors: {
        rice: "#faf6f0",
        charcoal: "#2c2420",
        chili: "#c73e3a",
        turmeric: "#d4a448",
        sage: "#7a9c7a",
      },
      fontFamily: {
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
        khmer: ['"Noto Sans Khmer"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
