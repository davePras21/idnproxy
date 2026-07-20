import {
  blogCategories,
  blogPosts,
  featureChips,
  reviews,
} from "./data.js";
import { div, el } from "./dom.js";
import { footer, header } from "./layout.js";

// Re-enable these together with the order/pricing section below:
// import { basePrice, countries, packages, proxySpecs, proxyTypes, rentalPeriods } from "./data.js";
// import { money } from "./dom.js";
// import type { OrderState, ProxyType } from "./types.js";

/* ------------------------------ Hero ------------------------------ */

function hero(): HTMLElement {
  return el(
    "section",
    { class: "hero" },
    div(
      "wrap hero-grid",
      div(
        "hero-copy",
        div("trust-pill", el("span", { class: "stars" }, "★★★★★"), "Great 1.5 out of 5 · Trustpilot"),
        el(
          "h1",
          {},
          "BUY PROXY: ",
          el("br", {}),
          "FAST, PRIVATE, ",
          el("br", {}),
          el("span", { class: "hl" }, "SCALABLE"),
        ),
        el(
          "p",
          { class: "lead" },
          "High-speed proxies with HTTPS/SOCKS5 support for scraping, automation, ad verification, SEO and other tasks.",
        ),
        el(
          "button",
          {
            class: "btn",
            type: "button",
            onclick: () => (window.location.href = "residential.html#buy"),
          },
          "Quick order",
        ),
      ),
      div(
        "hero-art",
        div("hero-visual", div("lock", "🔒")),
        div(
          "feature-chips",
          ...featureChips.map((f) =>
            div("chip", div("dot", f.icon), el("span", {}, f.text)),
          ),
        ),
      ),
    ),
  );
}

/* ------------------------ Order form (stateful) ------------------------ */

// function orderPanel(): HTMLElement {
//   const state: OrderState = {
//     type: "IPv4",
//     country: countries[0].code,
//     quantity: 1,
//     rentalDays: 30,
//     unitPrice: basePrice.IPv4,
//   };

//   const totalEl = el("b", {}, money(state.unitPrice * state.quantity));
//   const unitEl = el("span", {}, money(state.unitPrice));
//   const qtyInput = el("input", {
//     type: "number",
//     min: "1",
//     value: String(state.quantity),
//     "aria-label": "Quantity",
//   });

//   function recalc(): void {
//     // Volume discount: larger orders shave a little off the per-proxy price.
//     const discount = state.quantity >= 100 ? 0.15 : state.quantity >= 50 ? 0.1 : state.quantity >= 20 ? 0.05 : 0;
//     const unit = basePrice[state.type] * (state.rentalDays / 30) * (1 - discount);
//     state.unitPrice = unit;
//     unitEl.textContent = money(unit);
//     totalEl.textContent = money(unit * state.quantity);
//     discountPill.textContent = discount > 0 ? `-${Math.round(discount * 100)}%` : "0%";
//   }

//   const discountPill = el("span", { class: "help" }, "0%");

//   const segButtons = proxyTypes.map((t) =>
//     el(
//       "button",
//       {
//         type: "button",
//         class: t === state.type ? "active" : "",
//         onclick: () => {
//           state.type = t as ProxyType;
//           segButtons.forEach((b) => b.classList.remove("active"));
//           const btn = segButtons.find((b) => b.textContent === t);
//           btn?.classList.add("active");
//           recalc();
//         },
//       },
//       t,
//     ),
//   );

//   qtyInput.addEventListener("input", () => {
//     const n = Math.max(1, parseInt(qtyInput.value || "1", 10));
//     state.quantity = n;
//     recalc();
//   });

//   const stepQty = (delta: number) => () => {
//     state.quantity = Math.max(1, state.quantity + delta);
//     qtyInput.value = String(state.quantity);
//     recalc();
//   };

//   return div(
//     "panel",
//     el("h3", {}, "Buy personal proxies"),
//     el("p", { class: "sub" }, "Social media, web scraping, affiliate programs, automation tools."),

