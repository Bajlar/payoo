document.getElementById("btn-cash-out").addEventListener("click", function () {
  const amount = getInputValueById("cash-out-amount");
  const pin = getInputValueById("cash-out-pin-number");
  const account = getInputInputAccountNumById("account-number");
  const balance = getInnerTextValueById("balance-amount");

  if (account.length === 11 && pin === 1234) {
    if (balance >= amount) {
      const restAmount = balance - amount;
      document.getElementById("balance-amount").innerText = restAmount;

      const transactionContainer = document.getElementById(
        "transaction-container"
      );
      const p = document.createElement("p");
      p.innerText = `
      ${amount} taka from Cash out ${account} number.
    `;
      transactionContainer.appendChild(p);
    } else {
      alert("Balance Input Amount Valuer kom");
    }
  } else {
    alert("Error! Account and pin number does not match..!!!.");
  }
});
