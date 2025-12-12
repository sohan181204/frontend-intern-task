import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        serifDisplay: ['"DM Serif Display"', 'serif'],
        inter: ['Inter', 'sans-serif'],
        caveatBrush: ['"Caveat Brush"', 'cursive']
      },
      colors: {
        quizDark: '#15313D',
        quizBlue: '#3CABDA',
        quizBorder: '#96E5FF',
        quizText: '#15313D',
        quizScoreBg: '#266580'
      }
    }
  },
  plugins: []
};

export default config;
