// "Buy Residential Proxies" page — content-only; header & footer come from
// the shared layout module so the chrome matches the rest of the site.
import { div, el } from "./dom.js";
import { footer, header } from "./layout.js";

/* ------------------------------ Data ------------------------------ */

const heroChips: { icon: string; text: string }[] = [
  { icon: "🌍", text: "Growing pool of over 15 million proxies worldwide" },
  { icon: "🔄", text: "IP rotation by time or upon request" },
  { icon: "🎯", text: "Precise targeting by: country / city / ISP" },
  { icon: "📋", text: "Unlimited number of lists, straightforward IP address management" },
  { icon: "🛡️", text: "Superior trust level and anonymity rating" },
];

const characteristics: string[] = [
  "15 Million+ IPs",
  "90+ cities in Indonesia",
  "Ethically sourced",
  "Targeting: country / state / city / ISP",
  "Rotation 0–3600 secs or sticky sessions",
];

const additional: string[] = [
  "No CAPTCHAs or other restrictions",
  "1000 IPs per list, unlimited list creation",
  "User-Pass or IP whitelist",
];

/** Flat price per residential IP, in Indonesian Rupiah. */
const IP_PRICE = 38000;

/** Selectable IP quantities. */
const quantities: number[] = [1, 5, 10, 25, 50, 100, 250, 500, 1000];

/** Format an amount as Indonesian Rupiah, e.g. 380000 → "RP. 380.000". */
function formatIDR(n: number): string {
  return `RP. ${n.toLocaleString("en-US").replace(/,/g, ".")}`;
}

/** Order-form dropdown options. */
const purposes: string[] = ["Social media", "Online games", "Web scraping", "Other purposes"];
const services: string[] = [
  "Instagram",
  "Facebook",
  "TikTok",
  "Telegram",
  "YouTube",
  "Twitter / X",
  "LinkedIn",
  "Other",
];

/** Manual-order contact shown when the checkout feature is under maintenance. */
const ORDER_CONTACT = { name: "Fendi", tel: "+628973909444", wa: "628973909444", phoneDisplay: "0897 3909 444" };

const payments: string[] = ["Transfer"];

const useCases: { icon: string; title: string }[] = [
  { icon: "🔍", title: "Local parsing" },
  { icon: "🛒", title: "eCommerce & Price Monitoring" },
  { icon: "📣", title: "SMM Activities" },
  { icon: "🌐", title: "Websurfing" },
];

const faq: { q: string; a: string }[] = [
  {
    q: "How do residential proxies differ from other types?",
    a: "Residential proxies are the most trusted type available due to the fact they provide the IP addresses of real users linked to different ISPs.",
  },
  {
    q: "How do residential proxies operate?",
    a: "Traffic is routed through real residential devices, so target sites see a genuine home IP rather than a datacenter address, which keeps the connection trusted.",
  },
  {
    q: "Is there a trial period for residential proxies?",
    a: "Yes. A 3-day trial with 500 MB of traffic is available for $1.99 so you can validate performance before committing to a plan.",
  },
  {
    q: "How much do residential proxies cost?",
    a: "Pricing is per IP at a flat rate of RP. 38.000 per IP. Order as few or as many as you need — the total scales with the number of IPs selected.",
  },
  {
    q: "Are there any limits on residential proxies?",
    a: "There are no CAPTCHAs or usage restrictions. You can create unlimited lists with up to 1000 IPs each.",
  },
  {
    q: "Do residential proxies offer static or dynamic IPs?",
    a: "Both. IPs can rotate dynamically by timer or on request, or you can hold a sticky session for a fixed address.",
  },
  {
    q: "What is the duration of residential proxy sessions?",
    a: "Sticky sessions last as long as the underlying device shares its traffic; rotating sessions can be set anywhere from 0 to 3600 seconds.",
  },
  {
    q: "What rotation options are available?",
    a: "Rotate on every request, at a fixed time interval, or keep a sticky session — whichever fits your workflow.",
  },
  {
    q: "I've paid, how many proxies can I access?",
    a: "You get access to the full pool of over 15 million residential IPs across 90+ cities for the duration of your plan.",
  },
];

/* ------------------------------ Sections ------------------------------ */

