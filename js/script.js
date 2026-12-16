const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.textContent = isOpen ? "✕" : "☰";
  });
}
const contactForm = document.querySelector("#contactForm");
const formFeedback = document.querySelector("#formFeedback");

if (contactForm && formFeedback) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    formFeedback.textContent = "تم التحقق من البيانات بنجاح. هذا نموذج تجريبي ولا يرسل الرسالة فعلياً.";
    contactForm.reset();
  });
}
