const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

async function loadProduct() {

    const response = await fetch("/products/" + productId);
    const product = await response.json();

    if (!product) {
        document.getElementById("productDetails").innerHTML =
            "<h2>Product not found.</h2>";
        return;
    }

    document.getElementById("productDetails").innerHTML = `
        <div class="productDetails">
            <img src="${product.image}" width="250">

            <h2>${product.name}</h2>

            <h3>₹${product.price}</h3>

            <p>Fuel Your Beast with Monster Vault ⚡</p>

            <button onclick="addProductToCart()">
                Add to Cart
            </button>
        </div>
    `;
}

function addProductToCart() {
    alert("Product added to cart! 🛒");
}

loadProduct();