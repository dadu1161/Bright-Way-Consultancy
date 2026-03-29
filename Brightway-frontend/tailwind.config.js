/** @type {import('tailwindcss').Config} */
import withMT from "@material-tailwind/react/utils/withMT";
 
export default withMT({
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        'primary-orange': '#FF5722',
        'primary': '#2C3F63',
        'secondary': '#FCB102',
        'light': '#F2F7FE',
        'gray': '#E4F1FA',
        'dark-gray': '#CFE4F9',
        'primary-green':'#FFEB3B'
      }
    },
  },
  plugins: [],
});