function hero(): HTMLElement {
  return el(
    "section",
    { class: "hero" },
    div(
      "wrap hero-grid",
      div(
        "hero-copy",
        div("trust-pill", el("span", { class: "stars" }, "★★★★★"), "Great 1.5 out of 5 · Trustpilot"),
        el("h1", {}, "BUY RESIDENTIAL", el("br", {}), "PROXIES"),
        el(
          "p",
          { class: "lead" },
          "Over 15 million residential IPs with rotation by timer or on request for scraping, SMM, advertising, testing, and other online tasks without CAPTCHAs.",
        ),
        el(
          "button",
          {
            class: "btn",
            type: "button",
            onclick: () =>
              document.getElementById("buy")?.scrollIntoView({ behavior: "smooth", block: "start" }),
          },
          "Choose tariff",
        ),
      ),
      div(
        "hero-art",
        el("img", {
          class: "hero-img",
          src: "assets/hero-network.png",
          alt: "IDNPROXY residential proxy network",
        }),
      ),
    ),
  );
}

function heroChipsBand(): HTMLElement {
  return el(
    "section",
    { class: "chips-band" },
    div(
      "wrap chip-band-grid",
      ...heroChips.map((c) => div("chip", div("dot", c.icon), el("span", {}, c.text))),
    ),
  );
}

/** Checkout "ORDER FORM" modal. Returns the node + open(qty). */
function orderModal(): { node: HTMLElement; open: (qty: number) => void } {
  const closeBtn = el("button", { class: "modal-close", type: "button", "aria-label": "Close" }, "✕");

  const labeled = (label: string, control: HTMLElement) =>
    div("form-field", el("label", { class: "form-label" }, label), control);

  const dropdown = (options: string[]) =>
    el("select", { class: "select" }, ...options.map((o) => el("option", { value: o }, o)));

  const tariffSelect = el(
    "select",
    { class: "select" },
    ...quantities.map((q) => el("option", { value: String(q) }, `${q} IP`)),
  );
  const purposeSelect = dropdown(purposes);
  const serviceSelect = dropdown(services);
  const paymentSelect = el(
    "select",
    { class: "select" },
    el("option", { value: "" }, "Payment method"),
    el("option", { value: "transfer" }, "Transfer"),
  );
  const emailInput = el("input", {
    class: "select",
    type: "email",
    placeholder: "you@email.com",
    "aria-label": "Email",
  });
  const agree = el("input", { type: "checkbox", id: "agree-terms" });
  const logBox = el("div", { class: "log-box", hidden: "" });
  const payBtn = el("button", { class: "btn block", type: "button" });
  const summary = el("div", { class: "order-summary" });

  function updateTotals(): void {
    const qty = parseInt(tariffSelect.value, 10) || 0;
    payBtn.replaceChildren(document.createTextNode("Pay "), el("b", {}, formatIDR(qty * IP_PRICE)));
    summary.textContent = `${qty} IP – ${formatIDR(IP_PRICE)}/IP`;
  }
  tariffSelect.addEventListener("change", updateTotals);

  // Pay is enabled only when the payment method is Transfer and the terms are
  // agreed to. It is also disabled while a log is shown (prevents re-submits);
  // editing any field dismisses the log and re-evaluates.
  let logShown = false;
  const refreshPay = () => {
    payBtn.disabled = logShown || paymentSelect.value !== "transfer" || !agree.checked;
  };
  const dismissLog = () => {
    if (logShown) {
      logShown = false;
      logBox.setAttribute("hidden", "");
    }
    refreshPay();
  };
  for (const control of [tariffSelect, purposeSelect, serviceSelect, paymentSelect, agree]) {
    control.addEventListener("change", dismissLog);
  }
  emailInput.addEventListener("input", dismissLog);

  const showLog = (html: string, kind: "error" | "warn") => {
    logBox.className = `log-box ${kind}`;
    logBox.innerHTML = html;
    logBox.removeAttribute("hidden");
    logShown = true;
    refreshPay();
    logBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  payBtn.addEventListener("click", () => {
    if (payBtn.disabled) return;

    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(emailInput.value.trim())) {
      showLog(`<ul><li>Please enter a valid email address.</li></ul>`, "error");
      return;
    }

    // Validation passed — automated checkout is under maintenance. Present a
    // professional notice and hand the order off to a sales representative.
    const qty = parseInt(tariffSelect.value, 10) || 0;
    const total = formatIDR(qty * IP_PRICE);
    const email = emailInput.value.trim();
    const waText = encodeURIComponent(
      `Hello ${ORDER_CONTACT.name}, I would like to order residential proxies.\n` +
        `Plan: ${qty} IP\nTotal: ${total}\nEmail: ${email}`,
    );

    showLog(
      `<p class="log-title">⚠️ Automated checkout is temporarily unavailable</p>
       <p class="log-text">Our online payment system is currently undergoing scheduled maintenance.
       Your order has been logged and assigned to a sales representative, who will contact you shortly
       to finalize the payment and activate your proxies.</p>
       <div class="log-order">
         <div><span>Plan</span><b>${qty} IP</b></div>
         <div><span>Total</span><b>${total}</b></div>
         <div><span>Email</span><b>${email}</b></div>
       </div>
       <p class="log-assign">Your dedicated account representative</p>
       <div class="contact-card">
         <div class="contact-avatar">F</div>
         <div class="contact-info">
           <b>${ORDER_CONTACT.name}</b>
           <span class="contact-role">Sales Representative</span>
           <a class="contact-phone" href="tel:${ORDER_CONTACT.tel}">📞 ${ORDER_CONTACT.phoneDisplay}</a>
         </div>
       </div>
       <a class="btn block" href="https://wa.me/${ORDER_CONTACT.wa}?text=${waText}" target="_blank" rel="noopener">Contact ${ORDER_CONTACT.name} on WhatsApp</a>`,
      "warn",
    );
  });

  // Body scrolls independently so the card keeps clean, equal rounded corners.
  const body = div(
    "order-body",
    el("h3", { class: "modal-title", id: "order-title" }, "ORDER FORM"),
    el("p", { class: "modal-sub" }, "Proxies will be available in your dashboard after the payment is confirmed."),
    el("hr", { class: "order-divider" }),
    labeled("Select a tariff plan", tariffSelect),
    div("order-row", labeled("Purpose of use", purposeSelect), labeled("Specify service", serviceSelect)),
    div("order-row", labeled("Payment method", paymentSelect), labeled("Enter email", emailInput)),
    el("a", { class: "apply-code", href: "#" }, "Apply code"),
    el(
      "label",
      { class: "agree-row", for: "agree-terms" },
      agree,
      el(
        "span",
        {},
        "I agree to the ",
        el("a", { class: "tag-link", href: "#" }, "offer"),
        " and ",
        el("a", { class: "tag-link", href: "#" }, "privacy policy"),
      ),
    ),
    logBox,
    payBtn,
    summary,
  );

  const card = el(
    "div",
    { class: "modal-card order-card", role: "dialog", "aria-modal": "true", "aria-labelledby": "order-title" },
    closeBtn,
    body,
  );

  const overlay = div("modal-overlay", card);

  const close = () => {
    overlay.classList.remove("open");
    document.body.style.overflow = "";
  };
  const open = (qty: number) => {
    tariffSelect.value = String(qty);
    logShown = false;
    logBox.setAttribute("hidden", "");
    updateTotals();
    refreshPay();
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  closeBtn.addEventListener("click", close);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay.classList.contains("open")) close();
  });

  return { node: overlay, open };
}

