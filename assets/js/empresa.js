document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('empresa');
  const overview = root.querySelector('#history-overview');
  const detail = root.querySelector('#history-detail');
  const track = root.querySelector('.history-track');
  const points = [...root.querySelectorAll('[data-chapter]')];
  const panels = [...root.querySelectorAll('[data-panel]')];
  const steps = [...root.querySelectorAll('[data-step]')];
  let current = 0;
  const focusQuietly = (el) => el.focus({preventScroll: true});
  function openChapter(index) {
    current = Math.max(0, Math.min(points.length - 1, index));
    overview.hidden = true;
    detail.hidden = false;
    points.forEach((point, i) => {
      point.classList.toggle('is-current', i === current);
      point.setAttribute('aria-expanded', String(i === current));
      panels[i].hidden = i !== current;
    });
    root.querySelector('.history-counter').textContent = `${String(current + 1).padStart(2, '0')} / ${points.length}`;
    steps.forEach(button => { button.disabled = Number(button.dataset.step) < 0 ? current === 0 : current === points.length - 1; });
    focusQuietly(panels[current].querySelector('h3'));
  }
  function closeChapter() {
    detail.hidden = true;
    overview.hidden = false;
    points.forEach(point => point.setAttribute('aria-expanded', 'false'));
    const point = points[current];
    track.scrollLeft = point.offsetLeft - track.clientWidth / 2 + point.clientWidth / 2;
    focusQuietly(point);
    updateTrackButtons();
  }
  points.forEach((point, index) => {
    point.addEventListener('click', () => openChapter(index));
    point.addEventListener('keydown', event => {
      const key = event.key;
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(key)) return;
      event.preventDefault();
      const next = key === 'Home' ? 0 : key === 'End' ? points.length - 1 : Math.max(0, Math.min(points.length - 1, index + (key === 'ArrowRight' ? 1 : -1)));
      focusQuietly(points[next]);
      track.scrollLeft = points[next].offsetLeft - track.clientWidth / 2 + points[next].clientWidth / 2;
    });
  });
  root.querySelector('.history-back').addEventListener('click', closeChapter);
  detail.addEventListener('keydown', event => {
    if (event.key === 'Escape') { event.preventDefault(); closeChapter(); }
  });
  steps.forEach(button => button.addEventListener('click', () => openChapter(current + Number(button.dataset.step))));
  const trackButtons = [...root.querySelectorAll('[data-track]')];
  function updateTrackButtons() {
    trackButtons.forEach(button => {
      button.disabled = Number(button.dataset.track) < 0 ? track.scrollLeft <= 1 : track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    });
  }
  trackButtons.forEach(button => button.addEventListener('click', () => track.scrollBy({left: Number(button.dataset.track) * track.clientWidth * .75, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'})));
  track.addEventListener('scroll', updateTrackButtons, {passive: true});
  window.addEventListener('resize', updateTrackButtons);
  panels.forEach(panel => {
    panel.querySelectorAll('[data-photo-select]').forEach(button => button.addEventListener('click', () => {
      panel.querySelectorAll('[data-photo]').forEach(photo => { photo.hidden = photo.dataset.photo !== button.dataset.photoSelect; });
      panel.querySelectorAll('[data-photo-select]').forEach(option => option.setAttribute('aria-pressed', String(option === button)));
    }));
  });
  points[0].classList.add('is-current');
  updateTrackButtons();
});
