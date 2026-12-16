function getCanvasCenter(wrapperEl:Element|null) {
    if (!wrapperEl) return null;
    
    const rect:DOMRect = wrapperEl.getBoundingClientRect();
    
    const centerX = rect.width/ 2;
    const centerY = rect.height / 2;
    
    return { x:centerX, y:centerY };
};

export default getCanvasCenter;