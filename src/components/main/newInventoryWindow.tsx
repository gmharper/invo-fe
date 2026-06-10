// IMPORTS
import { useContext, useReducer, useState } from 'react'
import { AppContext } from '../../App';

// COMPONENTS
import { CheckIcon, ChevronDownIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { Chip, Divider, Modal } from '@mui/material';
import { ListRow } from '../style/'

import InventoryTypesMenu from './inventory_info_panel/inventoryTypesMenu';
import PermissionsMenu from './menus/permissionsMenu';

import MiniInventory from '../misc/miniInventory';

// TYPES
import { inventoryTypes } from '../../types/inventoryTypes';

type WindowProps = {
    modalOpen:boolean
    handleClose:Function
}

const permissions:any = {
    0: { id: 'private', name: 'Private' },
    1: { id: 'public_readonly', name: 'Public (readonly)' },
    2: { id: 'public_collaborators', name: 'Public (collaborators)' },
    3: { id: 'public_anyone', name: 'Public (anyone)' }
}

const inputs:any = {
    'type':         { name: 'Type', default: 'any' },
    'name':         { name: 'Name', default: '' },
    'size':         { name: 'Size', default: 32, maxValue: 120 },
    'columns':      { name: 'Columns', default: 6, maxValue: 16 },
    'tags':         { name: 'Tags', default: [] },
    'permissions':  { name: 'Permissions', default: 0 }
}

function NewInventoryWindow({ modalOpen, handleClose }:WindowProps):React.JSX.Element {
    const typesMenuAnchor:HTMLElement|null = document.getElementById('new_inventory_open_types_menu')
    const permissionsMenuAnchor:HTMLElement|null = document.getElementById('new_inventory_open_permissions_menu')

    const [typesMenuOpen, setTypesMenuOpen] = useState(false)
    const [permissionsMenuOpen, setPermissionsMenuOpen] = useState(false)

    const [typeInput, setTypeInput] = useState<string>(inputs['type'].default)
    const [nameInput, setNameInput] = useState<string>(inputs['name'].default)
    const [sizeInput, setSizeInput] = useState<number>(inputs['size'].default)
    const [columnsInput, setColumnsInput] = useState<number>(inputs['columns'].default)
    const [tagsInput, setTagsInput] = useState<Array<string>>([])
    const [permissionsInput, setPermissionsInput] = useState<number>(inputs['permissions'].default)

    const [slots, setSlots] = useState(new Array(inputs['size'].default).fill({}))

    const [error, setError] = useState({})
    const [nameError, setNameError] = useState<string>('')
    const [sizeError, setSizeError] = useState<string>('')
    const [columnsError, setColumnsError] = useState<string>('')

    function _on_type_selected(type:string) {
        setTypeInput(type)
        setTypesMenuOpen(false)
    }
    
    function _on_permissions_selected(permissions:number) {
        setPermissionsInput(permissions)
        setPermissionsMenuOpen(false)
    }

    function handleAddTag(tag:string) {

    }

    function handleSizeChange(e:any) {
        setSizeError('')
        
        if (Number(e.target.value) < 1)  {
            setSizeError('Inventory size must not be zero.')
            setSlots(new Array(1).fill({}))
        }
        if (Number(e.target.value) > inputs['size'].maxValue) {
            setSizeError(`Inventory size must not exceed the maximum value (${inputs['size'].maxValue})`) 
            setSlots(new Array(inputs['size'].maxValue).fill({}))
        } else {
            setSlots(new Array(Number(e.target.value)).fill({}))
        }

        setSizeInput(e.target.value)
    }

    function handleColumnsChange(e:any) {
        setColumnsError('')

        if (Number(e.target.value) < 2) {
            setColumnsError('Number of Columns must not be less than 2.')
        }
        if (Number(e.target.value) > inputs['columns'].maxValue) { 
            setColumnsError(`Number of Columns must not exceed the maximum value (${inputs['columns'].maxValue})`) 
        }
        
        setColumnsInput(Number(e.target.value)) 
    }
    
    function handleDeleteTag(tag:string) {
        let newTags = tagsInput

        if (newTags.includes(tag)) newTags.splice(newTags.indexOf(tag), 1)

        setTagsInput(newTags)
    }
    
    function submitNewInventory() {
        setError({})
        // FAILURE STATES
        const errors:any = {}
        if (!nameInput || nameInput.length < 1) errors['name'] = 'Name input must not be empty.'
        if (sizeInput < 1) errors['size'] = 'Size value must not be zero.'
        if (sizeInput > inputs['size'].maxValue) errors['size'] = `Size value must not exceed the maximum value (${inputs['size'].maxValue}).`
        if (columnsInput < 2) errors['columns'] = 'Columns value must not be less than 2.'
        if (columnsInput > 16) errors['columns'] = `Columns value must not exceed the maximum value (${inputs['columns'].maxValue}).`

        if (Object.keys(errors).length > 0) return

        // Need a way to create unique id from nameInput
        // access inventories store

        // then make call to api
        _on_close()
    }

    function _on_close() {
        setError({})
        setNameError('')
        setSizeError('')
        setColumnsError('')

        setTypeInput(inputs['type'].default)
        setNameInput(inputs['name'].default)
        setSizeInput(inputs['size'].default)
        setColumnsInput(inputs['columns'].default)
        setTagsInput([])
        setPermissionsInput(inputs['permissions'].default)
        handleClose()
    }

    return (
        <Modal className='flex flex-col items-center justify-center'
            open={modalOpen}
            onClose={() => { _on_close() }}>
            <form className='flex flex-col w-120 h-150 bg-zinc-900 rounded-xl p-4 space-y-2 ring-2 ring-zinc-500'
                onSubmit={(e:any) => { 
                    e.preventDefault()
                    submitNewInventory() 
                    _on_close()
                }}>
                <div className='flex flex-row justify-center items-start'>
                    <h3 className='text-center'>{ `Create new ${typeInput} Inventory` }</h3>

                    <div className='flex-1' />
                    
                    <button className='flex w-6 h-6'
                        onClick={() => { _on_close() }}>
                        <p className='flex w-full h-full white text-xs items-center justify-center text-center'>X</p>
                    </button>

                </div>

                <Divider sx={{ marginBottom: '4px', backgroundColor: 'white' }}/>

                { /* NAME */ }
                <ListRow text='NAME' children={[
                    <input className={'flex w-full h-full bg-zinc-400 rounded-full text-sm text-black px-1 ' +(nameError? 'error' : '')}
                        spellCheck={false}
                        value={nameInput} 
                        placeholder={'enter a name...'}
                        onChange={(e:any) => { 
                            setNameError('')
                            if (e.target.value.length < 1) setNameError('Name input must not be empty.')

                            setNameInput(e.target.value) 
                        }}
                    />
                ]}/>
                
                { /* TYPE */ }
                <ListRow text='TYPE' children={[
                    <div className='flex w-full h-full bg-white rounded-md px-1 items-center cursor-pointer'
                        id='new_inventory_open_types_menu'
                        onClick={() => { setTypesMenuOpen(!typesMenuOpen) }}
                    >
                        <p className='flex w-full text-sm text-black'>{ typeInput }</p>
                        { typesMenuOpen? <ChevronDownIcon className='flex w-4 h-4 text-black'/> : <ChevronRightIcon className='flex w-4 h-4 text-black'/>}
                    </div>
                ]} />

                { /* SIZE */ }
                <ListRow text='SIZE' children={[
                    <input className={'flex w-full h-full bg-white rounded-full text-black text-sm px-1 ' +(sizeError? 'error' : '')} 
                        type='number' min={1} max={inputs['size'].maxValue} step={1} value={sizeInput} 
                        onChange={(e:any) => { handleSizeChange(e) }}
                    />
                ]} />

                { /* COLUMNS */ }
                <ListRow text='COLUMNS' children={[
                    <input className={'flex w-full h-full bg-white rounded-full text-black text-sm px-1 ' +(columnsError? 'error' : '')}
                        type='number' min='2' max='16' step='1' value={columnsInput} 
                        onChange={(e:any) => { handleColumnsChange(e) }}
                    />
                ]} />

                { /* TAGS */ }
                <ListRow text='TAGS' height='h-16 ' children={[
                    <div className='flex w-full h-16 bg-white rounded-md p-1'>
                    { tagsInput.map((tag:string) => 
                        <Chip label={tag} variant='outlined' size='small'
                            onDelete={() => { handleDeleteTag(tag) }} 
                        />
                    )}
                    </div>
                ]} />

                { /* PERMISSIONS */ }
                <ListRow text='PERMISSIONS' children={[
                    <div className='flex w-full h-full bg-white rounded-md px-1 items-center cursor-pointer'
                        id='new_inventory_open_permissions_menu'
                        onClick={() => { setPermissionsMenuOpen(!permissionsMenuOpen) }}
                    >
                        <p className='flex w-full text-sm text-black'>{ permissions[permissionsInput].name }</p>
                        { permissionsMenuOpen? <ChevronDownIcon className='flex w-4 h-4 text-black'/> : <ChevronRightIcon className='flex w-4 h-4 text-black'/>}
                    </div>
                ]} />

                <div className='flex w-full h-64 bg-zinc-900 rounded-md items-center justify-center ring-1 ring-zinc-700 overflow-hidden'>
                    <MiniInventory slots={slots} 
                        columns={
                            (columnsInput < 2)? 2 
                            : (columnsInput > inputs['columns'].maxValue)? inputs['columns'].maxValue
                            : columnsInput
                        } 
                        size={'w-4 h-4 '} interactable={false} onSlotClicked={() => {}}/>
                </div>

                <div className='flex-1' />

                { /* ERROR MESSAGE */ }
                {/* <div className='flex flex-row w-full h-8 rounded-md ring-1 ring-red-500'>
                    <p className='flex w-full h-full justify-center text-xs'>{}</p>
                </div> */}

                { /* SUBMIT BUTTON */ }
                <div className='flex flex-row w-full items-center justify-center'>
                    <button className='flex w-32 h-8 bg-white items-center justify-center px-2 text-black'
                        disabled={!nameInput || nameInput.length < 1 
                            || sizeInput < 1 || sizeInput > inputs['size'].maxValue 
                            || columnsInput < 2 || columnsInput > inputs['columns'].maxValue
                        }
                        onClick={() => { submitNewInventory() }}
                    >
                        CREATE
                    </button>
                </div>

                <InventoryTypesMenu 
                    anchor={typesMenuAnchor}
                    open={typesMenuOpen}
                    handleClose={() => { setTypesMenuOpen(false) }}
                    setSelected={(type:string) => { _on_type_selected(type) }}
                />

                <PermissionsMenu 
                    anchor={permissionsMenuAnchor}
                    open={permissionsMenuOpen}
                    handleClose={() => { setPermissionsMenuOpen(false) }}
                    setSelected={(permissions:number) => { _on_permissions_selected(permissions) }}
                />
            </form>
        </Modal>
    )
}

export default NewInventoryWindow