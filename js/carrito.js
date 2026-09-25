const carritoVacio = document.querySelector("#carrito-vacio");
const carritoConProductos = document.querySelector("#carrito-con-productos");
const listaCarrito = document.querySelector("#lista-carrito");
const totalCarrito = document.querySelector("#total-carrito");
const finalizarWhatsApp = document.querySelector("#finalizar-whatsapp");
const vaciarCarrito = document.querySelector("#vaciar-carrito");

function formatearPrecio(valor) {
    return new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0
    }).format(valor);
}

function crearMensajeWhatsApp(carrito, total) {
    const lineas = carrito.map(function (producto) {
        return `• ${producto.cantidad} x ${producto.nombre} (${producto.presentacion}) - ${formatearPrecio(producto.precio * producto.cantidad)}`;
    });

    const mensaje = [
        "Hola, quiero realizar este pedido en Miel, Luz y Color:",
        "",
        ...lineas,
        "",
        `Total: ${formatearPrecio(total)}`
    ].join("\n");

    return `https://wa.me/573146799603?text=${encodeURIComponent(mensaje)}`;
}

function renderizarCarrito() {
    const carrito = window.tiendaMiel.obtenerCarrito();
    const estaVacio = carrito.length === 0;

    carritoVacio.hidden = !estaVacio;
    carritoConProductos.hidden = estaVacio;

    if (estaVacio) {
        listaCarrito.innerHTML = "";
        return;
    }

    listaCarrito.innerHTML = carrito.map(function (producto) {
        return `
            <article class="item-carrito">
                <img src="${producto.imagen}" alt="${producto.nombre}">
                <div class="datos-item-carrito">
                    <span>${producto.categoria || "Productos de la colmena"}</span>
                    <h2>${producto.nombre}</h2>
                    <p>${producto.presentacion}</p>
                    <strong>${formatearPrecio(producto.precio)}</strong>
                </div>
                <div class="controles-item-carrito" aria-label="Cantidad de ${producto.nombre}">
                    <button type="button" data-accion="restar" data-id="${producto.id}" aria-label="Restar una unidad">−</button>
                    <span>${producto.cantidad}</span>
                    <button type="button" data-accion="sumar" data-id="${producto.id}" aria-label="Agregar una unidad">+</button>
                    <button class="eliminar-item" type="button" data-accion="eliminar" data-id="${producto.id}">Eliminar</button>
                </div>
            </article>
        `;
    }).join("");

    const total = carrito.reduce(function (suma, producto) {
        return suma + producto.precio * producto.cantidad;
    }, 0);

    totalCarrito.textContent = `${formatearPrecio(total)} COP`;
    finalizarWhatsApp.href = crearMensajeWhatsApp(carrito, total);
}

listaCarrito.addEventListener("click", function (evento) {
    const boton = evento.target.closest("[data-accion]");

    if (!boton) {
        return;
    }

    const carrito = window.tiendaMiel.obtenerCarrito();
    const producto = carrito.find(function (item) {
        return item.id === boton.dataset.id;
    });

    if (!producto) {
        return;
    }

    if (boton.dataset.accion === "sumar") {
        producto.cantidad += 1;
    }

    if (boton.dataset.accion === "restar") {
        producto.cantidad -= 1;
    }

    const carritoActualizado = boton.dataset.accion === "eliminar" || producto.cantidad <= 0
        ? carrito.filter(function (item) { return item.id !== producto.id; })
        : carrito;

    window.tiendaMiel.guardarCarrito(carritoActualizado);
    renderizarCarrito();
});

vaciarCarrito.addEventListener("click", function () {
    window.tiendaMiel.guardarCarrito([]);
    renderizarCarrito();
});

renderizarCarrito();
