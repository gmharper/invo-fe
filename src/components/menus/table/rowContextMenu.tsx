import { memo } from "react";

// COMPONENTS
import { Menu, MenuEntry } from "@/components/style";
import { ContentCut, ContentCopy, ContentPaste } from "@mui/icons-material";

// STATE
import { useTablesStore } from "@/state";
const { addRow } = useTablesStore.getState();

const iconStyling = 'flex max-w-4 w-4 max-h-4 h-4 items-center'

const RowContextMenu = memo(function RowContextMenu({ menu }:{ menu:any }) {
    const entries:Record<string, any> = {
        'cut':              { name: 'Cut', icon: <ContentCut className={iconStyling} /> },
        'copy':             { name: 'Copy', icon: <ContentCopy className={iconStyling} /> },
        'paste':            { name: 'Paste', icon: <ContentPaste className={iconStyling} /> },
        'paste_special':    { name: 'Paste special', icon: <ContentPaste className={iconStyling} /> },

        'div1':             { name: 'Divider' },
        'insert_above':     { name: 'Insert 1 row above', 
            onClick: (props:any) => { 
                if (!props || !props.id || isNaN(props.idx)) return;

                addRow(props.id, props.idx -1);
            } 
        },
        'insert_below':     { name: 'Insert 1 row below',
            onClick: (props:any) => {
                if (!props || !props.id || isNaN(props.idx)) return;

                addRow(props.id, props.idx);
            }
        },
    };

    return (
        <Menu id={'rowContext'} menu={menu}>
            <div className='flex flex-col w-40'>
            {
                Object.entries(entries).map(([_key, value]:[key:string, value:any]) => {
                    if (value.name==='Divider') return <div className='divider h-[1px]'/>

                    return <MenuEntry id={'rowContext'} text={value.name} icon={value.icon} onClick={value.onClick}/>
                })
            }
            </div>
        </Menu>
    )
});

export default RowContextMenu;