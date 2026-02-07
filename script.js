document.addEventListener("click", (e) => {
    const link = e.target.closest("a");
    if (!link) return;

    const href = link.getAttribute("href");

    if (href && href.startsWith("#")) {
        const target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
    }
});



const form = document.getElementById("contactForm");
if (form) {
    form.addEventListener("submit", handleSubmit);
}

function handleSubmit(e) {
    e.preventDefault();

    const isValid =
        validateField("name", "Name is required") &
        validateField("email", "Please enter a valid email") &
        validatePhone() &
        validateField("message", "Message must be at least 5 characters");

    if (isValid) {
        alert("Message sent successfully!");
        form.reset();
        clearErrors();
    }
}

function validateField(id, message) {
    const input = document.getElementById(id);
    const error = getErrorElement(input);

    if (!input.checkValidity()) {
        error.textContent = message;
        return false;
    }

    error.textContent = "";
    return true;
}

function validatePhone() {
    const phone = document.getElementById("phone-no");
    if (!phone.value) return true;

    const error = getErrorElement(phone);

    if (!phone.checkValidity()) {
        error.textContent = "Phone format should be 0123456789";
        return false;
    }

    error.textContent = "";
    return true;
}

function getErrorElement(input) {
    return input.closest(".input-row")?.querySelector(".error");
}

function clearErrors() {
    document.querySelectorAll(".error").forEach((el) => {
        el.textContent = "";
    });
}



document.querySelectorAll("input, textarea").forEach((input) => {
    input.addEventListener("input", () => {
        if (input.checkValidity()) {
            const error = getErrorElement(input);
            if (error) error.textContent = "";
        }
    });
});
