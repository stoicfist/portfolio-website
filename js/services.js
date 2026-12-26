(() => {
  'use strict';
  const dialog = document.querySelector('#services-dialog');
  const trigger = document.querySelector('#services-trigger');
  const container = document.querySelector('#services-body');
  let contentLoaded = false;
  let loadingPromise = null;

  // Independently agreed starting prices; no exchange-rate conversion.
  const startingPrices = {
    CHF: { typesetting: 19, conversion: 39, templates: 49, setup: 59 },
    EUR: { typesetting: 22, conversion: 45, templates: 55, setup: 69 }
  };

  // Percentages must total 100; the final milestone absorbs rounding in cents.
  const milestonePercentages = [30, 40, 30];

  function calculateMilestones(totalCents) {
    let remaining = totalCents;
    return milestonePercentages.map((percent, index) => {
      const cents = index === milestonePercentages.length - 1
        ? remaining : Math.round(totalCents * percent / 100);
      remaining -= cents;
      return cents;
    });
  }

  function initializePricing() {
    let currency = 'CHF';
    const input = container.querySelector('#project-price');
    const amounts = [...container.querySelectorAll('[data-payment-amount]')];
    const total = container.querySelector('#payment-total');
    const error = container.querySelector('#payment-error');
    const money = cents => `${currency} ${(cents / 100).toFixed(2)}`;
    container.querySelectorAll('[data-payment-percent]').forEach((label, index) => {
      label.textContent = `${milestonePercentages[index]}%`;
    });
    container.querySelectorAll('.payment-distribution span').forEach((segment, index) => {
      segment.style.flexGrow = milestonePercentages[index];
    });
    function updatePayments() {
      const valid = input.value !== '' && input.validity.valid;
      input.setAttribute('aria-invalid', String(!valid));
      error.hidden = valid;
      const cents = valid ? Math.round(Number(input.value) * 100) : null;
      const milestones = valid ? calculateMilestones(cents) : [];
      amounts.forEach((amount, index) => {
        amount.textContent = valid ? money(milestones[index]) : '—';
      });
      total.textContent = valid ? money(cents) : '—';
    }
    function updateCurrency(nextCurrency) {
      if (!startingPrices[nextCurrency]) return;
      currency = nextCurrency;
      container.querySelectorAll('[data-currency-select]').forEach(select => {
        select.value = currency;
      });
      container.querySelectorAll('[data-service-price]').forEach(label => {
        const price = startingPrices[currency][label.dataset.servicePrice];
        label.textContent = `From ${currency} ${Number.isInteger(price) ? price : price.toFixed(2)}`;
      });
      container.querySelectorAll('[data-currency-label]').forEach(label => {
        label.textContent = currency;
      });
      updatePayments();
    }
    container.querySelectorAll('[data-currency-select]').forEach(select => {
      [...select.options].forEach(option => {
        option.disabled = !startingPrices[option.value];
      });
      select.addEventListener('change', () => updateCurrency(select.value));
    });
    input.addEventListener('input', updatePayments);
    updateCurrency(currency);
  }

  function showLoadingState() {
    container.innerHTML = '<div class="services-content"><p role="status">Loading services…</p></div>';
    container.setAttribute('aria-busy', 'true');
  }

  function showErrorState() {
    container.innerHTML = '<div class="services-content"><p role="alert">Services could not be loaded. Please try again.</p><div class="service-options"><button type="button" id="services-retry">Retry</button></div></div>';
  }

  async function loadContent() {
    if (contentLoaded) return;
    if (loadingPromise) return loadingPromise;
    showLoadingState();
    loadingPromise = (async () => {
      try {
        const response = await fetch('services.html?v=payments-2');
        if (!response.ok) throw new Error('Services request failed');
        const html = await response.text();
        const template = document.createElement('template');
        template.innerHTML = html;
        if (!template.content.querySelector('#services-title')) {
          throw new Error('Invalid services content');
        }
        container.replaceChildren(template.content);
        const { initializeShowcases } = await import("./showcases.js");
        initializeShowcases(container);
        initializePricing();
        contentLoaded = true;
        dialog.setAttribute('aria-labelledby', 'services-title');
      } catch {
        showErrorState();
      } finally {
        container.removeAttribute('aria-busy');
        loadingPromise = null;
      }
    })();
    return loadingPromise;
  }

  function syncDialogWithLocation() {
    if (location.hash === '#services') {
      if (!dialog.open) {
        dialog.showModal();
        dialog.scrollTop = 0;
      }
      document.body.classList.add('services-open');
      void loadContent();
    } else if (dialog.open) {
      dialog.close();
    }
  }

  function closeDialog() {
    if (history.state?.servicesOverlay) {
      history.back();
    } else {
      history.replaceState(history.state, '', location.pathname + location.search);
      syncDialogWithLocation();
    }
  }

  function initializeDialog() {
    trigger.addEventListener('click', event => {
      event.preventDefault();
      if (location.hash !== '#services') {
        history.pushState({ ...history.state, servicesOverlay: true }, '', '#services');
      }
      syncDialogWithLocation();
    });
    document.querySelector('#services-close').addEventListener('click', closeDialog);
    container.addEventListener('click', event => {
      if (event.target.closest('#services-retry')) {
        document.querySelector('#services-close').focus();
        void loadContent();
      }
    });
    dialog.addEventListener('cancel', event => {
      event.preventDefault();
      closeDialog();
    });
    dialog.addEventListener('close', () => {
      if (dialog.open) return;
      document.body.classList.remove('services-open');
      trigger.focus({ preventScroll: true });
    });
    window.addEventListener('popstate', syncDialogWithLocation);
    window.addEventListener('hashchange', syncDialogWithLocation);
    syncDialogWithLocation();
  }

  initializeDialog();
})();
