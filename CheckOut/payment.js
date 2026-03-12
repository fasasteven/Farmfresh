"use strict";

  const cartTotal = Number(localStorage.getItem("cartTotal")) || 0;
  const deliveryFee = 5000;
  const totalAmount = cartTotal + deliveryFee;

  document.getElementById("subtotal").textContent = `₦${cartTotal.toLocaleString()}`;
  document.getElementById("total").textContent = `₦${totalAmount.toLocaleString()}`;

  document.getElementById("paymentForm").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!cartTotal) {
      alert("Cart is empty!");
      return;
    }

    alert(`
      ✅ PAYMENT SUCCESSFUL (DUMMY)

      Amount Paid: ₦${totalAmount.toLocaleString()}
      Transaction ID: TXN-${Date.now()}
    `);
    window.location.href = "./success.html";
    localStorage.removeItem("cart");

  });