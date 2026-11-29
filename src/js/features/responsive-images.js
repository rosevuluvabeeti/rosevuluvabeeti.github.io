import imageSources from '../../../config/responsive-images.json';

// Only image delivery changes. CSS still controls the original size and crop.
export function initResponsiveImages() {
  function configure(image) {
    const source = image.getAttribute('src');
    const variants = imageSources[source];
    if (variants) {
      image.srcset = variants;
      image.sizes = image.closest('dialog')
        ? '(max-width: 760px) calc(100vw - 84px), (max-width: 1250px) calc(100vw - 136px), 1148px'
        : image.closest('.portrait') ? '330px' : '(max-width: 760px) calc(100vw - 40px), 600px';
    } else {
      image.removeAttribute('srcset');
      image.removeAttribute('sizes');
    }
    image.decoding = 'async';
    image.loading = image.closest('.hero, dialog') ? 'eager' : 'lazy';
  }
  document.querySelectorAll('img').forEach(configure);
  new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'attributes') configure(record.target);
      else for (const node of record.addedNodes) {
        if (node.nodeType !== Node.ELEMENT_NODE) continue;
        if (node.matches('img')) configure(node);
        node.querySelectorAll('img').forEach(configure);
      }
    }
  }).observe(document.body, {subtree: true, childList: true, attributes: true, attributeFilter: ['src']});
}
