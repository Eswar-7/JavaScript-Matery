const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.on('line', (radius) => {
  const r =Number(radius);
  const pi = 3;

  const area = pi * r * r;
  const perimeter = 2 * pi * r;

  console.log(area);
  console.log(perimeter);

rl.close();
 
});