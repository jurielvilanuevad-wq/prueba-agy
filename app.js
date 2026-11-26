const INITIAL_BATCH_SIZE = 10;
const SCROLL_BATCH_SIZE = 6;
const SIMULATED_DELAY_MS = 1200;

// Catálogo simulado de 28 productos de mercancía anime
const ALL_PRODUCTS = Array.from({ length: 28 }, (_, index) => {
  const id = index + 1;
  const categories = [
    "Figura Coleccionable",
    "Sudadera Oversize",
    "Manga Edición Especial",
    "Póster Metálico",
    "Peluche Chibi",
    "Llavero Acrílico",
    "Taza Térmica",
    "Mochila Temática",
    "Pin Esmaltado",
    "Funda para Teléfono"
  ];
  const themes = [
    "Shonen",
    "Cyberpunk",
    "Mecha",
    "Isekai",
    "Kawaii",
    "Samurai",
    "Seinen"
  ];
  const baseName = categories[index % categories.length];
  const theme = themes[index % themes.length];
  return {
    id,
    name: `${baseName} ${theme} #${id}`,
    theme,
    price: (14.99 + (index % 8) * 12).toFixed(2),
    description:
      "Mercancía oficial inspirada en tus animes favoritos, con acabados de colección y envío seguro.",
    image: `https://picsum.photos/seed/akibashop-${id}/400/300`
  };
});

const productGrid = document.getElementById("product-grid");
const catalogCount = document.getElementById("catalog-count");
const scrollSentinel = document.getElementById("scroll-sentinel");
const endMessage = document.getElementById("end-message");
const cartCountEl = document.getElementById("cart-count");
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

let loadedCount = 0;
let isLoading = false;
let cartItems = 0;

function createSkeletonCard() {
  const card = document.createElement("article");
  card.className = "skeleton-card";
  card.innerHTML = `
    <div class="skeleton-img skeleton-shimmer"></div>
    <div class="skeleton-body">
      <div class="skeleton-line skeleton-line--title skeleton-shimmer"></div>
      <div class="skeleton-line skeleton-line--text skeleton-shimmer"></div>
      <div class="skeleton-line skeleton-line--short skeleton-shimmer"></div>
      <div class="skeleton-footer">
        <div class="skeleton-price skeleton-shimmer"></div>
        <div class="skeleton-btn skeleton-shimmer"></div>
      </div>
    </div>
  `;
  return card;
}

function createProductCard(product, delayIndex) {
  const card = document.createElement("article");
  card.className = "product-card fade-in";
  card.style.animationDelay = `${delayIndex * 50}ms`;

  card.innerHTML = `
    <div class="product-card__media">
      <img
        src="${product.image}"
        alt="${product.name}"
        class="product-card__image"
        loading="lazy"
      />
      <span class="product-card__theme">${product.theme}</span>
    </div>
    <div class="product-card__body">
      <h3 class="product-card__title">${product.name}</h3>
      <p class="product-card__description">${product.description}</p>
      <div class="product-card__footer">
        <span class="product-card__price">$${product.price}</span>
        <button class="btn-add" type="button" data-id="${product.id}">Agregar</button>
      </div>
    </div>
  `;

  const addButton = card.querySelector(".btn-add");
  addButton.addEventListener("click", () => {
    cartItems += 1;
    cartCountEl.textContent = cartItems;
    addButton.textContent = "Agregado";
    addButton.classList.add("is-added");
    setTimeout(() => {
      addButton.textContent = "Agregar";
      addButton.classList.remove("is-added");
    }, 900);
  });

  return card;
}

function fetchProductsBatch(start, count) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(ALL_PRODUCTS.slice(start, start + count));
    }, SIMULATED_DELAY_MS);
  });
}

async function loadMoreProducts(batchSize) {
  if (isLoading || loadedCount >= ALL_PRODUCTS.length) return;

  isLoading = true;
  const remaining = ALL_PRODUCTS.length - loadedCount;
  const countToLoad = Math.min(batchSize, remaining);

  // Mostrar Skeleton Loaders mientras se espera la "respuesta"
  const skeletons = Array.from({ length: countToLoad }, () => createSkeletonCard());
  skeletons.forEach((skeleton) => productGrid.appendChild(skeleton));

  const products = await fetchProductsBatch(loadedCount, countToLoad);

  // Reemplazar cada skeleton con su tarjeta de producto con animación fade-in
  products.forEach((product, idx) => {
    const productCard = createProductCard(product, idx);
    productGrid.replaceChild(productCard, skeletons[idx]);
  });

  loadedCount += products.length;
  catalogCount.textContent = `Mostrando ${loadedCount} de ${ALL_PRODUCTS.length} productos`;
  isLoading = false;

  if (loadedCount >= ALL_PRODUCTS.length) {
    endMessage.classList.remove("hidden");
    observer.disconnect();
  }
}

// Infinite Scroll con IntersectionObserver
const observer = new IntersectionObserver(
  (entries) => {
    if (entries[0].isIntersecting) {
      loadMoreProducts(SCROLL_BATCH_SIZE);
    }
  },
  {
    rootMargin: "120px"
  }
);

// Menú móvil
menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// Carga inicial de al menos 10 productos
document.addEventListener("DOMContentLoaded", async () => {
  await loadMoreProducts(INITIAL_BATCH_SIZE);
  observer.observe(scrollSentinel);
});


// Pop-up GIF minimizable
document.addEventListener("DOMContentLoaded", () => {
  const gifPopup = document.getElementById("gif-popup");
  const gifPopupToggle = document.getElementById("gif-popup-toggle");

  if (gifPopup && gifPopupToggle) {
    gifPopupToggle.addEventListener("click", () => {
      const isMinimized = gifPopup.classList.toggle("is-minimized");
      gifPopupToggle.setAttribute("aria-expanded", String(!isMinimized));
      gifPopupToggle.setAttribute("aria-label", isMinimized ? "Restaurar ventana" : "Minimizar ventana");
      gifPopupToggle.setAttribute("title", isMinimized ? "Restaurar" : "Minimizar");
      gifPopupToggle.innerHTML = `<span aria-hidden="true">${isMinimized ? "+" : "−"}</span>`;
    });
  }
});

// Video del banner, banda de reproducción y visibilidad del pop-up al hacer scroll
document.addEventListener("DOMContentLoaded", () => {
  const heroVideo = document.getElementById("hero-video");
  const heroVideoWrap = document.getElementById("hero-video-wrap");
  const nowPlayingBar = document.getElementById("now-playing-bar");
  const videoToggleBtn = document.getElementById("video-toggle-btn");
  const gifPopup = document.getElementById("gif-popup");

  if (heroVideo) {
    heroVideo.volume = 0.35;
    heroVideo.play().catch(() => {
      heroVideo.muted = true;
      heroVideo.play().catch(() => {});
    });
  }

  const updateScrollState = () => {
    const scrolled = window.scrollY > 140;
    if (heroVideoWrap) heroVideoWrap.classList.toggle("is-hidden", scrolled);
    if (nowPlayingBar) nowPlayingBar.classList.toggle("is-visible", scrolled);
    if (gifPopup) gifPopup.classList.toggle("is-visible", scrolled);
  };

  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();

  if (heroVideo && videoToggleBtn) {
    videoToggleBtn.addEventListener("click", () => {
      if (heroVideo.paused) {
        if (heroVideo.muted) {
          heroVideo.muted = false;
          heroVideo.volume = 0.35;
        }
        heroVideo.play();
        videoToggleBtn.textContent = "Pausar";
      } else {
        heroVideo.pause();
        videoToggleBtn.textContent = "Reproducir";
      }
    });
  }
});
