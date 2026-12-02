const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
class Solution {
  solve(input) {
    const a = 1042;
    const b = 7;
    const quo = Math.floor(a / b);
    const rem = a % b;
    console.log(quo,rem);

  }
}
rl.on("line", (input) => {
  const solution = new Solution();
  solution.solve(input);
  rl.close();
});
