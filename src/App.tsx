import { For, type JSX } from "solid-js";
import Example from "./Example";

// --- examples (live components) + their raw source via Vite `?raw` ---
import Counter from "./examples/Counter";
import CounterSrc from "./examples/Counter.tsx?raw";
import GotchaMissingParens from "./examples/GotchaMissingParens";
import GotchaMissingParensSrc from "./examples/GotchaMissingParens.tsx?raw";
import GotchaEarlySnapshot from "./examples/GotchaEarlySnapshot";
import GotchaEarlySnapshotSrc from "./examples/GotchaEarlySnapshot.tsx?raw";
import DerivedVsMemo from "./examples/DerivedVsMemo";
import DerivedVsMemoSrc from "./examples/DerivedVsMemo.tsx?raw";
import EffectLog from "./examples/EffectLog";
import EffectLogSrc from "./examples/EffectLog.tsx?raw";
import TimerCleanup from "./examples/TimerCleanup";
import TimerCleanupSrc from "./examples/TimerCleanup.tsx?raw";
import ShowToggle from "./examples/ShowToggle";
import ShowToggleSrc from "./examples/ShowToggle.tsx?raw";
import ForVsIndex from "./examples/ForVsIndex";
import ForVsIndexSrc from "./examples/ForVsIndex.tsx?raw";
import ShowNarrowing from "./examples/ShowNarrowing";
import ShowNarrowingSrc from "./examples/ShowNarrowing.tsx?raw";
import PropsReactive from "./examples/PropsReactive";
import PropsReactiveSrc from "./examples/PropsReactive.tsx?raw";
import GotchaDestructureProps from "./examples/GotchaDestructureProps";
import GotchaDestructurePropsSrc from "./examples/GotchaDestructureProps.tsx?raw";
import SplitPropsForward from "./examples/SplitPropsForward";
import SplitPropsForwardSrc from "./examples/SplitPropsForward.tsx?raw";
import StoreGranular from "./examples/StoreGranular";
import StoreGranularSrc from "./examples/StoreGranular.tsx?raw";
import TrackingMechanism from "./examples/TrackingMechanism";
import TrackingMechanismSrc from "./examples/TrackingMechanism.tsx?raw";
import GotchaDroppedUpdates from "./examples/GotchaDroppedUpdates";
import GotchaDroppedUpdatesSrc from "./examples/GotchaDroppedUpdates.tsx?raw";
// --- newly restored gotchas / comparison examples ---
import GotchaMemoConditional from "./examples/GotchaMemoConditional";
import GotchaMemoConditionalSrc from "./examples/GotchaMemoConditional.tsx?raw";
import GotchaAsyncEffect from "./examples/GotchaAsyncEffect";
import GotchaAsyncEffectSrc from "./examples/GotchaAsyncEffect.tsx?raw";
import GotchaSetSignalInEffect from "./examples/GotchaSetSignalInEffect";
import GotchaSetSignalInEffectSrc from "./examples/GotchaSetSignalInEffect.tsx?raw";
import GotchaForDestructure from "./examples/GotchaForDestructure";
import GotchaForDestructureSrc from "./examples/GotchaForDestructure.tsx?raw";
import GotchaStoreMutate from "./examples/GotchaStoreMutate";
import GotchaStoreMutateSrc from "./examples/GotchaStoreMutate.tsx?raw";
import GotchaStoreMerge from "./examples/GotchaStoreMerge";
import GotchaStoreMergeSrc from "./examples/GotchaStoreMerge.tsx?raw";
import ShowVsAnd from "./examples/ShowVsAnd";
import ShowVsAndSrc from "./examples/ShowVsAnd.tsx?raw";
import ForVsIndexChoice from "./examples/ForVsIndexChoice";
import ForVsIndexChoiceSrc from "./examples/ForVsIndexChoice.tsx?raw";
import ComparisonTable from "./ComparisonTable";
import TableCore from "./examples/tables/TableCore";
import TableCoreSrc from "./examples/tables/TableCore.tsx?raw";
import TableGrouping from "./examples/tables/TableGrouping";
import TableGroupingSrc from "./examples/tables/TableGrouping.tsx?raw";
import TableColumns from "./examples/tables/TableColumns";
import TableColumnsSrc from "./examples/tables/TableColumns.tsx?raw";
import TableSelection from "./examples/tables/TableSelection";
import TableSelectionSrc from "./examples/tables/TableSelection.tsx?raw";
import VirtualList from "./examples/tables/VirtualList";
import VirtualListSrc from "./examples/tables/VirtualList.tsx?raw";

