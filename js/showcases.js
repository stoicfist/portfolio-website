export function initializeShowcases(container) {
  container.querySelectorAll('[data-showcase]').forEach(showcase => {
    const base = showcase.dataset.showcase;
    const count = Number(showcase.dataset.pages);
    let page = 1;
    let source = null;
    let pendingSource = null;
    const figures = [...showcase.querySelectorAll('[data-version]')];
    const previous = showcase.querySelector('[data-previous]');
    const next = showcase.querySelector('[data-next]');
    const enlarged = showcase.querySelector('.showcase-enlarged');
    const sourceDetails = showcase.querySelector('.showcase-source');
    const status = showcase.querySelector('[data-source-status]');
    const retry = showcase.querySelector('[data-source-retry]');
    const copy = showcase.querySelector('[data-source-copy]');
    let previewTrigger;

    function updatePage() {
      figures.forEach(figure => {
        const title = figure.querySelector('figcaption').textContent;
        const img = figure.querySelector('img');
        img.src = `${base}/previews/${figure.dataset.version}-${String(page).padStart(2, '0')}.webp`;
        img.alt = `${title}, page ${page}`;
        figure.querySelector('button').setAttribute('aria-label', `Enlarge ${img.alt}`);
      });
      previous.disabled = page === 1;
      next.disabled = page === count;
      showcase.querySelector('[data-page-status]').textContent = `Page ${page} of ${count}`;
    }
    previous.addEventListener('click', () => { if (page > 1) { page--; updatePage(); } });
    next.addEventListener('click', () => { if (page < count) { page++; updatePage(); } });
    showcase.querySelectorAll('.showcase-switch input').forEach(input => {
      input.addEventListener('change', () => { showcase.dataset.selected = input.value; });
    });
    showcase.dataset.selected = 'original';
    figures.forEach(figure => {
      const button = figure.querySelector('button');
      button.addEventListener('click', () => {
        previewTrigger = button;
        const img = figure.querySelector('img');
        enlarged.querySelector('img').src = img.src;
        enlarged.querySelector('img').alt = img.alt;
        enlarged.querySelector('[data-enlarged-title]').textContent = img.alt;
        enlarged.showModal();
        enlarged.scrollTop = 0;
      });
    });
    enlarged.querySelector('[data-enlarged-close]').addEventListener('click', () => enlarged.close());
    enlarged.addEventListener('cancel', event => { event.stopPropagation(); });
    enlarged.addEventListener('close', event => {
      event.stopPropagation();
      if (container.closest('dialog').open) previewTrigger?.focus({ preventScroll: true });
    });
    // Browser navigation can close the parent while its child preview is open.
    container.closest('dialog').addEventListener('close', () => { if (enlarged.open) enlarged.close(); });

    async function loadSource() {
      if (source !== null || pendingSource) return pendingSource;
      status.textContent = 'Loading LaTeX source…';
      retry.hidden = true;
      pendingSource = (async () => {
        try {
          const response = await fetch(`${base}/main.tex`);
          if (!response.ok) throw new Error('Source request failed');
          source = await response.text();
          sourceDetails.querySelector('code').textContent = source;
          copy.disabled = false;
          status.textContent = 'Complete LaTeX source loaded.';
        } catch {
          status.textContent = 'Could not load the source. Please retry.';
          retry.hidden = false;
        } finally { pendingSource = null; }
      })();
      return pendingSource;
    }
    sourceDetails.addEventListener('toggle', () => { if (sourceDetails.open) void loadSource(); });
    retry.addEventListener('click', () => void loadSource());
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(source);
        status.textContent = 'Source copied.';
      } catch { status.textContent = 'Copy unavailable. Select the source text or download the source file.'; }
    });
  });
}
