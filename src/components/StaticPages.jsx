import { ThemeToggle } from "./ThemeToggle";

export const REPO_ISSUES = "https://github.com/theflighttechofficial/Skoda-Auto-Volkswagen-India-Pvt-Ltd/issues";

const Shell =({ title, onHome, children }) => (
  <div className="min-h-screen bg-zinc-950 text-zinc-200 antialiased">
    <header className="border-b border-zinc-800 px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          onHome();
        }}
        className="text-sm font-bold text-white hover:text-emerald-400"
      >
        Škoda Volkswagen Group India
      </a>
      <ThemeToggle />
    </header>
    <main className="max-w-2xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
      <h1 className="text-3xl sm:text-4xl font-black text-white">{title}</h1>
      <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-zinc-300 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-white [&_h2]:pt-4">
        {children}
      </div>
    </main>
  </div>
);

export const NotFoundPage = ({ onHome }) => (
  <Shell title="Page not found" onHome={onHome}>
    <p>
      There is no page at <code className="text-zinc-400">{window.location.pathname}</code>. The link may be mistyped,
      or the page may have moved.
    </p>
    <p>
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          onHome();
        }}
        className="inline-flex items-center min-h-11 px-5 rounded-full bg-emerald-500 text-zinc-950 font-semibold hover:bg-emerald-400"
      >
        Go to the start page
      </a>
    </p>
  </Shell>
);

export const PrivacyPage = ({ onHome }) => (
  <Shell title="Privacy policy" onHome={onHome}>
    <p>Last updated: 2 October 2026.</p>
    <p>
      This site is an independent enthusiast project. It has no user accounts, no advertising, and no analytics or
      tracking scripts. It does not set cookies.
    </p>
    <h2>Data stored on your device</h2>
    <p>
      Saved configurator builds, your enthusiast garage and your Guess the Car score are kept in your browser's local
      storage. They never leave your device. Clear your browser's site data to remove them.
    </p>
    <h2>Questions sent to the AI advisor</h2>
    <p>
      When you ask the AI advisor a question, the text of the question and the brand, model and engine you selected
      are sent to our server and then to Google's Gemini API to generate an answer. We do not store questions. Google
      processes them under the{" "}
      <a className="underline hover:text-white" href="https://ai.google.dev/gemini-api/terms" rel="noopener noreferrer" target="_blank">
        Gemini API terms
      </a>
      . Do not enter personal information in the advisor.
    </p>
    <h2>Fonts</h2>
    <p>
      Fonts load from Google Fonts, which receives your IP address and browser details when the fonts download.
    </p>
    <h2>Server logs</h2>
    <p>Our hosting provider may keep standard request logs (IP address, time, page requested) for security and abuse prevention.</p>
  </Shell>
);

export const TermsPage = ({ onHome }) => (
  <Shell title="Terms of use" onHome={onHome}>
    <p>Last updated: 2 October 2026.</p>
    <h2>Not an official site</h2>
    <p>
      This showcase is an independent fan project. It is not operated, sponsored or endorsed by Škoda Auto Volkswagen
      India Private Limited, Volkswagen AG, TRATON SE, or any brand shown. Škoda, Volkswagen, Audi, Porsche,
      Lamborghini, Bentley, SEAT, MAN and Scania names and logos are trademarks of their respective owners and are used
      here only to identify their products.
    </p>
    <h2>Accuracy</h2>
    <p>
      Prices, specifications, ratings and dealer details are collected from public sources and may be out of date or
      wrong. Prices are indicative ex-showroom figures in Indian rupees. Confirm everything with an authorised dealer
      before you buy.
    </p>
    <h2>AI advisor</h2>
    <p>
      Answers from the AI advisor are generated automatically and can be wrong. They are not professional, financial or
      purchase advice.
    </p>
    <h2>Images</h2>
    <p>Vehicle photographs belong to their respective owners. To request removal of any image, see Contact below.</p>
    <h2>Contact</h2>
    <p>
      Report errors or request changes by opening an issue on the{" "}
      <a className="underline hover:text-white" href={REPO_ISSUES} rel="noopener noreferrer" target="_blank">
        project's GitHub repository
      </a>
      .
    </p>
  </Shell>
);
