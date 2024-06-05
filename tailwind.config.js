import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.vue',
    ],

    theme: {
        fontSize: {
            'xs': '12px',
            'sm': '16px',
            'base': '20px',
            'lg': '36px',
            'xl': '92px',
            '2xl': '125px'
        },
        extend: {
            fontFamily: {
                'sans': ['"Montserrat"', ...defaultTheme.fontFamily.sans],
                'display': ['"Bebas Neue"'],
              },
              colors: {
                'dark': '#242424',
                'light': '#F5F5F7',
                'primary': '#970006',
                'gold': '#AF865E',
                'silver': '#C9C9C9',
              },
        },
    },

    plugins: [forms],
};
