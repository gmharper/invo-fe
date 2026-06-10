import { useMenu } from "@/scripts/hooks";
import { useCanvasStore, useUIStore } from "@/state";
import { useWorkflowsStore } from "@/state/workflowsStore";
import { Z } from "@/tools";

// COMPONENTS
import { FloatingPortal } from "@floating-ui/react";
import { ArrowDownCircleIcon } from "@heroicons/react/24/outline";
import { ArrowRight, ArrowDropDown } from "@mui/icons-material";
import { useEffect } from "react";

const { setSelectedWorkflow, setWorkflowsDropdownOpen } = useCanvasStore.getState();

function WorkflowsSelector({ styling }:{ styling:string }) {
    const selectedWorkflow:string|null = useCanvasStore(s => s.selectedWorkflow);
    const workflowsDropdownOpen:boolean = useCanvasStore(s => s.workflowsDropdownOpen);
    const workflowsPartial:Map<string, any> = useWorkflowsStore(s => s.workflowsPartial);

    const workflowsDropdown = useMenu('bottom-start');

    useEffect(() => {
        if (workflowsDropdownOpen) workflowsDropdown.openMenu()
        else workflowsDropdown.closeMenu()
    }, [workflowsDropdownOpen]);

    return (
        <>
            <div className={styling +'w-50 items-center'}
                style={{
                    zIndex: Z['canvas_widgets']
                }}
                onClick={() => {
                    setWorkflowsDropdownOpen(!workflowsDropdownOpen)
                }}
                ref={workflowsDropdown.refs.setReference}
            >
                <p className='flex w-full h-full white text-sm items-center px-3 select-none pointer-events-none'>{ selectedWorkflow? workflowsPartial.get(selectedWorkflow)?.name : '' }</p>
                <div className='flex-1' />

                { workflowsDropdownOpen? <ArrowDropDown className='flex min-h-full h-full p-[1px] items-center' /> : <ArrowRight className='flex min-h-full h-full p-[1px] items-center' /> }
            </div>
            
            <FloatingPortal>
                <div className='absolute flex flex-col w-50 darker rounded-md ring-1 ring-zinc-800'
                    style={{
                        zIndex: Z['canvas_menus'],
                        visibility: 'hidden',
                        ...workflowsDropdown.floatingStyles
                    }}
                    ref={workflowsDropdown.refs.setFloating}
                    {...workflowsDropdown.getFloatingProps()}
                >
                    { [...workflowsPartial].map(([key, workflow]:[string, any]) =>
                        <div className='w-full h-8 px-3 cursor-pointer'
                            onClick={() => { 
                                workflowsDropdown.closeMenu()
                                setSelectedWorkflow(key)
                            }}
                        >
                            <p className='flex w-full h-full white text-sm items-center select-none pointer-events-none'>{ workflow.name }</p>
                        </div>
                    )}
                </div>
            </FloatingPortal>
        </>
    )
}

export default WorkflowsSelector