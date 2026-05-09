/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontSize: {
        navtext:['20px','40px']
      },
      fontFamily: {
        JosefinSans:["Josefin Sans", "sans-serif"],
      },
      width: {
        'full':'100%',
        'lgg': '181px',
        'minn': '90px'
      },
      height :{
        'lgg': '100px',
        'minn': '32px'
      },
      colors: {
        'main': '#1c1c1c',
        'sss' : '#c4b881',
        'dddd':'#d7c8af'
      }
    },
  },
  plugins: [],
}

