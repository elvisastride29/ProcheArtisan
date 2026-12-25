export function toast(message, { type = 'info', duration = 4000 } = {}) {
  let stack = document.querySelector('.pa-toasts');
  if (!stack) {
    stack = Object.assign(document.createElement('div'), { className: 'pa-toasts' });
    stack.setAttribute('aria-live', 'polite');
    document.body.append(stack);
  }
  const item = Object.assign(document.createElement('div'), { className: `pa-toast pa-toast-${type}` });
  item.textContent = message;
  stack.append(item);
  setTimeout(() => item.remove(), duration);
}
