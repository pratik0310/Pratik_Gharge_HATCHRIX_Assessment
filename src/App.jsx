import Scene from './components/Scene';
import ControlPanel from './components/ControlPanel';
import Readouts from './components/Readouts';

export default function App() {
  return (
    <main>
      <header>
        <h1>Rolling ball lab</h1>
        <p>Grade 6 science: speed, distance and time</p>
      </header>
      <section className="stage" aria-label="3D view of a ball on a 10 metre track">
        <Scene />
      </section>
      <Readouts />
      <ControlPanel />
    </main>
  );
}
