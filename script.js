const form = document.getElementById("bmi-form");
const weightInput = document.getElementById("weight");
const heightInput = document.getElementById("height");
const errorMessage = document.getElementById("error-message");
const resultPanel = document.getElementById("result-panel");
const bmiValue = document.getElementById("bmi-value");
const bmiCategory = document.getElementById("bmi-category");

function getBMICategory(bmi) {
  if (bmi < 18.5) return { label: "Underweight", className: "underweight" };
  if (bmi < 25) return { label: "Normal", className: "normal" };
  if (bmi < 30) return { label: "Overweight", className: "overweight" };
  return { label: "Obese", className: "obese" };
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const weight = Number(weightInput.value);
  const heightCm = Number(heightInput.value);

  if (weightInput.value.trim() === "" || heightInput.value.trim() === "") {
    showError("Please enter both your weight and height.");
    return;
  }

  if (!Number.isFinite(weight) || !Number.isFinite(heightCm) || weight <= 0 || heightCm <= 0) {
    showError("Weight and height must be valid numbers greater than zero.");
    return;
  }

  const heightM = heightCm / 100;
  const bmi = weight / (heightM * heightM);
  const category = getBMICategory(bmi);

  errorMessage.textContent = "";
  bmiValue.textContent = bmi.toFixed(1);
  bmiCategory.textContent = category.label;
  resultPanel.className = `result-panel ${category.className}`;
  resultPanel.hidden = false;
});

function showError(message) {
  errorMessage.textContent = message;
  resultPanel.hidden = true;
}

form.addEventListener("reset", () => {
  errorMessage.textContent = "";
  resultPanel.hidden = true;
  resultPanel.className = "result-panel";
});
