class FormValidator {
    constructor(form) {
        this.form = form;
        this.fields = [
            "firstname", "lastname", "birthday", "gender", "email", "contact",
            "school", "olscience", "olmath", "olenglish",
            "al1", "al1result", "al2", "al2result", "al3", "al3result",
            "university", "degree", "graduation", "additionalQualifications",
            "company", "jobtitle", "duration", "achievements", "workAdditionalQualifications"
        ];
        this.addEventListeners();
    }

    addEventListeners() {
        this.form.addEventListener('submit', (event) => {
            if (!this.validate()) {
                event.preventDefault();
            }
        });
    }

    validate() {
        for (const field of this.fields) {
            const element = this.form[field];
            if (!element || element.value.trim() === "") {
                alert(`Please fill out all fields. Missing: ${field}`);
                element.focus();
                return false;
            }
        }
        return true;
    }

    resetForm() {
        for (const field of this.fields) {
            const element = this.form[field];
            if (element) {
                element.value = "";
                if (element.type === "radio") {
                    element.checked = false;
                }
            }
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.forms["registrationForm"];
    if (form) {
        new FormValidator(form);
    }
});
