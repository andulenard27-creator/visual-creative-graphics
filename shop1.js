// Cart functionality
let cart = [];
let total = 0;

document.querySelectorAll(".add-cart").forEach(button => {
  button.addEventListener("click", () => {
    const item = button.parentElement;
    const name = item.querySelector("h3").textContent;
    const price = parseFloat(item.querySelector("p").textContent.replace("$", ""));
    
    cart.push({ name, price });
    total += price;

    updateCart();
  });
});

function updateCart() {
  const cartList = document.getElementById("cart-list");
  cartList.innerHTML = "";
  cart.forEach(product => {
    const li = document.createElement("li");
    li.textContent = `${product.name} - $${product.price}`;
    cartList.appendChild(li);
  });
  document.getElementById("cart-total").textContent = `Total: $${total}`;
}

// Filter functionality
document.querySelectorAll(".filters button").forEach(button => {
  button.addEventListener("click", () => {
    const category = button.getAttribute("data-category");
    document.querySelectorAll(".item").forEach(item => {
      if (category === "all" || item.getAttribute("data-category") === category) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});

// Checkout button
document.getElementById("checkout").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
  } else {
    alert("Thank you for your purchase!");
    cart = [];
    total = 0;
    updateCart();
  }
});
