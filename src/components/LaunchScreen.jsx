import { useLayoutEffect, useRef, useState } from "react";
import { BRAND_CARDS } from "./GroupPersonalities";
import { REPO_ISSUES } from "./StaticPages";
import { ThemeToggle } from "./ThemeToggle";
import { IntroFilm, MARQUES, carSVG, fitText, fitLines } from "./IntroFilm";
import "./vwIntro.css";

const NAV_LINKS = [
  { label: "Lineup", tab: "models" },
  { label: "Configurator", tab: "configurator" },
  { label: "Performance", tab: "graphs" },
  { label: "Safety", tab: "safety" },
  { label: "Ownership", tab: "calculator" },
  { label: "Dealers", tab: "dealerships" },
];

const MODULES = [
  { title: "Line-up and spec matrix", sub: "Every model, side by side", tab: "models" },
  { title: "Trim and variant explorer", sub: "What each trim actually adds", tab: "models" },
  { title: "360° colour visualiser", sub: "Signature shades under real light", tab: "visualizer" },
  { title: "Configurator", sub: "Engine, paint, wheels, interior", tab: "configurator" },
  { title: "Powertrain analytics", sub: "TSI, TDI, TFSI, DSG and PDK", tab: "engines" },
  { title: "Engine sound gallery", sub: "Exhaust notes and turbo spool", tab: "enginesounds" },
  { title: "RS, vRS and GT wing", sub: "The performance roster", tab: "rs" },
  { title: "Race mode", sub: "Launch control and lap timer", tab: "race" },
  { title: "Torque and RPM graphs", sub: "Power delivery, 0–100 km/h", tab: "graphs" },
  { title: "Safety lab", sub: "MQB-A0-IN, MQB EVO, MLB Evo", tab: "safety" },
  { title: "Cost of ownership", sub: "EMI and service packages", tab: "calculator" },
  { title: "Fuel economy simulator", sub: "City, highway, combined", tab: "fueleconomy" },
  { title: "AI vehicle advisor", sub: "Gemini-powered, offline fallback", tab: "advisor" },
  { title: "Dealer locator", sub: "Showrooms across India", tab: "dealerships" },
  { title: "Guess the car", sub: "Silhouettes and exhaust notes", tab: "guessgame" },
  { title: "Platform detective", sub: "Shared parts across the Group", tab: "platformdetective" },
  { title: "Heritage timelines", sub: "From 1895 to today", tab: "decades" },
  { title: "Made in India", sub: "Chakan, Shendra and India 2.0", tab: "madeinindia" },
];

const MODULE_GROUPS = [
  { name: "Choose", items: ["Line-up and spec matrix", "Trim and variant explorer", "360° colour visualiser", "Configurator", "AI vehicle advisor"] },
  { name: "Drive", items: ["Powertrain analytics", "Torque and RPM graphs", "Engine sound gallery", "RS, vRS and GT wing", "Race mode"] },
  { name: "Own", items: ["Cost of ownership", "Fuel economy simulator", "Safety lab", "Dealer locator"] },
  { name: "Learn", items: ["Made in India", "Heritage timelines", "Platform detective", "Guess the car"] },
];

