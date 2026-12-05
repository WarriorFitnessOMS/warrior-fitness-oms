// Small card with a number, used on the dashboard
export default function StatCard({ value, label, delay = 0 }) {
  return (
    <div className="rounded-2xl border-l-[12px] border-brand bg-side p-5 card fade-in" style={{ animationDelay: delay + "ms" }}>
      <p className="text-3xl font-extrabold italic text-brand">{value}</p>
      <p className="mt-1 font-semibold">{label}</p>
    </div>
  );
}
