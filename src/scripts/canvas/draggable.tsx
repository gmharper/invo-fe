import { memo, forwardRef, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import { Z } from '@/tools';

interface pos {
    x:number,
    y:number
};

type DraggableHandle = {
    startDragFromOutside: (e:PointerEvent, pos:pos) => void
};

const stop = ['.ignore', '.open_group', '.socket', '.field', '.search_field', '.input_field', '.button_field', '.resizer'];

const Draggable = memo(forwardRef<DraggableHandle, { 
        nodeId:string, 
        children:React.JSX.Element, 
        styling?:string, 
        options?:any, 
        useGridSnap:boolean, 
        gridSnapTolerance?:number,
        rerender:number,
        getProps:(nodeId:string) => { nodePos:pos, offset:pos, pan:pos, zoom:number, useGridSnap:boolean },
        pointerDown:(nodeId:string) => void,
        pointerUp:(nodeId:string, pos:pos, e:any) => void,
    }>(
        function Draggable({ nodeId, styling, options={}, children=<></>, useGridSnap=false, gridSnapTolerance=20.0, rerender, getProps, pointerDown, pointerUp }, ref):React.JSX.Element {
            const nodePosition = useRef<pos>({ x:0, y:0 });
            const offsetRef = useRef<pos>({ x:0, y:0 })
            const panRef = useRef<pos>({ x:0, y:0 });
            const zoomRef = useRef<number>(1.0);
            const useGridSnapRef = useRef<boolean>(false);

            const drag = useRef<{
                x:number,
                y:number,
                dx:number,
                dy:number
            } | null>({ x: 0, y: 0, dx:0, dy:0 });

            const elRef = useRef<HTMLDivElement | null>(null);
            const raf = useRef<number | null>(null);
            
            const [hitTestLayer, setHitTestLayer] = useState(false);
            useEffect(() => {
                setHitTestLayer(true);
                requestAnimationFrame(() => setHitTestLayer(false));
            }, [rerender]);

            // SET THE INITIAL POSITION
            useLayoutEffect(() => {
                if (!elRef.current) return;

                const { nodePos, offset, pan, zoom, useGridSnap } = getProps(nodeId);
                nodePosition.current = nodePos;
                offsetRef.current = offset
                panRef.current = pan;
                zoomRef.current = zoom;
                useGridSnapRef.current = useGridSnap;
                
                applyTransform(elRef.current, nodePosition.current);
            }, []);

            const applyTransform = (el:HTMLElement, pos:pos) => {
                if (!el || !pos) return;

                const { x, y } = pos;
                
                el.style.transform = `translate(${x}px, ${y}px)`;
            };

            useImperativeHandle(ref, () => ({
                startDragFromOutside(e:any) {
                    internalStartDrag(e);
                }
            }));

            const startHolding = (e:PointerEvent, el:HTMLElement) => {
                e.stopPropagation();
                e.preventDefault();

                el.setPointerCapture(e.pointerId);

                document.body.style.userSelect = 'none';
            };

            const releaseHolding = (e:PointerEvent, pos:pos|null, el:HTMLElement|null) => {
                drag.current = null;

                pointerUp(nodeId, pos, e);

                if (el) el.releasePointerCapture(e.pointerId);
                window.removeEventListener('pointermove', onPointerMove);

                document.body.style.userSelect = 'auto';
                if (el) el.style.cursor = 'cursor';

                if (raf.current) {
                    cancelAnimationFrame(raf.current);
                    raf.current = null;
                };
            };

            const internalStartDrag = (e:any) => {
                const el = elRef.current;
                if (!el) return;
                if (!nodePosition) return;

                startHolding(e, el);

                const { nodePos, offset, pan, zoom, useGridSnap } = getProps(nodeId);
                const { x, y } = nodePos;
                
                nodePosition.current = nodePos;
                zoomRef.current = zoom;
                useGridSnapRef.current = useGridSnap

                // Convert pointer coordinates to canvas coordinates
                const pointerX = (e.clientX - offsetRef.current.x) / zoom;
                const pointerY = (e.clientY - offsetRef.current.y) / zoom;

                drag.current = {
                    x: x,
                    y: y,
                    dx: pointerX - x,
                    dy: pointerY - y
                };

                window.addEventListener('pointermove', onPointerMove);
                window.addEventListener('pointerup', onPointerUp);
            };

            const onPointerMove = (e:any) => {
                const el = elRef.current;
                if (!el) return;

                if (!drag.current) return;

                const { dx, dy } = drag.current;

                const pointerX = (e.clientX - offsetRef.current.x) / zoomRef.current;
                const pointerY = (e.clientY - offsetRef.current.y) / zoomRef.current;

                drag.current.x = pointerX - (dx);
                drag.current.y = pointerY - (dy);

                if (raf.current) return;

                if (useGridSnap) {
                    raf.current = requestAnimationFrame(() => {
                        raf.current = null;

                        if (!el || !drag.current) return;

                        drag.current.x = Math.round(drag.current.x / gridSnapTolerance) * gridSnapTolerance
                        drag.current.y = Math.round(drag.current.y / gridSnapTolerance) * gridSnapTolerance

                        applyTransform(el, { x:drag.current.x, y:drag.current.y });
                    });

                    return;
                };

                raf.current = requestAnimationFrame(() => {
                    raf.current = null;

                    if (!el || !drag.current) return;

                    applyTransform(el, drag.current);
                });
            };

            const onPointerUp = (e:PointerEvent) => {
                const el = elRef.current;
                if (!el) return releaseHolding(e, null, null);
                if (!drag.current) return releaseHolding(e, null, el);

                const { x, y } = drag.current;
                
                if (drag.current.x !== nodePosition.current.x || drag.current.y !== nodePosition.current.y) {
                    releaseHolding(e, { x, y }, el);

                    pointerUp(nodeId, { x, y }, e);
                    nodePosition.current = drag.current;
                };

                releaseHolding(e, { x, y }, el);
            };

            useEffect(() => {
                const el = elRef.current;
                if (!el) return;

                const onPointerDown = (e:PointerEvent) => {
                    if (e.button !== 0) return releaseHolding(e, null, el);
                    
                    for (const stopper of stop) {
                        if (e.target instanceof Element && e.target.closest(stopper)) return releaseHolding(e, null, el);
                    };
                    
                    pointerDown(nodeId);
                    internalStartDrag(e);
                };

                el.addEventListener('pointerdown', onPointerDown, { passive: false });
                
                return () => {
                    el.removeEventListener('pointerdown', onPointerDown);
                    window.removeEventListener('pointermove', onPointerMove);
                    window.removeEventListener('pointerup', onPointerUp);

                    if (raf.current) cancelAnimationFrame(raf.current);
                };
            }, []);

            return (
                <div className={'draggable transform-gpu ' +styling}
                    style={{
                        position: 'absolute',
                        backgroundColor: 'transparent',
                        pointerEvents: 'auto',
                        zIndex: Z['node'],
                    }}
                    ref={elRef}
                    onPointerDown={(e) => {
                        if (e.button===1) return;
                    }}
                    onPointerUp={(e) => {
                        if (e.button===1) return;
                    }}
                    onPointerOver={(e) => {
                        const target = e.target as HTMLElement;
                        if (target.closest('.socket') || target.closest('.number_field')) return;
                    }}
                    // onClickCapture={(e:any) => {
                    //     e.stopPropagation()
                    // }}
                >
                    { children }
                    { hitTestLayer && (
                        <div
                            style={{
                                position: "absolute",
                                inset: 0,
                                pointerEvents: "auto",
                                background: "transparent",
                                zIndex: 9999999,
                            }}
                        />
                    )}
                </div>
            );
        }
));

export default Draggable;