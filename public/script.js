let cart = 0;
let cartItems = [];

function addToCart(index){
    let found = false;

    for(let i = 0; i < cartItems.length; i++){
        if(cartItems[i].product.name == products[index].name){
            cartItems[i].quantity++;
            found = true;
            break;
        }
    }

    if(found == false){
        cartItems.push({
            product: products[index],
            quantity: 1
        });
    }

    cart = cart + 1;
    document.getElementById("cart").innerHTML = cart;
    displayCart();

    localStorage.setItem("cart", JSON.stringify(cartItems));
}

function searchProduct(){
    let search = document.getElementById("searchBox").value.toLowerCase();
    let filteredProducts = [];

    for(let i = 0; i < products.length; i++){
        if(products[i].name.toLowerCase().includes(search)){
            filteredProducts.push(products[i]);
        }
    }

    displayProducts(filteredProducts);
}

let products = [];

async function loadProducts(){

    const response = await fetch("/products");

    products = await response.json();

    for(let i = 0; i < products.length; i++){
        products[i].favorite = false;
    }

    displayProducts(products);
}
loadProducts();
function displayProducts(productList){
    let output = "";
    for(let i = 0; i < productList.length; i++){
        output +=
        "<div class='product'>" +
        (productList[i].bestSeller
        ? "<div class='badge'>⚡ BEST SELLER</div>"
        : "") +
        "<button class='heart' onclick='toggleFavorite(" + products.indexOf(productList[i]) + ")'>" +
        (productList[i].favorite ? "❤️" : "🤍") +
        "</button>" +
        "<img src='" + productList[i].image + "' onclick='openProduct(" + productList[i].id + ")'>" +
"<h2 onclick='openProduct(" + productList[i].id + ")'>" + productList[i].name + "</h2>" +
        "<p>₹" + productList[i].price + "</p>" +
        "<button onclick='addToCart(" + products.indexOf(productList[i]) + ")'>Add to Cart</button>" +
        "</div>";

    }

    document.getElementById("products").innerHTML = output;
}
let savedCart = localStorage.getItem("cart");
if(savedCart){
    cartItems = JSON.parse(savedCart);
    let count = 0;
    for(let i = 0; i < cartItems.length; i++){
        count += cartItems[i].quantity;
    }
    cart = count;
}
displayCart();
document.getElementById("cart").innerHTML = cart;
function displayCart(){
    let cartHTML = "";
    let total = 0;
    for(let i = 0; i < cartItems.length; i++){
        cartHTML +=
        "<p>🥤 " +
        cartItems[i].product.name +
        "<br><br>" +
        "<button class='quantityButton' onclick='decreaseQuantity(" + i + ")'>−</button> " +
        cartItems[i].quantity +
        " <button class='quantityButton' onclick='increaseQuantity(" + i + ")'>+</button>" +
        "<br><br>" +
        " <span class='price'>₹" +
        (cartItems[i].product.price * cartItems[i].quantity) +
        "</span> " +
        "<button class='removeButton' onclick='removeFromCart(" + i + ")'>🗑️</button>"
        total += cartItems[i].product.price * cartItems[i].quantity;

    }
    cartHTML = cartHTML +
    "<h3>Total: ₹" + total + "</h3>" +
    "<button class='checkoutButton' onclick='checkout()'>Checkout →</button>";
    document.getElementById("cartItems").innerHTML = cartHTML;
}
async function checkout(){

    if(cartItems.length === 0){
        alert("Your cart is empty!");
        return;
    }

    const user_id = localStorage.getItem("user_id");

    if(!user_id){
        alert("Please login before placing an order.");
        window.location.href = "login.html";
        return;
    }

    let total = 0;

    for(let i = 0; i < cartItems.length; i++){
        total += cartItems[i].product.price * cartItems[i].quantity;
    }

    const response = await fetch("/orders", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            user_id: Number(user_id),
            total: total
        })
    });

    const result = await response.json();

    if(result.success){

        alert(result.message);

        cartItems = [];
        cart = 0;

        localStorage.removeItem("cart");

        document.getElementById("cart").innerHTML = cart;

        displayCart();

    } else {

        alert(result.message);

    }
}
function toggleFavorite(index){
    products[index].favorite = !products[index].favorite;
    displayProducts(products);
}
function removeFromCart(index){
    if(cartItems[index].quantity > 1){
        cartItems[index].quantity--;
    }else{
        cartItems.splice(index,1);
    }
    cart--;
    document.getElementById("cart").innerHTML = cart;
    displayCart();
    localStorage.setItem("cart", JSON.stringify(cartItems));
}
function increaseQuantity(index){
    cartItems[index].quantity++;
    cart++;
    document.getElementById("cart").innerHTML = cart;
    displayCart();
    localStorage.setItem("cart", JSON.stringify(cartItems));
}
function decreaseQuantity(index){
    if(cartItems[index].quantity > 1){
        cartItems[index].quantity--;
        cart--;
    }else{
        removeFromCart(index);
        return;
    }
    document.getElementById("cart").innerHTML = cart;
    displayCart();
    localStorage.setItem("cart", JSON.stringify(cartItems));
}
function showBestSellers(){
    let bestProducts = [];
    for(let i = 0; i < products.length; i++){
        if(products[i].bestSeller == true){
            bestProducts.push(products[i]);
        }
    }
    displayProducts(bestProducts);
}
function openProduct(id){
    window.location.href = "product.html?id=" + id;
}
function checkLogin(){

    const user_id = localStorage.getItem("user_id");

    if(!user_id){
        window.location.href = "login.html";
    }

}function logout(){

    localStorage.removeItem("user_id");
    localStorage.removeItem("cart");

    window.location.href = "login.html";
}