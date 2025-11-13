const BASE_URL = "https://api.frankfurter.app/latest";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

// Populate dropdowns dynamically
for (let select of dropdowns) {
  for (let currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;

    if (select.name === "from" && currCode === "USD") {
      newOption.selected = "selected";
    } else if (select.name === "to" && currCode === "INR") {
      newOption.selected = "selected";
    }

    select.append(newOption);
  }

  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}

// Function to update exchange rate
const updateExchangeRate = async () => {
  let amount = document.querySelector(".amount input");
  let amtVal = amount.value;

  if (amtVal === "" || amtVal < 1) {
    amtVal = 1;
    amount.value = "1";
  }

  // Frankfurter only supports conversions between supported currencies
  const from = fromCurr.value;
  const to = toCurr.value;

  // Avoid same currency conversion
  if (from === to) {
    msg.innerText = `${amtVal} ${from} = ${amtVal} ${to}`;
    return;
  }

  const URL = `${BASE_URL}?amount=${amtVal}&from=${from}&to=${to}`;

  try {
    let response = await fetch(URL);
    if (!response.ok) throw new Error("Failed to fetch");
    let data = await response.json();
    let rate = data.rates[to];
    msg.innerText = `${amtVal} ${from} = ${rate.toFixed(2)} ${to}`;
  } catch (error) {
    msg.innerText = "Could not fetch exchange rates ";
    console.error(error);
  }
};

// Function to update flag
const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};

// Handle button click
btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  updateExchangeRate();
});

// Default call on load
window.addEventListener("load", () => {
  updateExchangeRate();
});
