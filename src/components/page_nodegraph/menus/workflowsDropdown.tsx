import { useEffect } from "react";
import { Z } from "@/tools";

// STATE
import { useCanvasStore, useMenusStore, useWorkflowsStore } from "@/state";
import Menu from "@/components/style/menu/Menu";
const { setProperty, setGroupHistory } = useCanvasStore.getState();
const { closeMenu } = useMenusStore.getState();

function WorkflowsDropdown({ menu }:{ menu:any }) {
    const workflows = useWorkflowsStore(s => s.workflows);

    return (
        <Menu id={'workflowsDropdown'} menu={menu}>
            <div className='flex flex-col w-50'>
            { [...workflows].map(([key, workflow]:[string, any]) => {
                if (workflow.isGroup) return <></>

                return (
                    <div className='w-full h-6 px-3 cursor-pointer'
                        onClick={() => { 
                            closeMenu('workflowsDropdown');
                            setGroupHistory([]);
                            setProperty('selectedWorkflow', key);
                        }}
                    >
                        <p className='flex w-full h-full white text-xs items-center select-none pointer-events-none'>{ workflow.name }</p>
                    </div>
                )
            })}
            </div>
        </Menu>
    )
};

export default WorkflowsDropdown;