console.log("Hello from JavaScript!");

function calculateHours(hoursPerWeek, totalWeeks) {
    const total = Number(hoursPerWeek) * Number(totalWeeks);
    return total;
}

function makeMessage(userName, hoursPerWeek, totalWeeks) {
    const total = calculateHours(hoursPerWeek, totalWeeks);
    return `${userName} will study ${total} hours in ${totalWeeks} weeks.`;
}


const calculationButton = document.querySelector("#calcBtn");
const resetButton = document.querySelector("#resetBtn");
const result = document.querySelector("#result");

console.log(calculationButton);
console.log(resetButton);
console.log(result);

const nameInput = document.querySelector("#nameInput");
const hoursInput = document.querySelector("#hoursInput");
const weeksInput = document.querySelector("#weeksInput");

calculationButton.addEventListener("click", function () {

    const userName = nameInput.value;
    const hours = Number(hoursInput.value);
    const weeks = Number(weeksInput.value);

    if (userName === "") {
        result.textContent = "Please enter your name.";
        return;
    }

    if (hours <= 0) {
        result.textContent = "Please enter hours greater than 0.";
        return;
    }
    if (weeks <= 0) {
        result.textContent = "Please enter weeks greater than 0.";
        return;
    }

    console.log(userName, hours, weeks);

    result.textContent = makeMessage(userName, hours, weeks);
});

resetButton.addEventListener("click", function () {
    result.textContent = "Click the button to see your total.";
    nameInput.value = "";
    hoursInput.value = "";
    weeksInput.value = "";
});


const skills = ["HTML", "CSS", "JavaScript"];


skills.push("React");


const reasons = ["Learn MERN", "To get an IJP", "Have a better career growth"];

reasons.push("Leave HRBP role");

const skillsList = document.querySelector("#skillsList");

const reasonsList = document.querySelector("#reasonsList");



function renderList(items, listElement) {
    for (const item of items) {
        const li = document.createElement("li");
        li.textContent = item;
        listElement.appendChild(li);
    }
}

renderList(skills, skillsList);
renderList(reasons, reasonsList);