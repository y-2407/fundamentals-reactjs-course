const animals = ['dog', 'cat', 'dog', 'bird', 'cat', 'dog'];

// Count how many times each animal appears
const count = animals.reduce((acc, animal) => {
  acc[animal] = (acc[animal] || 0) + 1;
  return acc;
}, {});

console.log(count);

document.getElementById("output").textContent = `dog: ${count.dog}\ncat: ${count.cat}\nbird: ${count.bird}`;
