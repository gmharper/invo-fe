import { useContext } from "react"
import { Z } from "@/tools"
import { useCanvasStore, useMenusStore, useWorkflowsStore } from "@/state"
import { CanvasContext } from "../automationPanel"

// COMPONENTS
import WorkflowsSelector from "./workflowsSelector"
import { Cog6ToothIcon, PlusIcon, ViewfinderCircleIcon } from "@heroicons/react/24/outline"
import { PlayArrow } from "@mui/icons-material"
import { Tooltip } from "react-tooltip"
import { FloatingPortal } from "@floating-ui/react"

const button_styling = 'flex p-1 rounded-md ring-1 ring-zinc-800 cursor-pointer pointer-events-auto ';

const { openMenu, closeMenu, toggleMenu } = useMenusStore.getState();
const { setUseGridSnap } = useCanvasStore.getState();

function OptionsBar({}:{
}) {
    const { recenterWindow, useGridSnapRef } = useContext(CanvasContext);

    const selectedWorkflow:string|null|undefined = useCanvasStore(s => s.selectedWorkflow);
    const useGridSnap:boolean|undefined = useWorkflowsStore(s => s.workflows.get(selectedWorkflow ?? '')?.useGridSnap);

    return (
        <div className='absolute flex flex-row top-2 w-full h-7 px-2 z-50 space-x-2 pointer-events-none'
            style={{
                backgroundColor: 'transparent',
                zIndex: Z['canvas_widgets']
            }}
        >
            <WorkflowsSelector styling={button_styling +'darker '}/>

            { /* CREATE NEW WORKFLOW */ }
            <div className={button_styling +'darker min-w-7 w-7'}
                onClick={() => {
                    // open create new workflow modal
                }}
            >
                <PlusIcon />
            </div>

            { /* OPEN WORKFLOWS MANAGER */ }
            <div className={button_styling +'darker min-w-7 w-7'}
                onClick={() => {
                    toggleMenu('workflowsManager');
                }}
            >
                <Cog6ToothIcon />
            </div>

            <div className='flex-1'/>

            { /* TOGGLE GRID SNAP */ }
            <div className={button_styling +(useGridSnap? 'bg-blue-500 ' : 'darker ')}
                onClick={() => {
                    setUseGridSnap(!useGridSnap);
                    useGridSnapRef.current = !useGridSnap;
                }}
            >
                <Cog6ToothIcon />
            </div>

            <div className='flex-1'/>

            { /* NODE MANAGER */ }
            <div className={button_styling +'darker min-w-32 h-full '} 
                onClick={() => {

                }}
            >
                <p className='flex w-full h-full white text-sm items-center'>Node Manager</p>
            </div>

            { /* RECENTER WINDOW */}
            <div className={button_styling +'darker w-7 justify-center items-center'} 
                onClick={() => {
                    recenterWindow()
                }}
                data-tooltip-id='automation_options_tooltip' data-tooltip-content='Recenter Window'
            >
                <ViewfinderCircleIcon className='flex w-full h-full' />
            </div>

            { /* RUN LOOP */ }
            <div className={button_styling +'darker w-7 justify-center items-center'}
                onClick={(e:any) => { 

                }}
                data-tooltip-id='automation_options_tooltip' data-tooltip-content='Run Loop'
            >
                <PlayArrow className='flex w-full h-full' />
            </div>

            { /* ADD NODE */ }
            <div className={button_styling +'darker w-7 justify-center items-center'}
                onClick={(e:any) => { 
                    openMenu('addNode', e.currentTarget)
                }}
                data-tooltip-id='automation_options_tooltip' data-tooltip-content='Add Node'
            >
                <PlusIcon className='flex w-full h-full' />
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

export default OptionsBar