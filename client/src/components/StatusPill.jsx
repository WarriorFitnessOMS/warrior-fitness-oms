// Colored label for a member's status
const colors = {
  Active: "bg-green-600",
  Expired: "bg-red-600",
  "Not Paid": "bg-yellow-500 text-black",
  Inactive: "bg-gray-600",
  Frozen: "bg-sky-600",
};

export default function StatusPill({ status }) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-bold ${colors[status]}`}>
      {status}
    </span>
  );
}
