import { memo, createContext, useEffect, useRef, useState, type RefObject } from "react";

import { getRelativeMousePosition, usePanAndZoom } from "@/scripts/canvas";

// COMPONENTS
import { FilebarDashboard } from "../filebar/index";
import { DashboardCanvas, DashboardPanels, DashboardPropertiesPanel, DashboardOptionsBar, DashboardMenus } from ".";
import { Group, Panel } from "react-resizable-panels";

// STATE
import { useDashboardStore, useDashboardPanelsStore, useDashboardTabsStore, useUserStore, type DashboardPanel as dashboardPanel, type StoredDashboardTab } from "@/state";
import { generateId } from "@/schema/generateId";
const { setProperty } = useDashboardStore.getState();
const { setTab, onPanelCreated } = useDashboardTabsStore.getState();
const { addPanel } = useDashboardPanelsStore.getState();

// TYPES
type pos = {
    x:number,
    y:number
};

type DraggableHandle = {
    startDragFromOutside: (e:any) => void;
};

interface CanvasContext {
    wrapperRef:RefObject<Element|null>, canvasRef:RefObject<Element|null>, backgroundRef:RefObject<Element|null>,
    offsetRef:RefObject<pos>, panRef:RefObject<pos>, zoomRef:RefObject<number>,
    rerender:number, setRerender:React.Dispatch<React.SetStateAction<number>>,
    draggableRefs:RefObject<Record<string, DraggableHandle|null>>,
    addPanelToCanvas: (e:PointerEvent, type:string, name?:string|null) => void
};

export const CanvasContext = createContext<CanvasContext>({} as CanvasContext);

function CanvasProvider({ children }:{ children:Array<React.JSX.Element> }) {
    const selectedTab = useDashboardStore(s => s.selectedTab);

    const wrapperRef = useRef(document.getElementById('dashboard_canvas_wrapper'));
    const canvasRef = useRef(document.getElementById('dashboard_canvas'));
    const backgroundRef = useRef(document.getElementById('dashboard_canvas_background'));

    const offsetRef = useRef<pos>({ x:0, y:0 });
    const panRef = useRef<pos>({ x:0, y:0 });
    const zoomRef = useRef<number>(1.0);

    const draggableRefs = useRef<Record<string, DraggableHandle|null>>({});

    const hydrated:boolean = useDashboardStore(s => s.hydrated);
    const addingPanel:{ e:any, type:string, name:string|null }|null|undefined = useDashboardStore(s => s.addingPanel);

    const [rerender, setRerender] = useState<number>(0);

    const getDashboardTabProps = () => {
        const props = { pan:{ x:0, y:0 }, zoom:1.0 };

        if (!selectedTab) return props;

        const tabs = useDashboardTabsStore.getState().tabs;
        if (!tabs || !tabs.has(selectedTab)) return props;

        const tab = tabs.get(selectedTab);
        if (!tab) return props;

        return { pan:tab.pan ?? { x:0, y:0 }, zoom:tab.zoom ?? 1.0 };
    };

    const addPanelToCanvas = (e:PointerEvent, type:string, name?:string|null) => {
        if (!e || !type || !selectedTab) return;

        const { zoom } = useDashboardStore.getState();
        console.log("Adding Panel to Canvas");

        const position:pos|null = getRelativeMousePosition(e, canvasRef.current, zoomRef.current);
        if (selectedTab===null || selectedTab===undefined || !position) return;
        
        const _id = generateId();
        
        addPanel(_id, {
            _id,
            name: name ?? 'New Panel',
            panel_type: type ?? 'note'
        }, position);

        onPanelCreated(selectedTab, _id);
        
        // Wait for Draggable to mount
        requestAnimationFrame(() => {
            const handle = draggableRefs.current[_id];
            if (!handle) return;
            
            handle.startDragFromOutside(e);
        });
    };

    // ADDING NEW PANEL FROM FILEBAR
    useEffect(() => {
        const onPointerDown = () => {
            setProperty('addingPanel', null);
            window.removeEventListener('pointerdown', onPointerDown);
        };

        if (hydrated && addingPanel && addingPanel.e && addingPanel.type) {
            addPanelToCanvas(addingPanel.e, addingPanel.type, addingPanel.name);

            window.addEventListener('pointerdown', onPointerDown);
        };

        return (() => {
            window.removeEventListener('pointerdown', onPointerDown);
        })
    }, [addingPanel]);

    const canvasContext = {
        wrapperRef, canvasRef, backgroundRef, 
        offsetRef, panRef, zoomRef,
        rerender, setRerender,
        draggableRefs,
        addPanelToCanvas
    };

    // UNHANDLED INPUTS
    useEffect(() => {
        const onKeyDown = (e:KeyboardEvent) => {     
            switch (e.key) {

            };
        };
                
        window.addEventListener('keydown', onKeyDown);
                
        return (() => {
            window.removeEventListener('keydown', onKeyDown);
        });
    }, []);

    const onLoad = () => {
        const { pan, zoom } = getDashboardTabProps();

        return { pan, zoom };
    };

    const wheel = (newZoom:number) => {
        setProperty('zoom', newZoom);

        if (!selectedTab) return;
        setTab(selectedTab, { 'zoom':newZoom });
    }; 

    const pointerUp = (newPos:pos) => {
        setProperty('pan', newPos);

        if (!selectedTab) return;
        setTab(selectedTab, { 'pan':newPos });
    };

    const { setViewport } = usePanAndZoom({ wrapperRef, canvasRef, backgroundRef, 
        setRerender, hydrated,
        onLoad, wheel, pointerUp
    });

    // SET CANVAS PROPERTIES WHEN DASHBOARD TAB IS SELECTED
    useEffect(() => {
        const { pan, zoom } = getDashboardTabProps();

        setViewport(pan ?? { x:0, y:0 }, zoom ?? 1.0)
    }, [selectedTab]);

    return (
        <CanvasContext.Provider value={canvasContext}>
            { children }
        </CanvasContext.Provider>
    )
};

const PageDashboardMain = memo(function PageDashboardMain() {
    const selectedTab:string|null = useDashboardStore(s => s.selectedTab);

    return (
        <div className='relative flex flex-col w-full max-h-full ring-1 rounded-xl overflow-hidden mr-2'>
            <Group>
                <Panel defaultSize={'200px'} minSize={'150px'} maxSize={'400px'}>
                    <FilebarDashboard selectedTab={selectedTab} />
                </Panel>

                <Panel>
                    <div className='relative flex w-full h-full overflow-hidden'>
                        <CanvasProvider>
                            <DashboardCanvas />

                            <DashboardPanels selectedTab={selectedTab} />

                            <DashboardOptionsBar />

                            <DashboardMenus />
                        </CanvasProvider>
                    </div>
                </Panel>

                {/* <Panel defaultSize={'200px'} minSize={'150px'} maxSize={'400px'}>
                    <DashboardPropertiesPanel />
                </Panel> */}
            </Group>
        </div>
    )
});

export default PageDashboardMain;