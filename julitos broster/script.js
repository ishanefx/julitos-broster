/* =========================================================
   JULITO'S BROASTERS — script.js (v2)
   1. Datos de la carta (incluye bebidas)
   2. Render de tarjetas + filtrado por categoría
   3. Modal de producto (imagen, cantidad, pedido por WhatsApp)
   4. Carrusel del hero
   5. Menú hamburguesa (móvil)
   ========================================================= */

const WHATSAPP_NUMBER = '51999999999'; // TODO: reemplazar por el número real de Julito's Broasters

document.addEventListener('DOMContentLoaded', () => {
  initMenu();
  initModal();
  initHeroCarousel();
  initMobileNav();
});

/* =========================================================
   1. DATOS DE LA CARTA
   Cada plato: id, name, desc, price, icon (emoji de la tarjeta)
   ========================================================= */
const MENU_DATA = [
  {
    id: 'broaster',
    label: 'Pollo Broaster y Mostritos',
    style: 'yellow',
    icon: '🍗',
    items: [
      { id: 'br-alita', name: 'Alita', desc: 'Presa de pollo broaster crocante, sazonada con la receta de la casa.', price: 7.00 },
      { id: 'br-pierna', name: 'Pierna', desc: 'Presa de pollo broaster crocante, sazonada con la receta de la casa.', price: 8.00 },
      { id: 'br-encuentro', name: 'Encuentro', desc: 'Presa de pollo broaster crocante, sazonada con la receta de la casa.', price: 8.00 },
      { id: 'br-pecho', name: 'Pecho', desc: 'Presa de pollo broaster crocante, sazonada con la receta de la casa.', price: 9.00 },
      { id: 'br-mostrito-encuentro', name: 'Mostrito Encuentro', desc: '1 presa de encuentro + papas fritas + ensalada fresca.', price: 10.50 },
      { id: 'br-mostrito-pierna', name: 'Mostrito Pierna', desc: '1 presa de pierna + papas fritas + ensalada fresca.', price: 10.50 },
      { id: 'br-mostrito-pecho', name: 'Mostrito Pecho', desc: '1 presa de pecho + papas fritas + ensalada fresca.', price: 11.50 },
    ],
  },
  {
    id: 'combos',
    label: 'Combos de Pollo',
    style: 'purple',
    icon: '🍱',
    items: [
      { id: 'co-1', name: 'Combo 1', desc: '3 piezas de pollo broaster + papas fritas + ensalada + gaseosa personal.', price: 17.00 },
      { id: 'co-2', name: 'Combo 2', desc: '6 piezas de pollo broaster + papas fritas + ensalada + gaseosa 1½ L.', price: 34.00 },
      { id: 'co-3', name: 'Combo 3', desc: '6 piezas de pollo broaster + papas fritas + ensalada + chaufa + gaseosa 1½ L.', price: 39.00 },
      { id: 'co-familiar', name: 'Combo Familiar', desc: '10 porciones de pollo + 2 porciones de papas + ensalada gigante + gaseosa 3 L Pepsi + cremas.', price: 55.00 },
    ],
  },
  {
    id: 'alitas',
    label: 'Alitas y Muslitos',
    style: 'purple',
    icon: '🔥',
    items: [
      { id: 'al-bbq-1', name: 'Alitas BBQ', desc: '1 alita + 6 muslitos bañados en salsa BBQ + papas + ensalada.', price: 16.00 },
      { id: 'al-bufalo-1', name: 'Alitas Búfalo', desc: '1 alita + 6 muslitos bañados en salsa búfalo + papas + ensalada.', price: 16.00 },
      { id: 'al-crocante-1', name: 'Alitas Crocantes', desc: '1 alita + 6 muslitos crocantes + papas + ensalada.', price: 15.00 },
      { id: 'al-bbq-2', name: 'Alitas BBQ x2', desc: '2 alitas + 10 muslitos bañados en salsa BBQ + papas + ensalada.', price: 22.00 },
      { id: 'al-bufalo-2', name: 'Alitas Búfalo x2', desc: '2 alitas + 10 muslitos bañados en salsa búfalo + papas + ensalada.', price: 22.00 },
      { id: 'al-crocante-2', name: 'Alitas Crocantes x2', desc: '2 alitas + 10 muslitos crocantes + papas + ensalada.', price: 21.00 },
      { id: 'al-bbq-3', name: 'Alitas BBQ x3', desc: '3 alitas + 15 muslitos bañados en salsa BBQ + papas + ensalada.', price: 28.00 },
      { id: 'al-bufalo-3', name: 'Alitas Búfalo x3', desc: '3 alitas + 15 muslitos bañados en salsa búfalo + papas + ensalada.', price: 28.00 },
      { id: 'al-crocante-3', name: 'Alitas Crocantes x3', desc: '3 alitas + 15 muslitos crocantes + papas + ensalada.', price: 27.00 },
      { id: 'al-mostro-bbq', name: 'Combo Mostro BBQ', desc: 'Porción individual de alitas BBQ con guarniciones.', price: 17.00 },
      { id: 'al-bbq-mixto', name: 'Combo BBQ Mixto', desc: 'Mix de alitas y muslitos BBQ con guarniciones.', price: 24.00 },
    ],
  },
  {
    id: 'criollos',
    label: 'Platos Criollos',
    style: 'purple',
    icon: '🍛',
    items: [
      { id: 'cr-lomo-saltado', name: 'Lomo Saltado', desc: 'Clásico salteado de carne, cebolla y tomate, con papas fritas y arroz.', price: 12.00 },
      { id: 'cr-lomo-mixto', name: 'Lomo Mixto', desc: 'Lomo saltado combinado con pollo, papas fritas y arroz.', price: 13.00 },
      { id: 'cr-lomo-pobre', name: 'Lomo a lo Pobre', desc: 'Lomo saltado con huevo frito, plátano y papas fritas.', price: 14.00 },
      { id: 'cr-lomo-chaufa', name: 'Lomo c/ Chaufa', desc: 'Lomo saltado acompañado de arroz chaufa.', price: 15.00 },
      { id: 'cr-saltado-pollo', name: 'Saltado de Pollo', desc: 'Salteado de pollo, cebolla y tomate, con papas fritas y arroz.', price: 11.00 },
      { id: 'cr-tallarin-carne', name: 'Tallarín Saltado de Carne', desc: 'Tallarines saltados con carne y verduras al estilo criollo.', price: 12.00 },
      { id: 'cr-tallarin-pollo', name: 'Tallarín Saltado de Pollo', desc: 'Tallarines saltados con pollo y verduras al estilo criollo.', price: 11.00 },
      { id: 'cr-chaufa-pollo', name: 'Chaufa de Pollo', desc: 'Arroz chaufa preparado con trozos de pollo.', price: 10.00 },
      { id: 'cr-chaufa-carne', name: 'Chaufa de Carne', desc: 'Arroz chaufa preparado con trozos de carne.', price: 11.00 },
      { id: 'cr-chaufa-mixto', name: 'Chaufa Mixto', desc: 'Arroz chaufa con pollo y carne.', price: 13.00 },
      { id: 'cr-pechuga-papas', name: 'Pechuga c/ Papas', desc: 'Pechuga de pollo a la plancha con papas fritas.', price: 9.00 },
      { id: 'cr-pechuga-pobre', name: 'Pechuga a lo Pobre', desc: 'Pechuga a la plancha con huevo, plátano y papas fritas.', price: 11.00 },
      { id: 'cr-bistec-papas', name: 'Bistec c/ Papas', desc: 'Bistec de carne a la plancha con papas fritas.', price: 10.00 },
      { id: 'cr-bistec-pobre', name: 'Bistec a lo Pobre', desc: 'Bistec a la plancha con huevo, plátano y papas fritas.', price: 12.50 },
    ],
  },
  {
    id: 'promos',
    label: 'Promociones',
    style: 'yellow',
    icon: '🎉',
    items: [
      { id: 'pr-chicharron', name: 'Chicharrón de Pollo', desc: 'Trozos de pollo apanado y frito, con papas + arroz + ensalada.', price: 9.00 },
      { id: 'pr-salchi', name: "Salchi Julito's", desc: 'Salchicha de pollo + papas fritas + arroz + ensalada.', price: 10.50 },
      { id: 'pr-broaster-pobre', name: 'Broaster a lo Pobre', desc: '1 pieza de pecho broaster + papas + huevo + plátano + ensalada.', price: 12.00 },
      { id: 'pr-broaster-extremo', name: 'Broaster Extremo', desc: '1 pieza de pecho broaster + papas + huevo + plátano + hot dog + chorizo + ensalada.', price: 14.00 },
      { id: 'pr-salchidoble', name: 'Salchidoble', desc: '2 piezas de pollo broaster + papas fritas + ensalada + gaseosa.', price: 16.50 },
    ],
  },
  {
    id: 'bebidas',
    label: 'Bebidas y Gaseosas',
    style: 'yellow',
    icon: '🥤',
    items: [
      { id: 'be-chicha-vaso', name: 'Chicha Morada Artesanal (Vaso)', desc: 'Preparada en casa con maíz morado, piña y especias.', price: 4.00, icon: '🍹' },
      { id: 'be-chicha-jarra', name: 'Chicha Morada Artesanal (Jarra 1L)', desc: 'Preparada en casa con maíz morado, piña y especias.', price: 7.50, icon: '🍹' },
      { id: 'be-maracuya-vaso', name: 'Jugo de Maracuyá (Vaso)', desc: 'Jugo natural de maracuyá recién preparado.', price: 5.00, icon: '🧃' },
      { id: 'be-maracuya-jarra', name: 'Jugo de Maracuyá (Jarra 1L)', desc: 'Jugo natural de maracuyá recién preparado.', price: 8.00, icon: '🧃' },
      { id: 'be-lucuma', name: 'Jugo de Lúcuma', desc: 'Jugo natural de lúcuma, cremoso y dulce.', price: 5.00, icon: '🧃' },
      { id: 'be-emoliente', name: 'Emoliente', desc: 'Bebida caliente tradicional a base de hierbas.', price: 3.50, icon: '☕' },
      { id: 'be-infusiones', name: 'Infusiones', desc: 'Selección de infusiones calientes de hierbas naturales.', price: 3.50, icon: '☕' },
      { id: 'be-gaseosa-personal', name: 'Gaseosa Personal', desc: 'Inca Kola, Coca-Cola o Pepsi, presentación personal.', price: 4.00, icon: '🥤' },
      { id: 'be-gaseosa-1-5l', name: 'Gaseosa 1.5 L', desc: 'Inca Kola, Coca-Cola o Pepsi, presentación 1.5 litros.', price: 9.00, icon: '🥤' },
      { id: 'be-gaseosa-3l', name: 'Gaseosa 3 L', desc: 'Inca Kola, Coca-Cola o Pepsi, presentación 3 litros.', price: 13.00, icon: '🥤' },
      { id: 'be-cerveza-nacional', name: 'Cerveza Nacional', desc: 'Selección de cervezas nacionales bien heladas.', price: 5.50, icon: '🍺' },
      { id: 'be-cerveza-importada', name: 'Cerveza Importada', desc: 'Selección de cervezas importadas bien heladas.', price: 6.50, icon: '🍺' },
    ],
  },
];

