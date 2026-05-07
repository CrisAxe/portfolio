document.querySelectorAll('.nav a').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

window.addEventListener("load", () => {
    const popup = document.getElementById("popup");
    const closePopup = document.getElementById("closePopup");

    popup.style.display = "flex";

    closePopup.addEventListener("click", () => {
        popup.style.display = "none";
    });
});
