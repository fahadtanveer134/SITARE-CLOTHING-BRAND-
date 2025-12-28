// get cart from browser
function loadCart() {
  var cartData = localStorage.getItem("cart");

  if (cartData) {
    return JSON.parse(cartData);
  } else {
    return [];
  }
}

// save cart in browser
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// ADD TO CART BUTTONS
var buttons = document.getElementsByClassName("add-to-cart");

for (var i = 0; i < buttons.length; i++) {
  buttons[i].onclick = function () {

    var name = this.getAttribute("data-name");
    var price = Number(this.getAttribute("data-price"));
    var img = this.getAttribute("data-img");

    var cart = loadCart();

    cart.push({
      name: name,
      price: price,
      img: img
    });

    saveCart(cart);
    alert("Item added to cart");
  };
}

// CART PAGE
var cartBox = document.getElementById("cartList");

if (cartBox) {

  var items = loadCart();
  var total = 0;

  cartBox.innerHTML = "";

  for (var i = 0; i < items.length; i++) {

    total = total + items[i].price;

    cartBox.innerHTML +=
      '<div class="cart-item">' +
      '<img src="' + items[i].img + '">' +
      '<div>' +
      '<h3>' + items[i].name + '</h3>' +
      '<p>PKR ' + items[i].price + '</p>' +
      '</div>' +
      '</div>';
  }

  document.getElementById("totalItems").innerText = items.length;
  document.getElementById("totalPrice").innerText = total;
}

// CLEAR CART
var clearBtn = document.getElementById("clearCartBtn");
if (clearBtn) {
  clearBtn.onclick = function () {
    localStorage.removeItem("cart");
    location.reload();
  };
}

// CHECKOUT
var checkoutBtn = document.getElementById("checkoutBtn");
if (checkoutBtn) {
  checkoutBtn.onclick = function () {
    alert("Checkout complete (demo)");
    localStorage.removeItem("cart");
    location.reload();
  };
}

// LOGIN FORM
var loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.onsubmit = function (e) {
    e.preventDefault();
    window.location.href = "home.html";
  };
}

// SIGNUP FORM
var signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.onsubmit = function (e) {
    e.preventDefault();
    window.location.href = "home.html";
  };
}
