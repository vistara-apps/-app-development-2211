/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(210 40% 96.1%)',
        foreground: 'hsl(222.2 47.4% 11.2%)',
        primary: 'hsl(222 47.2% 11.2%)',
        accent: 'hsl(209 98.1% 55.3%)',
        muted: 'hsl(210 40% 50%)',
        surface: 'hsl(210 40% 98.5%)',
        border: 'hsl(210 40% 96.1%)',
        destructive: 'hsl(354 70.3% 58.2%)',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '20px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0px 4px 12px rgba(0, 0, 0, 0.08)',
        'modal': '0px 8px 24px rgba(0, 0, 0, 0.12)',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.215, 0.610, 0.355, 1.000)',
        'slide-up': 'slideUp 250ms cubic-bezier(0.215, 0.610, 0.355, 1.000)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}