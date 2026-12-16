import { useCanvasStore } from "../stores/canvasStore";

import { defaultCanvas } from "../stores/canvasStore";

export function hydrateCanvasStore(canvas:any) {
    //////////////
    const canvasProps:any = { ...defaultCanvas };

    canvas.forEach((canvasProp:any) => {
        const key:string = canvasProp['key'];

        canvasProps[key] = canvasProp['value'];
    });

    useCanvasStore.getState().hydrateFromData({ ...canvasProps });
};