const form = document.getElementById("registrationForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const passwordInput = document.getElementById("password");
const successMessage = document.querySelector(".success-message");

function showError(input, message) {
    const errorElement = input.nextElementSibling;
    errorElement.innerText = message;
    errorElement.style.display = "block";
    input.style.borderColor = "#d9534f";
}

function hideError(input) {
    const errorElement = input.nextElementSibling;
    errorElement.style.display = "none";
    input.style.borderColor = "#ccc";
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone) {
    return /^\d{10}$/.test(phone);
}

function validatePassword(password) {
    return /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/.test(password);
}

function validateField(input, validator, errorMessage) {
    if (input.value.trim() === "") {
        showError(input, "This field is required");
        return false;
    } else if (!validator(input.value)) {
        showError(input, errorMessage);
        return false;
    } else {
        hideError(input);
        return true;
    }
}

// Real-time validation on blur
[nameInput, emailInput, phoneInput, passwordInput].forEach(input => {
    input.addEventListener("blur", () => {
        if (input === emailInput) {
            validateField(input, validateEmail, "Invalid email format");
        } else if (input === phoneInput) {
            validateField(input, validatePhone, "Phone must be 10 digits");
        } else if (input === passwordInput) {
            validateField(input, validatePassword, "Min 6 chars, include letters & numbers");
        } else {
            if (input.value.trim() === "") {
                showError(input, "This field is required");
            } else {
                hideError(input);
            }
        }
    });
});

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const isNameValid = validateField(nameInput, val => val.trim() !== "", "");
    const isEmailValid = validateField(emailInput, validateEmail, "Invalid email format");
    const isPhoneValid = validateField(phoneInput, validatePhone, "Phone must be 10 digits");
    const isPasswordValid = validateField(passwordInput, validatePassword, "Min 6 chars, include letters & numbers");

    if (isNameValid && isEmailValid && isPhoneValid && isPasswordValid) {
        successMessage.innerText = "Registration Successful ✅";
        form.reset();
        hideError(nameInput);
        hideError(emailInput);
        hideError(phoneInput);
        hideError(passwordInput);
    } else {
        successMessage.innerText = "";
    }
});
