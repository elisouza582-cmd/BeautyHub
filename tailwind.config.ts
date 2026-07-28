import type { Config } from 'tailwindcss';

const config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fff8eb',
          100: '#feecc7',
          300: '#f7ca77',
          500: '#d8a13f',
          700: '#9c6821',
          900: '#523310',
        },
        ink: '#0b0b0c',
      },
      boxShadow: {
        soft: '0 20px 60px -30px rgba(15, 23, 42, .45)',
      },
    },
  },
  plugins: [],
} satisfies Config;

export default config;
