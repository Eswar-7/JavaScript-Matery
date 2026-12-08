const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.on('line', (x) => {
  rl.on('line', (y) => {
    let chamber;
    if(x > 0 && y > 0){
      chamber = 1;
    }else if(x < 0 && y > 0 ){
      chamber =2;
    }else if(x < 0 && y < 0){
      chamber = 3;
    }else if(x > 0 && y < 0){
      chamber = 4;
    }
    console.log(chamber);
    rl.close();
  });
});