// Índice plano para búsquedas rápidas por id desde el modal
const MENU_INDEX = {};
MENU_DATA.forEach(category => {
  category.items.forEach(item => {
    MENU_INDEX[item.id] = { ...item, category: category.label, style: category.style, icon: item.icon || category.icon };
  });
});

/* =========================================================
   2. RENDER DE TARJETAS + FILTRADO
   ========================================================= */
function initMenu() {
  const groupsContainer = document.getElementById('menuGroups');
  const filterButtons = document.querySelectorAll('.filter-btn');

  MENU_DATA.forEach(category => {
    const section = document.createElement('div');
    section.className = 'menu-category';
    section.dataset.category = category.id;

    const header = document.createElement('h3');
    header.className = `category-header category-header--${category.style}`;
    header.textContent = category.label;
    section.appendChild(header);

    const grid = document.createElement('div');
    grid.className = 'category-grid';

    category.items.forEach(item => {
      const icon = item.icon || category.icon;

      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'menu-card';
      card.dataset.id = item.id;

      card.innerHTML = `
        <div class="card-media card-media--${category.style}">
          <span aria-hidden="true">${icon}</span>
          <span class="card-tap-hint">Ver detalle</span>
        </div>
        <div class="card-body">
          <p class="item-name">${item.name}</p>
          <p class="item-desc">${item.desc}</p>
          <span class="item-price">S/ ${item.price.toFixed(2)}</span>
        </div>
      `;
      grid.appendChild(card);
    });

    section.appendChild(grid);
    groupsContainer.appendChild(section);
  });

  // Filtro por categoría
  const categorySections = document.querySelectorAll('.menu-category');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      const filter = btn.dataset.filter;

      categorySections.forEach(section => {
        const show = filter === 'todos' || section.dataset.category === filter;
        section.style.display = show ? '' : 'none';
      });
    });
  });
}

