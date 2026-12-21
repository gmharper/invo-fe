import { memo, useState } from "react";

import { useLocation, useNavigate } from "react-router";
import getPathName from "@/scripts/utility/getPathName";
import { getIconComponent } from "@/types/directoryTypes";

import { PinDrop } from "@mui/icons-material";
import { XMarkIcon } from "@heroicons/react/24/outline";

// STATE
import { useUIStore, useMenusStore, useInventoriesStore, useItemsStore, useMachinesStore, useWorkflowsStore, useCanvasStore } from "@/state";
import { ArrowDropDown } from "@mui/icons-material";
const { setProperty } = useUIStore.getState();
const { openMenu, toggleMenu } = useMenusStore.getState();

const OpenFilesBar = memo(function OpenFilesBar() {
    const navigate = useNavigate();
    
    const selectedInventory = useUIStore(s => s.pageInventoryProps?.selectedInventory);
    const selectedItem = useUIStore(s => s.pageItemProps?.selectedItem);
    const selectedMachine = useUIStore(s => s.pageAutomationProps?.selectedMachine);
    const selectedWorkflow = useCanvasStore(s => s.selectedWorkflow);

    const openFiles = useUIStore(s => s.openFiles);
    const destination = getPathName(useLocation());

    const onTabSelected = (type:string, _id:string) => {
        switch (type) {
            case 'inventory':
                setProperty('pageInventoryProps', { selectedInventory:_id });
                navigate('/inventory');
                break;
            case 'item':
                setProperty('pageItemProps', { selectedItem:_id });
                navigate('/item');
                break;
            case 'machine':
                setProperty('pageAutomationProps', { selectedMachine:_id });
                navigate('/automation');
                break;
            case 'workflow':
                setProperty('pageNodegraphProps', { selectedWorkflow:_id });
                navigate('/nodegraph');
                break;
        };
    };
    
    const OpenFileTab = memo(({ _id, file }:{ _id:string, file:{ id:string, type:string, name:string, pinned:boolean } }) => {
        const [hovered, setHovered] = useState<boolean>(false);
        
        const InventoryName = memo(() => {
            if (!_id) return <></>;
            const name = useInventoriesStore(s => s.inventories.get(_id)?.name);
    
            return <p className='text text-xs truncate select-none'>{ name ?? "" }</p>
        });
    
        const ItemName = memo(() => {
            if (!_id) return <></>;
            const name = useItemsStore(s => s.items.get(_id)?.name);
    
            return <p className='text text-xs truncate select-none'>{ name ?? "" }</p>
        });
    
        const MachineName = memo(() => {
            if (!_id) return <></>;
            const name = useMachinesStore(s => s.machines.get(_id)?.name);
    
            return <p className='text text-xs truncate select-none'>{ name ?? "" }</p>
        });
    
        const WorkflowName = memo(() => {
            if (!_id) return <></>;
            const name = useWorkflowsStore(s => s.workflows.get(_id)?.name);
    
            return <p className='text text-xs truncate select-none'>{ name ?? "" }</p>
        });

        const isSelected = ():boolean => {
            if (destination && destination[1] && ['inventory', 'item', 'automation', 'nodegraph'].includes(destination[1])) {
                switch (destination[1]) {
                    case 'inventory':
                        return selectedInventory===_id;
                    case 'item':
                        return selectedItem===_id;
                    case 'automation':
                        return selectedMachine===_id;
                    case 'nodegraph':
                        return selectedWorkflow===_id;
                }
            };

            return false;
        };

        return (
            <div className={'flex flex-row min-w-16 max-w-50 h-full ring-1 rounded-sm items-center space-x-1 cursor-pointer hovered px-1 ' +(isSelected()? 'bg-gradient-to-br from-[#6258E8] to-[#4338CA] shadow-[0_6px_18px_rgba(79,70,229,0.35)] ' : 'panel2')}
                onPointerEnter={() => { setHovered(true) }}
                onPointerLeave={() => { setHovered(false) }}
                onClick={(e:any) => { 
                    e.stopPropagation();
                    if (file && file.type) onTabSelected(file.type, _id) 
                }}
                onContextMenu={(e:any) => { 
                    e.preventDefault();
                    e.stopPropagation();

                    openMenu('openFileContext', { open:true, el:e.currentTarget, props:{ id:_id, type:file.type } });
                }}
            >
                { getIconComponent(file.type, 'icon max-w-[14px] w-[14px] max-h-[14px] h-[14px]') }
                {
                    file.type==='inventory'? <InventoryName />
                    : file.type==='item'? <ItemName />
                    : file.type==='machine'? <MachineName />
                    : file.type==='workflow'? <WorkflowName />
                    : <></>
                }

                <div className='flex-1' />

                { file.pinned &&
                    <PinDrop className='icon select-none w-4 h-4' />
                }
                {
                    hovered ?
                    <div className='flex w-4 h-full rounded-sm items-center hovered cursor-pointer'
                        onClick={(e:any) => {
                            e.stopPropagation();

                            if (!openFiles) return;
                            const newOpenFiles = new Map(openFiles);
                            newOpenFiles.delete(_id)

                            setProperty('openFiles', newOpenFiles);
                        }}
                    >
                        <XMarkIcon className='icon select-none w-3 h-3' />
                    </div>
                    : <div className='flex w-4' />
                }
            </div>
        )
    });

    return (
        <div className='relative flex flex-row w-full min-h-10 h-10 px-2 space-x-2'>
            <div className='flex w-8 h-full py-1 items-start justify-start'>
                <div className='panel2 flex h-6 ring-1 rounded-sm items-center justify-center cursor-pointer'
                    onClick={(e:any) => {
                        toggleMenu('openFiles', { el:e.currentTarget });
                    }}
                >
                    <ArrowDropDown />
                </div>
            </div>

            <div className='flex w-full overflow-x-scroll py-1'
                id={'filebar_scroll'}
                onWheel={(e:any) => {
                    const el = e.currentTarget;
                    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
                        e.preventDefault();
                        el.scrollLeft += e.deltaY;
                    }
                }}
            >
                <div className='flex flex-row h-full space-x-2'>
                {
                    openFiles && [...openFiles].map(([_id, file]) =>
                        <OpenFileTab _id={_id} file={file} />
                    )
                }
                </div>

            </div>
        </div>
    )
});

export default OpenFilesBar;