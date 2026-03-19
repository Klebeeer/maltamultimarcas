const vehicles = [
  {
    id: 1,
    name: "Volkswagen T-Cross Highline",
    year: 2023,
    km: "18.400 km",
    transmission: "Automático",
    fuel: "Flex",
    price: "R$ 119.900",
    badge: "destaque",
    badgeLabel: "Destaque",
    category: "suv",
    images: [
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=900&q=80&fit=crop"
    ],
    desc: "Exemplar com ótimo pacote de equipamentos, baixa quilometragem e excelente apresentação.",
    features: ["Multimídia", "Câmera", "Sensor", "Ar digital"],
    color: "Branco Cristal"
  },
  {
    id: 2,
    name: "Toyota Corolla XEi",
    year: 2022,
    km: "32.000 km",
    transmission: "Automático",
    fuel: "Flex",
    price: "R$ 139.500",
    badge: "oportunidade",
    badgeLabel: "Oportunidade",
    category: "sedan",
    images: [
      "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=900&q=80&fit=crop"
    ],
    desc: "Sedã confortável, confiável e muito procurado por quem quer segurança e bom acabamento.",
    features: ["Couro", "Painel digital", "Safety Sense"],
    color: "Prata Metálico"
  },
  {
    id: 3,
    name: "Volkswagen Polo GTS",
    year: 2023,
    km: "14.200 km",
    transmission: "Automático",
    fuel: "Flex",
    price: "R$ 99.500",
    badge: "novo",
    badgeLabel: "Semi-novo",
    category: "hatch",
    images: [
      "https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=900&q=80&fit=crop",
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=900&q=80&fit=crop"
    ],
    desc: "Hatch esportivo com visual marcante, bom pacote de tecnologia e ótima dirigibilidade.",
    features: ["TSI", "Multimídia", "App-Connect"],
    color: "Vermelho Tornado"
  }
];

const grid = document.getElementById('vehiclesGrid');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalGalleryStage = document.getElementById('modalGalleryStage');
const galleryDots = document.getElementById('galleryDots');
const modalBadge = document.getElementById('modalBadge');
const modalTitle = document.getElementById('modalTitle');
const modalPrice = document.getElementById('modalPrice');
const modalDesc = document.getElementById('modalDesc');
const modalSpecs = document.getElementById('modalSpecs');
const modalFeatures = document.getElementById('modalFeatures');
const modalWhatsapp = document.getElementById('modalWhatsapp');
const modalInterest = document.getElementById('modalInterest');

const menuBtn = document.getElementById('menuBtn');
const menuClose = document.getElementById('menuClose');
const mobileMenu = document.getElementById('mobileMenu');
const nav = document.getElementById('nav');

let currentGallery = [];
let currentGalleryIndex = 0;
let lastFocusedElement = null;
let currentFilter = 'todos';

/* =========================
   PREPARAÇÃO DE CONVERSÕES
   ========================= */

/**
 * Dispara eventos para dataLayer e gtag.
 * Troque os nomes/labels conforme sua estrutura final de Google Ads e GA4.
 */
function trackConversion(eventName, details = {}) {
  window.dataLayer = window.dataLayer || [];

  const payload = {
    event: 'site_conversion_action',
    conversion_action: eventName,
    ...details
  };

  window.dataLayer.push(payload);

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, details);
  }
}

/**
 * Opcional:
 * Quando tiver sua conversão do Google Ads pronta, você pode usar algo assim:
 *
 * function gtagReportConversion(sendTo, callback) {
 *   if (typeof window.gtag !== 'function') {
 *     if (typeof callback === 'function') callback();
 *     return;
 *   }
 *
 *   window.gtag('event', 'conversion', {
 *     send_to: sendTo,
 *     event_callback: callback
 *   });
 * }
 */

