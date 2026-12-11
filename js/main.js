// =========================================
// CONTACT FORM
// =========================================

const form = document.querySelector(".contact-form");
const feedback = document.getElementById("form-feedback");

if (form && feedback) {
    const submitButton = form.querySelector('button[type="submit"]');
    const submitLabel = submitButton.querySelector("span");
    const defaultLabel = submitLabel.textContent;

    let isSubmitting = false;

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (isSubmitting || !form.reportValidity()) {
            return;
        }

        const formData = new FormData(form);

        isSubmitting = true;
        submitButton.disabled = true;
        submitLabel.textContent = "Envoi en cours...";

        form.setAttribute("aria-busy", "true");

        feedback.textContent = "";
        feedback.classList.remove("success", "error");

        try {
            const response = await fetch(form.action, {
                method: "POST",
                body: formData,
                headers: {
                    Accept: "text/plain"
                }
            });

            const result = await response.text();

            if (!response.ok) {
                feedback.textContent =
                    response.status === 422
                        ? result
                        : "Impossible d’envoyer votre message. Veuillez réessayer.";

                feedback.classList.add("error");
                return;
            }

            feedback.textContent = result;
            feedback.classList.add("success");

            form.reset();

        } catch (error) {
            console.error("Erreur du formulaire :", error);

            feedback.textContent =
                "Erreur de connexion. Veuillez réessayer.";

            feedback.classList.add("error");

        } finally {
            isSubmitting = false;
            submitButton.disabled = false;
            submitLabel.textContent = defaultLabel;

            form.removeAttribute("aria-busy");
        }
    });
}