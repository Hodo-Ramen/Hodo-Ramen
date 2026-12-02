"use strict";

document.addEventListener("DOMContentLoaded", function () {
  const state = {
    currentPage: "home",
    loggedIn: false,
    quantity: 1,
    wholeEgg: false,
    halfEgg: false,
    payment: "GCash",
  };

  const pageSections = Array.from(document.querySelectorAll("[data-page]"));
  const headerNavigationButtons = Array.from(
    document.querySelectorAll(".site-header nav [data-go]"),
  );
  const headerAccountButton = document.querySelector(".account-button");
  const wholeEggInput = document.querySelector("#whole-egg");
  const halfEggInput = document.querySelector("#half-egg");

  function calculateFoodTotal() {
    let priceForOneBowl = 188;

    if (state.wholeEgg) {
      priceForOneBowl += 15;
    }

    if (state.halfEgg) {
      priceForOneBowl += 8;
    }

    return priceForOneBowl * state.quantity;
  }

  function updateText(selector, value) {
    const elements = document.querySelectorAll(selector);

    elements.forEach(function (element) {
      element.textContent = value;
    });
  }

  function updateOrderInformation() {
    const foodTotal = calculateFoodTotal();
    const orderTotal = foodTotal + 60;

    updateText('[data-bind="quantity"]', String(state.quantity));
    updateText('[data-bind="food-total"]', `₱${foodTotal}`);
    updateText('[data-bind="order-total"]', `₱${orderTotal}`);
    updateText('[data-bind="payment"]', state.payment);

    const addToOrderButton = document.querySelector('[data-bind="add-total"]');

    if (addToOrderButton) {
      addToOrderButton.textContent = `Add to order · ₱${foodTotal}`;
    }
  }

  function updateHeader() {
    const activePage = state.currentPage === "product" ? "menu" : state.currentPage;

    headerNavigationButtons.forEach(function (button) {
      const isActive = button.dataset.go === activePage;
      button.classList.toggle("active", isActive);
    });

    if (headerAccountButton) {
      headerAccountButton.textContent = state.loggedIn
        ? "My account ↗"
        : "Log in / Join the club ↗";
    }
  }

  function showPage(pageName, shouldScroll) {
    const requestedPage = document.querySelector(`[data-page="${pageName}"]`);

    if (!requestedPage) {
      return;
    }

    state.currentPage = pageName;

    pageSections.forEach(function (section) {
      section.hidden = section !== requestedPage;
    });

    updateHeader();
    updateOrderInformation();

    if (shouldScroll !== false) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }

  function selectPayment(paymentButton) {
    const paymentName = paymentButton.dataset.payment;

    if (!paymentName) {
      return;
    }

    state.payment = paymentName;

    document.querySelectorAll("[data-payment]").forEach(function (button) {
      button.classList.toggle("selected", button === paymentButton);
    });

    updateOrderInformation();
  }

  function handleAction(actionName) {
    switch (actionName) {
      case "account":
        showPage(state.loggedIn ? "account" : "customer");
        break;

      case "sign-out":
        state.loggedIn = false;
        showPage("customer");
        break;

      case "increase":
        state.quantity += 1;
        updateOrderInformation();
        break;

      case "decrease":
        state.quantity = Math.max(1, state.quantity - 1);
        updateOrderInformation();
        break;

      case "full-menu": {
        const fullMenu = document.querySelector("#full-menu");

        if (fullMenu) {
          fullMenu.scrollIntoView({
            behavior: "smooth",
          });
        }
        break;
      }

      case "forgot":
        window.alert("Password reset instructions would be sent by email.");
        break;

      case "register":
        window.alert("Demo registration is ready to use.");
        break;
    }
  }

  document.addEventListener("click", function (event) {
    if (!(event.target instanceof Element)) {
      return;
    }

    const control = event.target.closest("button, a");

    if (!control) {
      return;
    }

    if (control.dataset.go) {
      event.preventDefault();
      showPage(control.dataset.go);
      return;
    }

    if (control.dataset.payment) {
      selectPayment(control);
      return;
    }

    if (control.dataset.action) {
      handleAction(control.dataset.action);
    }
  });

  document.addEventListener("change", function (event) {
    const changedInput = event.target;

    if (!(changedInput instanceof HTMLInputElement)) {
      return;
    }

    if (changedInput === wholeEggInput) {
      state.wholeEgg = changedInput.checked;
    }

    if (changedInput === halfEggInput) {
      state.halfEgg = changedInput.checked;
    }

    updateOrderInformation();
  });

  document.addEventListener("submit", function (event) {
    const submittedForm = event.target;

    if (!(submittedForm instanceof HTMLFormElement)) {
      return;
    }

    event.preventDefault();

    if (submittedForm.matches("[data-login-form]")) {
      state.loggedIn = true;
      showPage("account");
      return;
    }

    if (submittedForm.id === "delivery-form") {
      showPage("confirmation");
    }
  });

  showPage("home", false);
});
