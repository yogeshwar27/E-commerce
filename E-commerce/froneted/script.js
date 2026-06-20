const API =
"http://localhost:5000";

let cart =
JSON.parse(
localStorage.getItem("cart")
) || [];

async function loadProducts(){

  const res =
  await fetch(
  `${API}/products`
  );

  const products =
  await res.json();

  let output = "";

  products.forEach(product=>{

    output += `
      <div class="product">
        <h3>${product.name}</h3>

        <p>${product.description}</p>

        <h4>₹${product.price}</h4>

        <button
        onclick="addToCart(
        '${product.name}',
        ${product.price}
        )">

        Add To Cart

        </button>
      </div>
    `;
  });

  document.getElementById(
  "products"
  ).innerHTML = output;
}

function addToCart(
name,
price
){

  cart.push({
    name,
    price
  });

  localStorage.setItem(
  "cart",
  JSON.stringify(cart)
  );

  alert("Added To Cart");
}

function showCart(){

  let output = "";

  cart.forEach(item=>{

    output += `
      <div class="product">

      <h3>${item.name}</h3>

      <p>₹${item.price}</p>

      </div>
    `;
  });

  document.getElementById(
  "cartItems"
  ).innerHTML = output;
}

async function placeOrder(){

  let total = 0;

  cart.forEach(item=>{
    total += item.price;
  });

  const order = {

    product:
    cart[0].name,

    quantity:
    cart.length,

    total
  };

  await fetch(
  `${API}/orders`,
  {
    method:"POST",

    headers:{
      "Content-Type":
      "application/json"
    },

    body:
    JSON.stringify(order)
  });

  localStorage.removeItem(
  "cart"
  );

  alert(
  "Order Placed"
  );
}

if(
document.getElementById(
"products"
)){
  loadProducts();
}

if(
document.getElementById(
"cartItems"
)){
  showCart();
}