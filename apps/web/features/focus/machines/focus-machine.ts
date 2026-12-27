import { assign, setup } from 'xstate';

type Durations = { focus: number; shortBreak: number; longBreak: number };

const DEFAULT_DURATIONS: Durations = {
  focus: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
};

// длинный перерыв после каждого четвёртого помидора
export const LONG_BREAK_EVERY = 4;

export const focusMachine = setup({
  types: {
    context: {} as {
      durations: Durations;
      remaining: number;
      completed: number;
    },
    input: {} as { durations?: Durations },
    events: {} as
      | { type: 'START' }
      | { type: 'PAUSE' }
      | { type: 'RESUME' }
      | { type: 'RESET' }
      | { type: 'SKIP' },
  },
  actions: {
    tick: assign({ remaining: ({ context }) => context.remaining - 1 }),
    loadFocus: assign({ remaining: ({ context }) => context.durations.focus }),
    loadBreak: assign({
      remaining: ({ context }) =>
        context.completed % LONG_BREAK_EVERY === 0
          ? context.durations.longBreak
          : context.durations.shortBreak,
    }),
    countPomodoro: assign({
      completed: ({ context }) => context.completed + 1,
    }),
  },
  guards: {
    isLastSecond: ({ context }) => context.remaining <= 1,
  },
}).createMachine({
  id: 'pomodoro',
  context: ({ input }) => {
    const durations = input.durations ?? DEFAULT_DURATIONS;
    return { durations, remaining: durations.focus, completed: 0 };
  },
  initial: 'idle',
  states: {
    idle: {
      entry: 'loadFocus',
      on: { START: 'focus' },
    },
    focus: {
      initial: 'running',
      // общее для running и paused
      on: { RESET: 'idle' },
      states: {
        running: {
          after: {
            1000: [
              {
                guard: 'isLastSecond',
                target: '#pomodoro.break',
                actions: 'countPomodoro',
              },
              { target: 'running', reenter: true, actions: 'tick' },
            ],
          },
          on: { PAUSE: 'paused' },
        },
        paused: {
          on: { RESUME: 'running' },
        },
      },
    },
    break: {
      entry: 'loadBreak',
      initial: 'running',
      on: { SKIP: 'idle' },
      states: {
        running: {
          after: {
            1000: [
              { guard: 'isLastSecond', target: '#pomodoro.idle' },
              { target: 'running', reenter: true, actions: 'tick' },
            ],
          },
          on: { PAUSE: 'paused' },
        },
        paused: {
          on: { RESUME: 'running' },
        },
      },
    },
  },
});