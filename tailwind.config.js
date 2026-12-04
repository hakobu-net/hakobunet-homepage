/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    fontFamily: {
      sans: ['var(--font-noto-sans-jp)', 'sans-serif'],
    },
    extend: {
      colors: {
        primary: '#2285b1',
        'primary-dark': '#1a6d8d',
        'primary-light': '#2a9fd1',
      },
    },
    plugins: [],
  },
};