/* =========================================================
   3. MODAL DE PRODUCTO
   ========================================================= */
function initModal() {
  const overlay = document.getElementById('modalOverlay');
  const closeBtn = document.getElementById('modalClose');
  const media = document.getElementById('modalMedia');
  const categoryEl = document.getElementById('modalCategory');
  const nameEl = document.getElementById('modalName');
  const descEl = document.getElementById('modalDesc');
  const priceEl = document.getElementById('modalPrice');
  const totalEl = document.getElementById('modalTotal');
  const qtyValueEl = document.getElementById('qtyValue');
  const qtyMinus = document.getElementById('qtyMinus');
  const qtyPlus = document.getElementById('qtyPlus');
  const orderBtn = document.getElementById('modalOrderBtn');

  let currentItem = null;
  let quantity = 1;

  function updateTotal() {
    qtyValueEl.textContent = quantity;
    const total = currentItem ? currentItem.price * quantity : 0;
    totalEl.textContent = `S/ ${total.toFixed(2)}`;

    if (currentItem) {
      const message =
        `Hola Julito's, quiero pedir:\n` +
        `${quantity} x ${currentItem.name} (S/ ${currentItem.price.toFixed(2)} c/u)\n` +
        `Total: S/ ${total.toFixed(2)}`;
      orderBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    }
  }

  function openModal(itemId) {
    currentItem = MENU_INDEX[itemId];
    if (!currentItem) return;

    quantity = 1;
    media.className = `modal-media card-media--${currentItem.style}`;
    media.innerHTML = `<span aria-hidden="true">${currentItem.icon}</span>`;
    categoryEl.textContent = currentItem.category;
    nameEl.textContent = currentItem.name;
    descEl.textContent = currentItem.desc;
    priceEl.textContent = `S/ ${currentItem.price.toFixed(2)}`;

    updateTotal();

    overlay.classList.add('is-open');
    document.body.classList.add('modal-open');
    closeBtn.focus();
  }

  function closeModal() {
    overlay.classList.remove('is-open');
    document.body.classList.remove('modal-open');
    currentItem = null;
  }

  // Delegación de clics en todas las tarjetas del menú
  document.getElementById('menuGroups').addEventListener('click', e => {
    const card = e.target.closest('.menu-card');
    if (card) openModal(card.dataset.id);
  });

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && overlay.classList.contains('is-open')) closeModal();
  });

  qtyMinus.addEventListener('click', () => {
    if (quantity > 1) { quantity -= 1; updateTotal(); }
  });
  qtyPlus.addEventListener('click', () => {
    if (quantity < 20) { quantity += 1; updateTotal(); }
  });
}

