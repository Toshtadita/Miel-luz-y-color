const productos = {
    "miel-natural-1000g": {
        nombre: "Miel de abejas 100% natural", categoria: "Productos de la colmena", categoriaClave: "miel",
        presentacion: "1000 g", presentacionLarga: "Presentación de 1000 g (1 kg)", precio: 38000,
        imagen: "img/productos/miel-natural-1000g.png",
        descripcion: "Una presentación familiar de miel natural, ideal para endulzar bebidas, acompañar tus desayunos y disfrutar en casa.",
        caracteristicas: ["Contenido neto: 1000 g", "Miel de abejas 100% natural", "Producto de la línea en alianza con Natura Apis S.A.S."]
    },
    "miel-natural-500g": {
        nombre: "Miel de abejas 100% natural", categoria: "Productos de la colmena", categoriaClave: "miel",
        presentacion: "500 g", presentacionLarga: "Presentación de 500 g", precio: 20000,
        imagen: "img/productos/miel-natural-500g.png",
        descripcion: "Una presentación práctica de miel natural, perfecta para disfrutar todos los días o regalar un detalle lleno de dulzura.",
        caracteristicas: ["Contenido neto: 500 g", "Miel de abejas 100% natural", "Producto de la línea en alianza con Natura Apis S.A.S."]
    },
    "vela-girasol": {
        nombre: "Vela de girasol", categoria: "Velas y cerámicas", categoriaClave: "velas",
        presentacion: "1 unidad", presentacionLarga: "Vela artesanal por unidad", precio: 20000,
        imagen: "img/productos/vela-girasol.jpeg",
        descripcion: "Una vela floral de girasol en un recipiente decorativo, creada para regalar calidez, aroma y color.",
        caracteristicas: ["Incluye una vela de girasol", "Recipiente decorativo", "Elaboración artesanal"]
    },
    "vela-margarita": {
        nombre: "Vela de margarita", categoria: "Velas y cerámicas", categoriaClave: "velas",
        presentacion: "1 unidad", presentacionLarga: "Vela artesanal por unidad", precio: 13000,
        imagen: "img/productos/vela-margarita.jpeg",
        descripcion: "Una delicada margarita de cera presentada en un recipiente con tapa de madera, ideal para detalles especiales.",
        caracteristicas: ["Incluye una vela de margarita", "Recipiente con tapa", "Elaboración artesanal"]
    },
    "vela-suculentas": {
        nombre: "Vela de suculentas", categoria: "Velas y cerámicas", categoriaClave: "velas",
        presentacion: "1 unidad", presentacionLarga: "Vela decorativa por unidad", precio: 25000,
        imagen: "img/productos/vela-suculentas.jpeg",
        descripcion: "Un pequeño jardín de suculentas de cera que aporta un toque natural y encantador a cualquier espacio.",
        caracteristicas: ["Composición de suculentas en cera", "Recipiente de vidrio", "Elaboración artesanal"]
    },
    "cofre-con-vela": {
        nombre: "Cofre con vela", categoria: "Velas y cerámicas", categoriaClave: "velas",
        presentacion: "1 unidad", presentacionLarga: "Cofre decorativo con vela", precio: 20000,
        imagen: "img/productos/cofre-con-vela.jpeg",
        descripcion: "Una vela de margarita dentro de un cofre decorativo con tapa, disponible en distintos colores.",
        caracteristicas: ["Incluye cofre y vela", "Diseño de margarita", "Color sujeto a disponibilidad"]
    },
    "vela-tres-peonias": {
        nombre: "Vela de tres peonías", categoria: "Velas y cerámicas", categoriaClave: "velas",
        presentacion: "1 unidad", presentacionLarga: "Vela artesanal por unidad", precio: 25000,
        imagen: "img/productos/vela-tres-peonias.jpeg",
        descripcion: "Tres peonías de cera con detalles dorados sobre una base aromática en vaso de vidrio.",
        caracteristicas: ["Tres flores de peonía", "Recipiente de vidrio", "Elaboración artesanal"]
    },
    "florero-artesanal": {
        nombre: "Florero artesanal", categoria: "Velas y cerámicas", categoriaClave: "velas",
        presentacion: "1 unidad", presentacionLarga: "Florero artesanal por unidad", precio: 15000,
        imagen: "img/productos/florero-artesanal.jpeg",
        descripcion: "Un florero decorativo con una composición de flores artesanales en tonos suaves y cálidos.",
        caracteristicas: ["Incluye un florero", "Arreglo floral decorativo", "Colores sujetos a disponibilidad"]
    },
    "vela-huellita": {
        nombre: "Vela de huellita", categoria: "Velas y cerámicas", categoriaClave: "velas",
        presentacion: "1 unidad", presentacionLarga: "Vela artesanal por unidad", precio: 25000,
        imagen: "img/productos/vela-huellita.jpeg",
        descripcion: "Una vela tierna con huellita y huesito, perfecta para amantes de los animales y regalos llenos de cariño.",
        caracteristicas: ["Decoración de huellita y huesito", "Recipiente de vidrio", "Elaboración artesanal"]
    },
    "vela-rosa-en-vaso": {
        nombre: "Vela de rosa en vaso", categoria: "Velas y cerámicas", categoriaClave: "velas",
        presentacion: "1 unidad", presentacionLarga: "Vela artesanal por unidad", precio: 16000,
        imagen: "img/productos/vela-rosa-en-vaso.jpeg",
        descripcion: "Una rosa blanca de cera con detalles dorados presentada en un elegante vaso de vidrio.",
        caracteristicas: ["Diseño de rosa", "Recipiente de vidrio", "Elaboración artesanal"]
    },
    "vela-rosa-con-base": {
        nombre: "Vela de rosa con base", categoria: "Velas y cerámicas", categoriaClave: "velas",
        presentacion: "1 unidad", presentacionLarga: "Vela artesanal por unidad", precio: 8000,
        imagen: "img/productos/vela-rosa-con-base.jpeg",
        descripcion: "Una pequeña rosa de cera en una base trenzada dorada, ideal como detalle o decoración.",
        caracteristicas: ["Vela con diseño de rosa", "Base decorativa dorada", "Elaboración artesanal"]
    },
    "vela-peonia-en-cofre": {
        nombre: "Vela de peonía en cofre", categoria: "Velas y cerámicas", categoriaClave: "velas",
        presentacion: "1 unidad", presentacionLarga: "Vela artesanal por unidad", precio: 15000,
        imagen: "img/productos/vela-peonia-en-cofre.jpeg",
        descripcion: "Una peonía de cera dentro de un pequeño cofre decorativo disponible en diferentes colores.",
        caracteristicas: ["Vela con diseño de peonía", "Cofre decorativo", "Color sujeto a disponibilidad"]
    },
    "combo-florero-rosa-base": {
        nombre: "Combo florero, rosa y base", categoria: "Velas y cerámicas", categoriaClave: "velas",
        presentacion: "1 combo", presentacionLarga: "Combo decorativo completo", precio: 30000,
        imagen: "img/productos/combo-florero-rosa-base.jpeg",
        descripcion: "Un conjunto listo para regalar que combina florero floral, vela de rosa y base decorativa.",
        caracteristicas: ["Incluye florero floral", "Incluye vela de rosa", "Incluye base decorativa"]
    },
    "vela-alas-angel-en-cofre": {
        nombre: "Vela alas de ángel en cofre", categoria: "Velas y cerámicas", categoriaClave: "velas",
        presentacion: "1 unidad", presentacionLarga: "Cofre con vela artesanal", precio: 20000,
        imagen: "img/productos/vela-alas-angel-en-cofre.jpeg",
        descripcion: "Una vela con delicadas alas de ángel presentada en un cofre decorativo con tapa.",
        caracteristicas: ["Diseño de alas de ángel", "Incluye cofre con tapa", "Color sujeto a disponibilidad"]
    }
};

