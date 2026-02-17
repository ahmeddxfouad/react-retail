export default function Alert({ title = "Something went wrong", children, tone = "error" }) {
  const toneClasses =
    tone === "error"
      ? "border-red-200 bg-red-50 text-red-900"
      : "border-gray-200 bg-gray-50 text-gray-900";

  return (
    <div className={`rounded-lg border p-4 ${toneClasses}`} role="alert">
      <div className="font-semibold">{title}</div>
      {children ? <div className="mt-1 text-sm opacity-90">{children}</div> : null}
    </div>
  );
}