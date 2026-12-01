import { storageGetCarr } from "./storage.js";
import { refreshContador } from "./ui.js";
import { agregarCarr } from "./funcionesCarrito.js";

const renderProd = () => {
  const contenedor = document.getElementById("contenedor-tarjetas");

  fetch("./data/productos.json")
    .then((res) => res.json())
    .then((data) => {
      data.forEach((producto) => {
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("card", "text-dark");
        const img = document.createElement("img");
        img.src = `./${producto.img}`;
        img.alt = producto.nombre;
        const titulo = document.createElement("h3");
        titulo.textContent = producto.nombre;
        const precio = document.createElement("p");
        precio.textContent = "$" + producto.precio;
        const btn = document.createElement("button");
        btn.classList.add("btn", "bg-secondary", "text-secondary");
        btn.textContent = "Añadir al carrito";

        btn.addEventListener("click", () => {
          agregarCarr(producto);
        });

        tarjeta.appendChild(img);
        tarjeta.appendChild(titulo);
        tarjeta.appendChild(precio);
        tarjeta.appendChild(btn);

        contenedor.appendChild(tarjeta);
      });
    })
    .catch((error) => console.log(error));
};

document.addEventListener("DOMContentLoaded", () => {
  const carr = storageGetCarr();
  refreshContador(carr);
  renderProd();
});
