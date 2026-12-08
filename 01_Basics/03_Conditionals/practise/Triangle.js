const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.on('line', (sides) => {
      
      let [a,b,c] = sides.split(' ');
      a = parseInt(a);
      b = parseInt(b);
      c = parseInt(c);
       let largest = Math.max(a, b, c);

    let left = 2 * largest * largest;
    let right = a*a + b*b + c*c;

    if (left < right) {
        console.log(1);
    }
    else if (left === right) {
        console.log(2);
    }
    else {
        console.log(3);
    }

      rl.close();
    });