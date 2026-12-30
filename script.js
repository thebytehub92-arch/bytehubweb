
const BUSINESS = {
  // WhatsApp number in international format, digits only.
  whatsapp: "919704373473",
  phoneDisplay: "+91 97043 73473",
  addressDisplay: "HMT Swarnapuri Colony, Miyapur, Hyderabad",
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

const visit = document.querySelector("#visit");
const serviceField = document.querySelector("#customer-service");
const sunday = "Free Sunday laptop health check";
function validateVisit() {
  visit.min = new Intl.DateTimeFormat("sv-SE", {timeZone:"Asia/Kolkata"}).format(new Date());
  visit.setCustomValidity(serviceField.value === sunday && visit.value &&
    visit.valueAsDate?.getUTCDay() !== 0 ? "Choose a Sunday for the free check." : "");
}
visit.addEventListener("input", validateVisit);
serviceField.addEventListener("change", validateVisit);
document.querySelector(".sunday").addEventListener("click", () => {
  serviceField.value = sunday;
  validateVisit();
});
validateVisit();
document.getElementById("enquiry-form").addEventListener("submit", event => {
  event.preventDefault();
  if (!validWhatsApp) {
    alert("Please add your WhatsApp number in script.js before using the enquiry form.");
    return;
  }
  const name = document.getElementById("customer-name").value.trim();
  const service = document.getElementById("customer-service").value;
  const message = document.getElementById("customer-message").value.trim();
  validateVisit();
  if (!event.target.reportValidity()) return;
  const device = document.querySelector("#device").value.trim();
  const text = [
    "TheByteHub service request",
    "Name: " + name,
    "Device: " + (device || "Unspecified"),
    "Service: " + service,
    "Preferred visit: " + (visit.value || "Please advise"),
    "Notes: " + message
  ].join("\n");
  window.open(`${waBase}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
});

const offerToggle = document.querySelector(".offer-toggle");
offerToggle.addEventListener("click", () => {
  const paused = offerToggle.parentElement.classList.toggle("paused");
  offerToggle.textContent = paused ? "▶" : "Ⅱ";
  offerToggle.setAttribute("aria-label", paused ? "Resume scrolling offer" : "Pause scrolling offer");
});

// Remove a stock offer from the homepage when sold out. Its form option follows.
document.querySelectorAll(".stock-offers [data-request]").forEach(link => {
  serviceField.add(new Option(link.dataset.request, link.dataset.request));
});
document.querySelectorAll("[data-request]").forEach(link => {
  link.addEventListener("click", () => {
    serviceField.value = link.dataset.request;
    validateVisit();
  });
});
