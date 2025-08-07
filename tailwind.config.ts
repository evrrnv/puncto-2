import tailwindcssAnimate from 'tailwindcss-animate';

import type { Config } from 'tailwindcss';

export default {
  darkMode: ['class', 'html'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(var(--page-background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        /* Added by Stefan start */
        first: { DEFAULT: 'hsl(var(--first))' },
        second: { DEFAULT: 'hsl(var(--second))' },
        focus: {
          DEFAULT: 'hsl(var(--focus))',
          light: 'hsl(var(--focus-light))',
        },

        /* Added by Stefan end */

        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        disabled: {
          DEFAULT: 'hsl(var(--disabled))',
          foreground: 'hsl(var(--disabled-foreground))',
          stroke: 'hsl(var(--disabled-stroke))',
          fill: 'hsl(var(--disabled-fill))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
        sidebar: {
          DEFAULT: 'hsl(var(--sidebar-background))',
          foreground: 'hsl(var(--sidebar-foreground))',
          primary: 'hsl(var(--sidebar-primary))',
          'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
          accent: 'hsl(var(--sidebar-accent))',
          'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
          border: 'hsl(var(--sidebar-border))',
          ring: 'hsl(var(--sidebar-ring))',
          muted: 'hsl(var(--sidebar-muted) / <alpha-value>)',
          // active: 'hsl(var(--sidebar-active-indicator) / <alpha-value>)',
          hover: {
            bg: 'hsl(var(--sidebar-hover-bg) / <alpha-value>)',
            fg: 'hsl(var(--sidebar-hover-fg) / <alpha-value>)',
          },
          active: {
            fg: 'hsl(var(--sidebar-active-fg) / <alpha-value>)',
          },
        },

        // Design System Colors
        button: {
          default: {
            DEFAULT: 'hsl(var(--button-default-bg) / <alpha-value>)',
            hover: 'hsl(var(--button-default-hover) / <alpha-value>)',
            foreground: 'hsl(var(--button-default-foreground) / <alpha-value>)',
            border: 'hsl(var(--button-default-border) / <alpha-value>)',
            split: {
              border: 'hsl(var(--button-split-border) / <alpha-value>)',
            },
          },
          outline: {
            border: 'hsl(var(--button-outline-border) / <alpha-value>)',
            hover: 'hsl(var(--button-outline-hover-bg) / <alpha-value>)',
            foreground: 'hsl(var(--button-outline-foreground) / <alpha-value>)',
          },
          destructive: {
            DEFAULT: 'hsl(var(--button-destructive-bg) / <alpha-value>)',
            hover: 'hsl(var(--button-destructive-hover) / <alpha-value>)',
            foreground:
              'hsl(var(--button-destructive-foreground) / <alpha-value>)',
          },
          link: {
            DEFAULT: 'hsl(var(--button-link) / <alpha-value>)',
            hover: 'hsl(var(--button-link-hover) / <alpha-value>)',
          },
          ghost: {
            DEFAULT: 'transparent',
            hover: 'hsl(var(--button-ghost-hover-bg) / <alpha-value>)',
            foreground: 'hsl(var(--button-ghost-foreground) / <alpha-value>)',
          },
        },

        // Table Row Focus Colors
        table: {
          focus: 'hsl(var(--table-focus-bg) / <alpha-value>)',
          'focus-light': 'hsl(var(--table-focus-light-bg) / <alpha-value>)',
          header: {
            bg: 'hsl(var(--table-header-bg) / <alpha-value>)',
            fg: 'hsl(var(--table-header-fg) / <alpha-value>)',
          },
        },
        chip: {
          success: {
            DEFAULT: 'hsl(var(--chip-success-bg) / <alpha-value>)',
            border: 'hsl(var(--chip-success-border) / <alpha-value>)',
            text: 'hsl(var(--chip-success-text) / <alpha-value>)',
          },
          warning: {
            DEFAULT: 'hsl(var(--chip-warning-bg) / <alpha-value>)',
            border: 'hsl(var(--chip-warning-border) / <alpha-value>)',
            text: 'hsl(var(--chip-warning-text) / <alpha-value>)',
          },
          error: {
            DEFAULT: 'hsl(var(--chip-error-bg) / <alpha-value>)',
            border: 'hsl(var(--chip-error-border) / <alpha-value>)',
            text: 'hsl(var(--chip-error-text) / <alpha-value>)',
          },
          info: {
            DEFAULT: 'hsl(var(--chip-info-bg) / <alpha-value>)',
            border: 'hsl(var(--chip-info-border) / <alpha-value>)',
            text: 'hsl(var(--chip-info-text) / <alpha-value>)',
          },
          gray: {
            DEFAULT: 'hsl(var(--chip-gray-bg) / <alpha-value>)',
            border: 'hsl(var(--chip-gray-border) / <alpha-value>)',
            text: 'hsl(var(--chip-gray-text) / <alpha-value>)',
          },
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      transitionProperty: {
        transform: 'transform',
        colors: 'background-color, border-color, color, fill, stroke',
      },
      transitionDuration: {
        DEFAULT: '150ms',
        200: '200ms',
      },
      transitionTimingFunction: {
        'in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        'slide-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-collapsible-content-height)' },
        },
        'slide-up': {
          from: { height: 'var(--radix-collapsible-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'slide-down': 'slide-down 150ms ease-out',
        'slide-up': 'slide-up 150ms ease-in',
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;
