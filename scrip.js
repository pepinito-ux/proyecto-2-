// Resalta el enlace activo según la página en la que estés
document.addEventListener("DOMContentLoaded", () => {
    const currentLocation = location.href;
    const menuItems = document.querySelectorAll("nav ul li a");

    menuItems.forEach(link => {
        if (link.href === currentLocation) {
            link.classList.add("active");
        }
    });
});
