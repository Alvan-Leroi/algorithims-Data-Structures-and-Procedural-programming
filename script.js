let life = "i born to this planet";
//problem 1:
let set1 = [3, 1, 7, 9];
let set2 = [2, 4, 1, 9, 3];

let sum = 0;

for (let i = 0; i < set1.length; i++) {
  let found = false;

  for (let j = 0; j < set2.length; j++) {
    if (set1[i] === set2[j]) {
      found = true;
    }
  }

  if (found === false) {
    sum = sum + set1[i];
  }
}

for (let i = 0; i < set2.length; i++) {
  let found = false;

  for (let j = 0; j < set1.length; j++) {
    if (set2[i] === set1[j]) {
      found = true;
    }
  }

  if (found === false) {
    sum = sum + set2[i];
  }
}

console.log("Problem 1: Sum of distinct elements =", sum);
//problem 2:
let ps = 0; // ps will store the dot product result

function dotProductProcedure(v1, v2) {
  ps = 0;

  for (let i = 0; i < v1.length; i++) {
    ps = ps + v1[i] * v2[i];
  }
}

// Example vectors
let vector1 = [1, 2, 3];
let vector2 = [4, -2, 0];

// Call the procedure
dotProductProcedure(vector1, vector2);

console.log("Problem 2A: Dot product using procedure =", ps);

if (ps === 0) {
  console.log("Problem 2A: The vectors are orthogonal");
} else {
  console.log("Problem 2A: The vectors are not orthogonal");
}
//Problem 2B
function dotProductFunction(v1, v2) {
  let answer = 0;

  for (let i = 0; i < v1.length; i++) {
    answer = answer + v1[i] * v2[i];
  }

  return answer;
}


let vector3 = [1, 0];
let vector4 = [0, 5];

// Store the returned answer in a variable
let result = dotProductFunction(vector3, vector4);

console.log("Problem 2B: Dot product using function =", result);

if (result === 0) {
  console.log("Problem 2B: The vectors are orthogonal");
} else {
  console.log("Problem 2B: The vectors are not orthogonal");
}
//Problem 2c
let vectorPairs = [
  {
    v1: [1, 2, 3],
    v2: [4, -2, 0],
  },
  {
    v1: [2, 3],
    v2: [1, 5],
  },
  {
    v1: [1, 0],
    v2: [0, 5],
  },
];

for (let i = 0; i < vectorPairs.length; i++) {
  let v1 = vectorPairs[i].v1;
  let v2 = vectorPairs[i].v2;

  let dotProduct = dotProductFunction(v1, v2);

  console.log("Pair", i + 1);
  console.log("Dot product =", dotProduct);

  if (dotProduct === 0) {
    console.log("The vectors are orthogonal");
  } else {
    console.log("The vectors are not orthogonal");
  }

  console.log("--------------------");
}