// Table of contents — id must match each <section> below.
const TOC = [
  { id: "signals", title: "1. Signals" },
  { id: "derived", title: "2. Derived & Memo" },
  { id: "effects", title: "3. Effects" },
  { id: "control-flow", title: "4. Control flow" },
  { id: "props", title: "5. Components & props" },
  { id: "stores", title: "6. Stores" },
  { id: "tracking", title: "7. Conditional tracking" },
  { id: "routing", title: "8. Routing" },
  { id: "async-data", title: "9. Async data & GraphQL" },
  { id: "tanstack-table", title: "10. TanStack Table" },
  { id: "tanstack-virtual", title: "11. Virtualization" },
];

function Section(props: { id: string; title: string; children: JSX.Element }) {
  return (
    <section id={props.id} style={{ "scroll-margin-top": "1rem", "margin-bottom": "3rem" }}>
      <h2 style={{ "border-bottom": "2px solid #e2e8f0", "padding-bottom": "0.3rem" }}>{props.title}</h2>
      {props.children}
    </section>
  );
}

// A prominent link to one of the standalone demo pages (real URL navigation).
function demoLink(href: string, label: string, caption: string) {
  return (
    <>
      <a
        href={href}
        style={{
          display: "inline-block",
          background: "#2c5fd1",
          color: "white",
          padding: "0.5rem 1rem",
          "border-radius": "8px",
          "text-decoration": "none",
          "font-weight": 600,
        }}
      >
        {label}
      </a>{" "}
      <span style={{ color: "#64748b", "font-size": "0.9rem" }}>({caption})</span>
    </>
  );
}

function Gotcha(props: { children: JSX.Element }) {
  return (
    <p
      style={{
        "border-left": "4px solid #e0457b",
        background: "#fdf2f6",
        padding: "0.6rem 0.9rem",
        "border-radius": "0 8px 8px 0",
        margin: "1rem 0 0.5rem",
      }}
    >
      {props.children}
    </p>
  );
}

function React(props: { children: JSX.Element }) {
  return (
    <p
      style={{
        "border-left": "4px solid #61dafb",
        background: "#f3fbfe",
        padding: "0.6rem 0.9rem",
        "border-radius": "0 8px 8px 0",
        margin: "1rem 0",
      }}
    >
      {props.children}
    </p>
  );
}

