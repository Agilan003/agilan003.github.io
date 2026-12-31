import PhotoSwipeLightbox from 'photoswipe/lightbox';
import PhotoSwipe from 'photoswipe';

export interface ViewerSlide {
  src: string;
  width: number;
  height: number;
  alt?: string;
}

export function initPhotoSwipeGalleries(): void {
  // 1. Standard inline galleries with [data-pswp-gallery] containing <a data-pswp-width data-pswp-height>
  const galleries = document.querySelectorAll<HTMLElement>('[data-pswp-gallery]');
  galleries.forEach((galleryEl) => {
    if (galleryEl.dataset.pswpReady === 'true') return;
    galleryEl.dataset.pswpReady = 'true';

    let lastTrigger: HTMLElement | null = null;

    galleryEl.addEventListener('click', (event) => {
      const anchor = (event.target as HTMLElement | null)?.closest('a[data-pswp-width]');
      if (anchor instanceof HTMLElement) {
        lastTrigger = anchor;
      }
    });

    const lightbox = new PhotoSwipeLightbox({
      gallery: galleryEl,
      children: 'a[data-pswp-width]',
      pswpModule: PhotoSwipe,
      bgOpacity: 0.92,
      padding: { top: 28, bottom: 28, left: 20, right: 20 },
      wheelToZoom: true,
    });

    lightbox.on('destroy', () => {
      if (lastTrigger && document.contains(lastTrigger)) {
        lastTrigger.focus({ preventScroll: true });
      }
    });

    lightbox.init();
  });

  // 2. Multi-page document buttons/triggers carrying JSON slide array in [data-pswp-slides]
  const docTriggers = document.querySelectorAll<HTMLElement>('[data-pswp-slides]');
  docTriggers.forEach((triggerEl) => {
    if (triggerEl.dataset.pswpReady === 'true') return;
    triggerEl.dataset.pswpReady = 'true';

    triggerEl.addEventListener('click', (event) => {
      const raw = triggerEl.getAttribute('data-pswp-slides');
      if (!raw) return;

      let slides: ViewerSlide[] = [];
      try {
        slides = JSON.parse(raw) as ViewerSlide[];
      } catch {
        return;
      }
      if (slides.length === 0) return;

      event.preventDefault();
      const startIndex = Number(triggerEl.getAttribute('data-pswp-index') || '0') || 0;

      const pswp = new PhotoSwipe({
        dataSource: slides.map((s) => ({
          src: s.src,
          width: s.width,
          height: s.height,
          alt: s.alt || '',
        })),
        index: startIndex,
        bgOpacity: 0.92,
        padding: { top: 28, bottom: 28, left: 20, right: 20 },
        wheelToZoom: true,
      });

      pswp.on('destroy', () => {
        if (document.contains(triggerEl)) {
          triggerEl.focus({ preventScroll: true });
        }
      });

      pswp.init();
    });
  });
}