function buySection(): HTMLElement {
  const state = { qty: 10 };
  const order = orderModal();

  const priceEl = el("div", { class: "big-price" });
  const perIpEl = el("b", {});
  const planEl = el("b", {});

  function recalc(): void {
    perIpEl.textContent = formatIDR(IP_PRICE);
    priceEl.textContent = `${formatIDR(state.qty * IP_PRICE)} /mo.`;
    planEl.textContent = `${state.qty} IP`;
  }

  const buttons = quantities.map((q) =>
    el(
      "button",
      {
        type: "button",
        class: q === state.qty ? "active" : "",
        onclick: () => {
          state.qty = q;
          buttons.forEach((b) => b.classList.remove("active"));
          const hit = buttons.find((b) => b.textContent === `${q} IP`);
          hit?.classList.add("active");
          recalc();
        },
      },
      `${q} IP`,
    ),
  );

  const checklist = (title: string, items: string[]) =>
    div(
      "check-col",
      el("h5", {}, title),
      el(
        "ul",
        { class: "check-list" },
        ...items.map((i) => el("li", {}, el("span", { class: "tick" }, "✓"), i)),
      ),
    );

  recalc();

  return el(
    "section",
    { class: "section", id: "buy" },
    div(
      "wrap order-grid",
      div(
        "panel",
        el("h3", {}, "Buy residential proxies:"),
        el(
          "p",
          { class: "sub" },
          "Selecting a residential proxy plan, you gain access to our full proxy pool. Within your personal account, you can create an unlimited number of IP lists, each customizable with a variety of options.",
        ),
        div("field-label", el("span", {}, "Select number of IPs")),
        div("consumption-seg", ...buttons),
        div("check-cols", checklist("Characteristics", characteristics), checklist("Additional information", additional)),
      ),
      div(
        "pricing-lite",
        priceEl,
        div("price-meta", div("", perIpEl, el("span", {}, "Price per IP")), div("", planEl, el("span", {}, "Tariff plan"))),
        el("button", { class: "btn block", type: "button", onclick: () => order.open(state.qty) }, "Buy"),
      ),
    ),
    order.node,
  );
}

