/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      fontFamily: { sans: ['var(--oraizive-font-sans)'] },
      colors: {
        background: 'hsl(var(--background))', foreground: 'hsl(var(--foreground))',
        card: { DEFAULT: 'hsl(var(--card))', foreground: 'hsl(var(--card-foreground))' },
        popover: { DEFAULT: 'hsl(var(--popover))', foreground: 'hsl(var(--popover-foreground))' },
        primary: { DEFAULT: 'hsl(var(--primary))', foreground: 'hsl(var(--primary-foreground))' },
        secondary: { DEFAULT: 'hsl(var(--secondary))', foreground: 'hsl(var(--secondary-foreground))' },
        muted: { DEFAULT: 'hsl(var(--muted))', foreground: 'hsl(var(--muted-foreground))' },
        accent: { DEFAULT: 'hsl(var(--accent))', foreground: 'hsl(var(--accent-foreground))' },
        destructive: { DEFAULT: 'hsl(var(--destructive))', foreground: 'hsl(var(--destructive-foreground))' },
        border: 'hsl(var(--border))', input: 'hsl(var(--input))', ring: 'hsl(var(--ring))'
      },
      borderRadius: { sm: 'var(--oraizive-radius-sm)', md: 'var(--oraizive-radius-md)', lg: 'var(--oraizive-radius-lg)', xl: 'var(--oraizive-radius-xl)' },
      boxShadow: { oraiziveSm: 'var(--oraizive-shadow-sm)', oraiziveMd: 'var(--oraizive-shadow-md)', oraiziveLg: 'var(--oraizive-shadow-lg)' }
    }
  }
};