/* =========================================================
   4. CARRUSEL DEL HERO
   ========================================================= */
function initHeroCarousel() {
  const track = document.getElementById('heroTrack');
  const slides = Array.from(track.children);
  const dotsContainer = document.getElementById('heroDots');
  const prevBtn = document.getElementById('heroPrev');
  const nextBtn = document.getElementById('heroNext');

  let currentIndex = 0;
  let autoplayTimer = null;
  const AUTOPLAY_MS = 6000;

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'hero-dot' + (i === 0 ? ' is-active' : '');
    dot.setAttribute('aria-label', `Ir a la diapositiva ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });
  const dots = Array.from(dotsContainer.children);

  function goToSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    slides.forEach((slide, i) => slide.setAttribute('aria-hidden', i !== currentIndex));
    dots.forEach((dot, i) => dot.classList.toggle('is-active', i === currentIndex));

    resetAutoplay();
  }

  function nextSlide() { goToSlide(currentIndex + 1); }
  function prevSlide() { goToSlide(currentIndex - 1); }

  function resetAutoplay() {
    if (autoplayTimer) clearInterval(autoplayTimer);
    autoplayTimer = setInterval(nextSlide, AUTOPLAY_MS);
  }

  nextBtn.addEventListener('click', nextSlide);
  prevBtn.addEventListener('click', prevSlide);

  let touchStartX = 0;
  track.addEventListener('touchstart', e => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  track.addEventListener('touchend', e => {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 40) {
      diff > 0 ? prevSlide() : nextSlide();
    }
  }, { passive: true });

  resetAutoplay();
}

/* =========================================================
   5. MENÚ HAMBURGUESA (MÓVIL)
   ========================================================= */
function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('mainNav');

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggle.classList.toggle('is-open', isOpen);
    toggle.setAttribute('aria-expanded', isOpen);
  });

  nav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}