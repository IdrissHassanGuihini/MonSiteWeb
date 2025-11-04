
import { data1, data2, data3, data4 } from "./data.js";

const containers = [
  document.getElementById("product-container1"),
  document.getElementById("product-container2"),
  document.getElementById("product-container3"),
  document.getElementById("product-container4")
];

const dataList = [data1, data2, data3, data4];

const searchInput = document.getElementById("search");
const minInput = document.getElementById("minPrice");
const maxInput = document.getElementById("maxPrice");

const cartItemsContainer = document.getElementById("cart-items");
const totalElement = document.getElementById("total");
const cartPanel = document.getElementById("cart");
const cartIcon = document.getElementById("cart-icon");
const cartCount = document.getElementById("cart-count");
const closeCart = document.getElementById("close-cart");

let cart = [];

function parsePriceVal(priceStr) {
  if (!priceStr) return NaN;
  return parseFloat(priceStr.toString().replace(/[^\d.]/g, ""));
}

function displayProducts(container, products) {
  container.innerHTML = "";
  products.forEach(product => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <h5>${product.description}</h5>
      <p>${product.prix}€</p>
      <button>Ajouter au panier</button>
    `;
    div.querySelector("button").addEventListener("click", () => addToCart(product));
    container.appendChild(div);
  });
}

function filterProducts() {
  const searchText = (searchInput.value || "").toLowerCase();
  const minPrice = parsePriceVal(minInput.value);
  const maxPrice = parsePriceVal(maxInput.value);

  dataList.forEach((data, i) => {
    const filtered = data.filter(p => {
      const price = parsePriceVal(p.prix);
      const matchText = p.name.toLowerCase().includes(searchText);
      const matchMin = isNaN(minPrice) ? true : price >= minPrice;
      const matchMax = isNaN(maxPrice) ? true : price <= maxPrice;
      return matchText && matchMin && matchMax;
    });
    displayProducts(containers[i], filtered);
  });
}

// Panier
function addToCart(product) {
  cart.push(product);
  displayCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  displayCart();
}

function displayCart() {
  cartItemsContainer.innerHTML = "";
  let total = 0;
  cart.forEach((item, i) => {
    const li = document.createElement("li");
    li.innerHTML = `${item.name} - ${item.prix} € <button onclick="removeFromCart(${i})">x</button>`;
    cartItemsContainer.appendChild(li);
    total += parsePriceVal(item.prix);
  });
  totalElement.textContent = total.toFixed(2);
  cartCount.textContent = cart.length;
}

function commander() {
  if(cart.length === 0) { alert("Votre panier est vide !"); return; }
  alert("✅ Merci pour votre commande !");
  cart = [];
  displayCart();
  cartPanel.classList.remove("open");
}

// Events
searchInput.addEventListener("input", filterProducts);
minInput.addEventListener("input", filterProducts);
maxInput.addEventListener("input", filterProducts);

cartIcon.addEventListener("click", () => cartPanel.classList.add("open"));
closeCart.addEventListener("click", () => cartPanel.classList.remove("open"));

window.removeFromCart = removeFromCart;
window.commander = commander;

// Initialisation
filterProducts();









