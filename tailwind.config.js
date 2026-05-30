/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0f',
        foreground: '#f8f8f8',
        card: '#12121a',
        'card-foreground': '#f8f8f8',
        primary: '#6366f1',
        'primary-foreground': '#ffffff',
        secondary: '#1a1a24',
        'secondary-foreground': '#f8f8f8',
        muted: '#1a1a24',
        'muted-foreground': '#9ca3af',
        accent: '#f472b6',
        'accent-foreground': '#ffffff',
        border: '#2a2a3a',
        input: '#1a1a24',
        ring: '#6366f1',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Cormorant Garamond', 'serif'],
      },
      animation: {
        'gradient': 'gradient 3s ease infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
    },
  },
  plugins: [],
}
