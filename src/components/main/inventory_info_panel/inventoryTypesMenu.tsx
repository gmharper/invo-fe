// IMPORTS
import { Menu, MenuItem, Divider } from "@mui/material"

import { inventoryTypes } from "../../../types/inventoryTypes"

// TYPES
type MenuOptions = {
    anchor:HTMLElement|null,
    open:boolean,
    handleClose:Function,
    setSelected:Function
}

function InventoryTypesMenu({ anchor, open, handleClose, setSelected }:MenuOptions) {
    return (
        <Menu anchorEl={anchor}
            open={open}
            onClose={() => { handleClose() }}
            className='space-y-0'
        >
        { Object.keys(inventoryTypes).map((key:string) => 
            <MenuItem className='flex flex-row max-h-6 h-6 w-full justify-left space-x-2'
                onClick={() => { 
                    setSelected(key)
                }}>
                <div className='flex w-8 items-center justify-center'>
                    { inventoryTypes[key].iconComponentAltSmall }
                </div>
                <p className='w-full text-black text-left'>{ key }</p>
            </MenuItem>
        )}       
        </Menu>
    )
}

export default InventoryTypesMenu