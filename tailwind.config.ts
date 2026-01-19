import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}", // WICHTIG: Das deckt pages, components, layouts ab
  ],
  theme: {
    extend: {
      colors: {
        gk: {
          dark: '#1F3B44',
          primary: '#99B67C',
          accent: '#DA8018',
          light: '#E6F7F8',
          surface: '#FFFFFF',
        }
      },
      boxShadow: {
        'clean': '0 4px 20px -5px rgba(0, 0, 0, 0.05)',
        'soft': '0 20px 40px -15px rgba(31, 59, 68, 0.1)',
      },
      fontFamily: {
        sans: ['var(--font-manrope)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;