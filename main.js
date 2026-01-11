const numbers = [10, 20, 7, -50, 100, 65];
for (let i = numbers.length - 1; i >= 0; i--) {
  if (numbers[i] < 0) {
    numbers.splice(i, 1); // Удалить 1 элемент с индекса i
  }
}
console.log(numbers);