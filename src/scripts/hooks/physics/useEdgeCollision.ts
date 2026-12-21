import type { Spring } from "./useInertia";

export function useEdgeCollision(
    element: HTMLDivElement,
    x: Spring,
    y: Spring,
    bounce: number,
    boundaryOffset: number
) {
    const rect = element.getBoundingClientRect();

    const left = -boundaryOffset;
    const top = -boundaryOffset;
    const right = document.documentElement.clientWidth + boundaryOffset;
    const bottom = window.innerHeight + boundaryOffset;

    // Left boundary
    if (rect.left < left) {
        x.position += left - rect.left;

        if (x.velocity < 0) {
            x.velocity *= -bounce;
        }
    }

    // Right boundary
    if (rect.right > right) {
        x.position -= rect.right - right;

        if (x.velocity > 0) {
            x.velocity *= -bounce;
        }
    }

    // Top boundary
    if (rect.top < top) {
        y.position += top - rect.top;

        if (y.velocity < 0) {
            y.velocity *= -bounce;
        }
    }

    // Bottom boundary
    if (rect.bottom > bottom) {
        y.position -= rect.bottom - bottom;

        if (y.velocity > 0) {
            y.velocity *= -bounce;
        }
    }
};