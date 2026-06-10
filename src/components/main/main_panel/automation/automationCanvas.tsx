// IMPORTS
import { useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { CanvasContext } from "../automationPanel";

import { useCanvasStore, useMenusStore, useUIStore } from '@/state';
import { Z } from "@/tools";

const { setSelectedNode } = useCanvasStore.getState();
const { register, openMenu } = useMenusStore.getState();

function AutomationCanvas({ selectedWorkflow }:{
    selectedWorkflow:string|null
}):React.JSX.Element {
    const { wrapperRef, canvasRef, backgroundRef, recenterWindow, rerender } = useContext(CanvasContext);

    const canvasRect = useRef({ left:0, top:0 });
    
    useLayoutEffect(() => {
        requestAnimationFrame(() => {
            recenterWindow()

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
                    backgroundColor: 'transparent',
                    pointerEvents: 'auto',
                    transformOrigin: '0 0',
                    overflow: 'visible',
                    zIndex: Z['canvas_wrapper']
                }}
                ref={wrapperRef}
                onPointerDown={() => {
                    setSelectedNode(null)
                }}
                onContextMenu={(e:any) => {
                    e.preventDefault();      
                    e.stopPropagation();
                    
                    const ref = document.getElementById('mouse_reference');
                    if (!ref) return console.log('no ref!');

                    ref.style.top = `${e.clientY}px`
                    ref.style.left = `${e.clientX}px`
                    openMenu('canvasContext', ref);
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
                        backgroundColor: 'transparent',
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

export default AutomationCanvas