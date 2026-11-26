import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { ink: '#20231f', muted: '#6f756e', paper: '#f7f8f5', accent: '#58745e' } } }, plugins: [] };
export default config;
