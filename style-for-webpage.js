// services.js

// Smooth scroll to sections when clicking navigation buttons
document.querySelectorAll("button, .filters button").forEach(btn => {
  btn.addEventListener("click", function() {
    const target = this.textContent.toLowerCase().replace(/\s+/g, "-");
    const section = document.querySelector(`.${target}`);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Highlight service items on hover
document.querySelectorAll("ul li").forEach(item => {
  item.addEventListener("mouseenter", () => {
    item.style.backgroundColor = "#FF7A00";
    item.style.color = "#fff";
    item.style.transition = "0.3s ease";
  });
  item.addEventListener("mouseleave", () => {
    item.style.backgroundColor = "#fff";
    item.style.color = "#333";
  });
});

// Contact button interaction
const contactBtn = document.querySelector("footer button");
if (contactBtn) {
  contactBtn.addEventListener("click", () => {
    alert("Thank you for reaching out! Please fill in the contact form.");
  });
}

// Dynamic filter for portfolio gallery (future expansion)
const filterButtons = document.querySelectorAll(".filters button");
const galleryItems = document.querySelectorAll(".gallery .item");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const category = button.textContent.toLowerCase();
    galleryItems.forEach(item => {
      if (category === "all" || item.textContent.toLowerCase().includes(category)) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});
