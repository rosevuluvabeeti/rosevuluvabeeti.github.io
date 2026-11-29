// Birds settle beside the headings. Their short trails stay still.
export function initResearchFlight() {
  const thread = document.querySelector('.phd-thread');
  if (!thread || thread.dataset.birdsInitialized) return;
  thread.dataset.birdsInitialized = 'true';

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const chapters = thread.querySelectorAll('.section-intro, .vista-project');
  const settle = chapter => {
    if (!reduced.matches) chapter.classList.add('bird-settling');
  };

  chapters.forEach(chapter => {
    chapter.addEventListener('mouseenter', () => {
      if (finePointer.matches) settle(chapter);
    });
    chapter.addEventListener('focusin', event => {
      if (!chapter.contains(event.relatedTarget)) settle(chapter);
    });
    chapter.querySelector('.bird-body')?.addEventListener('animationend', () => {
      chapter.classList.remove('bird-settling');
    });
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        settle(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.2 });
    chapters.forEach(chapter => observer.observe(chapter));
  }

  reduced.addEventListener('change', () => {
    if (reduced.matches) chapters.forEach(chapter => chapter.classList.remove('bird-settling'));
  });
}
