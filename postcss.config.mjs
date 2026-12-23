// Turbopack already runs Tailwind through its loader in next.config.ts.
const config = {
  plugins: process.env.TURBOPACK ? {} : { '@tailwindcss/postcss': {} },
}

export default config
