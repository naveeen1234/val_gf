// Selectors
const searchInput = document.querySelector(".search-input");
const boxes = document.querySelectorAll(".box");
const cartIcon = document.querySelector(".nav-cart");
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Search Function
searchInput.addEventListener("keyup", () => {
  let filter = searchInput.value.toLowerCase();
  boxes.forEach(box => {
    let title = box.querySelector("h2").textContent.toLowerCase();
    if (title.includes(filter)) {
      box.style.display = "block";
    } else {
      box.style.display = "none";
    }
  });
});

// Add "Add to Cart" button to each product dynamically
boxes.forEach(box => {
  let btn = document.createElement("button");
  btn.textContent = "Add to Cart";
  btn.classList.add("add-btn");
  box.querySelector(".box-content").appendChild(btn);

  btn.addEventListener("click", () => {
    let product = {
      name: box.querySelector("h2").textContent,
      img: box.querySelector(".box-img").style.backgroundImage,
      qty: 1
    };

    let existing = cart.find(item => item.name === product.name);
    if (existing) {
      existing.qty++;
    } else {
      cart.push(product);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(product.name + " added to cart!");
  });
});

// Cart Page (simple popup)
cartIcon.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  let cartDetails = "🛒 Your Cart:\n\n";
  cart.forEach(item => {
    cartDetails += `${item.name} (x${item.qty})\n`;
  });
  cartDetails += "\nGo to Checkout page (future feature).";

  alert(cartDetails);
});
    