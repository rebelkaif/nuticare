(function () {
  "use strict";
  function addSmsButtons() {
    const accounts = (() => {
      try { return JSON.parse(localStorage.getItem("nutricare_registered_accounts") || "[]"); }
      catch (_) { return []; }
    })();
    const signedIn = (document.getElementById("userEmail")?.textContent || "").trim().toLowerCase();
    const activeAccount = accounts.find(a =>
      (a.email && a.email.toLowerCase() === signedIn) ||
      (a.phone && a.phone.replace(/[^0-9]/g, "") === signedIn.replace(/[^0-9]/g, ""))
    );
    if (activeAccount?.role === "parent") return;

    document.querySelectorAll(".alert-card").forEach(card => {
      if (card.querySelector(".nutricare-sms-button")) return;
      const match = card.textContent.match(/NC[0-9]{3}/);
      if (!match) return;
      const parent = accounts.find(a => a.role === "parent" && a.childId === match[0]);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "secondary nutricare-sms-button";
      button.textContent = "Send Parent Alert by SMS";
      if (!parent?.phone) {
        button.disabled = true;
        button.title = "Parent must register and link this child with a mobile number.";
      } else {
        button.addEventListener("click", function () {
          let phone = String(parent.phone).replace(/[^0-9]/g, "");
          if (phone.length === 12 && phone.startsWith("91")) phone = phone.slice(2);
          if (phone.length !== 10) {
            alert("The registered parent mobile number is invalid. Please update the parent account.");
            return;
          }
          const details = card.innerText.replace(button.textContent, "").trim();
          const message = "NutriCare nutrition alert for " + match[0] + ": " +
            details + " Please contact your Anganwadi teacher for details.";
          window.location.href = "sms:" + phone + "?body=" + encodeURIComponent(message);
        });
      }
      card.appendChild(button);
    });
  }

  const start = () => {
    const target = document.getElementById("pageContent");
    if (!target) return;
    addSmsButtons();
    new MutationObserver(addSmsButtons).observe(target, { childList: true, subtree: true });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();