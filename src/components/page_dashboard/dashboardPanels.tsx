import { memo, useContext, useEffect, useState } from "react";
import { Z } from "@/tools";
import { createPortal } from "react-dom";
import { CanvasContext } from "./dashboardMain";

// COMPONENTS
import Draggable from "@/scripts/canvas/draggable";
import { Panel } from "./panels";

// STATE
import { useDashboardStore, useDashboardPanelsStore, useDashboardTabsStore } from "@/state";
const { setProperty } = useDashboardStore.getState();
const { setPosition } = useDashboardPanelsStore.getState();

interface pos {
    x:number,
    y:number
};

const DashboardPanels = memo(function DashboardPanels({ selectedTab }:{ 
    selectedTab:string|null,
}) {
    const { offsetRef, draggableRefs, rerender } = useContext(CanvasContext);

    const panelIds:Set<string>|null = useDashboardTabsStore(s => {
        if (!selectedTab || !s.tabs || !s.tabs.has(selectedTab)) return null;
        
        const tab = s.tabs.get(selectedTab);
        if (!tab || !tab.panels) return null;
        return tab?.panels;
    });

    const useGridSnap = useDashboardStore(s => s.useGridSnap);

    const [root, setRoot] = useState<HTMLElement|null>(null);

    useEffect(() => {
        setRoot(document.getElementById('dashboard_canvas'));
    }, []);

    const getProps = (panelId:string):{ nodePos:pos, offset:pos, pan:pos, zoom:number, useGridSnap:boolean } => {
        const nodePos = useDashboardPanelsStore.getState().panelPositions.get(panelId);

        const offset = offsetRef.current;
        const { pan, zoom, useGridSnap } = useDashboardStore.getState();

        if (!nodePos) return { nodePos:{ x:0, y:0 }, offset, pan:pan ?? { x:0, y:0 }, zoom:zoom ?? 1.0, useGridSnap:useGridSnap ?? false };
        
        return { nodePos, offset, pan:pan ?? { x:0, y:0 }, zoom:zoom ?? 1.0, useGridSnap:useGridSnap ?? false };
    };

    const pointerDown = (panelId:string) => {
        setProperty('selectedPanel', panelId);
        setProperty('addingPanel', null);
    };

    const pointerUp = (panelId:string, pos:pos|null, e:any) => {
        if (pos) setPosition(panelId, pos);
    };

    if (!root || !panelIds) return <></>;

    return createPortal(
        <div className=''
            id='dashboard_panels'
            style={{ 
                position: 'absolute',
                inset: '0px',
                backgroundColor: 'transparent',
                zIndex: Z['nodes_layer'],
                pointerEvents: 'none',
                overflow: 'visible',
            }}
        >
            {
                panelIds && Array.from(panelIds).map((id:string) => {
                    return (
                        <Draggable styling={'min-w-40 '}
                            key={id+'_draggable'}
                            nodeId={id}
                            ref={el => {
                                if (el) draggableRefs.current[id] = el;
                                else delete draggableRefs.current[id];
                            }}
                            useGridSnap={useGridSnap ?? false}
                            rerender={rerender}
                            getProps={getProps}
                            pointerDown={pointerDown}
                            pointerUp={pointerUp}
                        >
                            <Panel panelId={id} />
                        </Draggable>
                    )
                })
            }
        </div>,
        root
    )
});

export default DashboardPanels;