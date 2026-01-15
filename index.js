// Плавный скролл к секции контактов
document.addEventListener("DOMContentLoaded", () => {
    const contactBtn = document.querySelector(".nav-btn[href='#contact']");
    const contactSection = document.getElementById("contact");

    if (contactBtn && contactSection) {
        contactBtn.addEventListener("click", (e) => {
            e.preventDefault();
            contactSection.scrollIntoView({ behavior: "smooth" });
        });
    }
});
