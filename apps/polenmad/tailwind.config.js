const { createGlobPatternsForDependencies } = require('@nx/angular/tailwind');
const { join } = require('path');

module.exports = {
  content: [
    join(__dirname, 'src/**/!(*.stories|*.spec).{ts,html}'),
    ...createGlobPatternsForDependencies(__dirname),
  ],
  theme: {
    extend: {
      colors: {
        espuma: '#F3F8F5',
        hoja: '#D8EDE3',
        tinta: '#1C2B24',
        menta: '#3D9B7A',
        polen: '#E8C547',
        petalo: '#FFFFFF',
        'sev-low': '#A8D5C4',
        'sev-medium': '#7EB8E8',
        'sev-high': '#E8C547',
        'sev-very-high': '#E89B9B',
      },
      fontFamily: {
        display: ['Nunito', 'system-ui', 'sans-serif'],
        sans: ['Nunito', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.25rem',
      },
    },
  },
  plugins: [],
};
