document.addEventListener("DOMContentLoaded", function() {
  const product = JSON.parse(localStorage.getItem("selectedProduct"));

  if (!product) {
    alert("Product not found. Redirecting to products page.");
    window.location.href = "./product.html";
    return;
  }

  document.getElementById("name").textContent = product.name;
  document.getElementById("price").textContent = "₦" + product.price.toLocaleString();
  document.getElementById("desc").textContent = product.description;

  // Create detailed product information
  const detailsHTML = `
    <h4>📋 Product Details</h4>
    <p>${product.description}</p>
    <h4>✨ Benefits</h4>
    <p>✓ Fresh and high quality produce</p>
    <p>✓ Sourced directly from farms</p>
    <p>✓ Perfect for healthy cooking</p>
    <h4>📦 Packaging</h4>
    <p>Carefully packaged for freshness and safe delivery to your doorstep</p>
  `;
  document.getElementById("details").innerHTML = detailsHTML;
  
  document.getElementById("mainImg").src = product.image;

  // Apply button style based on product buttonType
  const cartBtn = document.getElementById("cartBtn");
  if (product.buttonType === "solid") {
    cartBtn.className = "btn-solid";
  } else {
    cartBtn.className = "btn-outline";
  }

  // simple thumbnails (same image for demo)
  document.getElementById("thumb1").src = product.image;
  document.getElementById("thumb2").src = product.image;

  window.addToCart = function() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    
    const existing = cart.find(item => item.id === product.id);
    
    if (existing) {
      existing.quantity++;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart!");
    window.location.href = "../cart/cart.html";
  }
});