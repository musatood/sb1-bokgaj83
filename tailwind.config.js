/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#ebf8ff',
          100: '#bee3f8',
          500: '#3498db',
          600: '#2980b9',
          700: '#2968a3',
        },
        secondary: {
          500: '#2c3e50',
          600: '#1a252f',
        },
        accent: {
          500: '#e74c3c',
          600: '#c0392b',
        },
        success: {
          500: '#2ecc71',
          600: '#27ae60',
        },
        warning: {
          500: '#f39c12',
        }
      },
      fontFamily: {
        'sans': ['Segoe UI', 'Tahoma', 'Geneva', 'Verdana', 'sans-serif'],
      }
    },
  },
  plugins: [],
}