// Sales contact details.
const SALES = {
  name: "Rohmat Effendi",
  role: "Sales Representative",
  phoneDisplay: "0897 3909 444",
  tel: "+628973909444", // 0897… → +62 897…
  wa: "628973909444",
};

/** Professional "Sales Department" contact modal. Returns the node + an open() fn. */
function salesModal(): { node: HTMLElement; open: () => void } {
  const closeBtn = el("button", { class: "modal-close", type: "button", "aria-label": "Close" }, "✕");

  const card = el(
    "div",
    { class: "modal-card", role: "dialog", "aria-modal": "true", "aria-labelledby": "sales-modal-title" },
    closeBtn,
    el("span", { class: "eyebrow" }, "Sales Department"),
    el("h3", { class: "modal-title", id: "sales-modal-title" }, "Let's find the right plan for you"),
    el(
      "p",
      { class: "modal-sub" },
      "Reach out to our representative for custom quotes, enterprise volumes, and tailored pricing.",
    ),
    div(
      "contact-card",
      div("contact-avatar", "RE"),
      div(
        "contact-info",
        el("b", {}, SALES.name),
        el("span", { class: "contact-role" }, SALES.role),
        el("a", { class: "contact-phone", href: `tel:${SALES.tel}` }, `📞 ${SALES.phoneDisplay}`),
      ),
    ),
    div(
      "modal-actions",
      el(
        "a",
        { class: "btn block", href: `https://wa.me/${SALES.wa}`, target: "_blank", rel: "noopener" },
        "Chat on WhatsApp",
      ),
      el("a", { class: "btn ghost block", href: `tel:${SALES.tel}` }, "Call now"),
    ),
  );

  const overlay = div("modal-overlay", card);

  const close = () => {
    overlay.classList.remove("open");
    document.body.style.overflow = "";
  };
  const open = () => {
    overlay.classList.add("open");
    document.body.style.overflow = "hidden"; // lock background scroll
    closeBtn.focus();
  };

  closeBtn.addEventListener("click", close);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay.classList.contains("open")) close();
  });

  return { node: overlay, open };
}

function salesBanner(): HTMLElement {
  const modal = salesModal();
  return el(
    "section",
    { class: "section-tight" },
    div(
      "wrap",
      div(
        "sales-banner",
        div(
          "sales-copy",
          div("sales-ico", "🧾"),
          div(
            "",
            el("b", {}, "Individual conditions or tariff?"),
            el("p", {}, "Please contact our sales department to find out if we can meet your need or price request."),
          ),
        ),
        el("button", { class: "btn", type: "button", onclick: modal.open }, "Sales department"),
      ),
    ),
    modal.node,
  );
}

function paymentsBand(): HTMLElement {
  return el(
    "section",
    { class: "section-tight" },
    div(
      "wrap payments-row",
      el("span", { class: "pay-label" }, "We accept:"),
      ...payments.map((p) => el("span", { class: "pay-chip" }, p)),
      el("span", { class: "pay-label muted" }, "Contact for payment"),
    ),
  );
}

function useCasesSection(): HTMLElement {
  return el(
    "section",
    { class: "section usecases" },
    div(
      "wrap",
      el("h2", { class: "center-title" }, "Use Cases for Our Residential Proxies"),
      el(
        "p",
        { class: "center-sub" },
        "Due to IP addresses assigned to real user devices, dynamic residential proxies offer a high trust level. Businesses widely use them across various industries for the following tasks:",
      ),
      div(
        "usecase-grid",
        ...useCases.map((u) => div("usecase", div("usecase-ico", u.icon), el("b", {}, u.title))),
      ),
      el(
        "p",
        { class: "center-sub" },
        "They are also suitable for localization testing, ad verification, automation, and SERP data scraping.",
      ),
    ),
  );
}

