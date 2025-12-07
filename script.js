const dayInput = document.getElementById("day");
const monthInput = document.getElementById("month");
const yearInput = document.getElementById("year");
const calculateBtn = document.getElementById("calculateBtn");

const yearsDisplay = document.getElementById("years");
const monthsDisplay = document.getElementById("months");
const daysDisplay = document.getElementById("days");

calculateBtn.addEventListener("click", calculateAge);

// Allow Enter key to calculate
document.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    calculateAge();
  }
});

function calculateAge() {
  const day = parseInt(dayInput.value);
  const month = parseInt(monthInput.value);
  const year = parseInt(yearInput.value);

  // Validate inputs
  if (!day || !month || !year) {
    resetDisplay();
    return;
  }

  // Create birth date
  const birthDate = new Date(year, month - 1, day);
  const today = new Date();

  // Validate birth date
  if (birthDate > today) {
    resetDisplay();
    return;
  }

  // Calculate age
  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();

  // Adjust days
  if (days < 0) {
    months--;
    const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += prevMonth.getDate();
  }

  // Adjust months
  if (months < 0) {
    years--;
    months += 12;
  }

  // Display results
  yearsDisplay.textContent = years;
  monthsDisplay.textContent = months;
  daysDisplay.textContent = days;
}

function resetDisplay() {
  yearsDisplay.textContent = "--";
  monthsDisplay.textContent = "--";
  daysDisplay.textContent = "--";
}

// Auto-format input fields
dayInput.addEventListener("input", formatDay);
monthInput.addEventListener("input", formatMonth);
yearInput.addEventListener("input", formatYear);

function formatDay(e) {
  let value = e.target.value;
  if (value > 31) {
    e.target.value = 31;
  } else if (value < 1 && value !== "") {
    e.target.value = 1;
  }
}

function formatMonth(e) {
  let value = e.target.value;
  if (value > 12) {
    e.target.value = 12;
  } else if (value < 1 && value !== "") {
    e.target.value = 1;
  }
}

function formatYear(e) {
  // Only allow numeric characters
  let value = e.target.value;
  e.target.value = value.replace(/[^0-9]/g, "");
}
