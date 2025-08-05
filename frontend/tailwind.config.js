/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
// This is a Tailwind CSS configuration file that specifies the content paths
// where Tailwind should look for class names to generate styles. It also extends
// the default theme with custom configurations.