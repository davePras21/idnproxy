// Minimal typed hyperscript helper so components stay declarative.

type Child = Node | string | null | undefined | false;

type Attrs = {
  [key: string]: string | number | boolean | EventListener | undefined;
};

export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attrs: Attrs = {},
  ...children: Child[]
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);

  for (const [key, value] of Object.entries(attrs)) {
    if (value === undefined || value === false) continue;

    if (key === "class") {
      node.className = String(value);
    } else if (key === "html") {
      node.innerHTML = String(value);
    } else if (key.startsWith("on") && typeof value === "function") {
      node.addEventListener(key.slice(2).toLowerCase(), value as EventListener);
    } else if (value === true) {
      node.setAttribute(key, "");
    } else {
      node.setAttribute(key, String(value));
    }
  }

  for (const child of children) {
    if (child === null || child === undefined || child === false) continue;
    node.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }

  return node;
}

/** Convenience for the common `<div class="...">…</div>` case. */
export function div(className: string, ...children: Child[]): HTMLDivElement {
  return el("div", { class: className }, ...children);
}

export const money = (n: number): string => `$${n.toFixed(2)}`;
