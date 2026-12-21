// IMPORTS
import React, { memo, useContext } from "react";

// SCRIPTS
import uploadToItem from "@/scripts/utility/upload/uploadToItem" 

// COMPONENTS


// STATE
import { useMenusStore, useInventoriesStore, useItemsStore } from "@/state";
const { openMenu } = useMenusStore.getState();
const { setSlot } = useInventoriesStore.getState();
const { createEmptyItem } = useItemsStore.getState();

// TYPES
import { PlusIcon, ArrowUpTrayIcon, ClipboardIcon, FolderIcon } from "@heroicons/react/24/outline";
import { AppContext } from "@/App";
import { generateId } from "@/schema/generateId";

const entryStyling = 'panel2 flex flex-row w-64 h-7 ring-1 rounded-sm items-center cursor-pointer px-2 overflow-hidden';
const pStyling = 'text flex w-full h-full text-sm items-center justify-center select-none truncate';



const NewItemPanel = memo(function NewItemPanel({ inventoryId, slotIdx }:{
    inventoryId:string|null|undefined,
    slotIdx:number|null|undefined
}) {
    const { loggedInUsername } = useContext(AppContext);

    const Uploader = ({ type, text }:{ type:string, text:string }):React.JSX.Element => {
        return (
            <div className={entryStyling}
                onClick={() => { 
                    if (!inventoryId || slotIdx===null || slotIdx===undefined || (slotIdx < 0)) return;

                    uploadToItem(type)
                        .then((_id) => {
                            if (_id) {
                                setSlot(inventoryId, slotIdx, { item:_id });
                            };
                        })

                }}
            >
                <p className={pStyling}>{ `Upload from ${text}` }</p>
                <div className='flex-1' />
                <ArrowUpTrayIcon className='icon w-4 h-4' />
            </div>
        )
    };

    return (
        <>
            <div className='flex flex-col w-full h-full items-center space-y-2 p-8'>
                <div className={entryStyling}
                    onClick={() => { 
                        if (!inventoryId || slotIdx===null || slotIdx===undefined) return;

                        const newItem = {
                            _id: generateId(),
                            history: generateId(),
                            author: loggedInUsername
                        };

                        createEmptyItem(newItem);
                        setSlot(inventoryId, slotIdx, { item:newItem._id });
                    }}
                >
                    <p className={pStyling}>{ 'Create new empty item' }</p>
                    <div className='flex-1' />
                    <PlusIcon className='icon w-4 h-4' />
                </div>
                
                <div className='flex w-full divider h-[1px] my-4' />

                { /* CLONE ITEM */ }
                <div className={entryStyling}
                    onClick={() => { 

                    }}
                >
                    <p className={pStyling}>{ 'Clone from an existing item (todo)' }</p>
                </div>

                <div className={entryStyling}
                    onClick={() => { 

                    }}
                >
                    <p className={pStyling}>{ `Upload from folder` }</p>
                    <div className='flex-1' />
                    <FolderIcon className='icon w-4 h-4' />
                </div>
                
                { /* UPLOAD FROM JSON */ }
                <Uploader type={'json'} text={'Json'} />
                
                { /* UPLOAD FROM CSV */ }
                <Uploader type={'csv'} text={'Csv'} />

                { /* UPLOAD FROM TSV */ }
                <Uploader type={'tsv'} text={'Tsv'} />

                { /* UPLOAD FROM XLSX */ }
                <Uploader type={'xlsx'} text={'Xlsx'} />

                { /* UPLOAD FROM TXT */ }
                <Uploader type={'txt'} text={'Txt'} />

                { /* PASTE FROM CLIPBOARD */ }
                <div className={entryStyling}
                    onClick={() => {
                        uploadToItem('clipboard')
                    }}
                >
                    <p className={pStyling}>{ 'Paste from clipboard' }</p>
                    <div className='flex-1' />
                    <ClipboardIcon className='icon w-4 h-4' />
                </div>
            </div>
        
        </>
    )
});

export default NewItemPanel;