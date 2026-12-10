/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        espresso: "#3D2E22",
        clay: "#B49080",
        taupe: "#9B8F84",
        sand: "#F5EDE3",
        sage: "#5A7A5A",
      },
      fontFamily: {
        cormorant: ["Cormorant Garamond", "Georgia", "serif"],
        jost: ["Jost", "sans-serif"],
      },
    },
  },
  plugins: [],
};
