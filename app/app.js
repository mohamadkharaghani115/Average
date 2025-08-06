function finalAverage(math, historyi, physics, geography, biology) {
  let average = ( Number(math) + Number(historyi) + Number(physics) + Number(geography) + Number(biology) ) / 5;
  console.log("your final average: " + average);
  return average;
}

let math = prompt("Enter the math lesson");
let historyi = prompt("Enter the history lesson");
let physics = prompt("Enter the physics lesson");
let geography = prompt("Enter the geography lesson");
let biology = prompt("Enter the biology lesson");

finalAverage(math, historyi, physics, geography, biology);