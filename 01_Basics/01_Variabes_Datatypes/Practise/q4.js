const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
class Solution {
  solve(input) {
    let num = 3;
    for(let i = 1; i <= 10; i++){
      console.log(num + " x " + i + " = " + (num * i));
    }
    // write your code here
  }
}
rl.on("line", (input) => {
  const solution = new Solution();
  solution.solve(input);
  rl.close();
});
