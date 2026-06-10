// IMPORTS
import { type Dispatch, type SetStateAction, useContext, useEffect, useState } from "react"
import { AppContext } from "../../../App"

// COMPONENTS
import { InventoriesBarButton, AddInventoryButton } from "./index"
import { Menu, MenuItem } from "@mui/material"
import { useInventoriesStore } from "@/state"
import { useMenu } from "@/scripts/hooks"
import { Z } from "@/tools"
import InventoryPopover from "./inventoryPopover"

// TYPES


function InventoriesBar({ openNewInventoryWindow }:{
    openNewInventoryWindow:Function,
}) {
    const { loggedInUsername } = useContext(AppContext);

    const inventoryIds:Set<string> = useInventoriesStore(s => s.inventoryIds);

    const [inventoryHover, setInventoryHover] = useState('');

    const inventoriesLoading:boolean = false;

    const inventoryPopover = useMenu('bottom');

    const newInventoryMenuAnchor:HTMLElement|null = document.getElementById('new_inventory_button');
    const [newInventoryMenuOpen, setNewInventoryMenuOpen] = useState<boolean>(false);

    const NewInventoryMenu = () => 
        <Menu anchorEl={newInventoryMenuAnchor}
            open={newInventoryMenuOpen}
            onClose={() => { setNewInventoryMenuOpen(false)}}
        >
            <MenuItem onClick={() => { 
                openNewInventoryWindow() 
                setNewInventoryMenuOpen(false)
            }}>
                <p className='text-sm leading-none'>Empty Inventory</p>
            </MenuItem>

            <div className='flex w-full divider' />

            <MenuItem onClick={() => {
                setNewInventoryMenuOpen(false)
            }}>
                <p className='text-sm leading-none'>{ 'Upload from JSON (todo)' }</p>
            </MenuItem>

            <MenuItem onClick={() => {
                setNewInventoryMenuOpen(false)
            }}>
                <p className='text-sm leading-none'>{ 'Upload from csv (todo)' }</p>
            </MenuItem>

            <MenuItem onClick={() => {
                setNewInventoryMenuOpen(false)
            }}>
                <p className='text-sm leading-none'>{ 'Link from SQL Database (todo)' }</p>
            </MenuItem>

            <MenuItem onClick={() => {
                setNewInventoryMenuOpen(false)
            }}>
                <p className='text-sm leading-none'>{ 'Link from Google Sheets (todo)' }</p>
            </MenuItem>
        </Menu>

    return (
        <>
            { inventoriesLoading? 
                <div className='flex flex-row w-full h-9 bg-zinc-500'><p className='text-white'>Loading...</p></div>
                :
                <div className='flex flex-row w-full h-9 bg-zinc-500 py-1 px-6 space-x-1'>
                    <div className='flex flex-row overflow-x-hidden overscroll-auto space-x-2'>
                        { Array.from(inventoryIds).map((inventoryId:string) =>                     
                            <InventoriesBarButton 
                                inventoryId={inventoryId}
                                menu={inventoryPopover}
                            />
                        )}
                    </div>

                    <AddInventoryButton openNewInventoryMenu={setNewInventoryMenuOpen}/>
                </div>
            }

            <InventoryPopover menu={inventoryPopover}/>

            <NewInventoryMenu />
        </>
    ) 
};

export default InventoriesBar;