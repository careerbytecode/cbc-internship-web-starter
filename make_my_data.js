// Make YOUR practice data (CareerByteCode Full-stack Web internship).
// Every student has a set number (it is in your ByteClass classroom). Run this ONCE, from the top folder of your repo:
//     node make_my_data.js 7        (7 = your set number)
// It copies the products of your set into data/products.json, so your answers are your own.
// Set 1 = the products.json that is already in your repo. Then commit and push data/products.json.
const fs = require("fs");
const set = Number.parseInt(process.argv[2], 10);
const src = `data/sets/products-${String(set).padStart(2, "0")}.json`;
if (!Number.isInteger(set) || !fs.existsSync(src)) {
  console.log("Write your set number after the script name, for example: node make_my_data.js 7 (run it from the top folder of your repo)");
  process.exit(1);
}
fs.copyFileSync(src, "data/products.json");
console.log(`Set ${set}: data/products.json ready. Now commit and push it.`);
