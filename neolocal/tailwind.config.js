/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        inter: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        border: 'var(--color-border)', /* transparent black/white */
        input: 'var(--color-input)', /* white/slate-800 */
        ring: 'var(--color-ring)', /* blue-600/blue-500 */
        background: 'var(--color-background)', /* gray-50/slate-900 */
        foreground: 'var(--color-foreground)', /* gray-900/slate-50 */
        primary: {
          DEFAULT: 'var(--color-primary)', /* blue-600/blue-500 */
          foreground: 'var(--color-primary-foreground)', /* white */
        },
        secondary: {
          DEFAULT: 'var(--color-secondary)', /* violet-600/violet-500 */
          foreground: 'var(--color-secondary-foreground)', /* white */
        },
        destructive: {
          DEFAULT: 'var(--color-destructive)', /* red-500 */
          foreground: 'var(--color-destructive-foreground)', /* white */
        },
        muted: {
          DEFAULT: 'var(--color-muted)', /* gray-100/slate-700 */
          foreground: 'var(--color-muted-foreground)', /* gray-500/slate-400 */
        },
        accent: {
          DEFAULT: 'var(--color-accent)', /* amber-500 */
          foreground: 'var(--color-accent-foreground)', /* white/black */
        },
        popover: {
          DEFAULT: 'var(--color-popover)', /* white/slate-800 */
          foreground: 'var(--color-popover-foreground)', /* gray-900/slate-50 */
        },
        card: {
          DEFAULT: 'var(--color-card)', /* white/slate-800 */
          foreground: 'var(--color-card-foreground)', /* gray-900/slate-50 */
        },
        success: {
          DEFAULT: 'var(--color-success)', /* emerald-500 */
          foreground: 'var(--color-success-foreground)', /* white */
        },
        warning: {
          DEFAULT: 'var(--color-warning)', /* amber-500 */
          foreground: 'var(--color-warning-foreground)', /* white/black */
        },
        error: {
          DEFAULT: 'var(--color-error)', /* red-500 */
          foreground: 'var(--color-error-foreground)', /* white */
        },
      },
      borderRadius: {
        lg: "var(--radius-card)", /* 8px */
        md: "calc(var(--radius-card) - 2px)", /* 6px */
        sm: "var(--radius-element)", /* 4px */
      },
      boxShadow: {
        'subtle': 'var(--shadow-subtle)',
        'prominent': 'var(--shadow-prominent)',
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.2s ease-out",
        "slide-in": "slide-in 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "slide-in": {
          from: { transform: "translateX(100%)" },
          to: { transform: "translateX(0)" },
        },
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
        '110': '110',
        '150': '150',
        '200': '200',
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
  ],
}