import typography from '@tailwindcss/typography';

export default {
  content: [
    './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
  ],
  theme: {
    extend: {
      colors: {
        'void': 'rgb(var(--c-void) / <alpha-value>)',
        'surface': 'rgb(var(--c-surface) / <alpha-value>)',
        'surface-2': 'rgb(var(--c-surface-2) / <alpha-value>)',
        'line': 'rgb(var(--c-line) / <alpha-value>)',
        'hot-white': 'rgb(var(--c-hot-white) / <alpha-value>)',
        'neon-cyan': 'rgb(var(--c-neon-cyan) / <alpha-value>)',
        'neon-violet': 'rgb(var(--c-neon-violet) / <alpha-value>)',
        'neon-violet-bright': 'rgb(var(--c-neon-violet-bright) / <alpha-value>)',
        'neon-magenta': 'rgb(var(--c-neon-magenta) / <alpha-value>)',
        'grid-line': 'rgb(var(--c-grid-line) / <alpha-value>)'
      }
    },
  },
  plugins: [typography],
}
