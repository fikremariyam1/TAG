/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        garage: {
          dark: '#08090A',        // Pitch black
          charcoal: '#111315',    // Deep charcoal
          surface: '#181B1E',     // Elevated card/container charcoal
          elevated: '#212529',    // Higher elevation
          border: '#2C3238',      // Charcoal border
          silver: '#BFC3C7',      // Metallic silver
          silverLight: '#E2E4E7', // Bright silver
          offwhite: '#F5F5F3',    // Off-white background
          offwhiteDark: '#E8E8E4',
          blue: '#0A8CFF',        // Electric blue: Main accent for links, icons, highlights & secondary hover
          blueDark: '#0070D1',
          blueLight: '#38A5FF',
          red: '#FF1A1A',         // Red: strictly for primary "Book" button
          redDark: '#E00E0E',
          muted: '#8E959E'
        }
      },
      borderRadius: {
        DEFAULT: '4px',
        sm: '2px',
        md: '4px',
        lg: '4px',
        xl: '4px',
        '2xl': '4px',
        '3xl': '4px',
      },
      fontFamily: {
        heading: ['"Barlow Condensed"', '"Noto Sans Ethiopic"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Ethiopic"', 'Inter', 'system-ui', 'sans-serif']
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'pulse-subtle': 'pulseSubtle 3s infinite ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.85' }
        }
      }
    },
  },
  plugins: [],
}
