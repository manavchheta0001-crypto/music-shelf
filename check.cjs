const fs = require('node:fs');
const {execFileSync} = require('node:child_process');
for (const p of ['www/index.html','www/css/style.css','www/js/app.js','www/assets/cd-silver.jpg']) {
 if (!fs.existsSync(p) || !fs.statSync(p).size) throw Error('Missing or empty: '+p);
 console.log('OK '+p);
}
execFileSync(process.execPath,['--check','www/js/app.js'],{stdio:'inherit'});
const html=fs.readFileSync('www/index.html','utf8');
for (const p of ['css/style.css','js/app.js']) if (!html.includes(p)) throw Error('Missing HTML reference: '+p);
console.log('Source validation passed');
