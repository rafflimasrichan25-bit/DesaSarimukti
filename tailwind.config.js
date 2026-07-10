export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-green': '#1B5E20',
        'secondary-green': '#2E7D32',
        'tertiary-green': '#43A047',
        'accent-orange': '#F57C00',
        'sky-blue': '#0288D1',
        'light-bg': '#F1F5F4',
        'dark-text': '#212121',
        'gray-text': '#616161',
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      fontSize: {
        'h1': ['56px', '1.2'],
        'h2': ['40px', '1.2'],
        'h3': ['28px', '1.2'],
        'body-lg': ['18px', '1.6'],
        'body': ['16px', '1.6'],
        'body-sm': ['14px', '1.6'],
      },
      borderRadius: {
        'card': '12px',
        'button': '8px',
        'initiative': '16px',
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(0, 0, 0, 0.1)',
        'medium': '0 4px 12px rgba(0, 0, 0, 0.1)',
        'large': '0 8px 24px rgba(0, 0, 0, 0.12)',
      },
      spacing: {
        'section': '80px',
        'section-md': '60px',
        'section-sm': '40px',
        'margin-left': '30mm',
        'margin-right': '30mm',
      },
    },
  },
  plugins: [],
}
