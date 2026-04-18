/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1f3a5f',
          foreground: '#f8fafc',
          soft: '#d8e4f2',
        },
        surface: {
          DEFAULT: '#f8fafc',
          raised: '#ffffff',
          subtle: '#eef3f8',
        },
        muted: {
          DEFAULT: '#64748b',
          foreground: '#94a3b8',
        },
        border: '#d7e1ec',
        success: '#137a48',
        danger: '#c43d4b',
        warning: '#b76a00',
        info: '#2563eb',
      },
      boxShadow: {
        panel: '0 20px 45px -24px rgba(15, 23, 42, 0.28)',
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-grid':
          'radial-gradient(circle at top right, rgba(31, 58, 95, 0.12), transparent 38%), linear-gradient(135deg, rgba(255,255,255,0.95), rgba(233,240,247,0.92))',
      },
    },
  },
  plugins: [],
};
