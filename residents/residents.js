(() => {
  const gate = document.getElementById("resident-gate");
  const password = document.getElementById("resident-password");
  const error = document.getElementById("resident-error");
  const notices = document.getElementById("resident-notices");

  password.addEventListener("input", () => {
    password.removeAttribute("aria-invalid");
    error.textContent = "";
  });

  gate.addEventListener("submit", (event) => {
    event.preventDefault();
    const correct = password.value.normalize("NFKC").trim() === "0676505103";
    gate.reset();
    if (!correct) {
      password.setAttribute("aria-invalid", "true");
      error.textContent = "パスワードが正しくありません。";
      password.focus();
      return;
    }
    gate.hidden = true;
    notices.hidden = false;
    document.getElementById("notices-title").focus();
  });

  gate.hidden = false;
})();