function bindConversionButtons() {
  document.querySelectorAll('.track-conversion').forEach((element) => {
    element.addEventListener('click', () => {
      const conversionType = element.dataset.conversion || 'generic_click';
      const conversionLabel = element.dataset.conversionLabel || 'default_label';

      trackConversion(conversionType, {
        conversion_label: conversionLabel,
        page_location: window.location.href,
        page_path: window.location.pathname
      });
    });
  });
}

/* =========================
   ESTOQUE
   ========================= */

function renderCards() {
  const filtered = currentFilter === 'todos'
    ? vehicles
    : vehicles.filter(v => v.category === currentFilter);

  grid.innerHTML = '';

  filtered.forEach((vehicle, index) => {
    const card = document.createElement('article');
    card.className = 'vehicle-card reveal';
    card.style.transitionDelay = `${index * 0.05}s`;

    card.innerHTML = `
      <button class="vehicle-card-btn" type="button" aria-label="Abrir detalhes de ${vehicle.name}">
        <div class="card-image-wrap">
          <img src="${vehicle.images?.[0] || ''}" alt="${vehicle.name}" loading="lazy">
          ${vehicle.badge ? `<span class="card-badge badge-${vehicle.badge}">${vehicle.badgeLabel}</span>` : ''}
        </div>

        <div class="card-body">
          <h3 class="card-name">${vehicle.name}</h3>

          <div class="card-specs">
            <span class="card-spec">
              <svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
              ${vehicle.year}
            </span>
            <span class="card-spec">
              <svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>
              ${vehicle.km}
            </span>
            <span class="card-spec">
              <svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/></svg>
              ${vehicle.transmission}
            </span>
          </div>

          <div class="card-footer">
            <div>
              <div class="card-price-label">Preço</div>
              <div class="card-price">${vehicle.price}</div>
            </div>

            <div class="card-arrow">
              <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>
            </div>
          </div>
        </div>
      </button>
    `;

    card.querySelector('.vehicle-card-btn').addEventListener('click', () => openModal(vehicle));
    grid.appendChild(card);
  });

  observeReveal(grid);
}

function setBadge(vehicle) {
  if (!vehicle.badge) {
    modalBadge.style.display = 'none';
    return;
  }

  modalBadge.style.display = 'inline-block';
  modalBadge.textContent = vehicle.badgeLabel;

  if (vehicle.badge === 'oportunidade') {
    modalBadge.style.background = 'rgba(196,161,109,.16)';
    modalBadge.style.color = '#9b7337';
  } else if (vehicle.badge === 'destaque') {
    modalBadge.style.background = '#edf4fb';
    modalBadge.style.color = '#07101b';
  } else {
    modalBadge.style.background = '#edf4fb';
    modalBadge.style.color = '#2f6fb9';
  }
}

function renderGallery(images, title) {
  modalGalleryStage.innerHTML = '';
  galleryDots.innerHTML = '';

  images.forEach((src, index) => {
    const img = document.createElement('img');
    img.src = src;
    img.alt = `${title} — imagem ${index + 1}`;
    if (index === 0) img.classList.add('active');
    modalGalleryStage.appendChild(img);

    const dot = document.createElement('div');
    dot.className = `gallery-dot${index === 0 ? ' active' : ''}`;
    dot.addEventListener('click', () => setGalleryIndex(index));
    galleryDots.appendChild(dot);
  });
}

function setGalleryIndex(index) {
  const images = modalGalleryStage.querySelectorAll('img');
  const dots = galleryDots.querySelectorAll('.gallery-dot');
  if (!images.length) return;

  currentGalleryIndex = (index + currentGallery.length) % currentGallery.length;

  images.forEach(img => img.classList.remove('active'));
  dots.forEach(dot => dot.classList.remove('active'));

  images[currentGalleryIndex].classList.add('active');
  dots[currentGalleryIndex].classList.add('active');
}

