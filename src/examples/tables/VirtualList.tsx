import { createSignal, For, onMount } from "solid-js";
import { createVirtualizer } from "@tanstack/solid-virtual";
import { useMedicines } from "./useMedicines";

// TanStack Virtual: render only the rows visible in the scroll viewport (plus a
// small overscan), no matter how many total rows. Here 200 rows exist but only
// ~10-15 DOM nodes are mounted at any time.
export default function VirtualList() {
  const medicines = useMedicines();
  let scrollRef!: HTMLDivElement;
  const [mounted, setMounted] = createSignal(false);
  onMount(() => setMounted(true)); // virtualizer needs the scroll element to exist

  const virtualizer = createVirtualizer({
    get count() {
      return medicines().length;
    },
    getScrollElement: () => (mounted() ? scrollRef : null),
    estimateSize: () => 32, // px per row
    overscan: 5,
  });

  return (
    <div>
      <p style={{ color: "#64748b", "font-size": "0.85rem", margin: "0 0 0.5rem" }}>
        {medicines().length} rows total. Scroll — only the visible rows are in the
        DOM (watch the "DOM nodes" count). The tall spacer keeps the scrollbar
        honest; each row is absolutely positioned at its computed offset.
      </p>
      <div style={{ "margin-bottom": "0.5rem", "font-size": "0.85rem" }}>
        DOM row nodes mounted: <strong>{virtualizer.getVirtualItems().length}</strong> /{" "}
        {medicines().length}
      </div>
      <div
        ref={scrollRef}
        style={{ height: "300px", overflow: "auto", border: "1px solid #e2e8f0", "border-radius": "8px" }}
      >
        {/* spacer sized to the full list, so the scrollbar reflects all rows */}
        <div style={{ height: `${virtualizer.getTotalSize()}px`, width: "100%", position: "relative" }}>
          <For each={virtualizer.getVirtualItems()}>
            {(vItem) => {
              const m = () => medicines()[vItem.index];
              return (
                <div
                  data-virtual-row
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: `${vItem.size}px`,
                    transform: `translateY(${vItem.start}px)`,
                    display: "flex",
                    "align-items": "center",
                    gap: "1rem",
                    padding: "0 0.75rem",
                    "border-bottom": "1px solid #f1f5f9",
                    "font-size": "0.85rem",
                    "box-sizing": "border-box",
                  }}
                >
                  <span style={{ width: "3rem", color: "#94a3b8" }}>#{vItem.index}</span>
                  <span style={{ flex: 1 }}>{m()?.name}</span>
                  <span style={{ width: "8rem", color: "#64748b" }}>{m()?.category}</span>
                  <span style={{ width: "4rem", "text-align": "right" }}>${m()?.price.toFixed(2)}</span>
                </div>
              );
            }}
          </For>
        </div>
      </div>
    </div>
  );
}
