// Update the business details below before publishing.
const BUSINESS = {
  // WhatsApp number in international format, digits only.
  whatsapp: "918297980935",
  phoneDisplay: "+91 82979 80935",
  addressDisplay: "View our shop on Google Maps",
  emailDisplay: "thebytehub92@gmail.com",
  mapsUrl: "https://share.google/Ygsno9RaHsUqVEpkr"
};

document.querySelectorAll("[data-phone-display]").forEach(el => el.textContent = BUSINESS.phoneDisplay);
document.querySelectorAll("[data-address-display]").forEach(el => el.textContent = BUSINESS.addressDisplay);
document.querySelectorAll("[data-email-display]").forEach(el => { el.textContent = BUSINESS.emailDisplay; el.href = `mailto:${BUSINESS.emailDisplay}`; });
document.querySelectorAll("[data-phone-display]").forEach(el => el.href = `tel:+${BUSINESS.whatsapp}`);
document.querySelectorAll("[data-maps-link]").forEach(el => el.href = BUSINESS.mapsUrl);

const validWhatsApp = /^\d{10,15}$/.test(BUSINESS.whatsapp) && !BUSINESS.whatsapp.includes("X");
const waBase = validWhatsApp ? `https://wa.me/${BUSINESS.whatsapp}` : "#contact";
document.querySelectorAll("[data-whatsapp-link]").forEach(link => link.href = waBase);

document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "\u00D7" : "\u2630";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "\u2630";
}));

document.getElementById("enquiry-form").addEventListener("submit", event => {
  event.preventDefault();
  if (!validWhatsApp) {
    alert("Please add your WhatsApp number in script.js before using the enquiry form.");
    return;
  }
  const name = document.getElementById("customer-name").value.trim();
  const service = document.getElementById("customer-service").value;
  const message = document.getElementById("customer-message").value.trim();
  const text = `Hello TheBytehub,\n\nMy name is ${name}.\nI am enquiring about: ${service}.\n${message}`;
  window.open(`${waBase}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
});
