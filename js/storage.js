const CAR = "carrito";

export const storageSetCarr = (carrito) => {
  localStorage.setItem(CAR, JSON.stringify(carrito)); //js -> string json
};

export const storageGetCarr = () => {
  return JSON.parse(localStorage.getItem(CAR)) || []; //string json -> js
};

export const storageVaciarCarr = () => {
  localStorage.removeItem(CAR);
};