//     div("field-label", el("span", {}, "Select proxy type:"), el("span", { class: "help" }, "How to choose a proxy?")),
//     div("seg", ...segButtons),

//     div("field-label", el("span", {}, "Select a country")),
//     el(
//       "select",
//       { class: "select", "aria-label": "Country", onchange: (e: Event) => (state.country = (e.target as HTMLSelectElement).value) },
//       ...countries.map((c) => el("option", { value: c.code }, `${c.flag}  ${c.name}`)),
//     ),

//     div("field-label", el("span", {}, "Enter quantity"), discountPill),
//     div(
//       "qty",
//       el("button", { type: "button", onclick: stepQty(-1), "aria-label": "Decrease" }, "−"),
//       qtyInput,
//       el("button", { type: "button", onclick: stepQty(1), "aria-label": "Increase" }, "+"),
//     ),

//     div("field-label", el("span", {}, "Additional information")),
//     el(
//       "ul",
//       { class: "spec-list" },
//       ...proxySpecs.map((s) => el("li", {}, el("span", {}, s.label), el("span", {}, s.value))),
//       el("li", {}, el("span", {}, "IP pool"), el("span", {}, "Over 400 networks / 1000 subnets")),
//       el("li", {}, el("span", {}, "Auth"), el("span", {}, "Login/password or IP")),
//     ),

//     div("field-label", el("span", {}, "Rental period")),
//     el(
//       "select",
//       {
//         class: "select",
//         "aria-label": "Rental period",
//         onchange: (e: Event) => {
//           state.rentalDays = parseInt((e.target as HTMLSelectElement).value, 10);
//           recalc();
//         },
//       },
//       ...rentalPeriods.map((r) =>
//         el("option", { value: String(r.days), selected: r.days === state.rentalDays }, r.label),
//       ),
//     ),

//     div("total-row", el("span", {}, "1 IP: ", unitEl, " · Total cost:"), totalEl),
//     el("button", { class: "btn block", type: "button" }, "Buy proxy"),
//   );
// }

// /* --------------------------- Pricing card --------------------------- */

// function pricingCard(): HTMLElement {
//   return div(
//     "pricing",
//     el("h4", {}, "Packages"),
//     el(
//       "table",
//       { class: "price-table" },
//       el(
//         "thead",
//         {},
//         el("tr", {}, el("th", {}, "Quantity"), el("th", {}, "Price"), el("th", {}, "Per IP")),
//       ),
//       el(
//         "tbody",
//         {},
//         ...packages.map((p) =>
//           el(
//             "tr",
//             { class: "row" },
//             el("td", { class: "qty-cell" }, `${p.quantity} pcs.`),
//             el(
//               "td",
//               {},
//               el("span", { class: "old" }, money(p.oldPrice)),
//               el("span", { class: "new" }, money(p.price)),
//             ),
//             el("td", {}, money(p.perIp)),
//           ),
//         ),
//       ),
//     ),
//     div(
//       "wholesale",
//       el("span", {}, "Wholesale price — more than 2000 IPs"),
//       el("button", { class: "btn", type: "button" }, "Contact us"),
//     ),
//   );
// }

// function orderSection(): HTMLElement {
//   return el(
//     "section",
//     { class: "section" },
//     div("wrap", div("order-grid", orderPanel(), pricingCard())),
//   );
// }

/* ---------------------------- Reviews ---------------------------- */