export const LaunchScreen = ({ onEnter }) => {
  const [showIntro, setShowIntro] = useState(true);
  const [pickIdx, setPickIdx] = useState(0);
  const [carKey, setCarKey] = useState(0);
  const m = MARQUES[pickIdx];

  const brandwordRef = useRef(null);
  const showNameRef = useRef(null);
  const headlineRef = useRef(null);
  useLayoutEffect(() => {
    if (showIntro) return;
    const refit = () => {
      fitLines(headlineRef.current);
      fitText(brandwordRef.current);
      fitText(showNameRef.current);
    };
    refit();
    window.addEventListener("resize", refit);
    document.fonts?.ready.then(refit);
    return () => window.removeEventListener("resize", refit);
  }, [pickIdx, showIntro]);

  const enter = (tab) => onEnter(m.id, tab);
  const go = (e, brand, tab) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
    e.preventDefault();
    onEnter(brand, tab);
  };

  const pick = (k) => {
    setPickIdx(k);
    setCarKey((n) => n + 1);
  };

  const replayIntro = () => {
    window.scrollTo(0, 0);
    setShowIntro(true);
  };

  return (
    <div className="vwi" style={{ "--accent": m.c }}>
      {showIntro ? (
        <IntroFilm onDone={() => setShowIntro(false)} />
      ) : (
        <main className="vwi-landing">
          <header className="nav">
            <div className="mark">ŠKODA VOLKSWAGEN GROUP <span>INDIA</span></div>
            <nav aria-label="Main">
              {NAV_LINKS.map((l) => (
                <a key={l.label} href={`/${m.id}/${l.tab}`} onClick={(e) => go(e, m.id, l.tab)}>{l.label}</a>
              ))}
            </nav>
            <div className="nav-actions">
            <ThemeToggle />
            <button className="btn-ghost" onClick={replayIntro}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M3 12a9 9 0 1 0 3-6.7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M3 4v5h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Replay intro
            </button>
            </div>
          </header>

          <section className="hero">
            <div>
              <h1 ref={headlineRef}>
                <span className="h1-line">Nine marques.</span>
                <span className="h1-line">One garage.</span>
                <span ref={brandwordRef} className="brandword">{m.n}</span>
              </h1>
              <p className="lede">
                Explore the Volkswagen Group line-up in India and beyond. Compare variants, build your car, hear the
                engines, check the crash-safety engineering, work out the EMI, and ask the AI advisor anything.
              </p>
              <div className="ctas">
                <button className="btn btn-primary" onClick={() => enter("models")}>Explore the line-up</button>
                <button className="btn btn-secondary" onClick={() => enter("advisor")}>Ask the AI advisor</button>
              </div>
              <p className="note">Prices in ₹. Dealers in every major Indian metro. The advisor keeps working offline.</p>
            </div>

            <div className="show" aria-live="polite">
              <div className="show-top">
                <span ref={showNameRef} className="show-name">{m.n}</span>
                <span className="show-kind">{m.k} · {m.m.length} models</span>
              </div>
              <div key={carKey} dangerouslySetInnerHTML={{ __html: carSVG() }} />
              <p className="models">{m.m.join(", ")}</p>
              <div className="switcher" role="group" aria-label="Switch marque">
                {MARQUES.map((b, k) => (
                  <button
                    key={b.id}
                    className="chip"
                    style={{ "--c": b.c }}
                    aria-pressed={k === pickIdx}
                    onClick={() => pick(k)}
                  >
                    <i />{b.n}
                  </button>
                ))}
              </div>
              <button className="show-enter" onClick={() => enter("overview")}>Open the {m.n} showcase</button>
            </div>
          </section>

          <section className="stats" aria-label="At a glance">
            <div className="stat"><b>9</b><span>marques, one app</span></div>
            <div className="stat"><b>59</b><span>models catalogued</span></div>
            <div className="stat"><b>18</b><span>interactive modules</span></div>
            <div className="stat"><b>2</b><span>car plants in Maharashtra</span></div>
          </section>

          <section className="brands" id="brands">
            <div className="brands-intro">
              <p className="eyebrow">The Volkswagen Group in India</p>
              <h2>Choose a marque</h2>
              <p>
                Nine brands built on shared Volkswagen Group engineering. Each one opens its own version of the
                showcase: its models, its prices, its dealers. SEAT is not officially sold in India and is shown for
                comparison only.
              </p>
            </div>
            <ul className="brand-list">
              {BRAND_CARDS.map((b) => {
                const mq = MARQUES.find((x) => x.id === b.id);
                return (
                  <li key={b.id}>
                    <a href={`/${b.id}`} onClick={(e) => go(e, b.id, "overview")} style={{ "--c": mq?.c }}>
                      <span className="bl-logo"><b.Logo variant="emblem" size="sm" /></span>
                      <span className="bl-name">{b.name}</span>
                      <span className="bl-tag">{b.tagline}</span>
                      <span className="bl-desc">{b.description}</span>
                      <span className="bl-count">{mq ? `${mq.m.length} models` : ""}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="modules">
            <h2>What you can do inside <span>{m.n}</span></h2>
            <div className="mgroups">
              {MODULE_GROUPS.map((g) => (
                <div key={g.name} className="mgroup">
                  <h3>{g.name}</h3>
                  <ul>
                    {g.items.map((title) => {
                      const mod = MODULES.find((x) => x.title === title);
                      return (
                        <li key={title}>
                          <a href={`/${m.id}/${mod.tab}`} onClick={(e) => go(e, m.id, mod.tab)}>
                            {mod.title}<small>{mod.sub}</small>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <footer className="foot">
            <p>
              Independent enthusiast project. Not affiliated with or endorsed by Škoda Auto Volkswagen India Pvt. Ltd.
              or any Volkswagen Group brand. Brand names, logos and photographs belong to their owners. Prices are
              indicative.
            </p>
            <p className="foot-links">
              <a href="/privacy">Privacy</a>
              <a href="/terms">Terms</a>
              <a href={REPO_ISSUES} target="_blank" rel="noopener noreferrer">Report an error</a>
            </p>
          </footer>

          <div className="sticky-cta">
            <button className="btn btn-primary" onClick={() => enter("overview")}>Open the {m.n} showcase</button>
          </div>
        </main>
      )}
    </div>
  );
};
