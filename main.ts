const input = process.env.MAKEFUN_INPUT_DIR, output = process.env.MAKEFUN_OUTPUT_DIR, file = require('fs').readdirSync(input)[0], text = require('fs').readFileSync(input + '/' + file, 'utf8');
require('fs').writeFileSync(output + '/' + file.slice(0, -2) + 'out', text && (text.replace(/\n$/, '').split('\n').map((line) => Array.from(line).reverse().join('')).join('\n') + '\n'));
