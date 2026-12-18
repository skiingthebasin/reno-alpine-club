const MODAL_IDS = {
  speaker: 'modal-speaker',
  venmo: 'modal-venmo',
  email: 'modal-email',
  submit: 'modal-submit',
};

const backdrop = document.getElementById('modal-backdrop');
const routePills = document.querySelectorAll('.route-pill');
const resetViewBtn = document.getElementById('reset-view-btn');

let activeModalId = null;

function closeAllModals() {
  Object.values(MODAL_IDS).forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.hidden = true;
  });
  if (backdrop) backdrop.hidden = true;
  activeModalId = null;

  routePills.forEach((pill) => pill.classList.remove('is-active'));
  window.ConnessScene?.clearActive();
}

function openRouteModal(routeId) {
  const modalId = MODAL_IDS[routeId];
  if (!modalId) return;

  closeAllModals();

  const modal = document.getElementById(modalId);
  if (!modal) return;

  if (backdrop) backdrop.hidden = false;
  modal.hidden = false;
  activeModalId = modalId;

  routePills.forEach((pill) => {
    pill.classList.toggle('is-active', pill.dataset.route === routeId);
  });

  window.ConnessScene?.focusRoute(routeId);
}

// Mobile static route pins
document.querySelectorAll('.mobile-only-pin').forEach((pin) => {
  pin.addEventListener('click', () => {
    openRouteModal(pin.dataset.route);
  });
});

// Listen for 3D route clicks / pin clicks
window.addEventListener('rac:open-route', (e) => {
  openRouteModal(e.detail?.routeId);
});

// Bottom route pill dock
routePills.forEach((pill) => {
  pill.addEventListener('click', () => {
    const routeId = pill.dataset.route;
    if (activeModalId === MODAL_IDS[routeId]) {
      closeAllModals();
    } else {
      openRouteModal(routeId);
    }
  });
});

// Cross-links inside modals (e.g., "Get Event Reminders" -> email modal)
document.querySelectorAll('[data-open-route]').forEach((btn) => {
  btn.addEventListener('click', () => {
    openRouteModal(btn.dataset.openRoute);
  });
});

// Close buttons & backdrop & Escape key
document.querySelectorAll('.close-btn').forEach((btn) => {
  btn.addEventListener('click', closeAllModals);
});

backdrop?.addEventListener('click', closeAllModals);

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && activeModalId) {
    closeAllModals();
  }
});

resetViewBtn?.addEventListener('click', () => {
  closeAllModals();
  window.ConnessScene?.resetView();
});

// Placeholder form handlers
const emailForm = document.getElementById('email-form');
const emailSuccess = document.getElementById('email-success');

emailForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  emailForm.hidden = true;
  if (emailSuccess) emailSuccess.hidden = false;
});

const submitForm = document.getElementById('submit-form');
const submitSuccess = document.getElementById('submit-success');

submitForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  submitForm.hidden = true;
  if (submitSuccess) submitSuccess.hidden = false;
});
