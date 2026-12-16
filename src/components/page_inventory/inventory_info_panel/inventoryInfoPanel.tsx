// IMPORTS
import { useContext, useEffect, useReducer, useState } from "react"
import { useInventoriesStore, useMenusStore, useUIStore } from "@/state";
import { AppContext } from '@/App';

// COMPONENTS
import { ApiInfoPanel } from './';
import { ListRow } from "../../style/";
import { ChevronDownIcon, ChevronRightIcon, 
    EllipsisHorizontalIcon, PlusIcon } from "@heroicons/react/24/outline";
import { ArrowForwardIosRounded, ArrowBackIosRounded, ArrowDropDown } from "@mui/icons-material";
import { Tooltip } from "react-tooltip";

// SCRIPTS
import { getLastModified } from '@/scripts/utility';

// TYPES
import { inventoryTypes, permissionTypes } from '@/types';
import type { StoredInventory } from "@/schema/inventory/inventorySchema";

const { toggleMenu, closeMenu } = useMenusStore.getState();
const { setInventory } = useInventoriesStore.getState();

function InventoryInfoPanel({ }:{

}):React.JSX.Element {
    const { loggedInUsername } = useContext(AppContext);

    const itemTypesMenu = useMenusStore(s => s.menus.get('itemTypes'));
    const permissionsMenu = useMenusStore(s => s.menus.get('permissions'));

    const selectedInventory:string|null|undefined = useUIStore(s => s.pageInventoryProps?.selectedInventory);
    const inventory:StoredInventory|null|undefined = useInventoriesStore(s => {
        if (!selectedInventory || !s.inventories || !s.inventories.has(selectedInventory)) return null;

        const inventory = s.inventories.get(selectedInventory);

        if (!inventory) return null;
        return inventory;
    });

    const [inventoryPanelMinimized, setInventoryPanelMinimized] = useState(true)

    const collaboratorReducer = (state:any, action:any) => {
        // Failure States
        if (!action.hasOwnProperty('action_type')) return state
        if (!action.hasOwnProperty('users')) return state
        if (!Array.isArray(action.users)) return state
        if (action.users.length === 0 ) {
            return {}
        }
        
        let collaboratorsCopy:any = {...state}

        switch (action.action_type) {
            case 'reset_collaborators':
                collaboratorsCopy = {};

                action.users.forEach((user:any) => {
                    if (!user) return state
                    if (!user.hasOwnProperty('uid')) return state

                    collaboratorsCopy[user.uid] = user
                }); break;
            case 'add_collaborator':
                action.users.forEach((user:any) => {
                    if (!user) return state
                    if (!user.hasOwnProperty('uid')) return state

                    collaboratorsCopy[user.uid] = user
                }); break;
            case 'set_collaborator':
                action.users.forEach((user:any) => {
                    collaboratorsCopy[user.uid] = user
                }); break;
            case 'remove_collaborator':
                action.users.forEach((user:any) => {
                    delete collaboratorsCopy[user.uid]
                }); break;
            default:
                break;
        };

        return collaboratorsCopy;
    };

    const [collaborators, setCollaborators] = useReducer(collaboratorReducer, {});
    const [collaboratorsLoading, setCollaboratorsLoading] = useState(false);
    const [collaboratorsError, setCollaboratorsError] = useState(null);

    function setInventorySize(increment:number) {

    };

    function handleColumnsChange(increment:number) {
        if (!inventory || inventory.columns===undefined) return;

        if ((inventory.columns +increment) > 16) return;
        if ((inventory.columns +increment) < 2) return;

        setInventory(selectedInventory, { 'columns': inventory.columns +increment });
    };

    function removeCollaborator(collaborator='') {
        setCollaborators({ type: 'remove_collaborator', users: [{ username: collaborator }] })
        //setUserInventories({ action_type: 'set_inventory', id: inventory.uid, collaborators: Object.keys(collaborators) })
    };

    const CollaboratorCard = ({ collaborator }:any) => {
        const [collaboratorLoading, setCollaboratorLoading] = useState(false);
        const [collaboratorError, setCollaboratorError] = useState(null);

        return (
            <div className='flex flex-col w-full h-full bg-white rounded-md p-1'>
                <div className='flex flex-row w-full h-full items-center space-x-1'>
                    <p className='text-black text-sm'>{ collaborator.name +' @' +collaborator.username }</p>
                    <div className='flex-1' />
                    { (collaborator.username === loggedInUsername) ? 
                        <div className='flex w-8 h-full bg-green-500 rounded-md items-center justify-center'>
                            <p className='text-black text-xs'>You</p>
                        </div>
                        : <></>
                    }
                    { (collaborator.username === inventory?.author) ?
                        <div className='flex w-12 h-full bg-zinc-300 rounded-md items-center justify-center'>
                            <p className='text-black text-xs'>Author</p>
                        </div>
                        : <></>
                    }

                    <button className='w-5 h-5'
                        onClick={(e:any) => {
                            e.stopPropagation();
                            closeMenu('collaborators');
                        }}
                    >
                        <EllipsisHorizontalIcon className='text-black' />
                    </button>
                </div>
            </div>  
        )
   };

    return (
        <div className='relative flex w-full h-full'>
            <div className='absolute -right-4 flex h-full items-center justify-left'>
                <div className='flex h-24 w-4 rounded-r-xl bg-white items-center justify-center cursor-pointer'
                    onClick={() => { setInventoryPanelMinimized(!inventoryPanelMinimized) }}
                >
                    { inventoryPanelMinimized? <ArrowForwardIosRounded className='text-black'/> : <ArrowBackIosRounded className='text-black'/> }
                </div>
            </div>

            <div className={'flex h-full border-r-1 border-zinc-700 ' +(inventoryPanelMinimized? 'w-0 max-w-0' : 'min-w-80 w-80 p-3')}
                style={{
                    visibility: inventoryPanelMinimized? 'hidden' : 'visible'
                }}
            >
            {   inventory?
                <div className='flex flex-col w-full h-full space-y-1'>
                    <div className='flex flex-row min-h-7 h-7 space-x-1'>
                        { /* Inventory Heading */ }
                        <input className='flex flex-row w-full bg-white rounded-md items-center text-black text-sm px-1' 
                            value={(inventory && inventory.hasOwnProperty('name'))? inventory.name : ''} 
                            contentEditable={true}
                            onChange={(e) => { 
                                if (!selectedInventory) return;
                                setInventory(selectedInventory, { 'name': e.target.value });
                            }}
                        />

                        { /* Inventory Type Selector */ }
                        <div className='flex flex-row w-16 bg-white rounded-md px-1 items-center cursor-pointer'
                            id='open_inventory_types'
                            onClick={(e) => { 
                                toggleMenu('inventoryTypes', { el:e.currentTarget }); 
                            }}
                        >
                            { inventory && Object.keys(inventoryTypes).includes(inventory.type)? 
                                inventoryTypes[inventory.type].iconComponentAltSmall
                                : <></>
                            }
                            <div className='flex-1' />
                            <ArrowDropDown />
                        </div>
                    </div>

                    { /* Inventory Size */ }
                    <ListRow text={'SIZE'} children={[
                        <div className='flex flex-row h-6'>
                            <button className='h-full w-16 bg-zinc-200 text-black rounded-md' onClick={() => { setInventorySize(-1) }}>-</button>
                            <p className='white w-16 font-bold'>{ inventory.slots?.length ?? 0 }</p>
                            <button className='h-full w-16 bg-zinc-200 text-black rounded-md' onClick={() => { setInventorySize(1) }}>+</button>
                        </div>
                    ]} />

                    { /* Columns */ }
                    <ListRow text={'COLUMNS'} children={[
                        <div className='flex flex-row h-6'>
                            <button className='h-full w-16 bg-zinc-200 text-black rounded-md' onClick={() => { handleColumnsChange(-1) }}>-</button>
                            <p className='white w-16 font-bold'>{ inventory.columns ?? 6 }</p>
                            <button className='h-full w-16 bg-zinc-200 text-black rounded-md' onClick={() => { handleColumnsChange(1) }}>+</button>
                        </div>
                    ]} />
                    { 
                        inventory.type==='any'? <></>
                        : inventory.type==='movie'? <></>
                        : inventory.type==='api'? <ApiInfoPanel inventory={inventory} setEndpoints={() => {}}/>
                        : <></>
                    }

                    <div className='divider my-2 -mx-3'/>

                    <ListRow text='PERMISSIONS' children={[
                        <div className='flex flex-row w-full h-full bg-white rounded-md items-center px-1 cursor-pointer'
                            id='open_permissions_menu'
                            onClick={(e) => { 
                                toggleMenu('permissions', e.currentTarget);
                            }}
                        >
                            <p className='flex w-full h-full text-sm items-center'>{ permissionTypes[String(inventory.permissions)].name }</p>
                            { permissionsMenu?.open? <ChevronDownIcon className='flex w-4 h-4 text-black'/> : <ChevronRightIcon className='flex w-4 h-4 text-black'/> }
                        </div>
                    ]}/>

                    { /* COLLABORATORS */ }
                    <ListRow text='COLLABORATORS' width='w-40 ' children={[
                        <div className='flex-1'/>,
                        <button className='flex w-16 h-full bg-white px-1'
                            onClick={() => {

                            }}
                        >
                            <p className='text-sm'>Add</p>
                            <div className='flex-1'/>
                            <PlusIcon className='text-black'/>
                        </button>
                    ]}/>

                    <div className='flex flex-col space-y-2 px-1'>
                    { Object.keys(collaborators).map((key:string) =>
                        <CollaboratorCard collaborator={collaborators[key]} isAuthor={false} />
                    ) }
                    </div>

                    <div className='divider my-2'/>

                    { /* AUTHOR */ }
                    <ListRow text='AUTHOR' children={[
                        <div className='flex flex-row w-full h-full bg-white rounded-md items-center px-1'>
                            <p className='text-black text-sm truncate'>{ inventory.hasOwnProperty('author') ? inventory.author : '' }</p>
                        </div>
                    ]}/>

                    { /* DATE CREATED */ }
                    <ListRow text='DATE CREATED' children={[
                        <div className='flex flex-row w-full h-full bg-white rounded-md items-center px-1'>
                            <p className='text-black text-sm truncate'>{ inventory && new Date(inventory?.createdAt).toLocaleDateString() }</p>
                        </div>
                    ]}/>

                    <div className='flex-1' />
                    { /* Last Modified */ }
                    <p className='flex w-full gray text-xs text-left'>
                        { inventory.hasOwnProperty('history') ? getLastModified(inventory.history) : '' }
                    </p>


                    { /* TOOLTIPS */ }
                    <Tooltip id='inventory_type_tooltip' place='bottom'/>
                </div>
                : <></>
            }
            </div>
        </div>
    )
};

export default InventoryInfoPanel;