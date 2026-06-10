// IMPORTS

// COMPONENTS
import { Menu, MenuItem, Divider } from "@mui/material"

// TYPES
type OptionsProps = {
    anchor:HTMLElement,
    open:boolean,
    handleClose:Function,
    collaborator:string,
    viewProfile:Function,
    removeCollaborator:Function
}

function CollaboratorOptionsMenu({ anchor, open, handleClose, collaborator='', viewProfile=()=>{}, removeCollaborator=()=>{} }:OptionsProps) {
    return (
        <Menu anchorEl={anchor}
            open={open}
            onClose={() => { handleClose }}
        >
            <MenuItem
                onClick={() => {
                    viewProfile() 
                    handleClose() 
                }}
            >
                <p className='text-black text-sm text-left'>View Profile</p>
            </MenuItem>

            <MenuItem
                onClick={() => {
                    removeCollaborator(collaborator) 
                    handleClose() 
                }}
            >
                <p className='text-black text-sm text-left'>Remove as Collaborator</p>
            </MenuItem>
        </Menu>
    )
}

export default CollaboratorOptionsMenu