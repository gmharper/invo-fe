import { useEffect, useRef, type Dispatch, type SetStateAction } from "react";

// SENSITIVITY & OTHER PROPERTIES
const zoomIntensity:number = 0.001
const minZoom:number = 0.3
const maxZoom:number = 3

interface pos {
    x:number,
    y:number
};

function usePanAndZoom({ wrapperRef, canvasRef, backgroundRef, setRerender, hydrated, onLoad, wheel, pointerUp }:{
    wrapperRef:React.RefObject<HTMLElement | null>, 
    canvasRef:React.RefObject<HTMLElement | null>, 
    backgroundRef:React.RefObject<HTMLElement | null>, 
    setRerender:Dispatch<SetStateAction<number>>,
    hydrated:boolean,
    onLoad:() => { pan:pos, zoom:number },
    wheel: (zoom:number) => void,
    pointerUp: (pan:pos) => void
}) {
    const panning = useRef(false);
    const last = useRef({ x: 0, y: 0, scrollLeft: 0, scrollTop: 0});

    const panRef = useRef({ x:0, y:0 });
    const zoomRef = useRef(1.0);
    
    useEffect(() => {
        if (!hydrated) return;

        requestAnimationFrame(() => {
            const { pan, zoom } = onLoad();

            panRef.current = pan;
            zoomRef.current = zoom;
            applyTransform();
        });
    }, [hydrated]);

    const setViewport = (pan: pos, zoom: number) => {
        panRef.current = pan;
        zoomRef.current = zoom;
        applyTransform();
    };

    const applyTransform = () => {
        if (!canvasRef.current || !backgroundRef.current) return;

        canvasRef.current.style.setProperty("--zoom", String(1 / zoomRef.current));
        canvasRef.current.style.transform = `translate(${panRef.current.x}px, ${panRef.current.y}px) scale(${zoomRef.current})`;
    };

    let timeout:number;
    function scheduleRerender() {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
            setRerender(k => k + 1); // forces node re-render
        }, 10);
    };

    useEffect(() => {
        const el = wrapperRef.current;
        if (!el) return;
        
        const onPointerDown = (e:any) => {
            window.addEventListener('pointermove', onPointerMove);
            window.addEventListener('pointerup', onPointerUp);
            window.addEventListener('blur', onPointerUp);
            
            if (e.button !== 1) return;

            e.preventDefault();
            e.stopPropagation();
            
            panning.current = true;
            
            last.current = {
                x: e.clientX,
                y: e.clientY,
                scrollTop: el.scrollTop,
                scrollLeft: el.scrollLeft,
            };

            document.body.style.userSelect = 'none';
            el.style.cursor = 'move';
        };
        
        const onPointerMove = (e:any) => {
            if (!panning.current) return;

            const dx = e.clientX - last.current.x;
            const dy = e.clientY - last.current.y;

            panRef.current.x += dx;
            panRef.current.y += dy;

            last.current.x = e.clientX;
            last.current.y = e.clientY;
            
            applyTransform();
        };

        const onWheel = (e: WheelEvent) => {
            e.preventDefault();
            if (!canvasRef.current || !zoomRef.current) return;

            const delta = -e.deltaY * zoomIntensity;
            const prevScale = zoomRef.current;
            const newScale = Math.min(maxZoom, Math.max(minZoom, prevScale + delta));

            if (newScale === prevScale) return;

            // Get mouse position relative to wrapper
            const rect = wrapperRef.current!.getBoundingClientRect();
            const mx = e.clientX - rect.left;
            const my = e.clientY - rect.top;

            // Convert mouse position to canvas space
            const canvasX = (mx - panRef.current.x) / prevScale;
            const canvasY = (my - panRef.current.y) / prevScale;

            // Adjust pan so the zoom pivots around the mouse
            panRef.current.x = mx - canvasX * newScale;
            panRef.current.y = my - canvasY * newScale;

            zoomRef.current = newScale;
            wheel(newScale);
            applyTransform();

            scheduleRerender();
        };

        const onPointerUp = () => {
            window.removeEventListener('pointermove', onPointerMove);
            window.removeEventListener('blur', onPointerUp);
            if (!panning.current) return;
            
            panning.current = false;
            pointerUp(panRef.current);
            
            document.body.style.userSelect = '';
            el.style.cursor = 'default';
        };

        el.addEventListener('wheel', onWheel, { passive: false });
        el.addEventListener('pointerdown', onPointerDown);
        
        return () => {
            el.removeEventListener('wheel', onWheel);
            el.removeEventListener('pointerdown', onPointerDown);
            window.removeEventListener('pointerMove', onPointerMove);
            window.removeEventListener('pointerup', onPointerUp);
            window.removeEventListener('blur', onPointerUp);
        };
    }, []);

    return { setViewport };
};

export default usePanAndZoom;