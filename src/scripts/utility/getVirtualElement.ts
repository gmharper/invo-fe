function getVirtualElement(x:number, y:number) {
    return {
        getBoundingClientRect: () => ({
            x,
            y,
            top: y,
            left: x,
            right: x,
            bottom: y,
            width: 0,
            height: 0
        })
    }
};

export default getVirtualElement;