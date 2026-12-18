import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        carbon: '#090909',
        graphite: '#151515',
        steel: '#1d1d1f',
        red: { DEFAULT: '#22D41E', dark: '#0C9A1C', glow: '#5CFF4F' }, chrome: '#E9ECF0',
        silver: '#B8BDC5',
        muted: '#929292',
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'Oswald', 'Impact', 'sans-serif'],
        sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: { site: '1280px' },
      keyframes: {
        spin: { to: { transform: 'rotate(360deg)' } },
        kenburns: { '0%': { transform: 'scale(1.08) translate3d(0,0,0)' }, '100%': { transform: 'scale(1.18) translate3d(-2%,-1%,0)' } },
        scrolldot: { '0%': { transform: 'translateY(0)', opacity: '1' }, '80%': { transform: 'translateY(14px)', opacity: '0' }, '100%': { opacity: '0' } },
        marquee: { to: { transform: 'translateX(-50%)' } },
      },
      animation: {
        'spin-slow': 'spin 14s linear infinite',
        kenburns: 'kenburns 22s ease-in-out infinite alternate',
        scrolldot: 'scrolldot 1.8s ease-in-out infinite',
        marquee: 'marquee 38s linear infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
