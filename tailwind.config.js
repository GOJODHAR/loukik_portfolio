/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#7C3AED", // Violet 600
                secondary: "#9333EA", // Purple 600
                tertiary: "#1e1b4b", // Indigo 950 (Deep background)
                dark: "#0a0a0a",     // Pure Black
            },
            animation: {
                'spin-slow': 'spin 3s linear infinite',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'], // Assuming Inter is available or default
            }
        },
    },
    plugins: [],
}
