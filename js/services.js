(() => {
  'use strict';
  const dialog = document.querySelector('#services-dialog');
  const trigger = document.querySelector('#services-trigger');
  const container = document.querySelector('#services-body');
  let contentLoaded = false;
  let loadingPromise = null;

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
        const response = await fetch('services.html');
        if (!response.ok) throw new Error('Services request failed');
        const html = await response.text();
        const template = document.createElement('template');
        template.innerHTML = html;
        if (!template.content.querySelector('#services-title')) {
          throw new Error('Invalid services content');
        }
        container.replaceChildren(template.content);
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
