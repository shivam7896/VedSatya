import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#173D32',
          deep: '#244C3D',
          dark: '#101C18',
          night: '#0B1411',
        },
        herbal: {
          DEFAULT: '#66866B',
          sage: '#A9B99B',
        },
        ivory: {
          DEFAULT: '#F3EFE3',
          soft: '#E8E0D0',
          pure: '#F8F5ED',
        },
        gold: {
          DEFAULT: '#B99A65',
          soft: '#D4BC8B',
          amber: '#D88D42',
        },
        ink: {
          primary: '#F8F5ED',
          secondary: '#B8BDB3',
          dark: '#14251F',
          muted: '#4A5B53',
        },
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '-0.02em',
        wideLabel: '0.22em',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
