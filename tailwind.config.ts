import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        electricBlue: "#00BFFF",
        neonCyan: "#00FFFF",
        deepSapphire: "#001F3F",
        neonYellow: "#E0FF00",
        silver: "#C0C0C0",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
      boxShadow: {
        'glow-blue': '0 0 20px 5px rgba(0, 191, 255, 0.4)',
        'glow-cyan': '0 0 20px 5px rgba(0, 255, 255, 0.4)',
      }
    },
  },
  plugins: [],
};
export default config;
