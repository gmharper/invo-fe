import { memo, forwardRef, useCallback, useContext, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import { CanvasContext } from '../../automationPanel';
import { Z } from '@/tools';

import { useCanvasStore, useNodesStore } from '@/state';

const { setHoldingNode, setSelectedNode } = useCanvasStore.getState();
const { setPosition } = useNodesStore.getState();

interface pos {
    x:number,
    y:number
};

type DraggableHandle = {
    startDragFromOutside: (e:PointerEvent, pos:pos) => void
};

const stop = ['.socket', '.field', '.search_field', '.input_field', '.button_field', '.resizer'];

const Draggable = memo(
    forwardRef<DraggableHandle, { nodeId:string, styling:string, options?:any, children:React.JSX.Element }>(
        function Draggable({ nodeId, styling, options={}, children=<></> }, ref):React.JSX.Element {
            const { offsetRef, panRef, zoomRef, useGridSnapRef, rerender } = useContext(CanvasContext);

            const nodePosition = useRef<pos>({ x:0, y:0 });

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

                const position = useNodesStore.getState().getPosition(nodeId);
                nodePosition.current = position ?? { x:0, y:0 }
                
                applyTransform(elRef.current, nodePosition.current)
            }, []);

            const applyTransform = (el:HTMLElement, pos:pos) => {
                if (!el || !pos) return;

                const { x, y } = pos;
                
                el.style.transform = `translate(${x}px, ${y}px)`;
            };

            useImperativeHandle(ref, () => ({
                startDragFromOutside(e:any, pos:pos) {
                    internalStartDrag(e, pos);
                }
            }));

            const startHolding = (e:PointerEvent, el:HTMLElement) => {
                e.stopPropagation();
                e.preventDefault();

                setSelectedNode(nodeId);
                setHoldingNode(nodeId);

                el.setPointerCapture(e.pointerId);

                document.body.style.userSelect = 'none';
                el.style.cursor = 'grabbing';
            };

            const releaseHolding = (e:PointerEvent, el:HTMLElement|null) => {
                drag.current = null;
                setHoldingNode(null);

                if (el) el.releasePointerCapture(e.pointerId);
                window.removeEventListener('pointermove', onPointerMove);

                document.body.style.userSelect = 'auto';
                if (el) el.style.cursor = 'cursor';

                if (raf.current) {
                    cancelAnimationFrame(raf.current);
                    raf.current = null;
                };
            };

            const internalStartDrag = (e:any, nodePos:pos) => {
                const el = elRef.current;
                if (!el) return;
                if (!nodePosition) return;

                startHolding(e, el);

                const { x, y } = nodePos;
                nodePosition.current = nodePos;

                // Convert pointer coordinates to canvas coordinates
                const pointerX = (e.clientX - offsetRef.current.x) / zoomRef.current;
                const pointerY = (e.clientY - offsetRef.current.y) / zoomRef.current;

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

                const holdingNode = useCanvasStore.getState().holdingNode;

                const { dx, dy } = drag.current;

                const pointerX = (e.clientX - offsetRef.current.x) / zoomRef.current;
                const pointerY = (e.clientY - offsetRef.current.y) / zoomRef.current;

                drag.current.x = pointerX - (dx);
                drag.current.y = pointerY - (dy);

                if (raf.current) return;

                if (useGridSnapRef.current === true) {
                    raf.current = requestAnimationFrame(() => {
                        raf.current = null;

                        if (!el || !drag.current) return;

                        drag.current.x = Math.round(drag.current.x / 20) * 20
                        drag.current.y = Math.round(drag.current.y / 20) * 20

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
                if (!el) return releaseHolding(e, null);

                if (!drag.current) return releaseHolding(e, el);

                const { x, y } = drag.current;
                
                if (drag.current.x !== nodePosition.current.x || drag.current.y !== nodePosition.current.y) {
                    setPosition(nodeId, { x:x, y:y });
                    nodePosition.current = drag.current;
                };

                releaseHolding(e, el);
            };

            useEffect(() => {
                const el = elRef.current;
                if (!el) return;

                const onPointerDown = (e:PointerEvent) => {
                    if (e.button !== 0) return releaseHolding(e, el);
                    
                    for (const stopper of stop) {
                        if (e.target instanceof Element && e.target.closest(stopper)) return releaseHolding(e, el);
                    };

                    const holdingNode = useCanvasStore.getState().holdingNode;
                    if (holdingNode) {
                        onPointerUp(e);
                        releaseHolding(e, el);
                        return;
                    };
                    
                    nodePosition.current = useNodesStore.getState().getPosition(nodeId);
                    
                    internalStartDrag(e, nodePosition.current);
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
                    onPointerOver={(e) => {
                        const target = e.target as HTMLElement
                        if (target.closest('.socket') || target.closest('.number_field')) return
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
    )
);

export default Draggable;