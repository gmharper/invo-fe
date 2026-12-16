import { memo } from "react";

import { Menu, MenuEntry } from "@/components/style";
import { ContentCopy, ContentCut, ContentPaste } from "@mui/icons-material";

const iconStyling = 'flex max-w-4 w-4 max-h-4 h-4 items-center'

const ColumnContextMenu = memo(function ColumnContextMenu({ menu }:{ menu:any }) {
    const entries:Record<string, any> = {
        'cut':              { name: 'Cut', icon: <ContentCut className={iconStyling} /> },
        'copy':             { name: 'Copy', icon: <ContentCopy className={iconStyling} /> },
        'paste':            { name: 'Paste', icon: <ContentPaste className={iconStyling} /> },
        'paste_special':    { name: 'Paste special', icon: <ContentPaste className={iconStyling} /> },

        'div1':             { name: 'Divider' },
        'insert_left':      { name: 'Insert 1 column left' },
        'insert_right':     { name: 'Insert 1 column right' },
    };

    return (
        <Menu id={'columnContext'} menu={menu}>
            <div className='flex flex-col w-40'>
            {
                Object.entries(entries).map(([_key, value]:[key:string, value:any]) => {
                    if (value.name==='Divider') return <div className='divider h-[1px]'/>

                    return <MenuEntry id={"columnContext"} text={value.name} icon={value.icon} />
                })
            }
            </div>
        </Menu>
    )
});

export default ColumnContextMenu;