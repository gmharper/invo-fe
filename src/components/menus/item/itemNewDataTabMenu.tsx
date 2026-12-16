import { memo, useState } from "react";

import { generateId } from "@/schema/generateId";

// COMPONENTS
import { Menu, MenuBasic } from "@/components/style/";
import { ArrowUpTrayIcon, ClipboardIcon, PlusIcon } from "@heroicons/react/24/outline";
import { ArrowRight } from "@mui/icons-material";

// STATE
import { useItemsStore, useMenusStore } from "@/state";
const { openMenu, closeMenu } = useMenusStore.getState();
const { setItem } = useItemsStore.getState();

import { colStyling } from "@/components/style/menuStyling";
const iconStyling = 'icon w-3 h-3';

const ItemNewDataTabMenu = memo(function ItemNewDataTabMenu({ menu }:{ menu:any }) {
    const itemNewDataTabMenu = useMenusStore(s => {
        const menu = s.menus.get('itemNewDataTab');
        if (!menu) return null;
        
        return menu;
    });

    const entries = {
        'create':           { name:'Create data', icon:<PlusIcon className={iconStyling} />,
            hoverable:true, onHover:(props:any, e:any) => { 
                closeMenu('itemUploadData');
                openMenu('itemCreateData', { open:true, el:e.currentTarget }) 
            }},
        'div1':             { name:'Divider' },
        'paste':            { name:'Paste from clipboard', icon:<ClipboardIcon className={iconStyling} />, onClick:() => {} },
        'upload':           { name:'Upload', icon:<ArrowUpTrayIcon className={iconStyling} />,
            hoverable:true, onHover:(props:any, e:any) => { 
                closeMenu('itemCreateData');
                openMenu('itemUploadData', { open:true, el:e.currentTarget });
            }}
    };

    return (
        <Menu id={'itemNewDataTab'} menu={menu} >
            <div className={colStyling +'w-40'}>
            {
                itemNewDataTabMenu &&
                <MenuBasic entries={entries} />
            }
            </div>
        </Menu>
    )
});

export default ItemNewDataTabMenu;