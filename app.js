const INITIAL_BATCH_SIZE = 10;
const SCROLL_BATCH_SIZE = 6;
const SIMULATED_DELAY_MS = 1200;
const CART_STORAGE_KEY = "akibashop_cart";

// Lista extensible de GIFs para el pop-up SOS Brigade (reproducción aleatoria)
const SOS_BRIGADE_GIFS = [
  {
    src: "src/gifs/haruhi-dance.gif",
    alt: "Baile de Haruhi Suzumiya",
    title: "SOS Brigade ✨"
  },
  {
    src: "src/gifs/jvne-style.gif",
    alt: "Baile Jvne 3pg",
    title: "SOS Brigade ✨"
  },
  {
    src: "src/gifs/lucky-dance.gif",
    alt: "las estrellas suertudas",
    title: "SOS Brigade ✨"
  },
  {
    src: "src/gifs/nga-dance.gif",
    alt: "quien sos",
    title: "SOS Brigade ✨"
  },
  {
    src: "src/gifs/opm-dance.gif",
    alt: "El pelon y sus amigos",
    title: "SOS Brigade ✨"
  },
  {
    src: "src/gifs/s3rl-is-back.gif",
    alt: "Mi carnal ete serl",
    title: "SOS Brigade ✨"
  },
  {
    src: "src/gifs/tari-dance.gif",
    alt: "Vieja babosa",
    title: "SOS Brigade ✨"
  },
  {
    src: "src/gifs/that-dance.gif",
    alt: "Te acuerdas del 2020?",
    title: "SOS Brigade ✨"
  },
  {
    src: "src/gifs/true-another.gif ",
    alt: "Si another fueran los amigos que hicimos en el camino",
    title: "SOS Brigade ✨"
  },
  {
    src: "src/gifs/anime-404.gif",
    alt: "Un monton de perdedores bailando",
    title: "SOS Brigade ✨"
  },
  {
    src: "src/gifs/homura-sinaloa.gif",
    alt: "aguas wey que llueven los balazos",
    title: "SOS Brigade ✨"
  },
  {
    src: "src/gifs/bnhav-dance.gif",
    alt: "Esos desgraciados que vigilaban",
    title: "SOS Brigade ✨"
  },
  {
    src: "src/gifs/another-dance.gif",
    alt: "Ya ni se a quien puse aqui",
    title: "SOS Brigade ✨"
  },
  // Agrega más entradas { src, alt, title } aquí en el futuro
];

