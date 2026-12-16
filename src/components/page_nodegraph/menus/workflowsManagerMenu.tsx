import { useState } from "react";
import { Z } from "@/tools";

// COMPONENTS
import { KeyboardArrowDown, KeyboardArrowRight } from "@mui/icons-material";
import { TrashIcon } from "@heroicons/react/24/outline";
import { Tooltip } from "react-tooltip";

// STATE
import { useMenusStore, useWorkflowsStore, type StoredWorkflow } from "@/state";
const { deleteWorkflow, setWorkflow } = useWorkflowsStore.getState();

import { bodyStyling, colStyling, pStyling } from "./style";
import { rowStyling } from "../nodes/style";

function WorkflowsManagerMenu({ menu }:{ menu:any }):React.JSX.Element {
    const workflowsManagerMenu = useMenusStore(s => s.menus.get('workflowsManager'));

    const workflows = useWorkflowsStore(s => s.workflows);

    function WorkflowEntry({ workflowId }:{ workflowId:string }):React.JSX.Element {
        const [open, setOpen] = useState(false);

        const workflow:StoredWorkflow|null|undefined = useWorkflowsStore(s => s.workflows.get(workflowId));

        return (
            <div className='flex flex-row w-full h-8 gap-x-2 items-center cursor-pointer p-1'
                onPointerDown={() => {
                    setOpen(!open);
                }}
            >
                {
                    open? <KeyboardArrowDown className='h-full items-center' /> : <KeyboardArrowRight className='h-full items-center' />
                }
                <input className='w-64 input items-center px-2'
                    value={workflow?.name ?? ''}
                    onChange={(e) => {
                        setWorkflow(workflowId, { name: e.target.value });
                    }}
                />

                <p className={'white text-md'}>{ 'nodes: ' +(Array.from(workflow?.nodes ?? []).length ?? '0') }</p>

                <div className='flex-1' />

                <div className='flex dark h-full rounded-md ring-1 ring-zinc-800 cursor-pointer p-1'
                    onPointerDown={() => {
                        //deleteWorkflow(workflow._id)
                    }}
                    data-tooltip-id='workflows_manager_tooltip'
                    data-tooltip-content='Delete workflow'
                >
                    <TrashIcon className='h-full items-center'/>
                </div>
            </div>
        )
    };

    return (
        <div className={bodyStyling +'w-200 h-150 p-2'}
            style={{ 
                visibility: workflowsManagerMenu?.open? 'visible' : 'hidden', 
                position: 'fixed',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: Z['canvas_menus'],
            }}
            ref={menu.refs.setFloating}
            { ...menu.getFloatingProps() }
        >
            <div className={colStyling}>
                <div className={rowStyling +'mb-4'}>
                    <h2 className='white h-8 w-full font-bold rounded-md ring-1 ring-zinc-500 bg-zinc-800 px-2 items-center'>Workflows Manager</h2>
                </div>

                <div className={'flex flex-col w-full h-full overflow-y-scroll'}>
                {
                    [...workflows].map(([key, entry]) => {
                        if (entry.isGroup) return <></>

                        return (
                            <WorkflowEntry workflowId={key} />
                        )
                    })
                }
                </div>
            </div>

            <Tooltip id={'workflows_manager_tooltip'} place='bottom'/>
        </div>
    )
};

export default WorkflowsManagerMenu;