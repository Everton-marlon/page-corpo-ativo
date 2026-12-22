import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ocean: {
          deep: '#062A4A',
          dark: '#0A3D6B',
          mid: '#006699',
          water: '#0088CC',
          light: '#1CA3EC',
          foam: '#E6F6FE'
        },
        brand: {
          orange: '#F57C00',
          orangeLight: '#FF8C1A',
          green: '#2E9E45',
          greenLight: '#3BB54A'
        }
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        'card-glow': '0 12px 32px -8px rgba(6, 42, 74, 0.25)',
        'orange-glow': '0 10px 25px -5px rgba(245, 124, 0, 0.45)',
        'green-glow': '0 10px 25px -5px rgba(46, 158, 69, 0.45)'
      }
    }
  },
  plugins: []
};

export default config;
