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
    "border-2 border-noir bg-chalk px-4 py-2 text-sm font-bold text-noir shadow-block-sm transition-transform duration-150 hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none clip-btn-para";

  return (
    <div className="flex gap-3">
      <button type="button" className={button} onClick={() => setAll(true)}>
        Expand all
      </button>
      <button type="button" className={button} onClick={() => setAll(false)}>
        Collapse all
      </button>
    </div>
  );
}
