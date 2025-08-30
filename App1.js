const Base_url = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";
const dropdown = document.querySelectorAll(".dropdown select");
const button = document.querySelector("form button");
const FromCurr = document.querySelector(".from select");
const ToCurr = document.querySelector(".to select");

// Ensure countryList exists here

for (let select of dropdown) {
  for (let currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;
    if (select.name === "from" && currCode === "USD") newOption.selected = true;
    else if (select.name === "to" && currCode === "INR") newOption.selected = true;
    select.append(newOption);
  }
  select.addEventListener("change", evt => updateFlag(evt.target));
}

function updateFlag(el) {
  const countryCode = countryList[el.value];
  el.parentElement.querySelector("img").src =
    `https://flagsapi.com/${countryCode}/flat/64.png`;
}

 

button.addEventListener("click", async evt => {
  evt.preventDefault();
  let amtInput = document.querySelector(".amount input");
  let amval = parseFloat(amtInput.value);
  if (!amval || amval <= 0) { amval = 1; amtInput.value = "1"; }

  const from = FromCurr.value.toLowerCase();
  const to = ToCurr.value.toLowerCase();
  
  const url = `${Base_url}/${from}.json`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const rate = data[from][to];
    if (rate === undefined) throw new Error(`No rate for ${to}`);
    const converted = (amval * rate).toFixed(2);
    document.querySelector(".msg").innerText =
      `${amval} ${FromCurr.value} = ${converted} ${ToCurr.value}`;
  } catch (err) {
    console.error("Fetch error:", err);
    document.querySelector(".result").innerText = "Conversion failed. Try again.";
  }

}



  
  


  );

