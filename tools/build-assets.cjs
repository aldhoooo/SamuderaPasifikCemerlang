
const fs = require('node:fs');
const path = require('node:path');
const CleanCSS = require('clean-css');
const { minify } = require('terser');
const root = path.join(__dirname, '..');

async function build() {
  for (const name of ['home', 'style']) {
    const source = fs.readFileSync(path.join(root, 'assets/css', name + '.css'), 'utf8');
    const result = new CleanCSS({ level: 1, rebase: false }).minify(source);
    if (result.errors.length) throw new Error(result.errors.join('\n'));
    fs.writeFileSync(path.join(root, 'assets/css', name + '.min.css'), result.styles);
  }
  const source = fs.readFileSync(path.join(root, 'assets/js/home.js'), 'utf8');
  const result = await minify(source);
  fs.writeFileSync(path.join(root, 'assets/js/home.min.js'), result.code);
  console.log('CSS dan JavaScript minified berhasil diperbarui.');
}

build().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
