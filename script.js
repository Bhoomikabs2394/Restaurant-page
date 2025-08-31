// Initialize cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add item to cart
function addToCart(name, price) {
    let found = false;
    cart.forEach(item => {
        if(item.name === name) {
            item.qty += 1;
            item.total = (item.price * item.qty).toFixed(2);
            found = true;
        }
    });
    if(!found) {
        cart.push({name, price, qty:1, total:price.toFixed(2)});
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${name} added to cart!`);
}

// Load cart and display total quantity & price
function loadCart() {
    const cartList = document.getElementById("cart-items");
    const totalsEl = document.getElementById("totals");
    const checkoutBtn = document.getElementById("checkout");
    
    cartList.innerHTML = "";
    let totalPrice = 0;
    let totalQty = 0;
    
    cart.forEach(item => {
        let li = document.createElement("li");
        li.textContent = `${item.name} - Qty: ${item.qty} - $${item.total}`;
        cartList.appendChild(li);
        totalPrice += parseFloat(item.total);
        totalQty += item.qty;
    });

    totalsEl.textContent = `Total Items: ${totalQty} | Total Price: $${totalPrice.toFixed(2)}`;

    checkoutBtn.onclick = () => {
        window.location.href = "bill.html";
    }
}

// Load bill
function loadBill() {
    const billList = document.getElementById("bill-items");
    billList.innerHTML = "";
    let total = 0;
    let totalQty = 0;
    cart.forEach(item => {
        let li = document.createElement("li");
        li.textContent = `${item.name} x ${item.qty} = $${item.total}`;
        billList.appendChild(li);
        total += parseFloat(item.total);
        totalQty += item.qty;
    });
    let totalLi = document.createElement("li");
    totalLi.style.fontWeight = "bold";
    totalLi.textContent = `Grand Total (${totalQty} items): $${total.toFixed(2)}`;
    billList.appendChild(totalLi);

    // Confetti
    confetti({
        particleCount: 200,
        spread: 70,
        origin: { y: 0.6 }
    });

    localStorage.removeItem("cart"); // clear cart
}
