// Grey rounded box that holds page content. Add "card" to make it lift on hover.
// Add "inRow" when the panel sits inside a grid row (no bottom margin).
// Add "center" to put the content in the middle of the box.
export default function Panel({ title, card, inRow, center, children }) {
  return (
    <section className={(inRow ? "" : "mb-6 ") + (center ? "flex flex-col " : "") + "rounded-3xl border border-line bg-panel p-6 " + (card ? "card" : "")}>
      {title && <h2 className="mb-4 text-2xl font-bold italic">{title}</h2>}
      {center ? <div className="flex flex-1 items-center justify-center">{children}</div> : children}
    </section>
  );
}
