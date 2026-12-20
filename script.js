
// ==========================================
// IRA CANDLES - WEBSITE SCRIPT
// ==========================================

// DOM Elements
const grid = document.getElementById("product-grid");
const count = document.getElementById("product-count");
const toast = document.getElementById("toast");

// WhatsApp Configuration
const whatsappNumber = "917559987939";

// ==========================================
// WHATSAPP ORDER LINK
// ==========================================

function getWhatsAppLink(product) {
  const message = `Hi! I'm interested in purchasing the ${product.name} candle. Could you please share its availability and delivery details?

Product photo: ${product.image}`;

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

// ==========================================
// PRICE FORMATTING
// ==========================================

function money(value) {
  return `${IRA_SETTINGS.currency}${Number(value).toLocaleString("en-IN")}`;
}

// ==========================================
// PRODUCT RENDERING
// ==========================================

function renderProducts(filter = "all") {

  const visible = IRA_PRODUCTS.filter(
    p => filter === "all" || p.category === filter
  );

  count.textContent = `${String(visible.length).padStart(2, "0")} PRODUCTS`;

  grid.innerHTML = visible.map(p => `
    <article class="product-card">

      <div
        class="product-image"
        aria-label="${p.name} candle image"
      >
        <img
          src="${p.image}"
          alt="${p.name} candle"
          loading="lazy"
          draggable="false"
        >

        <span class="product-tag">${p.tag}</span>
      </div>

      <div class="product-info">

        <div class="product-meta">
          <h3 class="product-name">${p.name}</h3>

          <span class="product-price">
            ${
              p.originalPrice && Number(p.originalPrice) > Number(p.price)
                ? `<span class="old-price">${money(p.originalPrice)}</span>`
                : ""
            }
            <span class="new-price">${money(p.price)}</span>
          </span>

        </div>

        <p class="product-desc">
          ${p.scent} · ${p.weight}
          <br>
          ${p.description}
        </p>

        <a
          href="${getWhatsAppLink(p)}"
          target="_blank"
          rel="noopener noreferrer"
          class="buy-button"
        >
          Enquire to Buy
        </a>

      </div>

    </article>
  `).join("");
}

// ==========================================
// IMAGE PROTECTION
// ==========================================

// Disable right-click on images
document.addEventListener("contextmenu", function (event) {
  if (event.target.closest("img")) {
    event.preventDefault();
  }
});

// Prevent image dragging
document.addEventListener("dragstart", function (event) {
  if (event.target.closest("img")) {
    event.preventDefault();
  }
});

// ==========================================
// TOAST NOTIFICATION
// ==========================================

function showToast(message) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  window.setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

// ==========================================
// PRODUCT FILTERS
// ==========================================

document.querySelectorAll(".filter").forEach(button => {

  button.addEventListener("click", () => {

    document.querySelectorAll(".filter").forEach(b => {
      b.classList.remove("active");
    });

    button.classList.add("active");

    renderProducts(button.dataset.filter);

  });

});

// ==========================================
// NEWSLETTER FORM
// ==========================================

const newsletterForm = document.getElementById("newsletter-form");

if (newsletterForm) {

  newsletterForm.addEventListener("submit", event => {

    event.preventDefault();

    showToast("Thanks! Email signup will be connected when you're ready.");

    event.target.reset();

  });

}

// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menu = document.querySelector(".menu-toggle");

if (menu) {

  menu.addEventListener("click", () => {

    const header = document.querySelector(".site-header");

    const open = header.classList.toggle("nav-open");

    menu.setAttribute("aria-expanded", String(open));

    menu.textContent = open ? "×" : "☰";

  });

}

// Close mobile menu after clicking navigation links

document.querySelectorAll(".site-header nav a").forEach(a => {

  a.addEventListener("click", () => {

    const header = document.querySelector(".site-header");

    header.classList.remove("nav-open");

    if (menu) {
      menu.setAttribute("aria-expanded", "false");
      menu.textContent = "☰";
    }

  });

});

// ==========================================
// FOOTER YEAR
// ==========================================

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// ==========================================
// INITIALIZE WEBSITE
// ==========================================

renderProducts();
