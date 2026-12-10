'use strict';

// Native dialogs provide Escape handling, focus containment and focus restoration.
const lightbox = document.querySelector('#lightbox');
if (lightbox) {
  const largeImage = lightbox.querySelector('img');
  const caption = lightbox.querySelector('#lightbox-caption');
  const fullLink = lightbox.querySelector('#lightbox-full');
  document.querySelectorAll('.zoom').forEach(button => {
    button.addEventListener('click', () => {
      const image = button.querySelector('img');
      if (!image) return;
      const fullSize = button.dataset.full;
      largeImage.src = fullSize || image.currentSrc || image.src;
      fullLink.hidden = !fullSize;
      if (fullSize) fullLink.href = fullSize;
      largeImage.alt = image.alt;
      caption.textContent = button.closest('figure')?.querySelector('figcaption')?.textContent || image.alt;
      lightbox.showModal();
    });
  });
  lightbox.querySelector('.close').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', event => {
    if (event.target !== lightbox) return;
    const bounds = lightbox.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) lightbox.close();
  });
}

const search = document.querySelector('#pub-search');
const statusFilter = document.querySelector('#pub-status');
if (search && statusFilter) {
  function filterPublications() {
    const query = search.value.trim().toLocaleLowerCase();
    let count = 0;
    document.querySelectorAll('.pub-group').forEach(group => {
      let groupCount = 0;
      group.querySelectorAll('.pub').forEach(publication => {
        const matchesText = publication.textContent.toLocaleLowerCase().includes(query);
        const matchesStatus = statusFilter.value === 'all' || statusFilter.value === publication.dataset.status;
        publication.hidden = !(matchesText && matchesStatus);
        if (!publication.hidden) { count += 1; groupCount += 1; }
      });
      group.hidden = groupCount === 0;
    });
    document.querySelector('#no-results').hidden = count > 0;
    document.querySelector('#pub-count').textContent = `${count} ${count === 1 ? 'result' : 'results'}`;
  }
  search.addEventListener('input', filterPublications);
  statusFilter.addEventListener('change', filterPublications);
}

document.querySelector('#print-cv')?.addEventListener('click', () => window.print());
