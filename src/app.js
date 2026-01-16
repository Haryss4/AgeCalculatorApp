import { getAgeDetails } from "./utils/dateHelper.js";

window.calculateAge = function () {
  const dobInput = document.getElementById("dob").value;
  if (!dobInput) {
    document.getElementById("result").innerText = "Please enter a valid date.";
    return;
  }

  const { years, months, days } = getAgeDetails(dobInput);

  document.getElementById("result").innerText =
    `You are ${years} years, ${months} months, and ${days} days old.`;
};