export default function App() {
  return (
    <div style={{ "font-family": "system-ui, sans-serif", color: "#1e293b", "line-height": 1.65 }}>
      <div style={{ display: "grid", "grid-template-columns": "220px 1fr", "max-width": "1100px", margin: "0 auto" }}>
        {/* sticky TOC */}
        <aside
          style={{
            position: "sticky",
            top: 0,
            "align-self": "start",
            height: "100vh",
            "overflow-y": "auto",
            padding: "2rem 1rem",
            "border-right": "1px solid #e2e8f0",
          }}
        >
          <div style={{ "font-weight": 700, "margin-bottom": "0.75rem" }}>Learn SolidJS</div>
          <nav style={{ display: "grid", gap: "0.4rem", "font-size": "0.9rem" }}>
            <For each={TOC}>
              {(t) => (
                <a href={`#${t.id}`} style={{ color: "#2c5fd1", "text-decoration": "none" }}>
                  {t.title}
                </a>
              )}
            </For>
          </nav>
        </aside>

        {/* content */}
        <main style={{ padding: "2rem 2.5rem", "min-width": 0 }}>
          <header style={{ "margin-bottom": "2.5rem" }}>
            <a
              href="https://github.com/andreievg/learn-solidjs"
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex",
                "align-items": "center",
                gap: "0.4rem",
                color: "#2c5fd1",
                "text-decoration": "none",
                "font-size": "0.9rem",
                "font-weight": 600,
                "margin-bottom": "0.75rem",
              }}
            >
              {/* GitHub mark */}
              <svg height="16" width="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
              </svg>
              View source on GitHub ↗
            </a>
            <h1 style={{ "margin-bottom": "0.25rem" }}>Learn SolidJS</h1>
            <p style={{ color: "#64748b", "margin-top": 0 }}>
              Interactive, by contrast with React. Each concept has an explanation,
              a live example, and the example's real source (click "show code").
              Every example is an isolated component in <code>src/examples/</code>.
            </p>
          </header>

          {/* ------------------------------------------------ 1. SIGNALS */}
          <Section id="signals" title="1. Signals">
            <p>
              A signal is the atom of reactivity. <code>createSignal</code> returns
              a <strong>[getter, setter]</strong> tuple — the getter is a function
              you CALL to read: <code>count()</code>. The component body runs{" "}
              <strong>exactly once</strong>; only the reactive expressions that read
              a signal re-run when it changes.
            </p>
            <React>
              <strong>vs React:</strong> like <code>useState</code>, but the first
              element is a getter function, not the value — and the component never
              re-renders. The parentheses in <code>count()</code> are the subscription.
            </React>
            <Example file="src/examples/Counter.tsx" source={CounterSrc}>
              <Counter />
            </Example>

            <Gotcha>
              <strong>Gotcha — forgetting the parens.</strong> Surprise: as a JSX{" "}
              <em>child</em>, <code>{"{count}"}</code> actually works (Solid treats a
              function child as a reactive thunk). It breaks where a real{" "}
              <em>value</em> is expected — an attribute <code>value={"{count}"}</code>{" "}
              or JS logic like <code>count &gt; 5</code> (comparing the function).
            </Gotcha>
            <Example file="src/examples/GotchaMissingParens.tsx" source={GotchaMissingParensSrc}>
              <GotchaMissingParens />
            </Example>

            <Gotcha>
              <strong>Gotcha — snapshotting too early.</strong> Because the body runs
              once, <code>const v = count()</code> captures the value forever. Read
              the getter where you use it.
            </Gotcha>
            <Example file="src/examples/GotchaEarlySnapshot.tsx" source={GotchaEarlySnapshotSrc}>
              <GotchaEarlySnapshot />
            </Example>
          </Section>

          {/* ------------------------------------------------ 2. DERIVED */}
          <Section id="derived" title="2. Derived state & createMemo">
            <p>
              A derived value is just a function that reads signals — no API needed,
              it recomputes on each read. <code>createMemo</code> caches the result
              and re-runs only when a signal it reads changes. Both are read the same
              way: <code>value()</code>.
            </p>
            <React>
              <strong>vs React:</strong> no dependency array — Solid auto-tracks
              reads. And since there are no re-renders, a plain derived function is
              usually fine; reach for <code>createMemo</code> for expensive or shared work.
            </React>
            <Example file="src/examples/DerivedVsMemo.tsx" source={DerivedVsMemoSrc}>
              <DerivedVsMemo />
            </Example>

            <h3>Derived function vs. createMemo — when to use which</h3>
            <ComparisonTable
              columns={["", <span>derived <code>{"() => ..."}</code></span>, <code>createMemo</code>]}
              rows={[
                ["Caches result?", "No — recomputes per read", "Yes — only when inputs change"],
                ["How you read it", <code>value()</code>, <code>value()</code>],
                ["Setup cost", "zero", "small bookkeeping overhead"],
                ["Best for", "cheap work, few readers", "expensive work, or many readers"],
                [
                  "Stable reference?",
                  "new value each call",
                  "same ref until inputs change (good for object/array outputs)",
                ],
              ]}
            />
            <p style={{ color: "#64748b", "font-size": "0.9rem" }}>
              Rule of thumb: start with a plain derived function. Reach for{" "}
              <code>createMemo</code> when the computation is genuinely expensive, when
              many places read it, or when you need a stable reference. The read syntax
              is identical, so you can upgrade later without touching call sites.
            </p>

            <Gotcha>
              <strong>Gotcha — a memo with no reactive read never updates.</strong> A
              memo only re-runs when a signal it read on its last run changes. If you
              compute from a plain variable, or only read the signal inside a branch
              that wasn't taken, it's frozen. Read your inputs up front.
            </Gotcha>
            <Example file="src/examples/GotchaMemoConditional.tsx" source={GotchaMemoConditionalSrc}>
              <GotchaMemoConditional />
            </Example>
          </Section>

          {/* ------------------------------------------------ 3. EFFECTS */}
          <Section id="effects" title="3. Effects">
            <p>
              <code>createEffect</code> runs side effects and re-runs when a signal it
              read changes. <code>onMount</code> runs once; <code>onCleanup</code>{" "}
              registers teardown (before each re-run and on unmount).
            </p>
            <React>
              <strong>vs React:</strong> <code>useEffect</code> without the dependency
              array; cleanup is <code>onCleanup(fn)</code> called inside, not a returned
              function. It re-runs on tracked changes — for once-only use <code>onMount</code>.
            </React>
            <Example file="src/examples/EffectLog.tsx" source={EffectLogSrc}>
              <EffectLog />
            </Example>
            <Example file="src/examples/TimerCleanup.tsx" source={TimerCleanupSrc}>
              <TimerCleanup />
            </Example>

            <Gotcha>
              <strong>Gotcha — reads inside async callbacks aren't tracked.</strong>{" "}
              Only synchronous reads during the effect's run subscribe it. A signal read
              inside <code>setTimeout</code>/<code>await</code>/<code>.then</code> runs
              too late — read it synchronously at the top, then use it in the async work.
            </Gotcha>
            <Example file="src/examples/GotchaAsyncEffect.tsx" source={GotchaAsyncEffectSrc}>
              <GotchaAsyncEffect />
            </Example>

            <Gotcha>
              <strong>Gotcha — setting a signal an effect also reads loops.</strong> The
              effect reads the signal (subscribes), sets it (notifies), which re-runs
              it… forever. Derive the value instead, or <code>untrack</code> the read
              you also write.
            </Gotcha>
            <Example file="src/examples/GotchaSetSignalInEffect.tsx" source={GotchaSetSignalInEffectSrc}>
              <GotchaSetSignalInEffect />
            </Example>
          </Section>

          {/* ------------------------------------------------ 4. CONTROL FLOW */}
          <Section id="control-flow" title="4. Control flow: Show / For / Index">
            <p>
              Conditionals and lists are <strong>components</strong>, not{" "}
              <code>&amp;&amp;</code> and <code>.map()</code> (which would run once and
              never update). <code>&lt;Show&gt;</code> for conditionals,{" "}
              <code>&lt;For&gt;</code> (keyed by reference) and{" "}
              <code>&lt;Index&gt;</code> (keyed by position) for lists.
            </p>
            <Example file="src/examples/ShowToggle.tsx" source={ShowToggleSrc}>
              <ShowToggle />
            </Example>

            <p>
              You <em>can</em> use <code>{"{cond() && <X/>}"}</code>, but{" "}
              <code>&lt;Show&gt;</code> is preferred for anything non-trivial: it gives
              a <code>fallback</code>, mounts/unmounts the branch as a unit (running
              cleanup), and narrows types. Watch the console for mount/cleanup logs:
            </p>
            <Example file="src/examples/ShowVsAnd.tsx" source={ShowVsAndSrc}>
              <ShowVsAnd />
            </Example>
            <Gotcha>
              <strong>Not recommended — <code>{"{count() && <X/>}"}</code>.</strong> When{" "}
              <code>count()</code> is <code>0</code>, <code>&amp;&amp;</code> renders the{" "}
              <code>0</code> itself (a falsy number is still a valid JSX child). Use{" "}
              <code>&lt;Show when={"{count() > 0}"}&gt;</code> or a boolean.
            </Gotcha>

            <h3>&lt;For&gt; vs &lt;Index&gt; — which one, and why</h3>
            <p>
              They look interchangeable but key differently, and that changes what
              happens to each row's DOM (and any local state like input text) when the
              list shifts. The example below makes it visible: type into rows on both
              sides, then prepend a row.
            </p>
            <Example file="src/examples/ForVsIndexChoice.tsx" source={ForVsIndexChoiceSrc}>
              <ForVsIndexChoice />
            </Example>
            <ComparisonTable
              columns={["", <code>&lt;For&gt;</code>, <code>&lt;Index&gt;</code>]}
              rows={[
                ["Keyed by", "item reference", "array index (position)"],
                ["Callback", <code>(item, index())</code>, <code>(item(), index)</code>],
                ["Which arg is a signal", "index", "item"],
                [
                  "On list change",
                  "moves/creates/removes rows; a row's DOM follows its data",
                  "reuses the DOM at each position; value() updates in place",
                ],
                [
                  "Reach for it when",
                  "items are added / removed / reordered, identity matters (most lists)",
                  "fixed-length list whose values mutate by position (form fields, fixed slots)",
                ],
              ]}
            />
            <p style={{ color: "#64748b", "font-size": "0.9rem" }}>
              <strong>Default to <code>&lt;For&gt;</code>.</strong> Most lists are
              collections of things with identity, where add/remove/reorder should carry
              each row (and its state) along. Use <code>&lt;Index&gt;</code> for the
              narrower case where position <em>is</em> the identity — e.g. a fixed set of
              inputs you edit by slot, or primitives (strings/numbers) that change in
              place and you don't want a full row teardown on every edit.
            </p>
            <p>
              The API recap, demonstrated: <code>&lt;For&gt;</code> gives{" "}
              <code>(item, index())</code>; <code>&lt;Index&gt;</code> gives{" "}
              <code>(item(), index)</code>. Add todos and toggle them:
            </p>
            <Example file="src/examples/ForVsIndex.tsx" source={ForVsIndexSrc}>
              <ForVsIndex />
            </Example>
            <Gotcha>
              <strong>Gotcha — don't destructure the <code>&lt;For&gt;</code> item.</strong>{" "}
              <code>{"{({text}) => ...}"}</code> snapshots the field once; <code>&lt;For&gt;</code>{" "}
              won't re-run the callback when that field changes. Read <code>item.text</code>{" "}
              (and back the list with a store for per-field reactivity).
            </Gotcha>
            <Example file="src/examples/GotchaForDestructure.tsx" source={GotchaForDestructureSrc}>
              <GotchaForDestructure />
            </Example>
            <p>
              <strong>Type narrowing:</strong> the callback form{" "}
              <code>{"<Show when={user()}>{(u) => ...}"}</code> gives you{" "}
              <code>Accessor&lt;NonNullable&lt;T&gt;&gt;</code> — <code>u()</code> is
              never null, no <code>!</code> needed, and it stays reactive when the value
              changes while still truthy:
            </p>
            <Example file="src/examples/ShowNarrowing.tsx" source={ShowNarrowingSrc}>
              <ShowNarrowing />
            </Example>
          </Section>

          {/* ------------------------------------------------ 5. PROPS */}
          <Section id="props" title="5. Components & props">
            <p>
              Props arrive as a reactive object. Read <code>props.x</code> at the point
              of use. <code>mergeProps</code> applies defaults; <code>splitProps</code>{" "}
              separates your props from ones to forward.
            </p>
            <Example file="src/examples/PropsReactive.tsx" source={PropsReactiveSrc}>
              <PropsReactive />
            </Example>

            <Gotcha>
              <strong>Gotcha — never destructure props.</strong> The body runs once, so
              destructuring snapshots each value and freezes it. This is the #1
              adjustment for React devs.
            </Gotcha>
            <Example file="src/examples/GotchaDestructureProps.tsx" source={GotchaDestructurePropsSrc}>
              <GotchaDestructureProps />
            </Example>

            <p><code>splitProps</code> forwards the rest onto a real DOM node, reactively:</p>
            <Example file="src/examples/SplitPropsForward.tsx" source={SplitPropsForwardSrc}>
              <SplitPropsForward />
            </Example>
          </Section>

          {/* ------------------------------------------------ 6. STORES */}
          <Section id="stores" title="6. Stores (createStore)">
            <p>
              For nested/structured state. Read with dot access (no parens):{" "}
              <code>state.user.name</code>. Write with a path setter:{" "}
              <code>setState("user", "age", a =&gt; a + 1)</code>. Only the exact path's
              subscribers re-run.
            </p>
            <React>
              <strong>vs React:</strong> like <code>useState</code> with an object, but
              without the spread-the-whole-thing tax and without re-renders — update a
              deep path and only that path's readers react.
            </React>
            <Example file="src/examples/StoreGranular.tsx" source={StoreGranularSrc}>
              <StoreGranular />
            </Example>

            <h3>Signal vs. store — which one</h3>
            <ComparisonTable
              columns={["", <code>createSignal</code>, <code>createStore</code>]}
              rows={[
                ["Holds", "a single value", "nested objects / arrays"],
                ["Read", <code>value()</code>, <span>dot access <code>state.a.b</code> (no parens)</span>],
                ["Write", <code>setValue(x)</code>, <code>setState("a", "b", x)</code>],
                ["Granularity", "whole value swaps", "per-path; only that path's readers react"],
                [
                  "Reach for it when",
                  "a single value, or a small object you replace wholesale",
                  "structured state you update in parts",
                ],
              ]}
            />

            <Gotcha>
              <strong>Gotcha — don't mutate the store proxy directly.</strong>{" "}
              <code>state.count = 1</code> is rejected — Solid warns{" "}
              <em>"Cannot mutate a Store directly"</em> in dev and the value doesn't
              change. Read like a plain object, but always <em>write</em> via{" "}
              <code>setState(...)</code>.
            </Gotcha>
            <Example file="src/examples/GotchaStoreMutate.tsx" source={GotchaStoreMutateSrc}>
              <GotchaStoreMutate />
            </Example>

            <Gotcha>
              <strong>Gotcha — merge only applies to objects.</strong> Passing an object
              at an object path <em>merges</em>:{" "}
              <code>setState("user", {"{ name: 'Grace' }"})</code> keeps{" "}
              <code>age</code>. But at an array or leaf path the last value{" "}
              <em>replaces</em> — to update an array item, target it by index:{" "}
              <code>setState("todos", i, "done", true)</code>.
            </Gotcha>
            <Example file="src/examples/GotchaStoreMerge.tsx" source={GotchaStoreMergeSrc}>
              <GotchaStoreMerge />
            </Example>
          </Section>

          {/* ------------------------------------------------ 7. TRACKING */}
          <Section id="tracking" title="7. Conditional tracking">
            <p>
              Dependencies are tracked <strong>per-run</strong>, not statically. A
              signal in a branch that didn't execute is not tracked — even though it's
              in the code. Toggle the branch and watch the subscription move:
            </p>
            <Example file="src/examples/TrackingMechanism.tsx" source={TrackingMechanismSrc}>
              <TrackingMechanism />
            </Example>

            <Gotcha>
              <strong>Gotcha — dropped updates.</strong> An early-return guard before a
              read means the effect doesn't even wake for changes made while the branch
              is closed. They're dropped permanently. Fix: read what you depend on
              before you conditionally bail.
            </Gotcha>
            <Example file="src/examples/GotchaDroppedUpdates.tsx" source={GotchaDroppedUpdatesSrc}>
              <GotchaDroppedUpdates />
            </Example>
          </Section>

          {/* ------------------------------------------------ 8. ROUTING */}
          <Section id="routing" title="8. Routing (@solidjs/router)">
            <p>
              The official router. Routing is the hardest part to grasp from a
              snippet, so it has its <strong>own walkthrough page</strong> with a
              live browser URL — each concept (nested routes & the outlet,{" "}
              <code>:param</code> routes, the query string, the <code>*</code>{" "}
              catch-all) explained with code and a working demo.
            </p>
            <p>{demoLink("/routing", "Open the routing demo → /routing", "nested routes · params · query string · 404")}</p>
            <React>
              <strong>vs React Router:</strong> same hook names (<code>useNavigate</code>,{" "}
              <code>useParams</code>, <code>useSearchParams</code>, <code>useLocation</code>),
              but params/search are reactive (no remount on change), links are{" "}
              <code>&lt;A&gt;</code>, and the outlet is just <code>props.children</code>.
            </React>

            <h3>Router hooks at a glance</h3>
            <ComparisonTable
              columns={["Hook", "Returns", "Use for"]}
              rows={[
                [<code>useParams()</code>, "reactive params proxy", <span>read <code>:path</code> params</span>],
                [<code>useSearchParams()</code>, <code>[getter, setter]</code>, "read/write the query string"],
                [<code>useNavigate()</code>, "a function", "programmatic navigation"],
                [<code>useLocation()</code>, "reactive location", "current pathname / search / hash"],
                [<code>useIsRouting()</code>, "signal", "show a pending indicator during navigation"],
              ]}
            />
          </Section>

          {/* ------------------------------------------------ 9. ASYNC DATA */}
          <Section id="async-data" title="9. Async data & GraphQL">
            <p>
              Fetching data the Solid way: <code>createResource</code> wraps an
              async fetcher into a reactive accessor, and <code>&lt;Suspense&gt;</code>{" "}
              shows a fallback while it loads. Its own demo page makes real{" "}
              <code>graphql-request</code> queries against an in-browser mock
              GraphQL server (no backend, no internet) — including a query whose
              variables come straight from the URL.
            </p>
            <p>{demoLink("/data", "Open the data & GraphQL demo → /data", "createResource · Suspense · query → table · query from the URL")}</p>
            <React>
              <strong>vs React Router data loading:</strong> instead of{" "}
              <code>loader</code>/<code>useLoaderData</code>, a route can declare a{" "}
              <code>preload</code> that calls a <code>query</code> (cached, deduped
              async), read in the component with <code>createAsync</code> — so the
              preload (even on link hover) and the component share one request.
            </React>
          </Section>

          {/* ------------------------------------------------ 10. TANSTACK TABLE */}
          <Section id="tanstack-table" title="10. TanStack Table">
            <p>
              <code>@tanstack/solid-table</code> is a <strong>headless</strong> table
              library — it computes rows, sorting, filtering, pagination, grouping,
              etc., and hands you the data + state; <em>you</em> render the markup.
              The Solid adapter is <code>createSolidTable</code>. Its one rule: pass
              state <strong>reactively</strong> — hold each slice in a signal and wire
              it via getters on <code>state</code> plus the <code>on*Change</code>
              callbacks (see the code).
            </p>
            <h3>Core — sorting, global filter, pagination</h3>
            <p>
              Click a header to sort (again to reverse, again to clear). The global
              filter searches all columns. Pagination is a row model —{" "}
              <code>getPaginationRowModel()</code> — so it composes with sorting and
              filtering automatically.
            </p>
            <Example file="src/examples/tables/TableCore.tsx" source={TableCoreSrc}>
              <TableCore />
            </Example>

            <h3>Grouping & aggregation</h3>
            <p>
              Group rows by a column and roll up the rest with an{" "}
              <code>aggregationFn</code> (<code>count</code>, <code>mean</code>,{" "}
              <code>sum</code>, or a custom function). Group rows expand to reveal
              their members.
            </p>
            <Example file="src/examples/tables/TableGrouping.tsx" source={TableGroupingSrc}>
              <TableGrouping />
            </Example>

            <h3>Column features — visibility, pinning, resizing</h3>
            <p>
              Columns are state too: toggle visibility, pin a column so it stays
              frozen while the rest scroll horizontally, and drag a header edge to
              resize (<code>columnResizeMode: "onChange"</code>).
            </p>
            <Example file="src/examples/tables/TableColumns.tsx" source={TableColumnsSrc}>
              <TableColumns />
            </Example>

            <h3>Row selection & expansion</h3>
            <p>
              A checkbox <code>display</code> column drives row selection (with
              select-all-on-page), and an expander column reveals a per-row detail
              panel. Selection and expansion are independent state slices.
            </p>
            <Example file="src/examples/tables/TableSelection.tsx" source={TableSelectionSrc}>
              <TableSelection />
            </Example>
          </Section>

          {/* ------------------------------------------------ 11. VIRTUALIZATION */}
          <Section id="tanstack-virtual" title="11. Virtualization (TanStack Virtual)">
            <p>
              When a list has thousands of rows, rendering them all is slow.{" "}
              <code>@tanstack/solid-virtual</code>'s <code>createVirtualizer</code>{" "}
              renders only the rows visible in the scroll viewport (plus a small
              overscan), positioning each absolutely inside a full-height spacer so
              the scrollbar still reflects the whole list. Watch the "DOM nodes"
              count stay tiny as you scroll 200 rows.
            </p>
            <Example file="src/examples/tables/VirtualList.tsx" source={VirtualListSrc}>
              <VirtualList />
            </Example>
            <p style={{ color: "#64748b", "font-size": "0.9rem" }}>
              To virtualize a <em>table</em>, you combine the two: TanStack Table
              computes <code>getRowModel().rows</code>, and the virtualizer indexes
              into that array — rendering only the visible <code>&lt;tr&gt;</code>s.
              Same idea, applied to table rows instead of list items.
            </p>
          </Section>
        </main>
      </div>
    </div>
  );
}
