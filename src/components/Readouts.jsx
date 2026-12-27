import { useExperiment } from '../engine/useExperiment';

function Readout({ label, select, format }) {
  const value = useExperiment(select);
  return (
    <div>
      <dt>{label}</dt>
      <dd>{format(value)}</dd>
    </div>
  );
}

export default function Readouts() {
  return (
    <dl className="readouts">
      <Readout label="Initial speed" select={(s) => s.speed} format={(v) => `${v.toFixed(1)} m/s`} />
      <Readout label="Current speed" select={(s) => s.velocity} format={(v) => `${v.toFixed(1)} m/s`} />
      <Readout label="Current position" select={(s) => s.position} format={(v) => `${v.toFixed(2)} m`} />
      <Readout label="Distance travelled" select={(s) => s.distance} format={(v) => `${v.toFixed(2)} m`} />
      <Readout label="Elapsed time" select={(s) => s.elapsed} format={(v) => `${v.toFixed(1)} s`} />
      <Readout label="Status" select={(s) => s.status} format={(v) => v} />
    </dl>
  );
}