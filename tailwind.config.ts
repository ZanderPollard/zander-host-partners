import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f4f9f8',
          100: '#d7ece8',
          500: '#2f7f79',
          700: '#245f5a',
          900: '#173e3b'
        },
        accent: '#f4a261'
      }
    }
  },
  plugins: []
};

export default config;
