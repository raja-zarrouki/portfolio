/* Formulaire de contact : envoi via FormSubmit (gratuit, sans serveur).
   Première utilisation : FormSubmit envoie un e-mail de confirmation à cette adresse,
   cliquez sur le lien pour activer le formulaire. Si l'envoi échoue, un lien Gmail pré-rempli est proposé. */
const CONTACT_EMAIL = "rajazarruki@gmail.com";
const CONTACT_ENDPOINT = "https://formsubmit.co/ajax/" + CONTACT_EMAIL;

(() => {
  const form = document.getElementById("ct-form");
  if (!form) return;
  const msg = form.elements.message, count = document.getElementById("ct-count");
  const status = document.getElementById("ct-status"), btn = document.getElementById("ct-send");
  const updateCount = () => { count.textContent = `${msg.value.length} / ${msg.maxLength}`; };
  msg.addEventListener("input", updateCount); updateCount();

  const setStatus = (html, cls = "") => { status.className = "ct-status " + cls; status.innerHTML = html; };
  const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (form.elements._honey.value) return;               // anti-spam
    if (!form.reportValidity()) return;
    const name = form.elements.name.value.trim(), email = form.elements.email.value.trim();
    const subject = form.elements.subject.value.trim(), message = msg.value.trim();
    btn.disabled = true; setStatus("Envoi en cours…");
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ name, email, message, _subject: "Portfolio : " + subject, _captcha: "false", _template: "table" })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) !== "true") throw new Error(data.message || "echec");
      form.reset(); updateCount();
      setStatus("Merci ! Votre message a bien été envoyé. Je vous réponds sous 24 à 48 heures.", "ok");
    } catch {
      const body = `Nom : ${name}\nE-mail : ${email}\n\n${message}`;
      const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_EMAIL}&su=${encodeURIComponent("Portfolio : " + subject)}&body=${encodeURIComponent(body)}`;
      setStatus(`L’envoi automatique a échoué. <a href="${esc(gmail)}" target="_blank" rel="noopener">Envoyer via Gmail</a> ou écrivez-moi à ${CONTACT_EMAIL}.`, "err");
    } finally { btn.disabled = false; }
  });
})();
