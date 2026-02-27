// Dropdown with a label on top
export default function Select({ label, children, ...props }) {
  return (
    <label className="block">
      <span className="mb-1 block font-semibold">{label}</span>
      <select
        className="w-full rounded-lg border border-line bg-page px-3 py-2 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30"
        {...props}
      >
        {children}
      </select>
    </label>
  );
}
