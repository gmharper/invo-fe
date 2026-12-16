// IMPORTS
import { useContext, useLayoutEffect, useRef } from "react";
import { Z } from "@/tools";
import { CanvasContext } from "./nodegraphMain";

import { recenterCanvas } from "@/scripts/canvas";

// STATE
import { useCanvasStore, useMenusStore } from '@/state';
const { setProperty } = useCanvasStore.getState();
const { register, openMenu } = useMenusStore.getState();

function NodegraphCanvas():React.JSX.Element {
    const { wrapperRef, canvasRef, backgroundRef, panRef, zoomRef, rerender } = useContext(CanvasContext);

    const canvasRect = useRef({ left:0, top:0 });
    
    useLayoutEffect(() => {
        requestAnimationFrame(() => {
            recenterCanvas(wrapperRef.current, canvasRef, panRef, zoomRef.current);

            if (!wrapperRef.current) return;
            canvasRect.current = wrapperRef.current?.getBoundingClientRect()
        });
    }, []);

    return (
        <>
            { /* CANVAS */ }
            <div className={'transform-gpu '}
                id='automation_canvas_wrapper'
                style={{
                    position: 'absolute',
                    inset: '0px',
                    overscrollBehavior: 'none',
                    backgroundColor: 'var(--panel2)',
                    pointerEvents: 'auto',
                    transformOrigin: '0 0',
                    overflow: 'visible',
                    zIndex: Z['canvas_wrapper']
                }}
                ref={wrapperRef}
                onPointerDown={() => {
                    setProperty('selectedNode', null);
                }}
                onContextMenu={(e:any) => {
                    e.preventDefault();      
                    e.stopPropagation();
                    
                    const ref = document.getElementById('mouse_reference');
                    if (!ref) return console.log('no ref!');

                    ref.style.top = `${e.clientY}px`
                    ref.style.left = `${e.clientX}px`
                    openMenu('canvasContext', { open:true, el:ref });
                }}     
            >
                <div className='canvas '
                    id='automation_canvas'
                    ref={canvasRef}
                    style={{
                        position: 'absolute',
                        inset: '0',
                        minWidth: '100%',
                        minHeight: '100%',
                        backgroundColor: 'transparent',
                        transformOrigin: '0 0',
                        overflow: 'visible',
                        zIndex: Z['canvas']
                    }}
                    onContextMenu={(e) => {
                        e.preventDefault()
                    }}
                >            
                    <div className='background_grid' 
                        id='automation_canvas_background'
                        ref={backgroundRef}
                        style={{
                            position: 'absolute',
                            inset: '0',
                            minWidth: '100%',
                            minHeight: '100%',
                            width: '10000px',
                            height: '10000px',
                            left: '-5000px',
                            top: '-5000px',
                            backgroundColor: '#090909',
                            transformOrigin: '0 0',
                            overflow: 'visible',
                            zIndex: Z['canvas_background']
                        }}
                    />
                </div>
            </div>
            { /* CANVAS */ }
        </>
    )
};

export default NodegraphCanvas;