/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: 'var(--bg)',
          raised: 'var(--surface-card)',
          overlay: 'var(--surface-overlay)',
          ink: 'var(--text)',
          mute: 'var(--text-muted)',
          line: 'var(--border)',
        },
        night: {
          DEFAULT: 'var(--bg)',
          raised: 'var(--surface-card)',
          overlay: 'var(--surface-overlay)',
          ink: 'var(--text)',
          mute: 'var(--text-muted)',
          line: 'var(--border)',
        },
        copper: {
          DEFAULT: 'var(--accent)',
          bright: 'var(--accent)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          hover: 'var(--accent-hover)',
          active: 'var(--accent-active)',
          subtle: 'var(--accent-subtle)',
        },
        success: 'var(--success)',
        warning: 'var(--warning)',
        error: 'var(--error)',
        info: 'var(--info)',
        disabled: 'var(--text-disabled)',
      },
      fontFamily: {
        display: ['Space Grotesk', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Space Grotesk', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Instrument Serif', 'Georgia', 'serif'],
      },
      maxWidth: {
        content: '72rem',
      },
      boxShadow: {
        nav: 'var(--shadow-nav)',
      },
    },
  },
  plugins: [],
}
