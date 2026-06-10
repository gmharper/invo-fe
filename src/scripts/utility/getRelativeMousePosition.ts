interface pos {
    x:number,
    y:number
};

const getRelativeMousePosition = (e: MouseEvent, wrapper:HTMLElement|null, zoom:number):pos|null => {
    if (!wrapper) return null

    const rect = wrapper.getBoundingClientRect();

    if (!rect) return null;
    
    const x = (e.clientX -rect.left +wrapper.scrollLeft) / zoom;
    const y = (e.clientY -rect.top +wrapper.scrollTop) / zoom;
    
    return { x, y };
};

export default getRelativeMousePosition;