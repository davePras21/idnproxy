// Shared chrome (header + footer) used by every page.
import { proxyMenu } from "./data.js";
import { div, el } from "./dom.js";

// Inline SVG recreation of the IDN Proxy mark: green house outline with a
// navy "target" ring, a green core dot, and a downward antenna line.
const LOGO_SVG = `
<svg class="logo-svg" viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M44 90 L28 90 L28 50 L64 22 L100 50 L100 90 L84 90"
        fill="none" stroke="#16a163" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <line x1="64" y1="56" x2="64" y2="82" stroke="#16a163" stroke-width="6.5" stroke-linecap="round"/>
  <circle cx="64" cy="84" r="5.5" fill="#16a163"/>
  <circle cx="64" cy="46" r="12" fill="#16a163"/>
  <circle cx="64" cy="46" r="7.5" fill="#12263c"/>
</svg>`;

/** The IDNPROXY brand lockup: mark + two-tone wordmark. */
export function brandLogo(extraClass = "", href = "index.html"): HTMLElement {
  return el("a", {
    class: `logo ${extraClass}`.trim(),
    href,
    "aria-label": "IDN Proxy",
    html: `${LOGO_SVG}<span class="logo-text"><span class="idn">IDN</span><span class="proxy">PROXY</span></span>`,
  });
}

function buyProxyMenu(): HTMLElement {
  return div(
    "mega-menu",
    div(
      "wrap mega-inner",
      div(
        "proxy-cards",
        ...proxyMenu.map((item, i) =>
          el(
            "a",
            {
              class: `proxy-card${i === 0 ? " active" : ""}`,
              href: item.href ?? "#",
              // Redirect to the item's page when a card is clicked (e.g. Resident → residential.html).
              onclick: (e: Event) => {
                if (item.href) {
                  e.preventDefault();
                  window.location.href = item.href;
                }
              },
            },
            div("proxy-card-ico", item.icon),
            div("", el("b", {}, item.type), el("p", {}, item.description)),
          ),
        ),
      ),
    ),
  );
}

export function header(): HTMLElement {
  const menu = buyProxyMenu();

  const buyProxyBtn = el(
    "button",
    { type: "button", class: "buy-proxy-toggle", "aria-expanded": "false" },
    el("span", {}, "Buy proxy"),
    el("span", { class: "bp-caret" }, "▾"),
  );

  // Open on hover; a short close delay lets the pointer travel from the
  // button down into the menu without the panel snapping shut.
  let hideTimer = 0;
  const open = () => {
    clearTimeout(hideTimer);
    menu.classList.add("open");
    buyProxyBtn.classList.add("active");
    buyProxyBtn.setAttribute("aria-expanded", "true");
  };
  const scheduleClose = () => {
    hideTimer = window.setTimeout(() => {
      menu.classList.remove("open");
      buyProxyBtn.classList.remove("active");
      buyProxyBtn.setAttribute("aria-expanded", "false");
    }, 140);
  };
  for (const node of [buyProxyBtn, menu]) {
    node.addEventListener("mouseenter", open);
    node.addEventListener("mouseleave", scheduleClose);
  }
  // Keep keyboard/tap access working too.
  buyProxyBtn.addEventListener("focus", open);
  buyProxyBtn.addEventListener("click", () =>
    menu.classList.contains("open") ? scheduleClose() : open(),
  );

  return el(
    "header",
    { class: "site-header" },
    div(
      "wrap nav",
      brandLogo(),
      el("ul", { class: "nav-links" }, el("li", {}, buyProxyBtn)),
      div(
        "nav-right",
        el("button", { class: "icon-btn", "aria-label": "Search" }, "🔍"),
        el("button", { class: "btn dark", type: "button" }, "🔒 Log in"),
        el("span", { class: "lang" }, "EN ▾"),
        el("button", { class: "icon-btn nav-toggle", "aria-label": "Menu" }, "☰"),
      ),
    ),
    menu,
  );
}

export function footer(): HTMLElement {
  return el(
    "footer",
    { class: "site-footer" },
    div(
      "wrap",
      div("footer-grid", brandLogo("logo-footer")),
      div(
        "foot-bottom",
        el("span", {}, "© 2026 IDNPROXY. All rights reserved."),
        div("socials", el("a", { href: "#" }, "f"), el("a", { href: "#" }, "▶"), el("a", { href: "#" }, "✈")),
      ),
    ),
  );
}
