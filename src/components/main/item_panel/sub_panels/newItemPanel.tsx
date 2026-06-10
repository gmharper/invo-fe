// IMPORTS
import { useState } from "react"

// COMPONENTS
import { Dialog } from "@mui/material"

// TYPES
import itemTypes from "../../../../types/itemTypes"

type Props = {
    createNewItem:Function
}

function NewItemPanel({ createNewItem }:Props) {
    const [newItemType, setNewItemType] = useState('')
    const [newItemName, setNewItemName] = useState('')

    const [newItemDialogVisible, setNewItemDialogVisible] = useState(false)

    return (
        <>
            <div className='flex flex-col w-full h-full space-y-2 p-8 items-center'>
                { Object.keys(itemTypes).map((key:string) => 
                    <div className='flex flex-row w-64 h-6 rounded-md ring-1 ring-zinc-700 items-center cursor-pointer px-2'
                        onClick={() => { 
                            setNewItemType(key)
                            setNewItemName('')
                            setNewItemDialogVisible(true)
                        }}
                    >
                        <div className='flex w-4 h-4 justify-left'>
                            { itemTypes[key].iconComponentAlt }
                        </div>

                        <div className='flex w-full justify-center'>
                            <p className='white text-sm'>{ 'Create new ' +itemTypes[key].name }</p>
                        </div>
                    </div>
                )}

                <div className='flex flex-row w-64 h-6 rounded-md ring-1 ring-zinc-700 items-center cursor-pointer px-2'
                    onClick={() => { 

                    }}
                >
                    <div className='flex w-full justify-center'>
                        <p className='white text-sm'>{ 'Create new custom type (todo)' }</p>
                    </div>
                </div>
                
                <div className='flex w-full divider h-[1px] my-4' />

                { /* CLONE ITEM */ }
                <div className='flex flex-row w-64 h-6 rounded-md ring-1 ring-zinc-700 items-center cursor-pointer px-2'
                    onClick={() => { 

                    }}
                >
                    <div className='flex w-full justify-center'>
                        <p className='white text-sm'>{ 'Clone from an existing item (todo)' }</p>
                    </div>
                </div>
                
                { /* UPLOAD FROM JSON */ }
                <div className='flex flex-row w-64 h-6 rounded-md ring-1 ring-zinc-700 items-center cursor-pointer px-2'
                    onClick={() => { 

                    }}
                >
                    <div className='flex w-full justify-center'>
                        <p className='white text-sm'>{ 'Upload from JSON (todo)' }</p>
                    </div>
                </div>
                
                { /* UPLOAD FROM CSV */ }
                <div className='flex flex-row w-64 h-6 rounded-md ring-1 ring-zinc-700 items-center cursor-pointer px-2'
                    onClick={() => { 

                    }}
                >
                    <div className='flex w-full justify-center'>
                        <p className='white text-sm'>{ 'Upload from CSV (todo)' }</p>
                    </div>
                </div>
            </div>

            <Dialog
                open={newItemDialogVisible}
                onClose={() => { 
                    setNewItemDialogVisible(false)
                    setNewItemType('')
                    setNewItemName('')
                }}
            >
                <div className='flex flex-col w-100 h-16 bg-white rounded-full p-2'>
                    <p>{ `Create new ${newItemType} item`}</p>

                    <form onSubmit={(e:any) => {
                        e.preventDefault()
                        setNewItemDialogVisible(false)
                        if (newItemType && newItemName) {
                            createNewItem(newItemName, newItemName, newItemType)
                        }
                        setNewItemType('')
                        setNewItemName('')
                    }}>
                        <input className='flex w-full h-8 text-sm rounded-full ring-1 ring-gray-500 px-2'
                            value={newItemName} 
                            placeholder='enter a name...'
                            onChange={(e:any) => { setNewItemName(e.target.value) }}
                            spellCheck='false'
                        />

                    </form>
                </div>
            </Dialog>
        </>
    )
    
}

export default NewItemPanel