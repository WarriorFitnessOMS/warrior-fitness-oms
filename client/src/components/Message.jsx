// Shows an error (red) or a success note (green)
export default function Message({ error, success }) {
  if (error) return <p className="mb-4 rounded-lg bg-red-900/60 p-3">{error}</p>;
  if (success) return <p className="mb-4 rounded-lg bg-green-900/60 p-3">{success}</p>;
  return null;
}
