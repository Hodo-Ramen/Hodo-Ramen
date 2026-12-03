document.addEventListener("DOMContentLoaded", function () {
  var loggedIn = localStorage.getItem("loggedIn") === "true";
  var quantity = Number(localStorage.getItem("quantity")) || 1;
  var wholeEgg = localStorage.getItem("wholeEgg") === "true";
  var halfEgg = localStorage.getItem("halfEgg") === "true";
  var payment = localStorage.getItem("payment") || "GCash";

  var accountBtn = document.querySelector(".account-button");
  if (accountBtn) {
    accountBtn.textContent = loggedIn ? "My account ↗" : "Log in / Join the club ↗";
    accountBtn.setAttribute("href", loggedIn ? "account.html" : "customer.html");
  }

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

  document.addEventListener("click", function (event) {
    var button = event.target.closest("[data-action], [data-payment]");
    if (!button) return;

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

  var savedPayBtn = document.querySelector('[data-payment="' + payment + '"]');
  if (savedPayBtn) {
    var payBtns = document.querySelectorAll("[data-payment]");
    for (var i = 0; i < payBtns.length; i++) {
      payBtns[i].classList.toggle("selected", payBtns[i] === savedPayBtn);
    }
  }

  var loginForm = document.querySelector("[data-login-form]");
  if (loginForm) {
    loginForm.addEventListener("submit", function () {
      localStorage.setItem("loggedIn", "true");
    });
  }
  updateOrderInformation();
});
