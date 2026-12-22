import { defineTheme } from '@astryxdesign/core/theme';

/* Vellum (oxblood) for Astryx. Page tokens live in styles/tokens.css and are
   referenced here, except the few names both systems define (--color-accent,
   --color-error, --color-success): those would refer to themselves, so they
   repeat the value. Keep the two in step. Rebuild with `npm run theme`. */
const gold = 'oklch(84% 0.11 85)';
const errorTone = 'oklch(82% 0.1 40)';
const successTone = 'oklch(83% 0.11 150)';

export const colorModes = ['dark'];

export const vellumTheme = defineTheme({
  name: 'vellum',
  typography: {
    scale: { base: 16, ratio: 1.2 },
    body: { family: 'Hanken Grotesk Variable', fallbacks: 'ui-sans-serif, sans-serif' },
    heading: { family: 'Grenze Gotisch', fallbacks: 'ui-serif, Georgia, serif', weight: '600' },
  },
  tokens: {
    '--color-accent': gold,
    '--color-on-accent': 'var(--color-accent-ink)',
    '--color-accent-muted': 'var(--color-accent-soft)',
    '--color-text-accent': gold,
    '--color-icon-accent': gold,
    '--color-neutral': 'var(--color-paper-3)',
    '--color-background-body': 'var(--color-paper)',
    '--color-background-surface': 'var(--color-paper)',
    '--color-background-card': 'var(--color-paper-2)',
    '--color-background-popover': 'var(--color-paper-3)',
    '--color-background-muted': 'var(--color-paper-2)',
    '--color-text-primary': 'var(--color-ink)',
    '--color-text-secondary': 'var(--color-ink-2)',
    '--color-text-disabled': 'var(--color-muted)',
    '--color-icon-primary': 'var(--color-ink)',
    '--color-icon-secondary': 'var(--color-ink-2)',
    '--color-border': 'var(--color-rule)',
    '--color-border-emphasized': 'var(--color-muted)',
    '--color-border-control': 'var(--color-muted)',
    '--color-error': errorTone,
    '--color-on-error': 'var(--color-accent-ink)',
    '--color-text-error': errorTone,
    '--color-success': successTone,
    '--color-text-success': successTone,
    '--focus-outline-color': 'var(--color-focus)',
    '--focus-outline-offset': '2px',
    '--size-element-md': '44px',
    '--size-element-lg': '48px',
    '--shadow-low': 'none',
    '--ease-standard': 'var(--ease-out)',
    '--ease-entrance': 'var(--ease-out)',
    '--ease-move': 'var(--ease-out)',
    '--font-size-sm': '0.875rem',
    '--radius-inner': '2px',
    '--radius-element': '2px',
    '--radius-container': '2px',
    '--radius-page': '2px',
  },
  components: {
    button: {
      base: { fontWeight: '500', paddingInline: 'var(--space-lg)' },
      'variant:secondary': { backgroundColor: 'transparent', border: '1px solid var(--color-ink-2)' },
    },
    card: { base: { border: '1px solid var(--color-rule)' } },
    'segmented-control': { base: { backgroundColor: 'transparent', border: '1px solid var(--color-muted)', padding: '0' } },
    'segmented-control-item': { selected: { backgroundColor: 'var(--color-accent)', color: 'var(--color-accent-ink)' } },
    'form-layout': { base: { gap: 'var(--space-lg)' } },
    'table-header-cell': { base: { backgroundColor: 'transparent' } },
  },
});
