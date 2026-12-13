/* Contact form: sends messages to the portfolio owner's inbox via FormSubmit.
   First-time setup: FormSubmit emails the recipient an activation link. */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  if (!form || !feedback) return;

  const submitButton = form.querySelector('button[type="submit"]');
  const recipient = "mkyngc@gmail.com";
  const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const honeypot = String(formData.get("_honey") || "").trim();

    // Quietly ignore automated submissions that fill the hidden spam-trap field.
    if (honeypot) {
      form.reset();
      feedback.textContent = "Thank you! Your message has been submitted.";
      return;
    }

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !email || !subject || !message) {
      feedback.textContent = "Please complete all fields before sending.";
      return;
    }

    formData.set("name", name);
    formData.set("email", email);
    formData.set("subject", subject);
    formData.set("message", message);
    formData.set("_subject", `Portfolio message: ${subject}`);
    formData.set("_replyto", email);
    formData.set("_template", "table");
    formData.set("_captcha", "false");

    const originalButtonText = submitButton?.innerHTML || "Send message";
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Sending…";
      submitButton.setAttribute("aria-busy", "true");
    }
    feedback.textContent = "Sending your message…";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData
      });

      const responseText = await response.text();
      let result = {};
      try {
        result = responseText ? JSON.parse(responseText) : {};
      } catch {
        throw new Error("The email service returned an unexpected response.");
      }

      const succeeded = result.success === true || result.success === "true";
      if (!response.ok || !succeeded) {
        throw new Error(result.message || "The message could not be sent.");
      }

      form.reset();
      feedback.textContent = "Thank you! Your message has been sent successfully. I'll get back to you soon.";
    } catch (error) {
      console.error("Contact form submission failed:", error);
      feedback.textContent = "Sorry, your message couldn't be sent. Please try again or email mkyngc@gmail.com directly.";
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = originalButtonText;
        submitButton.removeAttribute("aria-busy");
      }
    }
  });
});