function faqSection(): HTMLElement {
  const items = faq.map((f, i) => {
    const answer = el("div", { class: "faq-answer" }, el("p", {}, f.a));
    const item = div(
      `faq-item${i === 0 ? " open" : ""}`,
      el(
        "button",
        {
          type: "button",
          class: "faq-q",
          onclick: () => item.classList.toggle("open"),
        },
        el("span", {}, f.q),
        el("span", { class: "faq-sign" }, "+"),
      ),
      answer,
    );
    return item;
  });

  return el(
    "section",
    { class: "section" },
    div(
      "wrap faq-wrap",
      el("h2", { class: "center-title" }, "Frequently Asked Questions"),
      div("faq-list", ...items),
    ),
  );
}

function proseSection(): HTMLElement {
  const container = div("wrap prose");
  container.innerHTML = `
    <h2>Why Clients Choose Residential Proxy Service from IDNPROXY</h2>
    <p>We offer a wide range of solutions including <span class="tag">proxy for Google scraping</span>,
    competitor analysis, web scraping, and social media promotion. Service benefits include:</p>
    <h3>Wide Range of IP Locations</h3>
    <p>Our network of over 15 million IPs provides access to addresses from more than 90 cities
    worldwide. You can also select an internet provider for more precise targeting.</p>
    <h3>High Speed</h3>
    <p>Due to our modern infrastructure, our dedicated residential proxies ensure stable and fast
    connections for any online process. Our servers support unlimited concurrent sessions and modern
    encryption protocols to provide secure and rapid traffic processing.</p>
    <h3>24/7 Support</h3>
    <p>Our support team works around the clock and is ready to assist with any technical issue. You can
    get expert advice in live chat. Our team helps to select the right solution for your needs, step by
    step, to configure IP lists and troubleshoot errors that may arise.</p>
    <h3>API Integration</h3>
    <p>Our API allows you to automate proxy management. Thus, you can top up your balance and place orders
    to renew subscriptions and manage residential IPs in a few clicks. The API also enables flexible
    configuration of connection parameters, rotation, and geolocation.</p>

    <h2>Key Benefits of Private Residential Proxies</h2>
    <p>We offer ethically sourced private residential proxies based on the voluntary participation of real
    users. These ones deliver stable bandwidth and low latency due to dedicated infrastructure.</p>
    <h3>Unlimited Lists of Proxy Pools</h3>
    <p>Users are free to create an unlimited number of proxy lists. Each one can include up to 1000 IP
    addresses.</p>
    <h3>Precise Geo-Targeting</h3>
    <p>Optimize any region-specific projects using IPs with precise targeting options. You can buy
    residential proxy servers from the USA, Turkey, Germany, the UK, Spain, and many other global
    locations. Choose a specific state, city, or town, as well as an internet service provider.</p>
    <h3>Ethical Sourcing and Legal Compliance</h3>
    <p>We only use residential IPs obtained with the consent of their owners. Our operations strictly comply
    with GDPR, CCPA, acceptable use policies (AUPs), and other regulatory standards. This approach minimizes
    the risk of blocking and ensures safe product usage.</p>
    <h3>Two Rotation Options Available</h3>
    <p>Clients can choose a rotating residential proxy with either time intervals or per request. The second
    option is sticky sessions, where a single IP is held for a longer period. The duration of the session
    depends on the activity of the device sharing its traffic.</p>

    <h2>Buy Residential Proxies for Your Projects</h2>
    <p>We offer tailored solutions where trusted IPs and precise geo-targeting are crucial. A trial period is
    available so users can verify the high performance of our IPs. Choose the best residential proxy plan
    from our catalog or contact us via live chat for a consultation.</p>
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
    heroChipsBand(),
    buySection(),
    salesBanner(),
    paymentsBand(),
    useCasesSection(),
    faqSection(),
    proseSection(),
    footer(),
  );
  app.removeAttribute("aria-busy");

  // The page is rendered by JS after load, so the browser's initial hash jump
  // finds nothing. Scroll to the hash target (e.g. #buy) once the DOM exists.
  if (location.hash) {
    document
      .getElementById(location.hash.slice(1))
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

render();
