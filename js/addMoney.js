document.getElementById("add-money").addEventListener("click", function () {
  const amount = getInputValueById("amount");
  const pin = getInputValueById("pin-number");
  const account = getInputInputAccountNumById("account-number");
  const balance = getInnerTextValueById("balance-amount");
  const pickValue = getInputInputAccountNumById("select-value");

  if (account.length === 11 && pin === 1234) {
    const sum = balance + amount;
    document.getElementById("balance-amount").innerText = sum;

    const transactionContainer = document.getElementById(
      "transaction-container"
    );
    const p = document.createElement("p");
    p.innerText = `
      ${pickValue} ${amount} taka from added ${account} number.
    `;
    transactionContainer.appendChild(p);
  } else {
    alert("Error! Account and pin number does not match..!!!.");
  }
});
