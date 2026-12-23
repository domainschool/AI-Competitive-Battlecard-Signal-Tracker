/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"SF Pro Text"', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"SF Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        canvas: '#F7F8FA',
        surface: '#FFFFFF',
        subtle: '#F1F3F6',
        border: {
          DEFAULT: '#E2E8F0',
          hover: '#CBD5E1',
        },
        brand: {
          DEFAULT: '#0066CC',
          tint: '#EBF4FF',
          secondary: '#334155',
        },
        signal: {
          verified: '#15803D',
          material: '#B45309',
          quarantine: '#B91C1C',
          info: '#0369A1',
        },
        ink: {
          primary: '#0F172A',
          secondary: '#475569',
          muted: '#64748B',
        },
      },
      borderRadius: {
        card: '12px',
        control: '8px',
        pill: '6px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(15, 23, 42, 0.04)',
        drawer: '-8px 0 24px rgba(15, 23, 42, 0.08)',
      },
    },
  },
  plugins: [],
};

