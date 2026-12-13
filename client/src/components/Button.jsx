// Orange button. Use color="grey" or color="red" for other styles.
const colors = {
  orange: "bg-gradient-to-r from-brand-dark to-brand",
  grey: "bg-line",
  red: "bg-red-700",
};

export default function Button({ color = "orange", className = "", ...props }) {
  return (
    <button
      className={`rounded-lg px-4 py-2 font-semibold transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand/20 active:translate-y-0 disabled:opacity-50 disabled:hover:translate-y-0 ${colors[color]} ${className}`}
      {...props}
    />
  );
}
