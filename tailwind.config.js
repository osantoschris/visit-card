/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ['./index.html', './index-en.html', './termos.html', './privacidade.html', './terms.html', './privacy.html'],
    darkMode: 'class',
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                heading: ['Plus Jakarta Sans', 'sans-serif'],
            },
            colors: {
                dark: {
                    900: '#0B0F19', // Deep dark
                    800: '#111827', // Card dark
                    700: '#1F2937', // Border/Hover dark
                },
                neon: {
                    blue: '#38BDF8', // Cyan
                    purple: '#818CF8', // Indigo
                }
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'hero-glow': 'conic-gradient(from 180deg at 50% 50%, #818CF833 0deg, #38BDF833 180deg, #818CF833 360deg)',
            },
            animation: {
                'fade-in-up': 'fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
            },
            keyframes: {
                fadeInUp: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                }
            }
        }
    }
};
