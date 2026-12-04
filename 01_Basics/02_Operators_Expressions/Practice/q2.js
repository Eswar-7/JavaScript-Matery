const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question('', C => {

  readline.close();
  const celsius = parseFloat(C);
    const fahrenheit = (celsius * 9 / 5) + 32;
    console.log(fahrenheit.toFixed(6));

});