interface pos {
    x:number,
    y:number
};

export const getCenter = (el:HTMLElement|null, offset:pos, pan:pos, zoom:number):pos => {
    if (!el) return { x:0, y:0 };

    const rect = el.getBoundingClientRect();

    return { 
        x: ((rect.left + rect.width / 2) -offset.x -pan.x) / zoom, 
        y: ((rect.top + rect.height / 2) -offset.y -pan.y) / zoom 
    };
};


export const drawLine = (from:pos, to:pos) => {
    return `M${from.x} ${from.y} L${to.x} ${to.y}`;
};