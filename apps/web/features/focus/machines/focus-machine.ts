import { setup } from 'xstate';

export const focusMachine = setup({
  types: {
    events: {} as
      | { type: 'START' }
      | { type: 'PAUSE' }
      | { type: 'RESUME' }
      | { type: 'RESET' },
  },
}).createMachine({
  id: 'focus',
  initial: 'idle',
  states: {
    idle: {
      on: { START: 'focusing' },
    },
    focusing: {
      on: { PAUSE: 'paused', RESET: 'idle' },
    },
    paused: {
      on: { RESUME: 'focusing', RESET: 'idle' },
    },
  },
});