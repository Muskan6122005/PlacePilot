export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          900: '#0a090b', // Deepest void
          800: '#141215', // Card backgrounds
          700: '#1f1c22', // Hover states
        },
        academia: {
          gold: '#cda434', // Antique gold
          burgundy: '#5c1b26', // Deep red
          leather: '#4a3320', // Old leather
          parchment: '#f1e6d3', // Creamy text
        },
        future: {
          cyan: '#00f0ff', // Cyber cyan
          emerald: '#00ff66', // Matrix green
          neonPurple: '#b026ff', // Synthwave purple
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
        mono: ['"Fira Code"', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'glass': 'linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.01))',
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px #00f0ff, 0 0 10px #00f0ff' },
          '100%': { boxShadow: '0 0 2px #00f0ff, 0 0 5px #00f0ff' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
