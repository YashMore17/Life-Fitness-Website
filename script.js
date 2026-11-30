// LIFE FITNESS — navigation, gallery, FAQ and WhatsApp enquiry
"use strict";

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Fill the inquiry form's interest field when a membership card is selected.
document.querySelectorAll("[data-plan]").forEach((link) => {
  link.addEventListener("click", () => {
    const interest = document.getElementById("interest");
    const selectedPlan = link.dataset.plan;
    const option = [...interest.options].find((item) =>
      item.text.toLowerCase().includes(selectedPlan.toLowerCase())
    );
    if (option) interest.value = option.value;
  });
});

// FAQ accordion: keep only one answer open at a time.
document.querySelectorAll(".faq-question").forEach((button) => {
  button.addEventListener("click", () => {
    const currentItem = button.closest(".faq-item");
    const wasOpen = currentItem.classList.contains("active");

    document.querySelectorAll(".faq-item").forEach((item) => {
      item.classList.remove("active");
      item.querySelector(".faq-question").setAttribute("aria-expanded", "false");
      item.querySelector(".faq-question span").textContent = "+";
    });

    if (!wasOpen) {
      currentItem.classList.add("active");
      button.setAttribute("aria-expanded", "true");
      button.querySelector("span").textContent = "−";
    }
  });
});

// Horizontal gallery controls.
const galleryTrack = document.getElementById("galleryTrack");
document.getElementById("galleryPrev").addEventListener("click", () => {
  galleryTrack.scrollBy({ left: -galleryTrack.clientWidth * 0.8, behavior: "smooth" });
});
document.getElementById("galleryNext").addEventListener("click", () => {
  galleryTrack.scrollBy({ left: galleryTrack.clientWidth * 0.8, behavior: "smooth" });
});

// Membership enquiry opens WhatsApp with the user's entered details.
document.getElementById("inquiryForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const interest = document.getElementById("interest").value;
  const message = document.getElementById("message").value.trim();

  if (!name || !email) {
    alert("Please enter your name and email address.");
    return;
  }

  const whatsappNumber = "917208144431";
  const text = [
    "Hello LIFE FITNESS!",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Interested in: ${interest}`,
    `Message: ${message || "No additional message"}`,
    "",
    "I would like to know more. Thank you!"
  ].join("\n");

  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
  window.open(whatsappURL, "_blank", "noopener,noreferrer");
});

document.getElementById("year").textContent = new Date().getFullYear();
