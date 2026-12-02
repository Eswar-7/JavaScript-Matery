const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
class Solution {
  solve(input) {
    let a = 10.45;
    a = 20.55;
    console.log(a);

    // write your code here
  }
}
rl.on("line", (input) => {
  const solution = new Solution();
  solution.solve(input);
  rl.close();
});
