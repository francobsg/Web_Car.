const botonInstagram = document.getElementById("botonInstagram");
const publicacionesInstagram = document.getElementById("publicacionesInstagram");

botonInstagram.addEventListener("click", () => {
    const estaAbierto = publicacionesInstagram.classList.toggle("activo");
    const icono = botonInstagram.querySelector("span");

    botonInstagram.setAttribute("aria-expanded", estaAbierto);
    icono.textContent = estaAbierto ? "-" : "+";
});
