document
  .getElementById("add-money-toggle")
  .addEventListener("click", function () {
    handleToggle("add-money-section", "block");
    handleToggle("cash-out-section", "none");
    handleToggle("transaction", "none");
  });

document
  .getElementById("cash-out-toggle")
  .addEventListener("click", function () {
    handleToggle("cash-out-section", "block");
    handleToggle("add-money-section", "none");
    handleToggle("transaction", "none");
  });

document
  .getElementById("transaction-toggle")
  .addEventListener("click", function () {
    handleToggle("transaction", "block");
    handleToggle("add-money-section", "none");
    handleToggle("cash-out-section", "none");
  });
