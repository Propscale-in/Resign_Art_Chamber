import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { ink: "#24221f", cream: "#faf8f3", gold: "#b18a50" } } },
  plugins: []
};
export default config;