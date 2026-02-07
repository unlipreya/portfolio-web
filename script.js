const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;

    isValid &= validate("email", "Please enter a valid email");
    isValid &= validate("name", "Name is required");
    isValid &= validatePhone();
    isValid &= validate("message", "Message must be at least 5 characters");

    if (isValid) {
        alert("Message sent successfully!");
        form.reset();
    }
});

function validate(id, message) {
    const input = document.getElementById(id);
    const error = input.closest(".input-row").querySelector(".error");

    if (!input.checkValidity()) {
        error.textContent = message;
        return false;
    }

    error.textContent = "";
    return true;
}


function validatePhone() {
    const phone = document.getElementById("phone-no");
    const error = phone.closest(".input-row").querySelector(".error");

    if (phone.value && !phone.checkValidity()) {
        error.textContent = "Phone format should be 0123456789";
        return false;
    }

    error.textContent = "";
    return true;
}


document.querySelectorAll("input, textarea").forEach((input) => {
    input.addEventListener("input", () => {
        input.checkValidity();
    });
});