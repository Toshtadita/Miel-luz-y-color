# Miel, Luz y Color

Tienda en línea de **Miel, Luz y Color**: productos de la colmena, velas y cerámicas, creaciones en resina y huevos de gallina y codorniz.

> **Estado:** en desarrollo. El catálogo y el carrito funcionan; los pedidos se envían por WhatsApp.

## Páginas

| Página | Qué muestra |
|---|---|
| `index.html` | Inicio: categorías, productos destacados y contacto. |
| `productos.html` | Catálogo filtrado por categoría (`?categoria=miel`, `velas`, `resina`, `huevos`). |
| `producto.html` | Ficha de un producto con su precio y botón de compra. |
| `carrito.html` | Carrito que arma el pedido y lo envía por WhatsApp. |
| `nuestra-miel.html` | El proceso de apicultura, con fotos y video. |

## Tecnología

HTML, CSS y JavaScript sin librerías ni proceso de compilación. El carrito se guarda en el navegador (`localStorage`).

```
├── css/style.css
├── js/          script.js (menú), productos.js, producto.js, carrito.js
├── img/         logo, íconos, apicultura/ y productos/
└── *.html
```

## Ver en el computador

Abre `index.html` en el navegador, o sirve la carpeta:

```powershell
npx serve .
```
