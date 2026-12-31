import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}','./components/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { ink:'#101010', ivory:'#EAE4D8', wine:'#542B35', charcoal:'#292929', gold:'#A58A60' }, fontFamily: { display:['var(--font-cormorant)','serif'], sans:['var(--font-inter)','sans-serif'] } } }, plugins: [] };
export default config;
