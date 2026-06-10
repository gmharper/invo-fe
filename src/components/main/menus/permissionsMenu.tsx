// IMPORTS

// COMPONENTS
import { Menu, MenuItem, Divider } from "@mui/material"
import { Tooltip } from "react-tooltip"

// TYPES
type MenuOptions = {
    anchor:HTMLElement|null,
    open:boolean,
    handleClose:Function,
    setSelected:Function
}

const permissions:any = {
    '0': { id: 'private', name: 'Private', tooltip: 'This inventory may only be accessed by the author.' },
    '1': { id: 'public_readonly', name: 'Public (readonly)', tooltip: 'This inventory may be viewed by anyone but only the author can make changes.' },
    '2': { id: 'public_collaborators', name: 'Public (collaborators only)', tooltip: 'Only collaborators may make changes to this inventory.' },
    '3': { id: 'public_anyone', name: 'Public (anyone)', tooltip: 'Anyone can make changes to this inventory.' }
}

function PermissionsMenu({ anchor, open, handleClose, setSelected }:MenuOptions) {
    return (
        <>
            <Menu anchorEl={anchor}
                open={open}
                onClose={() => { handleClose() }}
                className='space-y-0'
            >
            { Object.keys(permissions).map((key:string) => 
                <MenuItem className='flex flex-row max-h-6 h-6 w-full justify-left space-x-2'
                    onClick={() => { setSelected(key) }}
                    data-tooltip-id='permissions_tooltip'
                    data-tooltip-content={permissions[key].tooltip}
                    >
                    {/* <div className='flex w-8 items-center justify-center'>
                        { permissions[key].iconComponentAlt }
                        </div> */}
                    <p className='w-full text-black text-left'>{ permissions[key].name }</p>
                </MenuItem>
            )}       
            </Menu>

            <Tooltip id='permissions_tooltip' place='right' className='max-w-64'/>
        </>
    )
}

export default PermissionsMenu