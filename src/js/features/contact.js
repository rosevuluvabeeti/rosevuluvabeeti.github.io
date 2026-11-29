export function initContact() {
  // Keep the address visible even when clipboard permissions or mail apps are unavailable.
  document.getElementById("copy-email").addEventListener("click", async () => {
    const address = "sarojavu@buffalo.edu";
    const feedback = document.getElementById("email-feedback");
    try {
      if (!navigator.clipboard?.writeText)
        throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(address);
      feedback.textContent = "Email copied. Say hello whenever you like.";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(document.querySelector(".contact-email"));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      feedback.textContent = "Address selected. Press Ctrl+C or ⌘C to copy.";
    }
  });
}
