/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'parchment': '#f4e4bc',
                'ink': '#2a2a2a',
                'gold': '#d4af37',
                'terra-cotta': '#e07a5f',
            },
            fontFamily: {
                'serif': ['Merriweather', 'serif'],
                'sans': ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
