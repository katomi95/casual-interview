'use strict';
// Bundle the static files for offline play without fetching a single resource.
const fs = require('node:fs');
const path = require('node:path');
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8');
const logo = 'data:image/svg+xml;base64,' + Buffer.from(read('logo.svg')).toString('base64');
const html = read('index.html')
  .replace('<link rel="stylesheet" href="./style.css">', () => '<style>\n' + read('style.css') + '\n</style>')
  .replace(/<script src="\.\/([a-z]+\.js)"><\/script>/g, (_, file) =>
    '<script>\n' + read(file).replaceAll('./logo.svg', logo) + '\n</script>');
const target = path.resolve(process.argv[2] || 'カジュアル圧迫面接.html');
fs.writeFileSync(target, html);
console.log(target);
