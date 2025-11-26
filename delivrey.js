var swiper = new Swiper(".mySwiper", {
  loop: true,
  navigation: {
    nextEl: "#next",
    prevEl: "#prev",
  },
});

let cartIcon = document.querySelector(".cart-action");
let cartTab = document.querySelector(".cart-tab");
let closeBtn = document.querySelector(".btn-close");
let cartList = document.querySelector(".card-list");
let cardList = document.querySelector(".cart-list");
let cartTotal = document.querySelector(".cart-total");
let cartValue = document.querySelector(".cart-value");
let humberger = document.querySelector(".humberger");
let mobileMenu = document.querySelector(".mobile-menu");

cartIcon.addEventListener("click", () =>
  cartTab.classList.add("cart-tab-active")
);
closeBtn.addEventListener("click", () =>
  cartTab.classList.remove("cart-tab-active")
);
humberger.addEventListener("click", () =>
  mobileMenu.classList.toggle("mobile-menu-active")
);

let productsList = [];
let cartProduct = [];

let toUpdatetotal = () => {
  let totalPrice = 0;
  let totalQuantity = 0;
  document.querySelectorAll(".items").forEach((item) => {
    let quantity = parseInt(item.querySelector(".quantity-value").textContent);
    let price = parseFloat(
      item.querySelector(".item-total").textContent.replace("$", "")
    );

    totalPrice += price;
    totalQuantity += quantity;
  });
  cartTotal.textContent = `$${totalPrice.toFixed(2)}`;
  cartValue.textContent = totalQuantity;
};

let showCards = () => {
  productsList.forEach((product) => {
    let orderCard = document.createElement("div");
    orderCard.classList.add("order-card");
    orderCard.innerHTML = `
    <div class="card-image">
     <img src="${product.image}">
     </div>
     <h4>${product.name}</h4>
     <h4 class="price">${product.price}</h4>
     <a href="#" class="btn card-btn">Add to Cart</a>`;
    cartList.appendChild(orderCard);

    let cardBtn = orderCard.querySelector(".card-btn");
    cardBtn.addEventListener("click", (e) => {
      e.preventDefault();
      addTocard(product);
    });
  });
};

let addTocard = (product) => {
  let cartItem = document.createElement("div");

  let existingProduct = cartProduct.find((item) => item.id === product.id);
  if (existingProduct) {
    alert("Product already exist!");
    return;
  }

  cartProduct.push(product);
  let quantity = 1;

  let price = parseFloat(product.price.replace("$", ""));

  cartItem.classList.add("items");
  cartItem.innerHTML = `
<div class="item-image">
  <img src="${product.image}">
</div>
<div class="detail">
  <h4>${product.name}</h4>
  <h4 class="item-total">$${price.toFixed(2)}</h4>
</div>
<div class="flex">
  <a href="#" class="quantity-btn minus"><i class="fa-solid fa-minus"></i></a>
  <h4 class="quantity-value">${quantity}</h4>
  <a href="#" class="quantity-btn plus"><i class="fa-solid fa-plus"></i></a>
</div>
`;

  cardList.appendChild(cartItem);
  toUpdatetotal();

  let plusBtn = cartItem.querySelector(".plus");
  let minusBtn = cartItem.querySelector(".minus");
  let quantityValue = cartItem.querySelector(".quantity-value");
  let itemTotal = cartItem.querySelector(".item-total");

  plusBtn.addEventListener("click", (e) => {
    e.preventDefault();
    quantity++;
    quantityValue.textContent = quantity;
    itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;
    toUpdatetotal();
  });

  minusBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (quantity > 1) {
      quantity--;
      quantityValue.textContent = quantity;
      itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;
      toUpdatetotal();
    } else {
      cartItem.classList.add("slide-out");
      setTimeout(() => {
        cartItem.remove();
        cartProduct = cartProduct.filter((item) => item.id !== product.id);
        toUpdatetotal();
      }, 3000);
    }
  });
};

let inputApp = () => {
  fetch("products.json")
    .then((response) => response.json())
    .then((data) => {
      productsList = data;
      showCards();
    })

    .catch((error) => console.error("Error fetching JSON:", error));
};
inputApp();
