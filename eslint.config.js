const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
    { ignores: ['coverage/**', 'node_modules/**', 'test/fixtures/**'] },
    js.configs.recommended,
    {
        files: ['**/*.js'],
        languageOptions: {
            ecmaVersion: 2022,
            globals: {
                ...globals.browser,
                ...globals.node,
                ...globals.mocha,
                angular: 'readonly'
            }
        },
        rules: {
            indent: ['error', 4],
            'linebreak-style': ['error', 'unix'],
            quotes: ['error', 'single'],
            semi: ['error', 'always']
        }
    }
];
