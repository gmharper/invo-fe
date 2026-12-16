import { useContext } from "react";
import { Z } from "@/tools";

import { CanvasContext } from "./nodegraphMain";

import { recenterCanvas, runLoop } from "@/scripts/canvas";

// COMPONENTS
import { ArrowUturnLeftIcon, Cog6ToothIcon, PlusIcon, ViewfinderCircleIcon } from "@heroicons/react/24/outline";
import { PlayArrow, GridOn, GridOff } from "@mui/icons-material";
import { Tooltip } from "react-tooltip";
import { FloatingPortal } from "@floating-ui/react";


// STATE
import { useCanvasStore, useMenusStore, useWorkflowsStore } from "@/state";
const { openMenu, closeMenu, toggleMenu } = useMenusStore.getState();
const { setProperty, removeGroupHistory } = useCanvasStore.getState();
const { addWorkflow, setWorkflow } = useWorkflowsStore.getState();

function NodegraphOptionsBar({}:{
}) {
    const { wrapperRef, canvasRef, panRef, zoomRef, onViewportChanged } = useContext(CanvasContext);

    const selectedWorkflow:string|null|undefined = useCanvasStore(s => s.selectedWorkflow);
    const currentGroupNode:string|null|undefined = useCanvasStore(s => s.currentGroupNode);
    const useGridSnap:boolean|undefined = useCanvasStore(s => s.useGridSnap);

    const groupHistory = useCanvasStore(s => s.groupHistory);

    const createNewWorkflow = (input:string) => {
        const newWorkflow = {
            id:input,
            name:input
        };
        
        addWorkflow(input, newWorkflow);
        setProperty('selectedWorkflow', input);
    };

    return (
        <div className='relative absolute flex left-0 top-3 flex-row max-w-full w-full h-7 px-8 z-50 space-x-2'
            style={{
                backgroundColor: 'transparent',
                zIndex: Z['canvas_widgets']
            }}
        >
            {/* <WorkflowsSelector /> */}

            { /* OPEN WORKFLOWS MANAGER */ }
            <div className={'button_square min-w-7 w-7'}
                onClick={() => {
                    toggleMenu('workflowsManager', { open:true, el:null });
                }}
            >
                <Cog6ToothIcon />
            </div>

            { /* CREATE NEW WORKFLOW */ }
            <div className={'button_square min-w-7 w-7'}
                onClick={() => {
                    openMenu('canvasInputModal', { open:true, el:null, onClick:createNewWorkflow });
                }}
            >
                <PlusIcon />
            </div>

            <div className='flex-1'/>

            { /* TOGGLE GRID SNAP */ }
            <div className={'absolute button_square left-1/2 flex min-w-7 w-7 items-center justify-center ' +(useGridSnap? 'bg-black ' : ' ')}
                onClick={(e:any) => {
                    e.stopPropagation();
                    const gridSnap:boolean = useCanvasStore.getState().useGridSnap;

                    setProperty('useGridSnap', !gridSnap);
                }}
            > 
            { useGridSnap?
                <GridOn className='flex h-full w-full p-[2px]'/> 
                : 
                <GridOff className='flex h-full w-full p-[2px]'/>
            }
            </div>

            <div className='flex-1'/>

            <p className='h-6 bg-black white px-1 items-center'>{ currentGroupNode ?? '' }</p>

            { /* EXIT GROUP */ }
            { groupHistory && (groupHistory.length > 0) &&
                <div className={'button_square ' +'darker w-7 h-full '} 
                    onClick={() => {
                        removeGroupHistory();
                    }}
                    onPointerEnter={(e:any) => {
                        e.stopPropagation();
                        openMenu('groupHistory', { open:true, el:e.currentTarget });
                    }}
                    onPointerLeave={(e:any) => {
                        e.stopPropagation();
                        closeMenu('groupHistory');
                    }}
                >
                    <ArrowUturnLeftIcon />
                </div>
            }

            { /* NODE MANAGER */ }
            <div className={'dropdown min-w-32 h-full '} 
                onClick={() => {

                }}
            >
                <p className='flex w-full h-full white text-sm items-center'>Node Manager</p>
            </div>

            { /* RECENTER WINDOW */}
            <div className={'button_square flex w-7 h-full justify-center items-center'} 
                onClick={() => {
                    const { x, y } = recenterCanvas(wrapperRef.current, canvasRef, panRef, zoomRef.current);
                    onViewportChanged({ x, y }, zoomRef.current );
                }}
                data-tooltip-id='automation_options_tooltip' data-tooltip-content='Recenter Window'
            >
                <ViewfinderCircleIcon className='flex w-full h-full' />
            </div>

            { /* RUN LOOP */ }
            <div className={'button_square flex w-7 h-full justify-center items-center'}
                onClick={(e:any) => { 
                    if (!selectedWorkflow) return;

                    runLoop(selectedWorkflow);
                }}
                data-tooltip-id='automation_options_tooltip' data-tooltip-content='Run Loop'
            >
                <PlayArrow className='flex w-full h-full' />
            </div>

            <FloatingPortal>
                <Tooltip 
                    style={{
                        zIndex: Z['tooltips']
                    }} 
                    id='automation_options_tooltip'
                    place='bottom'
                />
            </FloatingPortal>
        </div>
    )
}

export default NodegraphOptionsBar;