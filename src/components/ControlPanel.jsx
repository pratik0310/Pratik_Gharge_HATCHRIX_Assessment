import Slider from './Slider';
import { engine, useExperiment } from '../engine/useExperiment';
import { MAX_SPEED, TRACK_LENGTH } from '../engine/localEngine';

export default function ControlPanel() {
  const status = useExperiment((s) => s.status);
  const speed = useExperiment((s) => s.speed);
  const position = useExperiment((s) => s.position);
  const running = status === 'Running';

  return (
    <aside className="panel">
      <h2>Controls</h2>
      <div className="buttons">
        <button className="primary" onClick={running ? engine.pause : engine.start}>
          {running ? 'Pause' : status === 'Paused' ? 'Resume' : 'Start'}
        </button>
        <button onClick={engine.reset}>Reset</button>
      </div>
      <Slider label="Initial speed" unit="m/s" value={speed} max={MAX_SPEED} step={0.5} onChange={engine.setSpeed} />
      <Slider label="Ball position" unit="m" value={position} max={TRACK_LENGTH} step={0.1} onChange={engine.setPosition} />
      <h3>Try this</h3>
      <p>Set the speed to 2 m/s and press Start. How far does the ball go in 3 seconds? Now double the speed and check again.</p>
    </aside>
  );
}
