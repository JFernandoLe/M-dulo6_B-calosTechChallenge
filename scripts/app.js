let carrito = [];
let total = 0;

function agregarCarrito(nombre, precio) {
    carrito.push({ nombre, precio });
    total += precio;
    actualizarCarrito();
}

function actualizarCarrito() {
    const cartItems = document.getElementById("cartItems");
    cartItems.innerHTML = "";

    carrito.forEach(item => {
        const div = document.createElement("div");
        div.classList.add("cart-item");
        div.textContent = item.nombre + " - $" + item.precio;
        cartItems.appendChild(div);
    });

    document.getElementById("total").textContent = total;
}
