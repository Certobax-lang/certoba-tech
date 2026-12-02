document.addEventListener('DOMContentLoaded', () => {
  // Inicializa ícones do Lucide se o script CDN carregou
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  initMobileMenu();
  initVariantSwitcher();
  initFaqAccordion();
  initCheckoutModal();
});

/* ==========================================================================
   Menu Hambúrguer Mobile
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  if (!toggleBtn || !mobileNav) return;

  const links = mobileNav.querySelectorAll('a');

  const closeMenu = () => {
    mobileNav.hidden = true;
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.setAttribute('aria-label', 'Abrir menu de navegação');
  };

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    mobileNav.hidden = isExpanded;
    toggleBtn.setAttribute('aria-expanded', String(!isExpanded));
    toggleBtn.setAttribute(
      'aria-label',
      !isExpanded ? 'Fechar menu de navegação' : 'Abrir menu de navegação'
    );
  });

  links.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });
}

/* ==========================================================================
   Seção Interativa de Cores / Modelos
   ========================================================================== */
function initVariantSwitcher() {
  const tabs = document.querySelectorAll('.variant-btn');
  const showcase = document.getElementById('variantShowcase');
  const titleEl = document.getElementById('variantTitle');
  const descEl = document.getElementById('variantDescription');
  const specsEl = document.getElementById('variantSpecs');
  const tagEl = document.getElementById('variantTag');
  const buyBtn = document.getElementById('variantBuyBtn');

  if (!tabs.length || !showcase) return;

  const variantsData = {
    'cyber-blue': {
      tag: 'Edição Principal • Baixa Latência 20ms',
      title: 'CertobaTech Aura Azul Elétrico',
      description:
        'Headset com iluminação azul elétrico, projetor de partículas geométricas para mesa e base magnética compatível com action figures de até 24 cm.',
      price: '449.90',
      specs: [
        'Conexão Dual Mode: 2.4 GHz sem fio + Bluetooth 5.4',
        'Projetor de aura com 4 modos de cena inspirados em shonen',
        'Almofadas respiráveis em gel com isolamento acústico'
      ]
    },
    'mecha-emerald': {
      tag: 'Edição Limitada • Sincronia Reativa',
      title: 'CertobaTech Mecha Esmeralda FX',
      description:
        'Acabamento grafite com detalhes verde esmeralda e base de projeção que reage aos picos de graves de trilhas, lutas e cenas de ação.',
      price: '489.90',
      specs: [
        'Pulso luminoso sincronizado com frequência sonora',
        'Suporte articulado para figuras com efeito de energia',
        'Autonomia de até 48h com carregamento rápido USB-C'
      ]
    },
    'phantom-nova': {
      tag: 'Collectors Edition • Setup Completo',
      title: 'CertobaTech Phantom Nova Collectors',
      description:
        'Versão de colecionador com paleta roxo-azulada, lentes difusoras extras para o projetor e encaixe dedicado para peças de exibição.',
      price: '529.90',
      specs: [
        'Inclui 2 discos extras de projeção temática',
        'Microfone removível com redução de ruído por IA',
        'Estojo rígido estruturado para transporte seguro'
      ]
    }
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.variant;
      const data = variantsData[key];
      if (!data) return;

      tabs.forEach((btn) => {
        const isSelected = btn === tab;
        btn.classList.toggle('is-active', isSelected);
        btn.setAttribute('aria-selected', String(isSelected));
      });

      showcase.dataset.theme = key;
      if (tagEl) tagEl.textContent = data.tag;
      if (titleEl) titleEl.textContent = data.title;
      if (descEl) descEl.textContent = data.description;

      if (specsEl) {
        specsEl.innerHTML = data.specs
          .map(
            (spec) =>
              `<li><i data-lucide="check" aria-hidden="true"></i><span>${spec}</span></li>`
          )
          .join('');
        if (window.lucide && typeof window.lucide.createIcons === 'function') {
          window.lucide.createIcons();
        }
      }

      if (buyBtn) {
        buyBtn.dataset.item = data.title;
        buyBtn.dataset.price = data.price;
      }
    });
  });
}

/* ==========================================================================
   FAQ Acordeão
   ========================================================================== */
function initFaqAccordion() {
  const buttons = document.querySelectorAll('.faq-question');
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      const panelId = btn.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;

      btn.setAttribute('aria-expanded', String(!isExpanded));
      if (panel) {
        panel.hidden = isExpanded;
      }
    });
  });
}

/* ==========================================================================
   Modal Interativo de Checkout Simulado
   ========================================================================== */
function initCheckoutModal() {
  const modal = document.getElementById('checkoutModal');
  const closeBtn = document.getElementById('closeModalBtn');
  const decreaseBtn = document.getElementById('decreaseQtyBtn');
  const increaseBtn = document.getElementById('increaseQtyBtn');
  const confirmBtn = document.getElementById('confirmDemoOrderBtn');
  const newSimBtn = document.getElementById('newSimulationBtn');

  const formView = document.getElementById('checkoutFormView');
  const successView = document.getElementById('checkoutSuccessView');
  const itemNameEl = document.getElementById('modalItemName');
  const unitPriceEl = document.getElementById('modalUnitPrice');
  const qtyValueEl = document.getElementById('modalQtyValue');
  const totalPriceEl = document.getElementById('modalTotalPrice');
  const successSummaryEl = document.getElementById('successSummaryText');

  const triggers = document.querySelectorAll('.open-checkout-btn');
  if (!modal || !triggers.length) return;

  let currentItem = '';
  let unitPrice = 0;
  let quantity = 1;
  let lastFocusedTrigger = null;

  const formatBRL = (value) =>
    value.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });

  const updateSummary = () => {
    const total = unitPrice * quantity;
    if (qtyValueEl) qtyValueEl.textContent = String(quantity);
    if (unitPriceEl) unitPriceEl.textContent = `Unitário: ${formatBRL(unitPrice)}`;
    if (totalPriceEl) totalPriceEl.textContent = formatBRL(total);
  };

  const openModal = (itemName, priceValue, triggerEl) => {
    currentItem = itemName || 'CertobaTech AuraLink Pro';
    unitPrice = Number.isFinite(priceValue) && priceValue > 0 ? priceValue : 449.9;
    quantity = 1;
    lastFocusedTrigger = triggerEl || null;

    if (itemNameEl) itemNameEl.textContent = currentItem;
    if (formView) formView.hidden = false;
    if (successView) successView.hidden = true;

    updateSummary();
    modal.hidden = false;
    document.body.style.overflow = 'hidden';

    if (closeBtn) closeBtn.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  };

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.dataset.item || 'Kit CertobaTech';
      const price = parseFloat(btn.dataset.price || '449.90');
      openModal(item, price, btn);
    });
  });

  decreaseBtn?.addEventListener('click', () => {
    if (quantity > 1) {
      quantity -= 1;
      updateSummary();
    }
  });

  increaseBtn?.addEventListener('click', () => {
    if (quantity < 20) {
      quantity += 1;
      updateSummary();
    }
  });

  confirmBtn?.addEventListener('click', () => {
    const total = unitPrice * quantity;
    if (formView) formView.hidden = true;
    if (successView) successView.hidden = false;
    if (successSummaryEl) {
      successSummaryEl.textContent = `${quantity}x ${currentItem} — Total simulado: ${formatBRL(total)}.`;
    }
  });

  newSimBtn?.addEventListener('click', closeModal);
  closeBtn?.addEventListener('click', closeModal);

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });
}