import {
  storageSetCarr,
  storageGetCarr,
  storageVaciarCarr,
} from "./storage.js";
import { refreshContador } from "./ui.js";

export const agregarCarr = (producto) => {
  const carr = storageGetCarr();
  carr.push(producto);
  storageSetCarr(carr);
  refreshContador(carr);
  Swal.fire({
    title: "Añadido al carrito (>‿◠)",
    theme: "dark",
    icon: "success",
  });
};

export const eliminarProd = (i) => {
  const carr = storageGetCarr();
  carr.splice(i, 1);
  storageSetCarr(carr);
  refreshContador(carr);
  Swal.fire({
    title: "Producto borrado (ㆆ_ㆆ)",
    theme: "dark",
    icon: "error",
  });
};

export const vaciarCarr2 = () => {
  //return para devolver la promesa para que carrito.js pueda esperar a que termine el Swal
  return Swal.fire({
    title: "Seguro que vas a vaciar el carrito? (◔◡◔)",
    theme: "dark",
    icon: "warning",
    imageUrl: "../img/Amane_Kanata_IdleAnim.gif",
    imageWidth: 54,
    imageHeight: 66,
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Vaciar",
  }).then((result) => {
    if (result.isConfirmed) {
      storageVaciarCarr();
      refreshContador([]);

      return Swal.fire({
        title: "Carrito borrado!",
        theme: "dark",
        icon: "success",
      });
    }
  });
};
