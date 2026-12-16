import getCanvasCenter from "./getCanvasCenter";

interface pos {
    x:number,
    y:number
}

function recenterCanvas(
    wrapperEl:Element|null, 
    canvasRef:React.RefObject<HTMLElement|null>, 
    panRef:React.RefObject<{ x:number, y:number }>, 
    zoom:number
):pos {
    if (!wrapperEl || !canvasRef || !canvasRef.current || !panRef) return { x:0, y:0 };
    
    const center = getCanvasCenter(wrapperEl);
    if (!center) return { x:0, y:0 };
    
    const { x, y } = center;
    
    const centerX = x // zoomRef.current;
    const centerY = y // zoomRef.current;
    
    panRef.current = { x:centerX, y:centerY };
    canvasRef.current.style.transform = `translate(${centerX}px, ${centerY}px) scale(${zoom})`;

    return { x:centerX, y:centerY };
};

export default recenterCanvas