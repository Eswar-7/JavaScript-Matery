const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});
readline.question('', n => {
        let [a,b] = n.split(' ');
    a = Number(a);
    b = Number(b);
    const lhs = (a + b) ** 3;
    const rhs = a ** 3 + b ** 3 + 3 * a * a * b + 3 * a * b * b;
    console.log(lhs);
    console.log(rhs);
    if(lhs == rhs){
      console.log('VERIFIED');
    }else{
      console.log('NOT VERIFIED');
    }
    //Write your code here
    readline.close();
  });