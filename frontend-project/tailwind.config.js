/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        rwanda: {
          blue: '#1B3A8A',
          green: '#00A859',
          yellow: '#FFD100',
          sky: '#E8F4FD',
          mint: '#E6F7EE',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
