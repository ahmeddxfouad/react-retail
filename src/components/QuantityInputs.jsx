export default function QuantityInput({ value, onChange, min = 1, max = 99 }) {
  const n = Number(value) || min;

  const dec = () => onChange(Math.max(min, n - 1));
  const inc = () => onChange(Math.min(max, n + 1));

  return (
    <div className="inline-flex items-center rounded-lg border border-gray-300 bg-white">
      <button
        type="button"
        className="px-3 py-2 text-sm hover:bg-gray-50"
        onClick={dec}
        aria-label="Decrease quantity"
      >
        −
      </button>
      <input
        className="w-12 border-x border-gray-200 px-2 py-2 text-center text-sm outline-none"
        value={n}
        inputMode="numeric"
        min={min}
        max={max}
        onChange={(e) => {
          const next = Number(e.target.value);
          if (!Number.isFinite(next)) return;
          onChange(Math.max(min, Math.min(max, Math.floor(next))));
        }}
        aria-label="Quantity"
      />
      <button
        type="button"
        className="px-3 py-2 text-sm hover:bg-gray-50"
        onClick={inc}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}