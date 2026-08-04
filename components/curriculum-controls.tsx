"use client";

/**
 * Expand / collapse every week at once. Progressive enhancement: the accordion
 * itself is a native <details>, so it still works if this never renders.
 */
export function CurriculumControls() {
  const setAll = (open: boolean) => {
    document
      .querySelectorAll<HTMLDetailsElement>("details.week")
      .forEach((el) => {
        el.open = open;
      });
  };

  const button =
    "rounded-full border border-line-strong bg-paper px-4 py-2 text-sm font-semibold text-ink-2 transition-colors duration-200 hover:border-forest-400 hover:bg-sage-50 hover:text-forest-700";

  return (
    <div className="flex gap-2">
      <button type="button" className={button} onClick={() => setAll(true)}>
        Expand all
      </button>
      <button type="button" className={button} onClick={() => setAll(false)}>
        Collapse all
      </button>
    </div>
  );
}
