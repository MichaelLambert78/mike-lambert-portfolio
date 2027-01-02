// Sends the contact form on northcountywebsites.com without leaving the page.
// If anything goes wrong, the visitor keeps what they typed and gets the email address.
(() => {
  const form = document.querySelector("[data-contact-form]");
  if (!form) return;
  const address = form.dataset.email;
  const status = form.querySelector("[data-form-status]");
  const button = form.querySelector("button[type=submit]");
  const label = button.textContent;

  const show = (kind, ...parts) => {
    status.className = `form-status ${kind}`;
    status.replaceChildren(...parts);
    status.focus();
  };

  // public/stats.js counts messages sent, not what they say.
  const report = (detail) => document.dispatchEvent(new CustomEvent("contact-form", { detail }));

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    const data = Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, String(value).trim()]));
    button.disabled = true;
    button.textContent = "Sending…";
    status.replaceChildren();
    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(30000),
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) throw new Error("not saved");
      form.reset();
      report("sent");
      show("good", `Thanks, ${data.name}. I have your message and I'll reply to ${data.email}.`);
    } catch {
      report("failed");
      const link = document.createElement("a");
      const body = `${data.message}\n\n${data.name}\n${data.business}`;
      link.href = `mailto:${address}?subject=${encodeURIComponent(`Website for ${data.business}`)}&body=${encodeURIComponent(body)}`;
      link.textContent = address;
      show("bad", "Sorry, that didn't go through. Please email me at ", link, " instead. What you wrote is still in the form.");
    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  });
})();
