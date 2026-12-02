document.addEventListener("DOMContentLoaded", function () {
  // 1. Load saved state from localStorage (or use defaults)
  var loggedIn = localStorage.getItem("loggedIn") === "true";
  var quantity = Number(localStorage.getItem("quantity")) || 1;
  var wholeEgg = localStorage.getItem("wholeEgg") === "true";
  var halfEgg = localStorage.getItem("halfEgg") === "true";
  var payment = localStorage.getItem("payment") || "GCash";

  // 2. Update header account button text & link
  var accountBtn = document.querySelector(".account-button");
  if (accountBtn) {
    accountBtn.textContent = loggedIn ? "My account ↗" : "Log in / Join the club ↗";
    accountBtn.setAttribute("href", loggedIn ? "account.html" : "customer.html");
  }

  // 3. Calculate and display order totals across pages
  function updateOrderInformation() {
    var bowlPrice = 188;
    if (wholeEgg) bowlPrice += 15;
    if (halfEgg) bowlPrice += 8;

    var foodTotal = bowlPrice * quantity;
    var orderTotal = foodTotal + 60;

    setText('[data-bind="quantity"]', quantity);
    setText('[data-bind="food-total"]', "₱" + foodTotal);
    setText('[data-bind="order-total"]', "₱" + orderTotal);
    setText('[data-bind="payment"]', payment);
    setText('[data-bind="add-total"]', "Add to order · ₱" + foodTotal);
  }

  function setText(selector, value) {
    var elements = document.querySelectorAll(selector);
    for (var i = 0; i < elements.length; i++) {
      elements[i].textContent = value;
    }
  }

  // 4. Product page: Egg checkboxes & quantity stepper
  var wholeEggInput = document.querySelector("#whole-egg");
  var halfEggInput = document.querySelector("#half-egg");

  if (wholeEggInput) {
    wholeEggInput.checked = wholeEgg;
    wholeEggInput.addEventListener("change", function () {
      wholeEgg = wholeEggInput.checked;
      localStorage.setItem("wholeEgg", wholeEgg);
      updateOrderInformation();
    });
  }

  if (halfEggInput) {
    halfEggInput.checked = halfEgg;
    halfEggInput.addEventListener("change", function () {
      halfEgg = halfEggInput.checked;
      localStorage.setItem("halfEgg", halfEgg);
      updateOrderInformation();
    });
  }

  // 5. Handle button clicks (quantity, payment, category scroll, demo alerts)
  document.addEventListener("click", function (event) {
    var button = event.target.closest("[data-action], [data-payment]");
    if (!button) return;

    // Payment selection on delivery.html
    if (button.dataset.payment) {
      payment = button.dataset.payment;
      localStorage.setItem("payment", payment);

      var allPayBtns = document.querySelectorAll("[data-payment]");
      for (var i = 0; i < allPayBtns.length; i++) {
        allPayBtns[i].classList.toggle("selected", allPayBtns[i] === button);
      }
      updateOrderInformation();
      return;
    }

    // Other actions
    var action = button.dataset.action;

    if (action === "increase") {
      quantity += 1;
      localStorage.setItem("quantity", quantity);
      updateOrderInformation();
    } else if (action === "decrease") {
      quantity = Math.max(1, quantity - 1);
      localStorage.setItem("quantity", quantity);
      updateOrderInformation();
    } else if (action === "full-menu") {
      var fullMenu = document.querySelector("#full-menu");
      if (fullMenu) fullMenu.scrollIntoView({ behavior: "smooth" });
    } else if (action === "sign-out") {
      localStorage.setItem("loggedIn", "false");
    } else if (action === "forgot") {
      alert("Password reset instructions would be sent by email.");
    } else if (action === "register") {
      alert("Demo registration is ready to use.");
    }
  });

  // Highlight saved payment button on delivery page load
  var savedPayBtn = document.querySelector('[data-payment="' + payment + '"]');
  if (savedPayBtn) {
    var payBtns = document.querySelectorAll("[data-payment]");
    for (var i = 0; i < payBtns.length; i++) {
      payBtns[i].classList.toggle("selected", payBtns[i] === savedPayBtn);
    }
  }

  // 6. Save login state when login form submits
  var loginForm = document.querySelector("[data-login-form]");
  if (loginForm) {
    loginForm.addEventListener("submit", function () {
      localStorage.setItem("loggedIn", "true");
    });
  }

  // Run once on load
  updateOrderInformation();
});