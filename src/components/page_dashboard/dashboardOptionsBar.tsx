import { memo } from "react";

import { GridOn, GridOff } from "@mui/icons-material";

// STATE
import { useDashboardStore } from "@/state";
import { Z } from "@/tools";
const { setProperty } = useDashboardStore.getState();

const DashboardOptionsBar = memo(function DashboardOptionsBar() {
    const useGridSnap = useDashboardStore(s => s.useGridSnap);

    return (
        <div className='absolute top-3 flex w-full h-7 z-50 space-x-2 px-3'
            style={{ zIndex:Z['canvas_widgets'] }}
        >
            { /* TOGGLE GRID SNAP */ }
            <div className={'absolute button_square left-1/2 flex min-w-7 w-7 items-center justify-center ' +(useGridSnap? 'bg-black ' : ' ')}
                onClick={(e:any) => {
                    e.stopPropagation();
                    const gridSnap = useDashboardStore.getState().useGridSnap;
                    if (gridSnap===undefined) setProperty('useGridSnap', false);

                    setProperty('useGridSnap', !gridSnap);
                }}
            > 
            { useGridSnap?
                <GridOn className='flex h-full w-full p-[2px]'/> 
                : 
                <GridOff className='flex h-full w-full p-[2px]'/>
            }
            </div>
        </div>
    )
})

export default DashboardOptionsBar;