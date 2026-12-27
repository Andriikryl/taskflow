import { createActor, SimulatedClock } from 'xstate';
import { describe, expect, it } from 'vitest';
import { focusMachine } from './focus-machine';

// короткие интервалы и искусственные часы: тесты идут мгновенно
function start() {
  const clock = new SimulatedClock();
  const actor = createActor(focusMachine, {
    clock,
    input: { durations: { focus: 3, shortBreak: 2, longBreak: 4 } },
  }).start();

  function wait(seconds: number) {
    for (let i = 0; i < seconds; i++) clock.increment(1000);
  }

  return { actor, wait, state: () => actor.getSnapshot() };
}

describe('focusMachine', () => {
  it('does not count down while paused', () => {
    const { actor, wait, state } = start();

    actor.send({ type: 'START' });
    wait(1);
    actor.send({ type: 'PAUSE' });
    wait(10);

    expect(state().value).toEqual({ focus: 'paused' });
    expect(state().context.remaining).toBe(2);
  });

  it('starts a short break after a pomodoro', () => {
    const { actor, wait, state } = start();

    actor.send({ type: 'START' });
    wait(3);

    expect(state().value).toEqual({ break: 'running' });
    expect(state().context.completed).toBe(1);
    expect(state().context.remaining).toBe(2);
  });

  it('gives a long break after the fourth pomodoro', () => {
    const { actor, wait, state } = start();

    for (let i = 0; i < 3; i++) {
      actor.send({ type: 'START' });
      wait(3);
      actor.send({ type: 'SKIP' });
    }
    actor.send({ type: 'START' });
    wait(3);

    expect(state().context.completed).toBe(4);
    expect(state().context.remaining).toBe(4);
  });

  it('does not count a pomodoro that was reset', () => {
    const { actor, wait, state } = start();

    actor.send({ type: 'START' });
    wait(2);
    actor.send({ type: 'RESET' });

    expect(state().value).toBe('idle');
    expect(state().context.completed).toBe(0);
    expect(state().context.remaining).toBe(3);
  });
});