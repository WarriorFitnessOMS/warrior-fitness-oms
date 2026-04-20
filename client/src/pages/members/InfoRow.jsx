// One label and value, like "Phone: 0771234567"
export default function InfoRow({ label, value }) {
  return (
    <div>
      <p className="text-sm text-gray-400">{label}</p>
      <p className="font-semibold">{value}</p>
    </div>
  );
}
