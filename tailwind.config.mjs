/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class', // <--- Enables toggling via the "class" attribute
  theme: {
    extend: {
      colors: {
        'neo-bg': 'var(--neo-bg)',
        'neo-text': 'var(--neo-text)',
        'neo-primary': 'var(--neo-primary)',
        'neo-secondary': 'var(--neo-secondary)',
        'neo-accent': 'var(--neo-accent)',
        'neo-border': 'var(--neo-border)',
        // NEW COLORS ADDED HERE
        'neo-cyan': 'var(--neo-cyan)',
        'neo-mint': 'var(--neo-mint)',
      },
      boxShadow: {
        'neo': '5px 5px 0px 0px var(--neo-shadow)',
        'neo-sm': '2px 2px 0px 0px var(--neo-shadow)',
        'neo-lg': '8px 8px 0px 0px var(--neo-shadow)',
      },
      borderRadius: {
        'neo': '4px', 
      }
    },
  },
  plugins: [],
}