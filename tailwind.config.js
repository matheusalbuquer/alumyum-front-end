
/** @type {import('tailwindcss').Config} */

export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],

    theme: {
        extend: {
            colors: {
                fundo: "#1a0508",
                vinho: "#3b0a12",
                vermelho: "#e8301f",
                coral: "#ff6a4d",
                rosa: "#ff3d7f",
                laranja: "#ff7a1a",
                ouro: "#ffb81f",
                creme: "#fff3ec",
            },

            fontFamily: {
                poppins: ["Poppins", "sans-serif"],
                fraunces: ["Fraunces", "serif"],
                dm: ["DM Sans", "sans-serif"],
            },

            keyframes: {
                pulsa: {
                    "50%": {
                        boxShadow: "0 0 0 .35em rgba(47,192,85,.2)",
                    },
                },

                pula: {
                    "0%, 60%, 100%": {
                        transform: "translateY(0)",
                        opacity: ".35",
                    },
                    "30%": {
                        transform: "translateY(-.4em)",
                        opacity: "1",
                    },
                },
            },

            animation: {
                pulsa: "pulsa 2s ease-in-out infinite",
                pula: "pula 1s ease-in-out infinite",
            },
        },
    },

    plugins: [],
};
