const botonMenu = document.querySelector(".boton-menu");
const menu = document.querySelector("nav ul");

if (botonMenu && menu) {
    botonMenu.addEventListener("click", function () {
        menu.classList.toggle("menu-visible");
    });

    menu.querySelectorAll("a").forEach(function (enlace) {
        enlace.addEventListener("click", function () {
            menu.classList.remove("menu-visible");
        });
    });
}

const portada = document.querySelector(".inicio");
const panal = document.querySelector(".panal");

if (portada && panal) {
    let celdas = [];
    let animacionPendiente = false;
    let ultimaPosicion = null;

    function crearPanal() {
        panal.innerHTML = "";

        const anchoCelda = 70;
        const altoCelda = 80;
        const pasoX = 53;
        const pasoY = 61;
        const ancho = portada.clientWidth;
        const alto = portada.clientHeight;
        const coloresMiel = [
            ["#edcb78", "#d39b3b"],
            ["#e5ba60", "#c8892c"],
            ["#f0d18a", "#d7a04a"],
            ["#dbad51", "#ba7826"],
            ["#efd28e", "#cb9340"]
        ];

        for (let columna = -1; columna <= Math.ceil(ancho / pasoX); columna++) {
            const desplazamientoY = columna % 2 === 0 ? 0 : pasoY / 2;

            for (let fila = -1; fila <= Math.ceil(alto / pasoY); fila++) {
                const celda = document.createElement("div");
                const x = columna * pasoX;
                const y = fila * pasoY + desplazamientoY;
                const numeroCelda = columna * 31 + fila * 17;
                const color = coloresMiel[Math.abs(numeroCelda) % coloresMiel.length];

                celda.className = "celda-panal";
                celda.style.left = x + "px";
                celda.style.top = y + "px";
                celda.style.setProperty("--miel-clara", color[0]);
                celda.style.setProperty("--miel-oscura", color[1]);
                celda.dataset.centroX = x + anchoCelda / 2;
                celda.dataset.centroY = y + altoCelda / 2;

                if (numeroCelda % 37 === 0 && x > 60 && x < ancho - 100) {
                    const abeja = document.createElement("span");
                    abeja.className = "abeja-panal";
                    abeja.style.setProperty("--giro", (numeroCelda % 28 - 14) + "deg");
                    abeja.style.setProperty("--duracion", (1.5 + Math.abs(numeroCelda % 8) / 10) + "s");
                    celda.appendChild(abeja);
                }

                panal.appendChild(celda);
            }
        }

        celdas = Array.from(panal.children);
    }

    function iluminarPanal() {
        if (!ultimaPosicion) {
            animacionPendiente = false;
            return;
        }

        const radio = 155;

        celdas.forEach(function (celda) {
            const diferenciaX = ultimaPosicion.x - Number(celda.dataset.centroX);
            const diferenciaY = ultimaPosicion.y - Number(celda.dataset.centroY);
            const distancia = Math.sqrt(diferenciaX ** 2 + diferenciaY ** 2);
            const brillo = Math.max(0, 1 - distancia / radio);

            celda.style.setProperty("--brillo", brillo.toFixed(2));
            celda.classList.toggle("encendida", brillo > 0.04);
        });

        animacionPendiente = false;
    }

    portada.addEventListener("mousemove", function (evento) {
        const posicion = portada.getBoundingClientRect();

        ultimaPosicion = {
            x: evento.clientX - posicion.left,
            y: evento.clientY - posicion.top
        };

        if (!animacionPendiente) {
            animacionPendiente = true;
            requestAnimationFrame(iluminarPanal);
        }
    });

    portada.addEventListener("mouseleave", function () {
        ultimaPosicion = null;

        celdas.forEach(function (celda) {
            celda.style.setProperty("--brillo", 0);
            celda.classList.remove("encendida");
        });
    });

    window.addEventListener("resize", crearPanal);
    crearPanal();
}

const anioActual = document.querySelector("#anio-actual");

if (anioActual) {
    anioActual.textContent = new Date().getFullYear();
}

/* ================= CARRITO LOCAL ================= */
const CLAVE_CARRITO = "miel-luz-color-carrito";
const PRECIOS_VIGENTES = {
    "miel-natural-1000g": 38000,
    "miel-natural-500g": 20000,
    "vela-girasol": 20000,
    "vela-margarita": 13000,
    "vela-suculentas": 25000,
    "cofre-con-vela": 20000,
    "vela-tres-peonias": 25000,
    "florero-artesanal": 15000,
    "vela-huellita": 25000,
    "vela-rosa-en-vaso": 16000,
    "vela-rosa-con-base": 8000,
    "vela-peonia-en-cofre": 15000,
    "combo-florero-rosa-base": 30000,
    "vela-alas-angel-en-cofre": 20000
};

function obtenerCarrito() {
    try {
        const carrito = JSON.parse(localStorage.getItem(CLAVE_CARRITO)) || [];

        return carrito.map(function (producto) {
            if (PRECIOS_VIGENTES[producto.id]) {
                producto.precio = PRECIOS_VIGENTES[producto.id];
            }

            return producto;
        });
    } catch (error) {
        return [];
    }
}

function guardarCarrito(carrito) {
    localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
    actualizarContadorCarrito();
}

function actualizarContadorCarrito() {
    const cantidad = obtenerCarrito().reduce(function (total, producto) {
        return total + producto.cantidad;
    }, 0);

    document.querySelectorAll(".cantidad-carrito").forEach(function (contador) {
        contador.textContent = cantidad;
    });
}

function agregarProducto(boton) {
    const carrito = obtenerCarrito();
    const id = boton.dataset.id;
    const productoExistente = carrito.find(function (producto) {
        return producto.id === id;
    });

    if (productoExistente) {
        productoExistente.cantidad += 1;
    } else {
        carrito.push({
            id: id,
            nombre: boton.dataset.nombre,
            presentacion: boton.dataset.presentacion,
            categoria: boton.dataset.categoria || "Productos de la colmena",
            precio: Number(boton.dataset.precio),
            imagen: boton.dataset.imagen,
            cantidad: 1
        });
    }

    guardarCarrito(carrito);

    const contenedor = boton.closest(".contenido-coleccion, .informacion-producto");
    const mensaje = contenedor ? contenedor.querySelector(".mensaje-agregado") : null;
    const textoOriginal = boton.textContent;

    boton.textContent = "Agregado ✓";
    boton.classList.add("producto-agregado");

    if (mensaje) {
        mensaje.textContent = "Producto agregado al carrito.";
    }

    window.setTimeout(function () {
        boton.textContent = textoOriginal;
        boton.classList.remove("producto-agregado");
        if (mensaje) {
            mensaje.textContent = "";
        }
    }, 1800);
}

document.addEventListener("click", function (evento) {
    const boton = evento.target.closest("[data-agregar-producto]");

    if (boton) {
        agregarProducto(boton);
    }
});

window.tiendaMiel = {
    obtenerCarrito: obtenerCarrito,
    guardarCarrito: guardarCarrito
};

actualizarContadorCarrito();
