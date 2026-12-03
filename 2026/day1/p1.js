const fs = require("fs");

fs.readFile("./input.txt", "utf8", (err, data) => {
  if (err) {
    console.error(err);
    return;
  }

  let lines = data.split("\r\n");

  const map = {};
  for (let i = 0; i < lines.length; i++) {
    const number = +lines[i];
    if (!map[number]) {
      map[number] = 0;
    }
    map[number]++;
  }

  let entryList = Object.entries(map);

  entryList.sort((entryA, entryB) => entryB[1] - entryA[1]);

  console.log(entryList[0][0] * entryList[1][0] * entryList[2][0]);
});