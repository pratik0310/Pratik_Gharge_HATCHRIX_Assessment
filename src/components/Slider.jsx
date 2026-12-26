export default function Slider({ label, unit, value, max, step, onChange }) {
  return (
    <label className="slider">
      <span>{label}</span>
      <output>{value.toFixed(1)} {unit}</output>
      <input type="range" min="0" max={max} step={step} value={value}
        onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}
