export const SITE_NAME = "Škoda Volkswagen Group India Showcase";

export const BRAND_NAMES = {
  skoda: "Škoda",
  volkswagen: "Volkswagen",
  audi: "Audi",
  porsche: "Porsche",
  lamborghini: "Lamborghini",
  bentley: "Bentley",
  seat: "SEAT",
  scania: "Scania",
  man: "MAN",
};

export const TAB_META = {
  overview: { title: "Line-up overview", desc: "Every {brand} model in India with prices, engines and safety ratings." },
  models: { title: "Models and trims", desc: "Compare {brand} variants trim by trim: features, engines and ex-showroom prices." },
  rs: { title: "Performance models", desc: "The {brand} performance line-up: power, torque, 0–100 km/h and pricing." },
  graphs: { title: "Performance graphs", desc: "Torque and power curves against rpm for {brand} engines." },
  race: { title: "Race the Group", desc: "Run a simulated drag race between {brand} and other Volkswagen Group models." },
  underskin: { title: "Under the skin", desc: "Shared platforms and parts between {brand} and its Volkswagen Group siblings." },
  dealerships: { title: "Dealer locator", desc: "Find {brand} showrooms and workshops across India." },
  engines: { title: "Engines", desc: "{brand} powertrains explained: TSI, TDI, TFSI, DSG and more." },
  safety: { title: "Safety", desc: "Crash-test ratings, airbags and structural safety for {brand} models." },
  about: { title: "History", desc: "The history of {brand}, from its founding to its India operations." },
  vwgroup: { title: "Volkswagen Group", desc: "How {brand} fits into the Volkswagen Group and its India operations." },
  dna: { title: "Group DNA", desc: "What the Volkswagen Group brands share and what makes each one different." },
  guessgame: { title: "Guess the car", desc: "Identify Volkswagen Group cars from silhouettes and exhaust notes." },
  garage: { title: "Enthusiast garage", desc: "Save and compare your favourite Volkswagen Group cars." },
  enginesounds: { title: "Engine sounds", desc: "Exhaust notes and turbo spool from Volkswagen Group engines." },
  reliability: { title: "Reliability", desc: "Common faults and what actually breaks on Volkswagen Group cars in India." },
  fueleconomy: { title: "Fuel economy simulator", desc: "Estimate {brand} fuel cost for city, highway and mixed driving." },
  indiamap: { title: "India map", desc: "Volkswagen Group plants, offices and dealers across India." },
  madeinindia: { title: "Made in India", desc: "How the Volkswagen Group builds cars at Chakan and Shendra, Maharashtra." },
  lab: { title: "Engineering lab", desc: "Interactive explainers on turbocharging, gearboxes and chassis engineering." },
  decades: { title: "Through the decades", desc: "Volkswagen Group cars decade by decade." },
  platformdetective: { title: "Platform detective", desc: "Find which Volkswagen Group cars share a platform." },
  visualizer: { title: "Colour explorer", desc: "Preview {brand} paint colours." },
  configurator: { title: "Configurator", desc: "Configure a {brand}: model, powertrain, paint, wheels and trim, with live pricing." },
  calculator: { title: "Price and EMI", desc: "On-road price and EMI calculator for {brand} models in India." },
  advisor: { title: "AI advisor", desc: "Ask questions about {brand} models, engines and ownership in India." },
  faq: { title: "FAQ", desc: "Answers to common questions about owning a {brand} in India." },
};

export const STATIC_PAGES = {
  privacy: { title: "Privacy policy", desc: "What data this showcase stores and sends, and why." },
  terms: { title: "Terms of use", desc: "Terms for using this independent Volkswagen Group India showcase." },
};

export function parsePath(pathname) {
  const parts = pathname.replace(/\/+$/, "").split("/").filter(Boolean);
  if (parts.length === 0) return { kind: "launch" };
  if (parts.length === 1 && STATIC_PAGES[parts[0]]) return { kind: parts[0] };
  const [brand, tab = "overview", ...rest] = parts;
  if (BRAND_NAMES[brand] && TAB_META[tab] && rest.length === 0) return { kind: "app", brand, tab };
  return { kind: "404" };
}

export function pathFor(route) {
  if (route.kind === "launch") return "/";
  if (route.kind === "app") return route.tab === "overview" ? `/${route.brand}` : `/${route.brand}/${route.tab}`;
  return `/${route.kind}`;
}

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function applyHead(route) {
  let title = SITE_NAME;
  let desc = "Independent guide to Volkswagen Group brands in India: Škoda, Volkswagen, Audi, Porsche, Lamborghini, Bentley, MAN and Scania. Compare models, prices, engines and safety.";
  if (route.kind === "app") {
    const brand = BRAND_NAMES[route.brand];
    const meta = TAB_META[route.tab];
    title = `${brand} ${meta.title} | ${SITE_NAME}`;
    desc = meta.desc.replaceAll("{brand}", brand);
  } else if (STATIC_PAGES[route.kind]) {
    title = `${STATIC_PAGES[route.kind].title} | ${SITE_NAME}`;
    desc = STATIC_PAGES[route.kind].desc;
  } else if (route.kind === "404") {
    title = `Page not found | ${SITE_NAME}`;
  }
  const url = window.location.origin + (route.kind === "404" ? window.location.pathname : pathFor(route));

  document.title = title;
  setMeta("name", "description", desc);
  setMeta("property", "og:title", title);
  setMeta("property", "og:description", desc);
  setMeta("property", "og:url", url);
  setMeta("name", "twitter:title", title);
  setMeta("name", "twitter:description", desc);
  setMeta("name", "robots", route.kind === "404" ? "noindex" : "index, follow");

  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.appendChild(canonical);
  }
  canonical.href = url;
}