// Catálogo de 28 productos reales basados en src/imagenes/
const ALL_PRODUCTS = [
  {
    id: 1,
    name: "Peluches Coleccionables Nommi (Blind Box)",
    theme: "Nommi / HiTOY",
    price: "24.99",
    description: "Caja sorpresa con peluche de colección estilo kawaii y acabados suaves.",
    image: "src/imagenes/2123627485220729197_1.jpg"
  },
  {
    id: 2,
    name: "Set Minifiguras Chibi Fullmetal Alchemist",
    theme: "Fullmetal Alchemist",
    price: "54.99",
    description: "Colección de 6 minifiguras: Edward, Alphonse, Mustang, Hawkeye, Hughes y Ling.",
    image: "src/imagenes/2125425262108037534_1.jpg"
  },
  {
    id: 3,
    name: "figma Okarun (Forma Yokai)",
    theme: "Dandadan",
    price: "79.99",
    description: "Figura articulada de acción de Okarun en su transformación Yokai.",
    image: "src/imagenes/2125416875198701745_3.jpg"
  },
  {
    id: 4,
    name: "Figura a Escala Elaina (F:NEX)",
    theme: "Majo no Tabitabi",
    price: "149.99",
    description: "Figura detallada de Elaina con su atuendo de bruja viajera y escoba.",
    image: "src/imagenes/2125425767752319012_1.jpg"
  },
  {
    id: 5,
    name: "Figura Marcille Donato (Edición Especial)",
    theme: "Dungeon Meshi",
    price: "44.99",
    description: "Figura de Marcille Donato disfrutando un festín de calabozo.",
    image: "src/imagenes/2126013317512675750_1.jpg"
  },
  {
    id: 6,
    name: "Set Figuras Bunny Girl Watanare",
    theme: "Watanare",
    price: "119.99",
    description: "Trío de figuras Bunny Girl de Renako Amaori, Mai Oduka y Ajisai Sena.",
    image: "src/imagenes/2125424797647507710_1.jpg"
  },
  {
    id: 7,
    name: "Pase Especial Nendoroid Funs",
    theme: "Good Smile",
    price: "19.99",
    description: "Artículo conmemorativo del evento oficial Nendoroid Funs de Good Smile Company.",
    image: "src/imagenes/2125285871142228171_1.jpg"
  },
  {
    id: 8,
    name: "Pack Preorden Nendoroid & Peluches",
    theme: "Good Smile",
    price: "64.99",
    description: "Selección destacada con Yoshiki, Witch Hat Atelier, Rice Shower y Mint Fantôme.",
    image: "src/imagenes/2123956678601146730_1.jpg"
  },
  {
    id: 9,
    name: "Set Nendoroid Chou Kaguya-hime!",
    theme: "Chou Kaguya-hime!",
    price: "134.99",
    description: "Trío de Nendoroids articulados de Yachiyo, Kaguya e Iroha con escenario.",
    image: "src/imagenes/2126153563101401346_1.jpg"
  },
  {
    id: 10,
    name: "Diorama Hangar Modular con LED",
    theme: "Diorama Mecha",
    price: "59.99",
    description: "Base de exhibición modular iluminada con LEDs para figuras y mechas.",
    image: "src/imagenes/2123628916925432234_1.jpg"
  },
  {
    id: 11,
    name: "Set Peluches Kirby con Warp Star",
    theme: "Kirby",
    price: "39.99",
    description: "Peluches oficiales de Kirby montado sobre su clásica estrella Warp Star.",
    image: "src/imagenes/2125363949071745059_1.jpg"
  },
  {
    id: 12,
    name: "Set Nendoroid Frieren, Fern y Stark",
    theme: "Sousou no Frieren",
    price: "139.99",
    description: "El grupo completo de Sousou no Frieren en formato Nendoroid junto a la fogata.",
    image: "src/imagenes/2126103806559613327_1.jpg"
  },
  {
    id: 13,
    name: "figma Caballero Fluted Armor",
    theme: "Demon's Souls",
    price: "109.99",
    description: "Figura articulada del caballero de Demon's Souls con armas y escudos intercambiables.",
    image: "src/imagenes/2126150549900861520_1.jpg"
  },
  {
    id: 14,
    name: "Set Nendoroid Grupo Dungeon Meshi",
    theme: "Dungeon Meshi",
    price: "159.99",
    description: "Colección Nendoroid de Laios, Senshi, Marcille y Chilchuck listos para cocinar.",
    image: "src/imagenes/2126106245752856986_1.jpg"
  },
  {
    id: 15,
    name: "Tren Transformable Milky☆Subway",
    theme: "Milky☆Subway",
    price: "74.99",
    description: "Set de tren espacial transformable con 7 minifiguras de la tripulación.",
    image: "src/imagenes/2125064884601663901_1.jpg"
  },
  {
    id: 16,
    name: "Colección Fantasía Holiday Gift",
    theme: "Good Smile",
    price: "89.99",
    description: "Edición especial con Shiro, Holo, Ram y Nanachi & Mitty.",
    image: "src/imagenes/2123869003898601636_1.jpg"
  },
  {
    id: 17,
    name: "Colección Racing Miku GT Project",
    theme: "Hatsune Miku",
    price: "94.99",
    description: "Chaqueta, bolso, gorra, peluche y acrílicos oficiales de Racing Miku.",
    image: "src/imagenes/2126405741737037982_1.jpg"
  },
  {
    id: 18,
    name: "figma Okarun (Pose de Combate)",
    theme: "Dandadan",
    price: "79.99",
    description: "Figura articulada de Okarun en pose dinámica de ataque.",
    image: "src/imagenes/2125416875198701745_1.jpg"
  },
  {
    id: 19,
    name: "Set Nendoroid Guerreras Mágicas",
    theme: "Magic Knight Rayearth",
    price: "144.99",
    description: "Nendoroids de Hikaru, Umi, Fuu y Mokona con espadas y expresiones.",
    image: "src/imagenes/2125786739927089637_1.jpg"
  },
  {
    id: 20,
    name: "figma Vash the Stampede",
    theme: "Trigun Stampede",
    price: "89.99",
    description: "Figura articulada de Vash con su abrigo rojo, revólver y rostros intercambiables.",
    image: "src/imagenes/2126149115201442086_1.jpg"
  },
  {
    id: 21,
    name: "Tablas de Skate Junji Ito Collection",
    theme: "Junji Ito",
    price: "69.99",
    description: "Tablas coleccionables con ilustraciones de Tomie y Slug Girl.",
    image: "src/imagenes/2125797214630887807_1.jpg"
  },
  {
    id: 22,
    name: "Nendoroid Hatsune Miku Electric Love",
    theme: "Vocaloid",
    price: "54.99",
    description: "Nendoroid de Hatsune Miku con corona, micrófono y gato negro.",
    image: "src/imagenes/2125787395274547580_1.jpg"
  },
  {
    id: 23,
    name: "Figura a Escala Haruhi Suzumiya (F:NEX)",
    theme: "Haruhi Suzumiya",
    price: "139.99",
    description: "Figura de Haruhi Suzumiya con uniforme escolar, brazalete de líder y base temática.",
    image: "src/imagenes/2125424292858937777_1.jpg"
  },
  {
    id: 24,
    name: "Nendoroid Plana",
    theme: "Blue Archive",
    price: "52.99",
    description: "Nendoroid de Plana con paraguas táctico, pudín y base personalizada.",
    image: "src/imagenes/2125788901356736625_1.jpg"
  },
  {
    id: 25,
    name: "Caja Misteriosa Nendoroid Funs 2026",
    theme: "Good Smile",
    price: "49.99",
    description: "Preventa misteriosa de la línea Nendoroid Funs diciembre 2026.",
    image: "src/imagenes/2126224892949409989_1.jpg"
  },
  {
    id: 26,
    name: "Diorama Campo de Batalla en Ruinas",
    theme: "Diorama",
    price: "34.99",
    description: "Escenario modular con fondo de ciudad en llamas para fotografía de figuras.",
    image: "src/imagenes/2123629683166044501_1.jpg"
  },
  {
    id: 27,
    name: "Peluche Chocopuni Nanoha Takamachi",
    theme: "Lyrical Nanoha",
    price: "32.99",
    description: "Peluche oficial Chocopuni de Nanoha Takamachi con su traje mágico.",
    image: "src/imagenes/2125061884755751266_3.jpg"
  },
  {
    id: 28,
    name: "Figura Coleccionable Astro Bot",
    theme: "Astro Bot",
    price: "64.99",
    description: "Figura de Astro Bot sobre nube acompañado de Barkster y su bot asistente.",
    image: "src/imagenes/2126152055916048521_1.jpg"
  }
];

