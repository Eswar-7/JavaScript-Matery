const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
class Solution {
  solve(input) {
    const rating1 = 10.5;
    const rating2 = 12.5;
    const rating3 = 12.15;

    const avg = (rating1 + rating2 + rating3) / 3;
    const result = Math.floor(avg);
    console.log(result);
  }
}
rl.on("line", (input) => {
  const solution = new Solution();
  solution.solve(input);
  rl.close();
});
