const defaultTheme = require('tailwindcss/defaultTheme')

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        red: {
          100: '#D22731',
          200: '#C81E32'
        },
        grey: {
          100: '#F1F2F1',
          200: '#848487',
          300: '#42413E',
          400: '#3C3E38'
        },
        light: '#F6F6F6',
        accentBlue: '#18407C', 
        textGrayColor: '#2C2C2C',
        orange: {
          50: '#FBF0E9',
          100: '#F2D2BC',
          200: '#ECBC9C',
          300: '#E39D6E',
          400: '#DD8A52',
          500: '#C26323',
          600: '#974D1C',
          700: '#753C15',
          800: '#592E10',
        },
        neutral: {
          0: '#FFFFFF',
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#EEEEEE',
          300: '#E0E0E0',
          400: '#BDBDBD',
          500: '#9E9E9E',
          600: '#757575',
          700: '#616161',
          800: '#424242',
          900: '#212121',
          1000: '#000000',
        }
      },
    },
  },
  plugins: [],
};