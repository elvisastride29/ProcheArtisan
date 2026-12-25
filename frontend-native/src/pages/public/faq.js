import { on } from '../../utils/dom.js';
import { fill } from '../../utils/view.js';

export function faq(element) {
  let open = 1;
  const show = () => fill(element, Object.fromEntries([1, 2, 3].map((i) => [`openFaq-is-${i}`, open === i])));
  on(element, 'click', '[data-on-click^="toggleFaq-"]', (event, target) => {
    const index = Number(target.dataset.onClick.slice('toggleFaq-'.length));
    open = open === index ? 0 : index;
    show();
  });
  show();
}
