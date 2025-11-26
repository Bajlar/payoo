document
  .getElementById("btn-login")
  .addEventListener("click", function (event) {
    event.preventDefault();

    const account = getInputInputAccountNumById("account-number");
    const pin = getInputValueById("pin-number");

    if (account.length === 11 && pin === 1234) {
      window.location.href = "./main.html";
    } else {
      alert(
        "Account and Pin does not match number must be 11 digit and pin 1234"
      );
    }
  });
