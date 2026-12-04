/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        surface: '#100E11',
        'surface-container': '#1A161C',
        'surface-container-high': '#241F27',
        'on-surface': '#E7E1E5',
        'on-surface-muted': '#B0A9B3',
        outline: '#4A454E',
        primary: '#DFC5FE',
        'on-primary': '#25113E',
        'primary-container': '#3A2755',
        'on-primary-container': '#EDDCFF',
        accent: '#FF4F1F',
        'on-accent': '#100E11',
        'accent-container': '#3C0800',
        'on-accent-container': '#FFDBD2',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'ui-serif', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        'display-lg': ['56px', { lineHeight: '62px', letterSpacing: '-1px', fontWeight: '600' }],
        'display-lg-mobile': ['32px', { lineHeight: '38px', letterSpacing: '-0.5px', fontWeight: '600' }],
        'headline-lg': ['36px', { lineHeight: '44px', letterSpacing: '-0.5px', fontWeight: '600' }],
        'headline-lg-mobile': ['28px', { lineHeight: '34px', letterSpacing: '-0.25px', fontWeight: '600' }],
        'headline-md': ['24px', { lineHeight: '32px', letterSpacing: '-0.2px', fontWeight: '500' }],
        'title-lg': ['20px', { lineHeight: '28px', letterSpacing: '-0.1px', fontWeight: '600' }],
        'title-md': ['16px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '400' }],
        'body-md': ['15px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '400' }],
        'label-lg': ['14px', { lineHeight: '20px', letterSpacing: '0.1px', fontWeight: '600' }],
        'label-sm': ['12px', { lineHeight: '16px', letterSpacing: '0.4px', fontWeight: '500' }],
        'mono-md': ['13px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '400' }],
      },
      borderRadius: {
        sm: '6px',
        DEFAULT: '12px',
        md: '16px',
        lg: '20px',
        full: '9999px',
      },
      maxWidth: {
        container: '1160px',
      },
      transitionDuration: {
        state: '120ms',
        enter: '240ms',
        exit: '160ms',
      },
      transitionTimingFunction: {
        enter: 'cubic-bezier(0.2, 0, 0, 1)',
        exit: 'cubic-bezier(0.3, 0, 1, 1)',
      },
    },
  },
  plugins: [],
}
