/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#0A4D4E', // Deep Teal from image
                    light: '#1B6B6C',
                    dark: '#053334',
                },
                secondary: {
                    DEFAULT: '#F5F5F0', // Soft Sand/Off-white background
                    dark: '#E8E8E0',
                },
                accent: {
                    DEFAULT: '#C1D9D9', // Light Blue/Grey accent
                    foreground: '#0A4D4E'
                }
            },
            fontFamily: {
                serif: ['"Playfair Display"', 'serif'],
                sans: ['"Inter"', 'sans-serif'],
            },
            container: {
                center: true,
                padding: '2rem',
                screens: {
                    '2xl': '1400px',
                },
            },
        },
    },
    plugins: [],
}
