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
        extend: {
            fontFamily: {
                'sans': ['"Montserrat"', '"Bebas Neue"', ...defaultTheme.fontFamily.sans],
                'display': ['"Bebas Neue"'],
              },
              colors: {
                'white': '#FAFAFA',
                'black': '#050505',
                'body': '#3d3d3d',
                'red': '#EC1C24',
              },
        },
    },

    plugins: [forms],
};
