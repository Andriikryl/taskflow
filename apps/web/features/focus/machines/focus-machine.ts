import { assign, setup } from 'xstate';

const FOCUS_SECONDS = 25 * 60;

export const focusMachine = setup({
  types: {
    context: {} as { duration: number; remaining: number },
    input: {} as { duration?: number },
    events: {} as
      | { type: 'START' }
      | { type: 'PAUSE' }
      | { type: 'RESUME' }
      | { type: 'RESET' },
  },
  actions: {
    tick: assign({ remaining: ({ context }) => context.remaining - 1 }),
    restore: assign({ remaining: ({ context }) => context.duration }),
  },
  guards: {
    isLastSecond: ({ context }) => context.remaining <= 1,
  },
}).createMachine({
  id: 'focus',
  context: ({ input }) => {
    const duration = input.duration ?? FOCUS_SECONDS;
    return { duration, remaining: duration };
  },
  initial: 'idle',
  states: {
    idle: {
      entry: 'restore',
      on: { START: 'focusing' },
    },
    focusing: {
      after: {
        1000: [
          { guard: 'isLastSecond', target: 'done', actions: 'tick' },
          { target: 'focusing', reenter: true, actions: 'tick' },
        ],
      },
      on: { PAUSE: 'paused', RESET: 'idle' },
    },
    paused: {
      on: { RESUME: 'focusing', RESET: 'idle' },
    },
    done: {
      on: { RESET: 'idle' },
    },
  },
});