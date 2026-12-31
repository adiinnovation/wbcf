/*
  WAYAN BEAN WEBSITE INTERACTIONS
  Add products by editing the PRODUCTS array below.
*/
const PRODUCTS = [
  {
    id: "premium-coffee-beans",
    name: "Premium Coffee Beans",
    category: "Coffee bean selection",
    description: "Carefully selected coffee beans for businesses seeking quality, consistency and dependable supply. Contact us for specifications and availability.",
    image: "assets/coffee-beans-premium.webp",
    tag: "01 / Coffee"
  },
  {
    id: "selected-coffee-beans",
    name: "Selected Coffee Beans",
    category: "Coffee bean selection",
    description: "A carefully presented selection of coffee beans for wholesale buyers and business partners. Ask our team about sourcing and supply options.",
    image: "assets/coffee-beans-selection.webp",
    tag: "02 / Coffee"
  },
  {
    id: "coffee-bean-collection",
    name: "Coffee Bean Collection",
    category: "Coffee bean selection",
    description: "Explore coffee bean sourcing options for your business. Contact Wayan Bean for product details, specifications and current availability.",
    image: "assets/coffee-beans-collection.webp",
    tag: "03 / Coffee"
  }
];

const WHATSAPP_NUMBER = "918589900277";

function openWhatsApp(message) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  grid.innerHTML = PRODUCTS.map(product => `
    <article class="product-card reveal">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="product-tag">${product.tag}</span>
      </div>
      <div class="product-content">
        <small>${product.category}</small>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <a class="product-enquire" href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hello Wayan Bean, I would like to enquire about ${product.name}. Please share product specifications, origin, pricing and availability.`)}" target="_blank" rel="noopener">
          Enquire about this product <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>`).join("");
}

function setupMobileNavigation() {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (!menuButton || !nav) return;

  const closeMenu = () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
  };

  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });
}

function setupContactForm() {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  if (!form) return;

  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const message = [
      "Hello Wayan Bean Global FZ. LLC,",
      "I would like to make a business enquiry.",
      "",
      `Name: ${data.get("name")}`,
      `Place / City: ${data.get("place")}`,
      `Country: ${data.get("country")}`,
      `Contact number: ${data.get("contact")}`,
      `WhatsApp number: ${data.get("whatsapp")}`,
      `Email: ${data.get("email")}`,
      "",
      "Enquiry details:",
      data.get("details")
    ].join("\n");

    if (status) status.textContent = "Your enquiry is ready in WhatsApp. Please review it and press Send.";
    openWhatsApp(message);
  });
}

function setupScrollEffects() {
  const revealItems = document.querySelectorAll(
    ".hero-copy, .section-kicker, .about-heading, .about-copy, .service-card, .products-top, .product-card, .quote-band > *, .contact-info, .form-panel, .footer-main"
  );

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach((entry, index) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

    revealItems.forEach((item, index) => {
      item.classList.add("reveal");
      item.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 90}ms`);
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  // Highlight the navigation item for the section currently in view.
  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...document.querySelectorAll('.main-nav a[href^="#"]')];
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${entry.target.id}`
        ));
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => sectionObserver.observe(section));
  }

  // Make the footer back-to-top link consistently smooth and accessible.
  document.querySelectorAll('a[href="#top"]').forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  // Add a subtle compact state to the fixed header while scrolling.
  const header = document.querySelector(".site-header");
  const updateHeader = () => {
    if (header) header.classList.toggle("scrolled", window.scrollY > 35);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

function setupImageFallbacks() {
  document.querySelectorAll(".product-image img").forEach(img => {
    img.addEventListener("error", () => {
      img.style.opacity = "0";
      img.parentElement.classList.add("image-unavailable");
    }, { once: true });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  setupMobileNavigation();
  setupContactForm();
  setupScrollEffects();
  setupImageFallbacks();

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
