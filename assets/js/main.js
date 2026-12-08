
// ==========================================
// JAY JHO - MAIN JAVASCRIPT
// Front-end only version
// ==========================================


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("open");

    const isOpen = navigation.classList.contains("open");

    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}


// AUTOMATIC COPYRIGHT YEAR

const currentYear = document.getElementById("currentYear");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}


// VOLUNTEER FORM

const volunteerForm = document.getElementById("volunteerForm");
const formMessage = document.getElementById("formMessage");

if (volunteerForm) {

  volunteerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!volunteerForm.checkValidity()) {
      volunteerForm.reportValidity();
      return;
    }

    const name = document.getElementById("name").value.trim();

    if (formMessage) {
      formMessage.textContent =
        `Thank you, ${name}. This demonstration form is not connected to a submission system yet.`;
    }

    // No personal data is stored or transmitted.
    volunteerForm.reset();

  });

}


// SMOOTH SCROLL FOR INTERNAL LINKS

document.querySelectorAll('a[href^="#"]').forEach(link => {

  link.addEventListener("click", function(event) {

    const targetId = this.getAttribute("href");

    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);

    if (target) {

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    }

  });

});


// SIMPLE IMAGE ERROR HANDLING

document.querySelectorAll("img").forEach(image => {

  image.addEventListener("error", function() {

    this.style.backgroundColor = "#f1e9e6";
    this.style.minHeight = "180px";
    this.alt = "Image currently unavailable";

  });

});


// JHO WEBSITE INITIALIZATION

document.addEventListener("DOMContentLoaded", () => {

  console.log("Jay JHO website initialized.");

});
