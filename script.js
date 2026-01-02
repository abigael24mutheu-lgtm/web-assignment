let cart = 0;

function addToCart() {
  cart++;
  document.getElementById("cartCount").textContent = cart;
}

function validateForm() {
  const email = document.getElementById("email").value;
  if (!email.includes("@")) {
    alert("Please enter a valid email.");
    return false;
  }
  alert("Message sent!");
  return true;
}

document.getElementById('theme-toggle').addEventListener('click', function () {
  document.body.classList.toggle('dark-theme');
});

window.onload = function () {
  const greetingElement = document.getElementById("greeting");
  const hour = new Date().getHours();
  let greeting = "";

  if (hour < 12) {
    greeting = "Good morning!";
  } else if (hour < 18) {
    greeting = "Good afternoon!";
  } else {
    greeting = "Good evening!";
  }

  greetingElement.innerText = greeting;
};
