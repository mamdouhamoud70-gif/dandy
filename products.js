const productsList = document.getElementById("products-list");

database.ref("products").on("value", (snapshot) => {
  productsList.innerHTML = "";

  snapshot.forEach((child) => {
    const product = child.val();

    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <img src="${product.image}">
      <h3>${product.name}</h3>
      <p class="price">${product.price} EGP</p>
      <button>أضيفي للسلة 🛒</button>
    `;

    productsList.appendChild(card);
  });
});