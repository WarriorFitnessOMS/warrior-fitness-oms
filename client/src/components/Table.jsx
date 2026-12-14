// Simple table. Pass the column names in "headers" and the rows as children.
export default function Table({ headers, children }) {
  return (
    <table className="w-full text-left">
      <thead>
        <tr className="border-b border-line text-brand">
          {headers.map((h) => (
            <th key={h} className="px-3 py-2">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody className="[&_td]:px-3 [&_td]:py-2 [&_tr]:border-b [&_tr]:border-line [&_tr]:transition-colors [&_tr:hover]:bg-white/5">
        {children}
      </tbody>
    </table>
  );
}
