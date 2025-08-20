class SignupValidator {
    constructor(form) {
        this.form = form;
        this.emailField = this.form.querySelector('input[type="email"]');
        this.passwordField = this.form.querySelector('input[type="password"]:nth-of-type(1)');
        this.confirmPasswordField = this.form.querySelector('input[type="password"]:nth-of-type(2)');
        this.addEventListeners();
    }

    addEventListeners() {
        this.form.addEventListener('submit', (event) => {
            if (!this.validate()) {
                event.preventDefault();
            } else {
                alert('Signup successful!');
            }
        });
    }

    validate() {
        return this.validateEmail() && this.validatePassword() && this.validateConfirmPassword();
    }

    validateEmail() {
        const email = this.emailField.value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            alert('Please enter a valid email address.');
            this.emailField.focus();
            return false;
        }
        return true;
    }

    validatePassword() {
        const password = this.passwordField.value.trim();
        if (password.length < 6) {
            alert('Password must be at least 6 characters long.');
            this.passwordField.focus();
            return false;
        }
        return true;
    }

    validateConfirmPassword() {
        const password = this.passwordField.value.trim();
        const confirmPassword = this.confirmPasswordField.value.trim();
        if (password !== confirmPassword) {
            alert('Passwords do not match.');
            this.confirmPasswordField.focus();
            return false;
        }
        return true;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.form.login form');
    if (form) {
        new SignupValidator(form);
    }
});
document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.form.login form');

    form.addEventListener('submit', (event) => {
        const email = form.querySelector('input[type="email"]').value.trim();
        const password = form.querySelector('input[type="password"]').value.trim();

        if (!email || !password) {
            alert('Both email and password fields are required.');
            event.preventDefault();
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            alert('Please enter a valid email address.');
            event.preventDefault();
            return;
        }

        alert('Login successful!');
    });
});
document.addEventListener('DOMContentLoaded', () => {
    const form = document.forms["registrationForm"];
    if (form) {
        const validator = new FormValidator(form);
        document.getElementById('nextButton').addEventListener('click', function() {
            if (validator.validate()) {
                window.location.href = 'signup.html';
            }
        });
    }
});
