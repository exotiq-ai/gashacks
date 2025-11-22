import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary Brand Colors
        'polaris-navy-dark': '#0a1628',
        'polaris-navy': '#0a2540',
        'polaris-navy-light': '#1a3a5f',
        'polaris-blue-dark': '#0d5bbd',
        'polaris-blue': '#1a73e8',
        'polaris-blue-light': '#4a90e2',
        'polaris-sky': '#e8f4f8',
        'polaris-sky-light': '#f5fafc',
        // Luxury Accents
        'polaris-gold': '#c9a961',
        'polaris-gold-light': '#d4b978',
        // Semantic Colors
        'polaris-success': '#00c48c',
        'polaris-success-light': '#e6f9f5',
        'polaris-warning': '#ffa726',
        'polaris-warning-light': '#fff4e6',
        'polaris-error': '#ef4444',
        'polaris-error-light': '#fee2e2',
        'polaris-info': '#3b82f6',
        'polaris-info-light': '#dbeafe',
      },
      fontFamily: {
        playfair: ['Playfair Display', 'Georgia', 'serif'],
        inter: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1.5', letterSpacing: '0.01em' }],
        'sm': ['0.875rem', { lineHeight: '1.6', letterSpacing: '0' }],
        'base': ['1rem', { lineHeight: '1.75', letterSpacing: '-0.011em' }],
        'lg': ['1.125rem', { lineHeight: '1.75', letterSpacing: '-0.014em' }],
        'xl': ['1.25rem', { lineHeight: '1.7', letterSpacing: '-0.017em' }],
        '2xl': ['1.5rem', { lineHeight: '1.5', letterSpacing: '-0.019em' }],
        '3xl': ['1.875rem', { lineHeight: '1.4', letterSpacing: '-0.021em' }],
        '4xl': ['2.25rem', { lineHeight: '1.3', letterSpacing: '-0.023em' }],
        '5xl': ['3rem', { lineHeight: '1.2', letterSpacing: '-0.025em' }],
        '6xl': ['3.75rem', { lineHeight: '1.1', letterSpacing: '-0.028em' }],
        '7xl': ['4.5rem', { lineHeight: '1.05', letterSpacing: '-0.031em' }],
        '8xl': ['6rem', { lineHeight: '1', letterSpacing: '-0.034em' }],
      },
      spacing: {
        '18': '4.5rem',     // 72px
        '22': '5.5rem',     // 88px
        '26': '6.5rem',     // 104px
        '30': '7.5rem',     // 120px
        '88': '22rem',      // 352px
        '128': '32rem',     // 512px
      },
      borderRadius: {
        'xl': '0.875rem',   // 14px - slightly more refined
        '2xl': '1.125rem',  // 18px
        '3xl': '1.5rem',    // 24px
        '4xl': '2rem',      // 32px
      },
      boxShadow: {
        'luxury-sm': '0 2px 8px rgba(10, 37, 64, 0.03), 0 1px 2px rgba(10, 37, 64, 0.02)',
        'luxury': '0 4px 16px rgba(10, 37, 64, 0.04), 0 2px 4px rgba(10, 37, 64, 0.02)',
        'luxury-md': '0 8px 24px rgba(10, 37, 64, 0.06), 0 2px 8px rgba(10, 37, 64, 0.03)',
        'luxury-lg': '0 16px 48px rgba(10, 37, 64, 0.08), 0 4px 16px rgba(10, 37, 64, 0.04)',
        'luxury-xl': '0 24px 64px rgba(10, 37, 64, 0.10), 0 8px 24px rgba(10, 37, 64, 0.06)',
        'luxury-2xl': '0 40px 96px rgba(10, 37, 64, 0.12), 0 12px 32px rgba(10, 37, 64, 0.08)',
        'blue': '0 12px 32px rgba(26, 115, 232, 0.20), 0 4px 12px rgba(26, 115, 232, 0.12)',
        'gold': '0 8px 24px rgba(201, 169, 97, 0.15), 0 2px 8px rgba(201, 169, 97, 0.10)',
      },
      letterSpacing: {
        'tightest': '-0.04em',
        'tighter': '-0.02em',
        'tight': '-0.01em',
        'wide': '0.02em',
        'wider': '0.04em',
        'widest': '0.08em',
      },
      lineHeight: {
        'tight': '1.2',
        'snug': '1.4',
        'relaxed': '1.7',
        'loose': '1.8',
      },
      transitionTimingFunction: {
        'luxury': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'luxury-in': 'cubic-bezier(0.4, 0, 1, 1)',
        'luxury-out': 'cubic-bezier(0, 0, 0.2, 1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
        'slide-up': 'slideUp 0.7s cubic-bezier(0.4, 0, 0.2, 1)',
        'slide-down': 'slideDown 0.7s cubic-bezier(0.4, 0, 0.2, 1)',
        'scale-in': 'scaleIn 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
