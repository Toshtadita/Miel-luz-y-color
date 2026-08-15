const productos = {
    "miel-natural-1000g": {
        nombre: "Miel de abejas 100% natural",
        presentacion: "1000 g",
        presentacionLarga: "Presentación de 1000 g (1 kg)",
        precio: 38000,
        precioTexto: "$38.000",
        imagen: "img/productos/miel-natural-1000g.png",
        descripcion: "Una presentación familiar de miel natural, ideal para endulzar bebidas, acompañar tus desayunos y disfrutar en casa."
    },
    "miel-natural-500g": {
        nombre: "Miel de abejas 100% natural",
        presentacion: "500 g",
        presentacionLarga: "Presentación de 500 g",
        precio: 20000,
        precioTexto: "$20.000",
        imagen: "img/productos/miel-natural-500g.png",
        descripcion: "Una presentación práctica de miel natural, perfecta para disfrutar todos los días o regalar un detalle lleno de dulzura."
    }
};

const parametros = new URLSearchParams(window.location.search);
const idProducto = parametros.get("id") || "miel-natural-1000g";
const producto = productos[idProducto] || productos["miel-natural-1000g"];

const imagenProducto = document.querySelector("#imagen-producto");
const nombreProducto = document.querySelector("#nombre-producto");
const presentacionProducto = document.querySelector("#presentacion-producto");
const descripcionProducto = document.querySelector("#descripcion-producto");
const contenidoProducto = document.querySelector("#contenido-producto");
const precioProducto = document.querySelector("#precio-producto");
const agregarProducto = document.querySelector("#agregar-producto");
const pedirWhatsApp = document.querySelector("#pedir-whatsapp");
const descripcionPagina = document.querySelector('meta[name="description"]');

imagenProducto.src = producto.imagen;
imagenProducto.alt = `${producto.nombre}, presentación de ${producto.presentacion}`;
nombreProducto.textContent = producto.nombre;
presentacionProducto.textContent = producto.presentacionLarga;
descripcionProducto.textContent = producto.descripcion;
contenidoProducto.textContent = `Contenido neto: ${producto.presentacion}`;
precioProducto.textContent = producto.precioTexto;

agregarProducto.dataset.id = idProducto;
agregarProducto.dataset.nombre = producto.nombre;
agregarProducto.dataset.presentacion = producto.presentacion;
agregarProducto.dataset.precio = producto.precio;
agregarProducto.dataset.imagen = producto.imagen;

const mensajeWhatsApp = `Hola, quiero comprar la miel de abejas de ${producto.presentacion} por ${producto.precioTexto} COP.`;
pedirWhatsApp.href = `https://wa.me/573146799603?text=${encodeURIComponent(mensajeWhatsApp)}`;

document.title = `${producto.nombre} ${producto.presentacion} | Miel, Luz y Color`;

if (descripcionPagina) {
    descripcionPagina.content = `${producto.nombre}, presentación de ${producto.presentacion}, de Miel, Luz y Color.`;
}
