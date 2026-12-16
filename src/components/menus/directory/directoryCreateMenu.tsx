import { memo } from "react";

// COMPONENTS
import { Menu, MenuEntry } from "@/components/style";
import { PlusIcon } from "@heroicons/react/24/outline";

// STATE
import { useMenusStore, useInventoriesStore, useItemsStore, useMachinesStore, useWorkflowsStore } from "@/state";
const { openMenu } = useMenusStore.getState();

const { addInventory } = useInventoriesStore.getState();
const { addItem } = useItemsStore.getState();
const { addMachine } = useMachinesStore.getState();
const { addWorkflow } = useWorkflowsStore.getState();

const DirectoryCreateMenu = memo(function DirectoryCreateMenu({ menu }:{ menu:any }) {
    const directoryCreateMenu = useMenusStore(s => s.menus.get('directoryCreate'));
    const type:string|null|undefined = directoryCreateMenu?.props?.type;

    return (
        <Menu id={'directoryCreate'} menu={menu}>
        {
            <div className='flex flex-col w-45'>
                { /* CREATE EMPTY */ }
                <MenuEntry 
                    icon={<PlusIcon className='icon flex max-w-4 w-4 h-4 select-none' />}
                    text={`Create empty ${directoryCreateMenu?.props?.type}`}
                    onClick={(props:any) => { 
                        if (!type) return;
                        const id = crypto.randomUUID();

                        switch (type) {
                            case 'inventory':
                                addInventory(id, null);
                                break;
                            case 'item':
                                addItem(id, null);
                                break;
                            case 'machine':
                                addMachine(id, null);
                                break;
                            case 'workflow':
                                addWorkflow(id, null);
                                break;
                        };
                    }}
                />

                { /* CREATE NEW */ }
                <MenuEntry 
                    icon={<PlusIcon className='icon flex max-w-4 w-4 h-4 select-none'/>}
                    text={`Create new ${directoryCreateMenu?.props?.type}`} 
                    onClick={(props:any) => { 
                        if (!type) return;
                        console.log(type)

                        switch (type) {
                            case 'inventory':
                                openMenu('createInventory', { open:true, el:null });
                                break;
                            case 'item':
                                openMenu('createItem', { open:true, el:null });
                                break;
                            case 'machine':
                                openMenu('createMachine', { open:true, el:null });
                                break;
                            case 'workflow':
                                openMenu('createWorkflow', { open:true, el:null });
                                break;
                        };
                    }}
                />
            </div>
        }
        </Menu>
    )
});

export default DirectoryCreateMenu;