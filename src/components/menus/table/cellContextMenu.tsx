import { memo } from "react";

import { Menu, MenuEntry } from "@/components/style";
import { ContentCopy, ContentCut, ContentPaste } from "@mui/icons-material";
import { TrashIcon } from "@heroicons/react/24/outline";

const iconStyling = 'flex max-w-4 w-4 max-h-4 h-4 items-center'

const CellContextMenu = memo(function CellContextMenu({ menu }:{ menu:any }) {
    const entries = {
        'cut':              { name: 'Cut', icon: <ContentCut className={iconStyling} /> },
        'copy':             { name: 'Copy', icon: <ContentCopy className={iconStyling} /> },
        'paste':            { name: 'Paste', icon: <ContentPaste className={iconStyling} /> },
        'paste_special':    { name: 'Paste special', icon: <ContentPaste className={iconStyling} /> },

        'div1':             { name: 'Divider' },
        'insert_row':       { name: 'Insert row' },
        'invert_column':    { name: 'Insert column' },

        'div2':             { name: 'Divider' },
        'delete_row':       { name: 'Delete row', icon: <TrashIcon className={iconStyling} /> },
        'delete_column':    { name: 'Delete column', icon: <TrashIcon className={iconStyling} /> },
        'delete_selected':  { name: 'Delete selected', icon: <TrashIcon className={iconStyling} /> },

        'div3':             { name: 'Divider' },
        'add_comment':      { name: 'Add comment' }
    };

    return (
        <Menu id={'cellContext'} menu={menu}>
            <div className='flex flex-col w-40'>
            {
                Object.entries(entries).map(([_key, value]:[key:string, value:any]) => {
                    if (value.name==='Divider') return <div className='divider h-[1px]' />

                    return <MenuEntry id={"cellContext"} text={value.name} icon={value.icon} />
                })
            }
            </div>
        </Menu>
    )
});

export default CellContextMenu;