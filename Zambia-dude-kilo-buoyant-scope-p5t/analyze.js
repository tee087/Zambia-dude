const fs = require('fs');
const js = fs.readFileSync('C:/Users/Sitienee/OneDrive/Desktop/zam dude/Zambia-dude-kilo-buoyant-scope-p5t/assets/index-D03UC0_1.js', 'utf8');
const classes = js.match(/className="[^"]+"/g);
console.log('Found', classes ? classes.length : 0, 'className patterns');
if (classes) {
  const unique = [...new Set(classes.map(c => c.replace(/className=/, '').replace(/"/, ''))).filter(c => c.length > 1)].slice(0, 30);
  console.log('Sample classes:', unique.join(', '));
}