document.addEventListener("DOMContentLoaded", () => {
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    document.querySelectorAll("img").forEach((img) => {
        img.addEventListener("error", () => {
            img.style.backgroundColor = "#e8ddd0";
            img.style.objectFit = "contain";
            img.alt = "Image currently unavailable";
        });
    });
});
