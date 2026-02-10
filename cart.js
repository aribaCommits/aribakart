let cart = JSON.parse(localStorage.getItem("cart")) || [];
let container = document.getElementById("cartItems");
let total = 0;

function displayCart(){

    container.innerHTML = "";

    cart.forEach((item,index)=>{

        total += parseInt(item.price);

        container.innerHTML += `
        <div class="cart-card">
            <img src="${item.image}">
            <div class="cart-info">
                <h3>${item.name}</h3>
                <p>Price: ₹${item.price}</p>
            </div>
            <button class="remove" onclick="removeItem(${index})">Remove</button>
        </div>
        `;
    });

    document.getElementById("totalPrice").innerText = "Total: ₹" + total;
}

function removeItem(index){
    cart.splice(index,1);
    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload();
}

function clearCart(){
    localStorage.removeItem("cart");
    location.reload();
}

displayCart();
