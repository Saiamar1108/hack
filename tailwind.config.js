module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#2D5A27", // deep-forest-green
          50: "#F0F7EF", // light-forest-green-50
          100: "#D4E8D1", // light-forest-green-100
          200: "#A9D1A3", // light-forest-green-200
          300: "#7EBA75", // light-forest-green-300
          400: "#53A347", // light-forest-green-400
          500: "#2D5A27", // deep-forest-green-500
          600: "#244821", // dark-forest-green-600
          700: "#1B361B", // dark-forest-green-700
          800: "#122415", // dark-forest-green-800
          900: "#09120F", // dark-forest-green-900
        },
        secondary: {
          DEFAULT: "#8B4513", // saddle-brown
          50: "#F7F1ED", // light-saddle-brown-50
          100: "#EBD7C7", // light-saddle-brown-100
          200: "#D7AF8F", // light-saddle-brown-200
          300: "#C38757", // light-saddle-brown-300
          400: "#AF5F1F", // light-saddle-brown-400
          500: "#8B4513", // saddle-brown-500
          600: "#6F370F", // dark-saddle-brown-600
          700: "#53290B", // dark-saddle-brown-700
          800: "#371B07", // dark-saddle-brown-800
          900: "#1B0D03", // dark-saddle-brown-900
        },
        accent: {
          DEFAULT: "#FF6B35", // coral-orange
          50: "#FFF4F0", // light-coral-orange-50
          100: "#FFE0D4", // light-coral-orange-100
          200: "#FFC1A9", // light-coral-orange-200
          300: "#FFA27E", // light-coral-orange-300
          400: "#FF8353", // light-coral-orange-400
          500: "#FF6B35", // coral-orange-500
          600: "#CC552A", // dark-coral-orange-600
          700: "#99401F", // dark-coral-orange-700
          800: "#662A15", // dark-coral-orange-800
          900: "#33150A", // dark-coral-orange-900
        },
        background: "#FEFEFE", // warm-white
        surface: "#F8F9FA", // warm-gray-50
        text: {
          primary: "#2C3E50", // blue-gray-800
          secondary: "#6C757D", // gray-600
        },
        success: {
          DEFAULT: "#28A745", // green-600
          50: "#F0F9F3", // light-green-50
          100: "#D4EDDA", // light-green-100
          200: "#A9DBB5", // light-green-200
          300: "#7EC990", // light-green-300
          400: "#53B76B", // light-green-400
          500: "#28A745", // green-500
          600: "#208637", // dark-green-600
          700: "#186529", // dark-green-700
          800: "#10441B", // dark-green-800
          900: "#08220D", // dark-green-900
        },
        warning: {
          DEFAULT: "#FFC107", // yellow-500
          50: "#FFFBF0", // light-yellow-50
          100: "#FFF3CD", // light-yellow-100
          200: "#FFE69C", // light-yellow-200
          300: "#FFDA6B", // light-yellow-300
          400: "#FFCD3A", // light-yellow-400
          500: "#FFC107", // yellow-500
          600: "#CC9A06", // dark-yellow-600
          700: "#997404", // dark-yellow-700
          800: "#664D03", // dark-yellow-800
          900: "#332701", // dark-yellow-900
        },
        error: {
          DEFAULT: "#DC3545", // red-600
          50: "#FDF2F2", // light-red-50
          100: "#F8D7DA", // light-red-100
          200: "#F1AEB5", // light-red-200
          300: "#EA868F", // light-red-300
          400: "#E35D6A", // light-red-400
          500: "#DC3545", // red-500
          600: "#B02A37", // dark-red-600
          700: "#841F29", // dark-red-700
          800: "#58151C", // dark-red-800
          900: "#2C0A0E", // dark-red-900
        },
        border: {
          DEFAULT: "#E9ECEF", // gray-200
          light: "#F1F3F4", // gray-100
        },
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        'source-sans': ['Source Sans Pro', 'sans-serif'],
        roboto: ['Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        sans: ['Inter', 'sans-serif'],
        body: ['Source Sans Pro', 'sans-serif'],
        caption: ['Roboto', 'sans-serif'],
        data: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        'recipe': '12px',
        'input': '8px',
      },
      boxShadow: {
        'recipe-card': '0 2px 8px rgba(0, 0, 0, 0.1)',
        'modal': '0 4px 16px rgba(0, 0, 0, 0.15)',
        'lift': '0 8px 24px rgba(0, 0, 0, 0.15)',
      },
      animation: {
        'shimmer': 'shimmer 1.5s infinite',
        'fade-in': 'fadeIn 200ms ease-in-out',
        'slide-in': 'slideIn 300ms cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'spring': 'spring 300ms cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        spring: {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '50%': { transform: 'scale(1.05)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      },
      transitionDuration: {
        '150': '150ms',
        '200': '200ms',
        '250': '250ms',
        '300': '300ms',
      },
      gridTemplateColumns: {
        'recipe-mobile': 'repeat(1, minmax(0, 1fr))',
        'recipe-tablet': 'repeat(2, minmax(0, 1fr))',
        'recipe-desktop': 'repeat(4, minmax(0, 1fr))',
      },
      gap: {
        '6': '1.5rem', // 24px
      },
      maxWidth: {
        'recipe-card': '280px',
      },
    },
  },
  plugins: [],
}