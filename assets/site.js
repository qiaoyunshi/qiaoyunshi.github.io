// Lightweight progressive enhancement for qiaoyunshi.com

document.addEventListener("DOMContentLoaded", () => {
  const copyBtn = document.querySelector("[data-copy-email]");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-copy-email");
      if (!email) return;
      const originalText = copyBtn.textContent;
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = "Copied ✓";
        setTimeout(() => {
          copyBtn.textContent = originalText;
        }, 1800);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }
});