function reviewsSection(): HTMLElement {
  const tabs = ["All reviews", "Facebook", "Other sources"];
  return el(
    "section",
    { class: "section", id: "reviews" },
    div(
      "wrap",
      div(
        "section-head",
        div(
          "",
          el("span", { class: "eyebrow" }, "Feedback"),
          el("h2", {}, "From our clients"),
          el(
            "p",
            {},
            "A compilation of reviews about IDNPROXY from well-known online sources. Familiarize yourself with the experiences of our clients to gain confidence in selecting the ideal proxy partner.",
          ),
        ),
        div(
          "tabs",
          ...tabs.map((t, i) => el("button", { class: i === 0 ? "active" : "" }, t)),
        ),
      ),
      div(
        "review-grid",
        ...reviews.map((r) =>
          div(
            "review",
            div("rev-stars", "★".repeat(r.rating)),
            div(
              "who",
              div("avatar", r.name.charAt(0)),
              div("", div("name", r.name), div("src", r.source)),
            ),
            el("p", {}, r.text),
          ),
        ),
      ),
    ),
  );
}

/* ----------------------------- Blog ----------------------------- */

function blogSection(): HTMLElement {
  return el(
    "section",
    { class: "section" },
    div(
      "wrap",
      div(
        "section-head",
        div(
          "",
          el("span", { class: "eyebrow" }, "Our blog"),
          el("h2", {}, "Insights & guides"),
          el("p", {}, "Discover our collection of articles on proxy servers, internet security, and privacy."),
        ),
        el("a", { class: "link-more", href: "#" }, "All articles"),
      ),
      div(
        "chip-row",
        ...blogCategories.map((c, i) => el("button", { class: i === 0 ? "active" : "" }, c)),
      ),
      div(
        "blog-grid",
        ...blogPosts.map((post) =>
          el(
            "article",
            { class: "post" },
            div("thumb", post.emoji),
            div(
              "body",
              el("span", { class: "cat" }, post.category),
              el("h4", {}, post.title),
              div("meta", el("span", {}, post.date), el("span", {}, `👁 ${post.views}`)),
            ),
          ),
        ),
      ),
    ),
  );
}

/* --------------------------- SEO prose --------------------------- */

function proseSection(): HTMLElement {
  const container = div("wrap prose");
  container.innerHTML = `
    <h2>Why Choose IDNPROXY as Your Proxy Provider</h2>
    <p>With IDNPROXY (formerly Proxy-Sale), you can buy a proxy that comes with high bandwidth and instant
    activation. Our service offers trusted access with flexible pricing plans and customized solutions for any task.</p>
    <ul>
      <li>Proxy locations cover 200+ cities in Indonesia.</li>
      <li>Connection stability and security are guaranteed.</li>
      <li>IP replacement with renewal request.</li>
      <li>Online chat with technical support available 24/7.</li>
      <li>API with detailed documentation for application integration.</li>
      <li>Order management via personal account, including renewals and API access.</li>
      <li>Multiple secure payment methods with an instant activation after purchase.</li>
      <li>Automatic discount system for users and referral program for partners.</li>
      <li>Knowledge base with setup guides for browsers, scrapers, and other software.</li>
    </ul>

    <h2>Buy Private Proxies to Scale Projects Effectively</h2>
    <p>In our catalog, we offer to buy private proxies specialized for SEO, advertising, web scraping,
    e-commerce, social media, and more. We provide multiple types of servers, and the choice depends on a
    specific use case and workflow.</p>
    <h3><span class="tag">Residential Proxies</span></h3>
    <p>Fast residential proxies are dynamic and use real user connections from all over the world. They are
    highly trusted and can be rotated by timer, on-request and by link.</p>

    <h2>Ethical Proxy Solutions with Transparent Origins</h2>
    <p>Users can purchase proxy solutions obtained through voluntary agreements or official partnerships with
    traffic suppliers. It guarantees transparency in usage, secure online activities, private information
    storage and sharing according to local laws, and quality control of IPs.</p>
  `;
  return el("section", { class: "section" }, container);
}

/* ------------------------------ Mount ------------------------------ */

function render(): void {
  const app = document.getElementById("app");
  if (!app) throw new Error("#app root not found");

  app.append(
    header(),
    hero(),
    // orderSection(),
    reviewsSection(),
    blogSection(),
    proseSection(),
    footer(),
  );
  app.removeAttribute("aria-busy");
}

render();
