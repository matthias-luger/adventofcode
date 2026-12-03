const fs = require("fs");

const line = "roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv";

fs.readFile("./input.txt", "utf8", (err, data) => {
  if (err) {
    console.error(err);
    return;
  }
  let program = data;

  let currentIndex = 0;
  let steps = 0;
  for (const letter of program) {
    let i = findNextIndexOfLetter(line, letter, currentIndex);
    steps += i - currentIndex;
    currentIndex = i % 6;
  }

  console.log(steps)
});

function findNextIndexOfLetter(string, letter, currentIndex) {
  return string.substring(currentIndex+1).indexOf(letter) + currentIndex+1;
}