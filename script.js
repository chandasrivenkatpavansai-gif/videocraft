const form = document.getElementById("videoForm");

const submitButton =
  document.getElementById("submitButton");

const buttonText =
  document.getElementById("buttonText");

const description =
  document.getElementById("description");

const charCount =
  document.getElementById("charCount");

const reference =
  document.getElementById("reference");

const fileName =
  document.getElementById("fileName");


// CHARACTER COUNTER

description.addEventListener("input", function () {

  charCount.textContent =
    description.value.length;

});


// FILE NAME

reference.addEventListener("change", function () {

  if (reference.files.length > 0) {

    fileName.textContent =
      "📎 " + reference.files[0].name;

  } else {

    fileName.textContent =
      "No file selected";

  }

});


// FORM SUBMISSION

form.addEventListener("submit", function () {

  buttonText.textContent =
    "⏳ SENDING REQUEST...";

  submitButton.disabled = true;

});


// EMAIL VALIDATION

form.addEventListener("submit", function(event) {

  const email =
    document.getElementById("email").value.trim();

  const gmailPattern =
    /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

  if (!gmailPattern.test(email)) {

    event.preventDefault();

    alert(
      "Please enter a valid Gmail address ending with @gmail.com."
    );

    buttonText.textContent =
      "🚀 SEND VIDEO REQUEST";

    submitButton.disabled = false;

  }

});