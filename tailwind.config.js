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
        app: 'var(--bg-app)',
        'app-secondary': 'var(--bg-secondary)',
        'app-sidebar': 'var(--bg-sidebar)',
        card: 'var(--bg-card)',
        primary: 'var(--color-primary)',
        secondary: 'var(--color-secondary)',
        'text-base': 'var(--color-text-base)',
        'text-muted': 'var(--color-text-muted)',
        'text-body': 'var(--color-text-body)',
        'border-theme': 'var(--color-border)',
        glow: 'var(--color-glow)',
        // Semantic colors mapped to theme variables
        success: 'var(--color-success)',
        warning: 'var(--color-warning)',
        danger: 'var(--color-danger)',
        // Theme elements
        'element-bg': 'var(--bg-element)',
        'element-hover': 'var(--bg-hover)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        '3xl': '24px',
        '2xl': '16px',
      },
      boxShadow: {
        'glass-sm': 'var(--shadow-glass-sm)',
        'glass': 'var(--shadow-glass)',
        'glass-hover': 'var(--shadow-glass-hover)',
        'glow-primary': '0 0 12px var(--color-glow)',
      },
    },
  },
  plugins: [],
}
