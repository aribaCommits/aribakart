/* ---------------- SEARCH FUNCTION ---------------- */
function searchProduct(){
    let input = document.getElementById("search").value.toLowerCase();
    let cards = document.querySelectorAll(".card");

    cards.forEach(function(card){
        let title = card.querySelector("h3").innerText.toLowerCase();

        if(title.includes(input)){
            card.style.display = "flex";
        }else{
            card.style.display = "none";
        }
    });
}


/* ---------------- CART + BUTTON COLOR CHANGE ---------------- */
let count = 0;

/* load previous cart count when page opens */
window.onload = function(){
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    document.getElementById("cartCount").innerText = cart.length;
}

function addCart(btn,name,price,image){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let product = {
        name:name,
        price:price,
        image:image
    };

    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));

    document.getElementById("cartCount").innerText = cart.length;

    btn.classList.add("added");
    btn.innerText = "Added ✓";
}



/* ---------------- DARK MODE ---------------- */
function darkMode(){

    document.body.classList.toggle("dark");

    /* change icon */
    let darkBtn = document.querySelector(".darkbtn");

    if(document.body.classList.contains("dark")){
        darkBtn.innerText = "☀️";
    }else{
        darkBtn.innerText = "🌙";
    }
}
