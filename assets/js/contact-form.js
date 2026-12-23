// Sends the contact form in the background, so customers stay on this site.
// Without this script the form still works, but shows the form service's thank-you page.
(function () {
  const form = document.querySelector(".contact-form");
  const thanks = document.querySelector(".form-thanks");
  const error = document.querySelector(".form-error");
  const button = form.querySelector("button[type=submit]");
  const buttonText = button.textContent;

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    if (button.disabled) return;
    error.textContent = "";
    button.disabled = true;
    button.textContent = "Sending…";

    let sent = false;
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      sent = response.ok;
    } catch (e) {
      // No connection, or the form service is down. Handled below.
    }

    button.disabled = false;
    button.textContent = buttonText;
    if (sent) {
      form.remove();
      thanks.hidden = false;
      thanks.focus();
    } else {
      error.textContent = error.dataset.message;
    }
  });
})();
