'use client';

import { useMachine } from '@xstate/react';
import { Button } from '@/components/ui/button';
import { focusMachine } from '../machines/focus-machine';


const titles = {
    idle: 'Ready to focus',
    focusing: 'Focusing…',
    paused: 'Paused',
    done: 'Time is up!',
};

// 1500 -> "25:00"
function formatTime(seconds: number) {
    const minutes = Math.floor(seconds / 60);
    return `${minutes}:${String(seconds % 60).padStart(2, '0')}`;
}

export function FocusTimer() {
    const [state, send] = useMachine(focusMachine, { input: {} });

    return (
        <div className="space-y-4 text-center">
            <p className="text-lg font-semibold">{titles[state.value]}</p>
            <p className="text-5xl font-bold tabular-nums">
                {formatTime(state.context.remaining)}
            </p>
            <div className="flex justify-center gap-2">
                {state.matches('idle') && (
                    <Button onClick={() => send({ type: 'START' })}>Start</Button>
                )}
                {state.matches('focusing') && (
                    <Button onClick={() => send({ type: 'PAUSE' })}>Pause</Button>
                )}
                {state.matches('paused') && (
                    <Button onClick={() => send({ type: 'RESUME' })}>Resume</Button>
                )}
                <Button
                    variant="outline"
                    disabled={!state.can({ type: 'RESET' })}
                    onClick={() => send({ type: 'RESET' })}
                >
                    Reset
                </Button>
            </div>
        </div>
    );
}