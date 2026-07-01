import { createHighlighter, type Highlighter } from "shiki";

// One shared Shiki highlighter for the whole app. Creating a highlighter loads
// a WASM engine + grammar + theme, so we do it ONCE (lazily) and reuse it for
// every snippet. The promise is cached, so concurrent callers await the same init.
let highlighterPromise: Promise<Highlighter> | null = null;

function getHighlighter() {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: ["github-dark"],
      langs: ["tsx"],
    });
  }
  return highlighterPromise;
}

/** Highlight TSX source into a <pre>…</pre> HTML string with inline styles. */
export async function highlight(code: string): Promise<string> {
  const hl = await getHighlighter();
  return hl.codeToHtml(code, { lang: "tsx", theme: "github-dark" });
}
