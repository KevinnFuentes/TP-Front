import { eliminarProd, vaciarCarr2 } from "./funcionesCarrito.js";
import { storageGetCarr } from "./storage.js";
import { refreshContador } from "./ui.js";

const renderCarr = () => {
  const carr = storageGetCarr();
  refreshContador(carr);
  const contenedor = document.getElementById("contenedor-carrito");
  const divAccion = document.getElementById("acciones-carrito");
  const resumen = document.getElementById("resumen-carrito");
  let acc = 0;
  contenedor.innerHTML = "";
  divAccion.innerHTML = "";
  resumen.innerHTML = "";
  //carrito vacio
  if (!carr.length) {
    const mensaje = document.createElement("p");
    mensaje.classList.add("mensaje-carrito-vacio");
    mensaje.textContent = "Carrito vacio (T-T)";
    const img = document.createElement("img");
    img.classList.add("portrait");
    img.src = "../img/Amane_Kanata_Portrait.png";
    img.alt = "Amane Kanata Portrait";
    const carrVacio = document.createElement("div");
    carrVacio.classList.add("carr-vacio");
    carrVacio.appendChild(mensaje);
    carrVacio.appendChild(img);
    contenedor.appendChild(carrVacio);

    return;
  }
  //si hay productos
  carr.forEach((producto, i) => {
    const tarjeta = document.createElement("article");
    tarjeta.classList.add("card", "text-dark");
    const img = document.createElement("img");
    img.src = `../${producto.img}`;
    img.alt = producto.nombre;
    const titulo = document.createElement("h3");
    titulo.textContent = producto.nombre;
    const precio = document.createElement("p");
    precio.textContent = "$" + producto.precio;
    acc += producto.precio;
    const btnEliminar = document.createElement("button");
    btnEliminar.classList.add("btn");
    btnEliminar.classList.add("btn-eliminar-carrito", "text-light");
    btnEliminar.textContent = "Borrar producto";

    btnEliminar.addEventListener("click", () => {
      eliminarProd(i);
      renderCarr();
    });
    tarjeta.appendChild(img);
    tarjeta.appendChild(titulo);
    tarjeta.appendChild(precio);
    tarjeta.appendChild(btnEliminar);

    contenedor.appendChild(tarjeta);
  });

  //resumen del carrito
  const envio = 5000;
  const total = envio + acc;
  const h4Resumen = document.createElement("h4");
  h4Resumen.textContent = "Resumen del carrito: ";
  const subtotal = document.createElement("p");
  subtotal.textContent = "Subtotal: $ " + acc;
  const envioP = document.createElement("p");
  envioP.textContent = "Envio: $ " + envio;
  const totalP = document.createElement("p");
  totalP.textContent = "Total: $ " + total;
  const resCont = document.createElement("div"); //resumen contenedor, hago un div para el css
  resCont.classList.add("res-carrito");
  resCont.appendChild(h4Resumen);
  resCont.appendChild(subtotal);
  resCont.appendChild(envioP);
  resCont.appendChild(totalP);
  resumen.appendChild(resCont);

  //boton para vaciar
  const btnVaciar = document.createElement("button");
  btnVaciar.classList.add("btn");
  btnVaciar.classList.add("btn-vaciar-carrito");
  btnVaciar.textContent = "Vaciar carrito";
  btnVaciar.addEventListener("click", () => {
    //.then para esperar a que termine el Swal antes de renderizar
    vaciarCarr2().then(() => {
      renderCarr();
    });
  });

  divAccion.appendChild(btnVaciar);
};

document.addEventListener("DOMContentLoaded", () => {
  renderCarr();
});
