/** @type {import('tailwindcss').Config} */
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        // Theme-aware tokens (values live in src/index.css, swapped by the light/dark toggle)
        white: v('fg'),
        black: v('fg-inv'),
        ink: v('ink'),
        surface: v('surface'),
        elevated: v('elevated'),
        zinc: {
          200: v('z200'),
          300: v('z300'),
          400: v('z400'),
          500: v('z500'),
          600: v('z600'),
          700: v('z700'),
        },
        onaccent: '#0a0a0a',
        primary: {
          DEFAULT: '#F5B21B',
          light: '#FFC94A',
          dark: '#D4940A',
        },
        coral: '#FF6B4A',
        violet: '#8B5CF6',
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        aurora: 'aurora 18s ease-in-out infinite alternate',
        float: 'float 6s ease-in-out infinite',
        'fade-up': 'fadeUp .45s ease-out',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        aurora: {
          '0%': { transform: 'translate(0,0) scale(1)' },
          '50%': { transform: 'translate(6%,-4%) scale(1.15)' },
          '100%': { transform: 'translate(-4%,6%) scale(0.95)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(6px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
