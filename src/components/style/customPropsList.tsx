// IMPORTS
import { useState, type Dispatch, type SetStateAction } from "react"

// COMPONENTS
import { ChevronUpIcon, ChevronDownIcon, PlusIcon } from "@heroicons/react/24/outline"
import { Menu, MenuItem } from "@mui/material"

// TYPES
type ListProps = {
    listItems:Array<any>,
    setListItems:Dispatch<SetStateAction<Array<any>>>,
    height:string
}

const primitive_types = {
    'string':       { id: 'string', name: 'String' },
    'number':       { id: 'number', name: 'Number' },
    'boolean':      { id: 'boolean', name: 'Boolean' }
}

let list_button_styling = 'flex w-4 h-4 p-[1px] bg-white rounded-sm items-center justify-center cursor-pointer'

function CustomPropsList({ listItems=[], setListItems, height='h-32 ' }:ListProps):React.JSX.Element {
    const [selectedIdx, setSelectedIdx] = useState(0);
    const [hoverIdx, setHoverIdx] = useState(-99);

    const [typesMenuAnchor, setTypesMenuAnchor] = useState(null);
    const [typesMenuOpen, setTypesMenuOpen] = useState(false);

    // to_do: refactor this as itemsList so that it is a reusable component.

    function handleAddItem(idx:number) {
        const itemsCopy = [...listItems]

        itemsCopy.push({ name: 'New Item', type: 'string' })

        setListItems(itemsCopy)
    }

    function handleRemoveItem(idx:number) {
        const itemsCopy = [...listItems]

        itemsCopy.splice(idx, 1)
        setListItems(itemsCopy)
    }

    function handleMoveItemUp(idx:number) {
        if (idx===0) return

        const itemsCopy:Array<any> = [...listItems]
        const mockItem = itemsCopy[idx-1]

        itemsCopy[idx-1] = itemsCopy[idx]
        itemsCopy[idx] = mockItem

        setListItems(itemsCopy)
        setSelectedIdx(selectedIdx -1)
    }

    function handleMoveItemDown(idx:number) {
        const lastIndex:number = listItems.length-1

        if (idx===lastIndex) return

        const itemsCopy:Array<any> = [...listItems]
        const mockItem = itemsCopy[idx+1]

        itemsCopy[idx+1] = itemsCopy[idx]
        itemsCopy[idx] = mockItem
        
        setListItems(itemsCopy)
        setSelectedIdx(selectedIdx +1)
    }

    function handleItemNameChange(idx:number, text:string) {
        const itemsCopy:Array<any> = [...listItems]
        itemsCopy[idx].name = text

        setListItems(itemsCopy)
    }

    function handleItemTypeChange(idx:number, newType:string) {
        const itemsCopy:Array<any> = [...listItems]
        itemsCopy[idx].type = newType

        setListItems(itemsCopy)
    }

    const ListItem = ({ listItem, idx }:{ listItem:any, idx:number }) =>
        <div className={'flex flex-row w-full items-center justify-left space-x-1 pl-1 py-[1px] ' +(selectedIdx===idx? 'bg-zinc-600' : '')}
            onClick={() => { setSelectedIdx(idx)}}
            onMouseEnter={() => { setHoverIdx(idx) }}
            onMouseLeave={() => { setHoverIdx(-99) }}
        >
            <input className='text-xs rounded-sm'
                value={ listItem.hasOwnProperty('name')? listItem.name : '' }
                onChange={(e:any) => { handleItemNameChange(idx, e.target.value) }}
            />

            <div className='flex-1' />

            <div onClick={(e:any) => {
                setTypesMenuAnchor(e.currentTarget)
                setTypesMenuOpen(true)
            }}>
                <p className='white text-xs'>{ (listItem.hasOwnProperty('type') && Object.keys(primitive_types).includes(listItem.type))? listItem.type : ''}</p>
            </div>

            { (hoverIdx===idx)?
            <div className='flex w-4 h-full cursor-pointer items-center' 
                onClick={() => { handleRemoveItem(idx) }}
            >
                <p className='white text-xs'>{ 'x' }</p>
            </div>
            : <div className='flex w-4 h-full'/>
            }
        </div>


    return (
        <>
            <div className={'flex flex-row w-full space-x-1 ' +height}>
                <div className='darker flex flex-col w-full h-full rounded-md ring-1 ring-zinc-800'>
                { listItems.map((listItem:any, idx:number) => 
                    <ListItem listItem={listItem} idx={idx} />
                )}
                </div>

                <div className='flex flex-col w-8 h-full space-y-1'>
                    <div className='h-4'/>

                    { /* Move Item up the list */ }
                    <div className={list_button_styling}
                        onClick={() => { handleAddItem(selectedIdx) }}
                    >
                        <PlusIcon className='text-black' />
                    </div>

                    <div className='h-4'/>

                    <div className={list_button_styling}
                        onClick={() => { handleMoveItemUp(selectedIdx) }}
                    >
                        <ChevronUpIcon className='text-black'/>
                    </div>

                    <div className={list_button_styling}
                        onClick={() => { handleMoveItemDown(selectedIdx) }}
                    >
                        <ChevronDownIcon className='text-black' />
                    </div>
                </div>

            </div>
            
            { /* TYPES MENU */ }
            <Menu anchorEl={typesMenuAnchor}
                open={typesMenuOpen}
            >
            { Object.keys(primitive_types).map((primitive_type:string, idx:number) => 
                <MenuItem className='flex flex-row'
                    onClick={() => { 
                        handleItemTypeChange(idx, primitive_type)
                        setTypesMenuOpen(false)
                    }}>
                    <p>{ primitive_type }</p>
                </MenuItem>
            )}
            </Menu>
        </>
    )
}

export default CustomPropsList