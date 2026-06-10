// IMPORTS
import { useContext, useEffect, useReducer, useState } from "react"
import { User, Inventory } from '@/classes'
import { AppContext } from '@/App'

// COMPONENTS
import InventoryTypesMenu from './inventoryTypesMenu'

import { ApiInfoPanel } from './'
import { CollaboratorOptionsMenu, PermissionsMenu } from "../menus/"

import { ListRow } from "../../style/"
import { Tooltip } from "react-tooltip"
import { ChevronDownIcon, ChevronRightIcon, 
    EllipsisHorizontalIcon, PlusIcon } from "@heroicons/react/24/outline"
import { ArrowForwardIosRounded, ArrowBackIosRounded } from "@mui/icons-material"

// SCRIPTS
import { fetchUser, fetchUsers } from '@/scripts/fetch';
import { getLastModified } from '@/scripts/utility';

// TYPES

const Permissions:any = {
    '0':    { id: 0, name: 'Private', tooltip: '' },
    '1':    { id: 1, name: 'Readonly', tooltip: '' },
    '2':    { id: 2, name: 'Edit (Collaborators only)', tooltip: '' },
    '3':    { id: 3, name: 'Edit (anyone)', tooltip: '' }
}

import { inventoryTypes } from '../../../types/inventoryTypes'
import { useInventoriesStore, useUIStore } from "@/state"