const productGrid = document.getElementById("product-grid");
const catalogCount = document.getElementById("catalog-count");
const scrollSentinel = document.getElementById("scroll-sentinel");
const endMessage = document.getElementById("end-message");
const cartCountEl = document.getElementById("cart-count");
const cartBtn = document.getElementById("cart-btn");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-backdrop");
const cartCloseBtn = document.getElementById("cart-close-btn");
const cartExploreBtn = document.getElementById("cart-explore-btn");
const cartItemsList = document.getElementById("cart-items-list");
const cartEmpty = document.getElementById("cart-empty");
const cartDrawerFooter = document.getElementById("cart-drawer-footer");
const cartDrawerCount = document.getElementById("cart-drawer-count");
const cartTotalEl = document.getElementById("cart-total");
const cartClearBtn = document.getElementById("cart-clear-btn");
const cartCheckoutBtn = document.getElementById("cart-checkout-btn");
const cartFeedback = document.getElementById("cart-feedback");
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

let loadedCount = 0;
let isLoading = false;
let cart = loadCart();

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Ignorar errores de almacenamiento en modo privado
  }
}

function getCartItemCount() {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
}

function renderCart() {
  const totalCount = getCartItemCount();
  if (cartCountEl) cartCountEl.textContent = totalCount;
  if (cartDrawerCount) cartDrawerCount.textContent = totalCount;

  if (!cartItemsList || !cartEmpty || !cartDrawerFooter || !cartTotalEl) return;

  if (cart.length === 0) {
    cartEmpty.classList.remove("hidden");
    cartItemsList.classList.add("hidden");
    cartDrawerFooter.classList.add("hidden");
    cartItemsList.innerHTML = "";
    cartTotalEl.textContent = "$0.00";
    return;
  }

  cartEmpty.classList.add("hidden");
  cartItemsList.classList.remove("hidden");
  cartDrawerFooter.classList.remove("hidden");
  cartTotalEl.textContent = `$${getCartTotal().toFixed(2)}`;

  cartItemsList.innerHTML = "";
  cart.forEach((item) => {
    const li = document.createElement("li");
    li.className = "cart-item";

    const lineSubtotal = (Number(item.price) * item.quantity).toFixed(2);
    li.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="cart-item__img" />
      <div class="cart-item__info">
        <div class="cart-item__top">
          <span class="cart-item__title">${item.name}</span>
          <button class="cart-item__remove" type="button" aria-label="Eliminar ${item.name}">Eliminar</button>
        </div>
        <div class="cart-item__bottom">
          <div class="cart-item__qty" role="group" aria-label="Cantidad de ${item.name}">
            <button class="cart-item__qty-btn" type="button" data-action="dec" aria-label="Disminuir cantidad">−</button>
            <span class="cart-item__qty-val">${item.quantity}</span>
            <button class="cart-item__qty-btn" type="button" data-action="inc" aria-label="Aumentar cantidad">+</button>
          </div>
          <span class="cart-item__price">$${lineSubtotal}</span>
        </div>
      </div>
    `;

    li.querySelector('[data-action="dec"]').addEventListener("click", () => {
      updateCartItemQty(item.id, -1);
    });
    li.querySelector('[data-action="inc"]').addEventListener("click", () => {
      updateCartItemQty(item.id, 1);
    });
    li.querySelector(".cart-item__remove").addEventListener("click", () => {
      removeCartItem(item.id);
    });

    cartItemsList.appendChild(li);
  });
}

function addToCart(product) {
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      theme: product.theme,
      quantity: 1
    });
  }
  hideCartFeedback();
  saveCart();
  renderCart();
}

function updateCartItemQty(productId, delta) {
  const item = cart.find((entry) => entry.id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    cart = cart.filter((entry) => entry.id !== productId);
  }
  saveCart();
  renderCart();
}

function removeCartItem(productId) {
  cart = cart.filter((entry) => entry.id !== productId);
  saveCart();
  renderCart();
}

function clearCart() {
  cart = [];
  saveCart();
  renderCart();
}

function showCartFeedback(message) {
  if (!cartFeedback) return;
  cartFeedback.textContent = message;
  cartFeedback.classList.remove("hidden");
}

function hideCartFeedback() {
  if (!cartFeedback) return;
  cartFeedback.textContent = "";
  cartFeedback.classList.add("hidden");
}

function openCartDrawer() {
  if (!cartDrawer || !cartBackdrop) return;
  hideCartFeedback();
  renderCart();
  cartDrawer.classList.add("is-open");
  cartBackdrop.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartBackdrop.setAttribute("aria-hidden", "false");
  if (cartBtn) cartBtn.setAttribute("aria-expanded", "true");
  if (cartCloseBtn) cartCloseBtn.focus();
}

function closeCartDrawer() {
  if (!cartDrawer || !cartBackdrop) return;
  cartDrawer.classList.remove("is-open");
  cartBackdrop.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartBackdrop.setAttribute("aria-hidden", "true");
  if (cartBtn) {
    cartBtn.setAttribute("aria-expanded", "false");
    cartBtn.focus();
  }
}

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
    addToCart(product);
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

// Eventos del carrito
if (cartBtn) {
  cartBtn.setAttribute("aria-expanded", "false");
  cartBtn.addEventListener("click", openCartDrawer);
}
if (cartCloseBtn) cartCloseBtn.addEventListener("click", closeCartDrawer);
if (cartBackdrop) cartBackdrop.addEventListener("click", closeCartDrawer);
if (cartExploreBtn) cartExploreBtn.addEventListener("click", closeCartDrawer);
if (cartClearBtn) {
  cartClearBtn.addEventListener("click", () => {
    clearCart();
    hideCartFeedback();
  });
}
if (cartCheckoutBtn) {
  cartCheckoutBtn.addEventListener("click", () => {
    if (cart.length === 0) return;
    const count = getCartItemCount();
    const total = getCartTotal().toFixed(2);
    clearCart();
    showCartFeedback(`¡Pedido simulado (${count} art., $${total}) realizado con éxito!`);
  });
}
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && cartDrawer?.classList.contains("is-open")) {
    closeCartDrawer();
  }
});

// Carga inicial de al menos 10 productos y estado inicial del carrito
document.addEventListener("DOMContentLoaded", async () => {
  renderCart();
  await loadMoreProducts(INITIAL_BATCH_SIZE);
  observer.observe(scrollSentinel);
});

// Pop-up GIF minimizable (retraído por defecto y preparado para GIFs aleatorios)
document.addEventListener("DOMContentLoaded", () => {
  const gifPopup = document.getElementById("gif-popup");
  const gifPopupToggle = document.getElementById("gif-popup-toggle");
  const gifPopupShuffle = document.getElementById("gif-popup-shuffle");
  const gifPopupImg = document.getElementById("gif-popup-img");
  const gifPopupTitle = document.getElementById("gif-popup-title");
  let currentGifIndex = -1;

  function pickRandomGifIndex() {
    if (SOS_BRIGADE_GIFS.length <= 1) return 0;
    let nextIndex = Math.floor(Math.random() * SOS_BRIGADE_GIFS.length);
    while (nextIndex === currentGifIndex) {
      nextIndex = Math.floor(Math.random() * SOS_BRIGADE_GIFS.length);
    }
    return nextIndex;
  }

  function showRandomGif() {
    if (!SOS_BRIGADE_GIFS.length || !gifPopupImg) return;
    currentGifIndex = pickRandomGifIndex();
    const selected = SOS_BRIGADE_GIFS[currentGifIndex];
    gifPopupImg.src = selected.src;
    gifPopupImg.alt = selected.alt;
    if (gifPopupTitle && selected.title) {
      gifPopupTitle.textContent = selected.title;
    }
  }

  function syncGifPopupToggle(isMinimized) {
    if (!gifPopupToggle) return;
    gifPopupToggle.setAttribute("aria-expanded", String(!isMinimized));
    gifPopupToggle.setAttribute("aria-label", isMinimized ? "Restaurar ventana" : "Minimizar ventana");
    gifPopupToggle.setAttribute("title", isMinimized ? "Restaurar" : "Minimizar");
    gifPopupToggle.innerHTML = `<span aria-hidden="true">${isMinimized ? "+" : "−"}</span>`;
  }

  if (gifPopup && gifPopupToggle) {
    gifPopup.classList.add("is-minimized");
    syncGifPopupToggle(true);
    showRandomGif();

    gifPopupToggle.addEventListener("click", () => {
      const isMinimized = gifPopup.classList.toggle("is-minimized");
      syncGifPopupToggle(isMinimized);
      if (!isMinimized) {
        showRandomGif();
      }
    });

    if (gifPopupShuffle) {
      gifPopupShuffle.addEventListener("click", showRandomGif);
    }
  }
});

// Video del banner, botón de mute, banda retro de reproducción y visibilidad del pop-up al hacer scroll
document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".header");
  const heroVideo = document.getElementById("hero-video");
  const heroVideoWrap = document.getElementById("hero-video-wrap");
  const heroMuteBtn = document.getElementById("hero-mute-btn");
  const nowPlayingBar = document.getElementById("now-playing-bar");
  const videoToggleBtn = document.getElementById("video-toggle-btn");
  const gifPopup = document.getElementById("gif-popup");

  const syncHeaderHeight = () => {
    if (header) {
      document.documentElement.style.setProperty("--header-height", `${header.offsetHeight}px`);
    }
  };
  syncHeaderHeight();
  window.addEventListener("resize", syncHeaderHeight);

  const syncMuteButton = () => {
    if (!heroVideo || !heroMuteBtn) return;
    const isMuted = heroVideo.muted || heroVideo.volume === 0;
    const iconOn = heroMuteBtn.querySelector(".hero__mute-icon--on");
    const iconOff = heroMuteBtn.querySelector(".hero__mute-icon--off");
    const label = heroMuteBtn.querySelector(".hero__mute-label");

    heroMuteBtn.classList.toggle("is-muted", isMuted);
    heroMuteBtn.setAttribute("aria-pressed", String(isMuted));
    heroMuteBtn.setAttribute(
      "aria-label",
      isMuted ? "Activar sonido del banner" : "Silenciar sonido del banner"
    );
    heroMuteBtn.setAttribute("title", isMuted ? "Activar sonido" : "Silenciar sonido");
    if (iconOn) iconOn.classList.toggle("hidden", isMuted);
    if (iconOff) iconOff.classList.toggle("hidden", !isMuted);
    if (label) label.textContent = isMuted ? "Silenciado" : "Sonido";
  };

  const syncPlaybackUI = () => {
    if (!heroVideo) return;
    const isPaused = heroVideo.paused;
    if (videoToggleBtn) {
      videoToggleBtn.textContent = isPaused ? "Reproducir" : "Pausar";
    }
    if (nowPlayingBar) {
      nowPlayingBar.classList.toggle("is-paused", isPaused);
    }
  };

  if (heroVideo) {
    heroVideo.volume = 0.35;
    heroVideo.play().catch(() => {
      heroVideo.muted = true;
      heroVideo.play().catch(() => {});
      syncMuteButton();
    });
    heroVideo.addEventListener("volumechange", syncMuteButton);
    heroVideo.addEventListener("play", syncPlaybackUI);
    heroVideo.addEventListener("pause", syncPlaybackUI);
    syncMuteButton();
    syncPlaybackUI();
  }

  if (heroVideo && heroMuteBtn) {
    heroMuteBtn.addEventListener("click", () => {
      if (heroVideo.muted || heroVideo.volume === 0) {
        heroVideo.muted = false;
        if (heroVideo.volume === 0) heroVideo.volume = 0.35;
        if (heroVideo.paused) {
          heroVideo.play().catch(() => {});
        }
      } else {
        heroVideo.muted = true;
      }
      syncMuteButton();
    });
  }

  const updateScrollState = () => {
    const scrolled = window.scrollY > 140;
    if (heroVideoWrap) heroVideoWrap.classList.toggle("is-hidden", scrolled);
    if (heroMuteBtn) heroMuteBtn.classList.toggle("is-hidden", scrolled);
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
        heroVideo.play().catch(() => {});
      } else {
        heroVideo.pause();
      }
      syncPlaybackUI();
      syncMuteButton();
    });
  }
});
