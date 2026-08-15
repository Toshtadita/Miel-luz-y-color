const filtros = document.querySelectorAll(".filtro");
const colecciones = document.querySelectorAll("[data-producto-categoria]");
const tituloCatalogo = document.querySelector("#titulo-catalogo");

function mostrarCategoria(categoria) {
    filtros.forEach(function (filtro) {
        filtro.classList.toggle("activo", filtro.dataset.categoria === categoria);
    });

    colecciones.forEach(function (coleccion) {
        const corresponde = categoria === "todos" || coleccion.dataset.productoCategoria === categoria;
        coleccion.hidden = !corresponde;
    });

    const titulos = {
        todos: "Todos los productos",
        miel: "Productos de la colmena",
        velas: "Velas y cerámicas",
        resina: "Creaciones en resina",
        huevos: "Huevos de gallina y codorniz"
    };

    tituloCatalogo.textContent = titulos[categoria] || titulos.todos;
}

filtros.forEach(function (filtro) {
    filtro.addEventListener("click", function () {
        const categoria = filtro.dataset.categoria;
        mostrarCategoria(categoria);
        history.replaceState(null, "", categoria === "todos" ? "productos.html" : `?categoria=${categoria}`);
    });
});

const categoriaInicial = new URLSearchParams(window.location.search).get("categoria");
const categoriasPermitidas = ["miel", "velas", "resina", "huevos"];

mostrarCategoria(categoriasPermitidas.includes(categoriaInicial) ? categoriaInicial : "todos");
