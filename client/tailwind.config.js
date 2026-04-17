/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#3b82f6',
          dark: '#1d4ed8',
        },
        success: '#22c55e',
      },
      backgroundImage: {
        'blue-gradient': 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
        'dark-blue-gradient': 'linear-gradient(135deg, #1e3a8a 0%, #172554 100%)',
      },
      borderRadius: {
        'xl': '12px',
      },
    },
  },
  plugins: [],
}
