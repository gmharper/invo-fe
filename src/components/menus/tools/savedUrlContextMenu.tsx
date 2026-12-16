import { memo } from "react";

import { Menu, MenuBasic } from "../../style/"

const SavedUrlContextMenu = memo(function SavedUrlContextMenu({ menu }:{ menu:any }) {
    const entries = {
        'add':          { 
            id:'add', name:'Add endpoint',
            onClick:() => {}
        },
        'rename':       { 
            id:'rename', name:'Rename endpoint',
            onClick:() => {}
        },
        'delete':       { 
            id:'delete', name:'Delete endpoint',
            onClick:() => {}
        }
    };

    return (
        <Menu id={'savedUrlContext'} menu={menu}>
            <MenuBasic entries={entries} />
        </Menu>
    )
});

export default SavedUrlContextMenu;