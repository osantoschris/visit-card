/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ['./index.html', './index-en.html', './termos.html', './privacidade.html', './terms.html', './privacy.html', './agentes-ia.html', './ai-agents.html'],
    darkMode: 'class',
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                heading: ['Plus Jakarta Sans', 'sans-serif'],
                sign: ['Overpass', 'Inter', 'sans-serif'], // sub-marca Agentes de IA (fonte de placa de rodovia)
                mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'], // console da sub-marca Agentes de IA
            },
            // Cores ligadas a variáveis CSS (src/tailwind.css): o mesmo HTML vira tema claro
            // quando o aparelho está em modo claro (prefers-color-scheme: light).
            colors: {
                white: 'rgb(var(--c-white) / <alpha-value>)',
                dark: {
                    900: 'rgb(var(--c-dark-900) / <alpha-value>)', // fundo da página
                    800: 'rgb(var(--c-dark-800) / <alpha-value>)', // superfícies
                    700: 'rgb(var(--c-dark-700) / <alpha-value>)', // bordas / hover
                },
                slate: { 200: 'rgb(var(--c-slate-200) / <alpha-value>)', 300: 'rgb(var(--c-slate-300) / <alpha-value>)', 400: 'rgb(var(--c-slate-400) / <alpha-value>)', 500: 'rgb(var(--c-slate-500) / <alpha-value>)', 600: 'rgb(var(--c-slate-600) / <alpha-value>)', 900: 'rgb(var(--c-slate-900) / <alpha-value>)' },
                gray: { 300: 'rgb(var(--c-gray-300) / <alpha-value>)', 400: 'rgb(var(--c-gray-400) / <alpha-value>)' },
                cyan: { 400: 'rgb(var(--c-cyan-400) / <alpha-value>)', 500: 'rgb(var(--c-cyan-500) / <alpha-value>)' },
                emerald: { 300: 'rgb(var(--c-emerald-300) / <alpha-value>)', 400: 'rgb(var(--c-emerald-400) / <alpha-value>)', 500: 'rgb(var(--c-emerald-500) / <alpha-value>)' },
                // Placas da sub-marca Agentes de IA: cores fixas, iguais nos dois temas (placa é objeto, não fundo)
                sign: { ink: '#0B0F19', panel: '#111827', line: '#1F2937', text: '#F9FAFB', mute: '#94A3B8', cyan: '#38BDF8', indigo: '#818CF8', amber: '#FBBF24' },
                rose: { 300: 'rgb(var(--c-rose-300) / <alpha-value>)', 400: 'rgb(var(--c-rose-400) / <alpha-value>)', 500: 'rgb(var(--c-rose-500) / <alpha-value>)' },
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
