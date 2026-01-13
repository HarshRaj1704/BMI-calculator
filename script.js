const btn = document.getElementById("btn");

btn.addEventListener("click", () => {
  const height = document.getElementById("height").value;
  const weight = document.getElementById("weight").value;
  const result = document.getElementById("result");

  if (height === "" || weight === "") {
    result.textContent = "Please enter all values";
    return;
  }

  const bmi = (weight / ((height / 100) ** 2)).toFixed(2);

  result.textContent = `Your BMI is ${bmi}`;
});
