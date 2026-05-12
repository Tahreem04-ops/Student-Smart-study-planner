/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#1F3864',
        steel: '#2E75B6',
        ink: '#333333',
        success: '#27AE60',
        warning: '#F39C12',
      },
      boxShadow: {
        soft: '0 4px 20px rgba(31,56,100,0.08)',
        hover: '0 10px 30px rgba(31,56,100,0.18)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
