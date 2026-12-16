interface pos {
    x:number,
    y:number
};

const getRelativeMousePosition = (e: MouseEvent, canvasEl:Element|null, zoom:number):pos|null => {
    if (!canvasEl) return null

    const rect = canvasEl.getBoundingClientRect();

    if (!rect) return null;
    
    const x = (e.clientX -rect.left +canvasEl.scrollLeft) / zoom;
    const y = (e.clientY -rect.top +canvasEl.scrollTop) / zoom;
    
    return { x, y };
};

export default getRelativeMousePosition;