/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#0F172A',
          primary: '#2563EB',
          surface: '#F8FAFC',
          success: '#16A34A',
          warning: '#D97706',
          danger: '#DC2626',
        },
      },
      boxShadow: {
        soft: '0 10px 35px -12px rgba(15, 23, 42, 0.2)',
      },
      keyframes: {
        pulseBar: {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        pulseBar: 'pulseBar 1.25s ease-in-out infinite',
        fadeUp: 'fadeUp 500ms ease-out forwards',
      },
    },
  },
  plugins: [],
};
