import { memo, useContext } from "react";
import { Z } from "@/tools";
import { CanvasContext } from "./dashboardMain";

import getVirtualElement from "@/scripts/utility/getVirtualElement";

// STATE
import { useDashboardStore, useMenusStore, type StoredDashboardTab } from "@/state";
const { openMenu } = useMenusStore.getState();
const { setProperty } = useDashboardStore.getState();

const DashboardCanvas = memo(function DashboardCanvas() {
    const { wrapperRef, canvasRef, backgroundRef } = useContext(CanvasContext);

    return (
        <>
            { /* CANVAS */ }
            <div className={'transform-gpu '}
                id='dashboard_canvas_wrapper'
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
                onContextMenu={(e:any) => {
                    e.preventDefault();      
                    e.stopPropagation();
                    
                    const mouse = getVirtualElement(e.clientX, e.clientY);
                    openMenu('dashboardContext', { open:true, el:mouse });
                }}    
                onPointerDown={(e:any) => {
                    e.stopPropagation();
                    setProperty('selectedPanel', null);
                }}    
            >
                <div className='canvas '
                    id='dashboard_canvas'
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
                <div className='transform-gpu dots_narrow' 
                    id='dashboard_canvas_background'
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
                        backgroundColor: '#050505',
                        transformOrigin: '0 0',
                        overflow: 'visible',
                        zIndex: Z['canvas_background']
                    }}
                />
                </div>
            </div>
        </>
    )
});

export default DashboardCanvas;