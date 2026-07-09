export default function FormField({ label, error, children }) {
  return (
    <label className="block">
      <span className="text-sm font-bold text-ink">{label}</span>
      <div className="mt-2">{children}</div>
      {error ? <span className="mt-2 block text-sm font-semibold text-coral">{error}</span> : null}
    </label>
  );
}
