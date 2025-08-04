// script.js

document.getElementById("customerForm").addEventListener("submit", function (e) {
  e.preventDefault();

  // Get values
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const contact = document.getElementById("contact").value.trim();
  const accountType = document.getElementById("accountType").value;

  // Error elements
  const nameErr = document.getElementById("nameError");
  const emailErr = document.getElementById("emailError");
  const contactErr = document.getElementById("contactError");
  const accountErr = document.getElementById("accountError");

  // Reset errors
  nameErr.textContent = "";
  emailErr.textContent = "";
  contactErr.textContent = "";
  accountErr.textContent = "";

  let isValid = true;

  // Name validation: alphabets only
  if (!/^[a-zA-Z ]+$/.test(name)) {
    nameErr.textContent = "Please enter only alphabets.";
    isValid = false;
  }

  // Email validation
  if (!/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) {
    emailErr.textContent = "Please enter a valid email.";
    isValid = false;
  }

  // Contact validation: only 10 digits, starts with 7-9
  if (!/^[7-9][0-9]{9}$/.test(contact)) {
    contactErr.textContent = "Contact must be 10 digits and start with 7/8/9.";
    isValid = false;
  }

  // Account type validation
  if (accountType === "") {
    accountErr.textContent = "Please select an account type.";
    isValid = false;
  }

  // If all valid, add row to table
  if (isValid) {
    const tableBody = document.getElementById("customerTableBody");
    const newRow = document.createElement("tr");
    newRow.innerHTML = `
      <td>${name}</td>
      <td>${email}</td>
      <td>${contact}</td>
      <td>${accountType}</td>
    `;
    tableBody.appendChild(newRow);

    // Reset form
    document.getElementById("customerForm").reset();
  }
});
