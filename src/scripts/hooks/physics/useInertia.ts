import { useCallback, useEffect, useRef } from "react";

import type { PointerEvent, RefObject } from "react";

import { useEdgeCollision } from "./useEdgeCollision";

export interface Spring {
    position: number;
    velocity: number;
    target: number;
};

interface InertiaOptions {
    stiffness?: number;
    damping?: number;
    bounce?: number;
};

interface DragState {
    pointerId: number;
    mouseX: number;
    mouseY: number;
    targetX: number;
    targetY: number;
};

interface InertiaResult {
    ref: RefObject<HTMLDivElement | null>;
    onPointerDown: (e: PointerEvent<HTMLDivElement>) => void;
    onPointerMove: (e: PointerEvent<HTMLDivElement>) => void;
    onPointerUp: (e: PointerEvent<HTMLDivElement>) => void;
    onPointerCancel: (e: PointerEvent<HTMLDivElement>) => void;
}

export function useInertia({
    stiffness=90,
    damping=18,
    bounce=1.5
}: InertiaOptions = {}): InertiaResult {
    const ref = useRef<HTMLDivElement>(null);
    const frameRef = useRef<number | null>(null);
    const lastTimeRef = useRef(0);
    const dragRef = useRef<DragState | null>(null);

    const optionsRef = useRef({ stiffness, damping });
    optionsRef.current = { stiffness, damping };

    const springs = useRef({
        x: { position: 0, velocity: 0, target: 0 },
        y: { position: 0, velocity: 0, target: 0 }
    });

    const startAnimation = useCallback(() => {
        if (frameRef.current !== null) return;

        lastTimeRef.current = performance.now();

        function animate(time: number) {
            const element = ref.current;

            if (!element) {
                frameRef.current = null;
                return;
            }

            const dt = Math.min(
                (time - lastTimeRef.current) / 1000,
                0.032
            );

            lastTimeRef.current = time;

            const { stiffness, damping } = optionsRef.current;
            const { x, y } = springs.current;

            function updateSpring(spring: Spring) {
                const acceleration =
                    (spring.target - spring.position) * stiffness;

                spring.velocity += acceleration * dt;
                spring.velocity *= Math.exp(-damping * dt);
                spring.position += spring.velocity * dt;
            }

            updateSpring(x);
            updateSpring(y);

            // Apply the new position.
            element.style.translate =
                `${x.position}px ${y.position}px`;

            // Detect and resolve collisions.
            useEdgeCollision(element, x, y, bounce, 50);

            // Apply any corrections caused by collisions.
            element.style.translate =
                `${x.position}px ${y.position}px`;

            const moving =
                Math.abs(x.target - x.position) > 0.1 ||
                Math.abs(y.target - y.position) > 0.1 ||
                Math.abs(x.velocity) > 1 ||
                Math.abs(y.velocity) > 1;

            if (moving) {
                frameRef.current = requestAnimationFrame(animate);
            } else {
                x.position = x.target;
                y.position = y.target;
                x.velocity = 0;
                y.velocity = 0;

                element.style.translate =
                    `${x.position}px ${y.position}px`;

                frameRef.current = null;
            }
        }

        frameRef.current = requestAnimationFrame(animate);

    }, []);

    function onPointerDown(e: PointerEvent<HTMLDivElement>) {
        if (e.button !== 0 || dragRef.current) return;

        const { x, y } = springs.current;

        dragRef.current = {
            pointerId: e.pointerId,
            mouseX: e.clientX,
            mouseY: e.clientY,
            targetX: x.target,
            targetY: y.target
        };

        e.currentTarget.setPointerCapture(e.pointerId);
    }

    function onPointerMove(e: PointerEvent<HTMLDivElement>) {
        const drag = dragRef.current;

        if (!drag || drag.pointerId !== e.pointerId) return;

        const dx = e.clientX - drag.mouseX;
        const dy = e.clientY - drag.mouseY;

        springs.current.x.target = drag.targetX + dx;
        springs.current.y.target = drag.targetY + dy;

        startAnimation();
    }

    function onPointerUp(e: PointerEvent<HTMLDivElement>) {
        if (dragRef.current?.pointerId !== e.pointerId) return;

        dragRef.current = null;

        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            e.currentTarget.releasePointerCapture(e.pointerId);
        }
    }

    function onPointerCancel(e: PointerEvent<HTMLDivElement>) {
        onPointerUp(e);
    }

    useEffect(() => {
        return () => {
            if (frameRef.current !== null) {
                cancelAnimationFrame(frameRef.current);
            }
        };
    }, []);

    return {
        ref,
        onPointerDown,
        onPointerMove,
        onPointerUp,
        onPointerCancel
    };
}