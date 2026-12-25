// Délégation d'événements : reste valable après un nouveau rendu du contenu.
export function on(root, type, selector, handler) {
  const listener = (event) => {
    const target = event.target.closest(selector);
    if (target && root.contains(target)) handler(event, target);
  };
  root.addEventListener(type, listener);
  return () => root.removeEventListener(type, listener);
}

export function formValues(form) {
  return Object.fromEntries(new FormData(form));
}
