// A box that scrolls sideways (a wide table or formula) gets a keyboard stop only while it actually scrolls.
export function keyboardScroll(selector: string, attrs: Record<string, string> = {}) {
  const boxes = document.querySelectorAll<HTMLElement>(selector);
  const update = (el: HTMLElement) => {
    if (el.clientWidth > 0 && el.scrollWidth > el.clientWidth) {
      el.tabIndex = 0;
      for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, value);
    } else {
      el.removeAttribute('tabindex');
      for (const name of Object.keys(attrs)) el.removeAttribute(name);
    }
  };
  const resize = new ResizeObserver(entries => entries.forEach(({ target }) => update(target as HTMLElement)));
  boxes.forEach(el => { resize.observe(el); update(el); });
  document.fonts.ready.then(() => boxes.forEach(update));
}
