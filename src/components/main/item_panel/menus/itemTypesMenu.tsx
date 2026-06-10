// IMPORTS
import itemTypes from "../../../../types/itemTypes"

// COMPONENTS
import { Menu, MenuItem, Divider } from "@mui/material"

// TYPES
type TypesProps = {
    anchor:HTMLElement|null,
    menuOpen:boolean,
    handleClose:Function,
    selectType:Function
}

function ItemTypesMenu({ anchor, menuOpen, handleClose, selectType }:TypesProps):React.JSX.Element {
    return (
            <Menu anchorEl={anchor}
                open={menuOpen}
                onClose={() => { handleClose() }}
                className='space-y-0'
            >
            { Object.keys(itemTypes).map((key:string) => 
                <MenuItem className='flex flex-row max-h-6 h-6 w-full justify-left space-x-2'
                onClick={() => { 
                    selectType(key)
                }}>
                    <div className='flex w-8 items-center justify-center'>
                        { itemTypes[key].iconComponent }
                    </div>
                    <p className='w-full text-black text-left'>{ key }</p>
                </MenuItem>
            )}       
            </Menu>
    )
}

export default ItemTypesMenu