/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './src/components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 30px 100px rgba(124,58,237,0.22)',
      },
      backgroundImage: {
        'futuristic-glow': 'radial-gradient(circle at 15% 20%, rgba(124,58,237,0.35), transparent 28%), radial-gradient(circle at 85% 20%, rgba(14,165,233,0.2), transparent 24%), radial-gradient(circle at 50% 85%, rgba(59,130,246,0.16), transparent 28%)',
      },
    },
  },
  plugins: [],
}