function formatearPrecio(valor) {
    return new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(valor);
}

const parametros = new URLSearchParams(window.location.search);
const idProducto = parametros.get("id") || "miel-natural-1000g";
const producto = productos[idProducto] || productos["miel-natural-1000g"];

const imagenProducto = document.querySelector("#imagen-producto");
const nombreProducto = document.querySelector("#nombre-producto");
const categoriaProducto = document.querySelector("#categoria-producto");
const presentacionProducto = document.querySelector("#presentacion-producto");
const descripcionProducto = document.querySelector("#descripcion-producto");
const caracteristicasProducto = document.querySelector("#caracteristicas-producto");
const precioProducto = document.querySelector("#precio-producto");
const botonAgregarProducto = document.querySelector("#agregar-producto");
const pedirWhatsApp = document.querySelector("#pedir-whatsapp");
const volverCatalogo = document.querySelector("#volver-catalogo");
const descripcionPagina = document.querySelector('meta[name="description"]');
const marcoProducto = document.querySelector(".foto-producto-detalle");

imagenProducto.src = producto.imagen;
imagenProducto.alt = `${producto.nombre}, ${producto.presentacion}`;
marcoProducto.classList.toggle("producto-vertical", producto.categoriaClave === "velas");
nombreProducto.textContent = producto.nombre;
categoriaProducto.textContent = producto.categoria;
presentacionProducto.textContent = producto.presentacionLarga;
descripcionProducto.textContent = producto.descripcion;
caracteristicasProducto.innerHTML = producto.caracteristicas.map(function (caracteristica) {
    return `<li>${caracteristica}</li>`;
}).join("");
precioProducto.textContent = formatearPrecio(producto.precio);

botonAgregarProducto.dataset.id = idProducto;
botonAgregarProducto.dataset.nombre = producto.nombre;
botonAgregarProducto.dataset.presentacion = producto.presentacion;
botonAgregarProducto.dataset.categoria = producto.categoria;
botonAgregarProducto.dataset.precio = producto.precio;
botonAgregarProducto.dataset.imagen = producto.imagen;

volverCatalogo.href = `productos.html?categoria=${producto.categoriaClave}`;
volverCatalogo.textContent = producto.categoriaClave === "velas"
    ? "← Volver a velas y cerámicas"
    : "← Volver a productos de la colmena";

const precioTexto = formatearPrecio(producto.precio);
const mensajeWhatsApp = `Hola, quiero comprar ${producto.nombre} (${producto.presentacion}) por ${precioTexto} COP.`;
pedirWhatsApp.href = `https://wa.me/573146799603?text=${encodeURIComponent(mensajeWhatsApp)}`;

document.title = `${producto.nombre} | Miel, Luz y Color`;
if (descripcionPagina) {
    descripcionPagina.content = `${producto.nombre}, ${producto.presentacion}, de Miel, Luz y Color.`;
}
