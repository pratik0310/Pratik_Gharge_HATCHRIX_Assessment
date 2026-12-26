import { useSyncExternalStore } from 'react';
import { createLocalEngine } from './localEngine';

export const engine = createLocalEngine(); // swap here for a remote engine

// Each component re-renders only when the value it selects changes
export const useExperiment = (select) =>
  useSyncExternalStore(engine.subscribe, () => select(engine.getState()));