function openModal(vehicle) {
  lastFocusedElement = document.activeElement;
  currentGallery = vehicle.images || [];
  currentGalleryIndex = 0;

  renderGallery(currentGallery, vehicle.name);
  setBadge(vehicle);

  modalTitle.textContent = vehicle.name;
  modalPrice.textContent = vehicle.price;
  modalDesc.textContent = vehicle.desc || '';

  modalSpecs.innerHTML = [
    ['Ano', vehicle.year],
    ['Quilometragem', vehicle.km],
    ['Câmbio', vehicle.transmission],
    ['Combustível', vehicle.fuel],
    ['Cor', vehicle.color],
    ['Categoria', vehicle.category.charAt(0).toUpperCase() + vehicle.category.slice(1)]
  ].map(([label, value]) => `
    <div class="modal-spec">
      <div class="modal-spec-label">${label}</div>
      <div class="modal-spec-value">${value || '-'}</div>
    </div>
  `).join('');

  modalFeatures.innerHTML = (vehicle.features || [])
    .map(feature => `<span class="modal-feature">${feature}</span>`)
    .join('');

  const message = encodeURIComponent(`Olá! Tenho interesse no veículo *${vehicle.name} ${vehicle.year}* (${vehicle.price}). Poderia me dar mais informações?`);
  modalWhatsapp.href = `https://wa.me/5514999999999?text=${message}`;

  modalWhatsapp.dataset.vehicleName = vehicle.name;
  modalWhatsapp.dataset.vehiclePrice = vehicle.price;

  modalInterest.onclick = () => {
    trackConversion('vehicle_interest', {
      conversion_label: 'modal_interest_button',
      vehicle_name: vehicle.name,
      vehicle_price: vehicle.price
    });

    const msg = encodeURIComponent(`Olá! Tenho interesse neste veículo: *${vehicle.name}*. Poderia entrar em contato?`);
    window.open(`https://wa.me/5514999999999?text=${msg}`, '_blank', 'noopener');
  };

  trackConversion('view_vehicle', {
    conversion_label: 'vehicle_modal_open',
    vehicle_name: vehicle.name,
    vehicle_category: vehicle.category,
    vehicle_price: vehicle.price
  });

  modalBackdrop.classList.add('open');
  document.body.classList.add('modal-open');
}

function closeModal() {
  modalBackdrop.classList.remove('open');
  document.body.classList.remove('modal-open');
  if (lastFocusedElement) lastFocusedElement.focus();
}

/* =========================
   FILTROS
   ========================= */

document.querySelectorAll('.filter-btn').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    currentFilter = button.dataset.filter;
    renderCards();

    trackConversion('filter_stock', {
      conversion_label: 'stock_filter',
      selected_filter: currentFilter
    });
  });
});

/* =========================
   MODAL
   ========================= */

document.getElementById('galleryPrev').addEventListener('click', () => setGalleryIndex(currentGalleryIndex - 1));
document.getElementById('galleryNext').addEventListener('click', () => setGalleryIndex(currentGalleryIndex + 1));
document.getElementById('modalClose').addEventListener('click', closeModal);

modalBackdrop.addEventListener('click', (event) => {
  if (event.target === modalBackdrop) closeModal();
});

/* =========================
   MENU MOBILE
   ========================= */

function openMenu() {
  mobileMenu.classList.add('open');
  document.body.classList.add('menu-open');
}

function closeMenu() {
  mobileMenu.classList.remove('open');
  document.body.classList.remove('menu-open');
}

menuBtn.addEventListener('click', openMenu);
menuClose.addEventListener('click', closeMenu);
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', closeMenu);
});

/* =========================
   TECLADO
   ========================= */

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (mobileMenu.classList.contains('open')) closeMenu();
    if (modalBackdrop.classList.contains('open')) closeModal();
  }
});

/* =========================
   NAV SCROLL
   ========================= */

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* =========================
   REVEAL
   ========================= */

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

function observeReveal(scope = document) {
  scope.querySelectorAll('.reveal:not(.visible)').forEach(el => revealObserver.observe(el));
}

/* =========================
   INIT
   ========================= */

renderCards();
observeReveal();
bindConversionButtons();