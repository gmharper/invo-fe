import { memo, useEffect, useRef, useState } from "react";

import getVirtualElement from "@/scripts/utility/getVirtualElement";

// COMPONENTS
import { GetPanel } from ".";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { ArrowDropDown } from "@mui/icons-material";

// STATE
import { useDashboardStore, useDashboardPanelsStore, useMenusStore, useUserStore, useDashboardTabsStore } from "@/state";
const { openMenu, closeMenu, toggleMenu } = useMenusStore.getState();
const { setPanel, deletePanel } = useDashboardPanelsStore.getState();
const { onPanelDeleted } = useDashboardTabsStore.getState();
const { setProperty } = useDashboardStore.getState();

const Panel = memo(function Panel({ panelId }:{ panelId:string }) {
    const [resizing, setResizing] = useState<boolean>(false);

    const panel = useDashboardPanelsStore(s => s.panels.get(panelId));
    const isSelected:boolean = useDashboardStore(s => s.selectedPanel===panelId);

    const previousMouse = useRef<{ x:number, y:number }>({ x:0, y:0 });
    const [width, setWidth] = useState<number>(panel?.width ?? 300);
    const [height, setHeight] = useState<number>(panel?.height ?? 400);

    useEffect(() => {
        const SNAP = 20;

        const onPointerMove = (e:any) => {
            if (resizing) {
                const dx:number = e.clientX - previousMouse.current.x;
                const dy:number = e.clientY - previousMouse.current.y;

                const snappedWidth:number = Math.round((width +dx)/SNAP) * SNAP;
                const snappedHeight:number = Math.round((height +dy)/SNAP) * SNAP;

                setWidth(snappedWidth);
                setHeight(snappedHeight);
            };
        };

        const onPointerUp = (e:any) => {
            if (!panelId) return setResizing(false);
            setPanel(panelId, { width, height });
            setResizing(false);
        };

        if (resizing) {
            window.addEventListener('pointermove', onPointerMove);
            window.addEventListener('pointerup', onPointerUp);
        } else {
            window.removeEventListener('pointermove', onPointerMove);
            window.removeEventListener('pointerup', onPointerUp);
        }

        return (() => {
            window.removeEventListener('pointermove', onPointerMove);
            window.removeEventListener('pointerup', onPointerUp);
        })
    }, [resizing]);

    return (
        <div className={'relative panel2 flex flex-col w-full h-full rounded-md overflow-hidden hover:ring-3 hover:ring-white ' +(isSelected? 'ring-3' : ' ')}
            style={{
                "--tw-ring-color": "white",
                minWidth: 200,
                width: width,
                minHeight: 200,
                height: height
            }}
            onPointerOver={(e:any) => { 
                e.stopPropagation();
                openMenu('dashboardToast', { open:true, el:null, props:{ id:panelId} });
            }}
            onPointerLeave={(e:any) => { 
                e.stopPropagation();
                closeMenu('dashboardToast');
            }}
            onContextMenu={(e:any) => {
                e.preventDefault();
                e.stopPropagation();

                const mouse = getVirtualElement(e.clientX, e.clientY)

                setProperty('selectedNode', panelId);
                openMenu('dashboardPanelContext', { open:true, el:mouse, props:{ id:panelId } });
            }}
        >
            { /* BODY */ }
            <div className='flex flex-row w-full h-7 items-center border-b-1 border-zinc-800 space-x-2 px-2'>
                <input className='ignore input flex w-full pointer-events-none select-none'
                    value={panel?.name ?? ""}
                    type="search"
                    onChange={(e:any) => {
                        e.stopPropagation();

                        setPanel(panelId, { name:e.target.value });
                    }}
                    onClick={(e:any) => e.stopPropagation()}
                    onDragOver={(e:any) => e.preventDefault() }
                />

                <div className='flex-1' />
                
                { /* PANEL TYPE DROPDOWN */ }
                <div className='ignore panel2 flex w-5 h-5 ring-1 rounded-sm items-center justify-center cursor-pointer hovered'
                    onClick={(e:any) => {
                        e.stopPropagation();

                        toggleMenu('dashboardPanelTypes', { el:e.currentTarget, props:{ id:panelId } });
                    }}
                >
                    <ArrowDropDown />
                </div>
                
                { /* DELETE PANEL */ }
                <div className='ignore panel2 flex max-w-5 w-5 max-h-5 h-5 ring-1 rounded-sm cursor-pointer hovered p-[1px]'
                    onClick={(e:any) => { 
                        e.stopPropagation();
                        const selectedTab = useDashboardStore.getState().selectedTab;
                        if (selectedTab===null || selectedTab===undefined) return;

                        deletePanel(panelId);
                        onPanelDeleted(selectedTab, panelId);
                    }}
                >
                    <XMarkIcon />
                </div>
            </div>

            <div className='ignore absolute bottom-1 right-1 w-2 h-2 rounded-full bg-white cursor-pointer' 
                onPointerDown={(e:any) => {
                    e.stopPropagation();

                    previousMouse.current = { x:e.clientX, y:e.clientY };
                    setResizing(true)
                }}
            />
        </div>
    )
});

export default Panel;