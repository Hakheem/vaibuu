/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./context/**/*.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        'bungee': ['Bungee'],
        'space-grotesk': ['SpaceGrotesk-Regular'],
        'space-grotesk-bold': ['SpaceGrotesk-Bold'],
        'space-mono': ['SpaceMono-Regular'],
      },
    },
  },
  plugins: [],
}