function InventoryInfoPanel({ }:{

}):React.JSX.Element {
    const { loggedInUsername } = useContext(AppContext);

    const inventoryId:string|null = useUIStore(s => s.selectedInventory);
    const inventory:Inventory|undefined = useInventoriesStore(s => {
        if (!(s.inventories instanceof Map)) return undefined;
        
        s.inventories?.get(inventoryId ?? '') ?? undefined
    })

    console.log('<InventoryInfoPanel> rerender')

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

                    collaboratorsCopy[user.uid] = new User(user)
                }); break;
            case 'add_collaborator':
                action.users.forEach((user:any) => {
                    if (!user) return state
                    if (!user.hasOwnProperty('uid')) return state

                    collaboratorsCopy[user.uid] = new User(user)
                }); break;
            case 'set_collaborator':
                action.users.forEach((user:any) => {
                    collaboratorsCopy[user.uid] = new User(user)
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

    const [collaborators, setCollaborators] = useReducer(collaboratorReducer, {})
    const [collaboratorsLoading, setCollaboratorsLoading] = useState(false)
    const [collaboratorsError, setCollaboratorsError] = useState(null)

    const typesMenuAnchor = document.getElementById('open_inventory_types')
    const [typesMenuOpen, setTypesMenuOpen] = useState(false)

    const permissionsMenuAnchor = document.getElementById('open_permissions_menu')
    const [permissionsMenuOpen, setPermissionsMenuOpen] = useState(false)

    const [collaboratorsMenuAnchor, setCollaboratorsMenuAnchor] = useState(null)
    const [selectedCollaborator, setSelectedCollaborator] = useState('')
    const [collaboratorsMenuOpen, setCollaboratorsMenuOpen] = useState(false)


    function setInventorySize(increment:number) {

    };

    function handleColumnsChange(increment:number) {
        if (!inventory) return;

        if ((inventory.columns +increment) > 16) return
        if ((inventory.columns +increment) < 2) return

        //setUserInventories({ action_type: 'set_inventory', id: inventory.uid, columns: inventory.columns +increment })
    };

    function handleNameChange(text:string) {
        //setUserInventories({ action_type: 'set_inventory', id: inventory.uid, name: text })
    }

    function _on_type_selected(type:string) {
        setTypesMenuOpen(false)
        //setUserInventories({ action_type: 'set_inventory', id: inventory.uid, type: type })
    };

    function _on_permissions_selected(key:string) {
        setPermissionsMenuOpen(false)
        //setUserInventories({ action_type: 'set_inventory', id: inventory.uid, permissions: Number(key) })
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
                            e.stopPropagation()
                            setCollaboratorsMenuAnchor(e.currentTarget)
                            setCollaboratorsMenuOpen(!collaboratorsMenuOpen)
                            setSelectedCollaborator(collaborator.username)
                        }}
                    >
                        <EllipsisHorizontalIcon className='text-black' />
                    </button>
                </div>
            </div>  
        )
   };

    // useEffect(() => {
    //     if (!inventory.author) return
    //     if (inventory.author === loggedInUsername) { 
    //         setCollaborators({ action_type: 'set_collaborator', users: [loggedInUser] })
    //         return
    //     }

    //     fetchUser(inventory.author)
    //     .then((result:any) => {
    //         setCollaborators({ action_type: 'set_collaborator', users: result })
    //     })
    // }, [inventory.author])

    useEffect(() => {
        if (!inventory) return;
        
        if (!inventory.hasOwnProperty('collaborators')) {
            setCollaborators({ action_type: 'reset_collaborators', users: { users: [] }})
            return
        }
        
        setCollaboratorsLoading(true)
        if (inventory.collaborators.length===0 && inventory.author && inventory.author.length > 0) {
            fetchUser(inventory.author)
            .then((result:any) => {
                setCollaborators({ action_type: 'reset_collaborators', users: [result] })
            })
            .catch((err:any) => { setCollaboratorsError(err) })
            .finally(() => { setCollaboratorsLoading(false) })
        } 
        
        else {
            fetchUsers([inventory.author, ...inventory.collaborators])
            .then((result:any) => { 
                setCollaborators({ action_type: 'reset_collaborators', users: [...result] })
            })
            .catch((err:any) => { setCollaboratorsError(err) })
            .finally(() => { setCollaboratorsLoading(false) })
        }
    }, [inventory?.uid, inventory?.collaborators])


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
                            onChange={(e) => { handleNameChange(e.target.value) }}
                        />

                        { /* Inventory Type Selector */ }
                        <div className='flex flex-row w-16 bg-white rounded-md px-1 items-center cursor-pointer'
                            id='open_inventory_types'
                            onClick={() => { setTypesMenuOpen(true) }}
                        >
                            { Object.keys(inventoryTypes).includes(inventory.type)? 
                                inventoryTypes[inventory.type].iconComponentAltSmall
                                : <></>
                            }
                            <div className='flex-1' />
                            { typesMenuOpen? <ChevronDownIcon className='flex w-4 h-4 text-black'/> : <ChevronRightIcon className='flex w-4 h-4 text-black'/> }
                        </div>
                    </div>

                    { /* Inventory Size */ }
                    <ListRow text={'SIZE'} children={[
                        <div className='flex flex-row h-6'>
                            <button className='h-full w-16 bg-zinc-200 text-black rounded-md' onClick={() => { setInventorySize(-1) }}>-</button>
                            <p className='white w-16 font-bold'>{ inventory.getSlots().length }</p>
                            <button className='h-full w-16 bg-zinc-200 text-black rounded-md' onClick={() => { setInventorySize(1) }}>+</button>
                        </div>
                    ]} />

                    { /* Columns */ }
                    <ListRow text={'COLUMNS'} children={[
                        <div className='flex flex-row h-6'>
                            <button className='h-full w-16 bg-zinc-200 text-black rounded-md' onClick={() => { handleColumnsChange(-1) }}>-</button>
                            <p className='white w-16 font-bold'>{ inventory.hasOwnProperty('columns')? inventory.columns : 6 }</p>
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
                            onClick={() => { setPermissionsMenuOpen(!permissionsMenuOpen) }}
                        >
                            <p className='flex w-full h-full text-sm items-center'>{ Permissions[String(inventory.permissions)].name }</p>
                            { permissionsMenuOpen? <ChevronDownIcon className='flex w-4 h-4 text-black'/> : <ChevronRightIcon className='flex w-4 h-4 text-black'/> }
                        </div>
                    ]}/>

                    { /* COLLABORATORS */ }
                    <ListRow text='COLLABORATORS' width='w-40 ' children={[
                        <div className='flex-1'/>,
                        <button className='flex w-16 h-full bg-white px-1'
                            onClick={() => {}}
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
                            <p className='text-black text-sm truncate'>{ inventory.hasOwnProperty('date_created') ? new Date(inventory.date_created).toLocaleDateString() : '' }</p>
                        </div>
                    ]}/>

                    <div className='flex-1' />
                    { /* Last Modified */ }
                    <p className='flex w-full gray text-xs text-left'>
                        { inventory.hasOwnProperty('history') ? getLastModified(inventory.history) : '' }
                    </p>


                    { /* TOOLTIPS */ }
                    <Tooltip id='inventory_type_tooltip' place='bottom'/>

                    { /* MENUS */ }
                    <InventoryTypesMenu 
                        anchor={typesMenuAnchor}
                        open={typesMenuOpen}
                        handleClose={() => { setTypesMenuOpen(false) }}
                        setSelected={(key:string) => { _on_type_selected(key) }}
                    />

                    <PermissionsMenu 
                        anchor={permissionsMenuAnchor}
                        open={permissionsMenuOpen}
                        handleClose={() => { setPermissionsMenuOpen(false) }}
                        setSelected={(key:string) => { _on_permissions_selected(key) }}
                    />

                    <CollaboratorOptionsMenu 
                        anchor={collaboratorsMenuAnchor}
                        open={collaboratorsMenuOpen}
                        handleClose={() => { setCollaboratorsMenuOpen(false) }}
                        collaborator={selectedCollaborator}
                        removeCollaborator={removeCollaborator}
                    />
                </div>
                : <></>
            }
            </div>
        </div>
    )
}

export default InventoryInfoPanel