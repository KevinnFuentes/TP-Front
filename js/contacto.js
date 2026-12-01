import { storageGetCarr } from "./storage.js";
import { refreshContador } from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {
  const carr = storageGetCarr();
  refreshContador(carr);
});
