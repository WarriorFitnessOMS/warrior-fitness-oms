// Big orange title at the top of each page
export default function PageTitle({ title, children }) {
  return (
    <div className="no-print mb-8 flex items-center justify-between">
      <h1 className="text-4xl font-extrabold italic text-brand">{title}</h1>
      <div className="flex gap-3">{children}</div>
    </div>
  );
}
