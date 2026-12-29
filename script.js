console.log("Hello from JavaScript!");

const name = "Uttam";
// const hoursPerWeek = 10;
// const totalWeeks = 28; 

// const totalHours = hoursPerWeek * totalWeeks;
// console.log(totalHours);

// const message = `Hi ${name}, you'll study for ${totalHours} hours!`;
// console.log(message);


 function calculateHours(hoursPerWeek, totalWeeks) {
const total = hoursPerWeek * totalWeeks;
return total;
}

function makeMessage(userName, hoursPerWeek, totalWeeks) {
const total = calculateHours(hoursPerWeek, totalWeeks);
  return `${userName} will study ${total} hours in ${totalWeeks} weeks.`;
}



//console.log(calculateHours(10, 28));   // 280
//console.log(calculateHours(4, 44));    // 176
//console.log(calculateHours(15, 20));   // 300

console.log(makeMessage("Uttam", 12, 28));
console.log(makeMessage("Priya", 10, 15));

const calculationButton = document.querySelector("#calcBtn");
const resetButton = document.querySelector("#resetBtn");
const result = document.querySelector("#result");

console.log(calculationButton);
console.log(resetButton);
console.log(result);

calculationButton.addEventListener("click", function () {
    console.log("Button clicked!");
    result.textContent = makeMessage("Uttam", 10, 28);
});

resetButton.addEventListener("click", function () {
  result.textContent = "Click the button to see your total.";
});