// Get input Account number
function getInputInputAccountNumById(id) {
  const accountNumber = document.getElementById(id);
  const number = accountNumber.value;
  return number;
}

// Get the Input field value
function getInputValueById(id) {
  const valueField = document.getElementById(id);
  const valueStr = valueField.value;
  const value = parseFloat(valueStr);
  return value;
}

// Get Inner text value
function getInnerTextValueById(id) {
  const balanceAmount = document.getElementById(id);
  const balanceStr = balanceAmount.innerText;
  const balance = parseFloat(balanceStr);
  return balance;
}

// Toggle function
function handleToggle(id, status) {
  document.getElementById(id).style.display = status;
}
