import { memo } from "react";

import { generateId } from "@/schema/generateId";
import uploadToItem from "@/scripts/utility/upload/uploadToItem";

// COMPONENTS
import { Menu, MenuBasic } from "@/components/style/";
import { ArrowUpTrayIcon, PlusIcon } from "@heroicons/react/24/outline";

// STATE
import { useItemsStore, useMenusStore } from "@/state";
const { setItem } = useItemsStore.getState();

import { colStyling } from "@/components/style/menuStyling";
const iconStyling = 'icon w-4 h-4';

export const ItemCreateDataMenu = memo(function ItemCreateDataMenu({ menu }:{ menu:any}) {
    const itemNewDataTabMenu = useMenusStore(s => {
        const menu = s.menus.get('itemNewDataTab');
        if (!menu) return null;
        
        return menu;
    });

    const _on_option_selected = (option:string) => {
        if (!itemNewDataTabMenu || !itemNewDataTabMenu.id) return;
        const _id:string = itemNewDataTabMenu.id;
        const item = useItemsStore.getState().items.get(_id);
        if (!item) return;

        const itemData = new Map(item.data);

        const newId = generateId();
        const newDataTab = { 'name':option, 'type':option, 'path':null };

        itemData.set(newId, newDataTab);
        setItem(_id, { 'data':itemData, 'selectedData':newId });
    };

    const entries = {
        'text':         { name:'Create new text', icon2:<PlusIcon className={iconStyling} />, onClick:() => _on_option_selected('text') },
        'json':         { name:'Create new json', icon2:<PlusIcon className={iconStyling} />, onClick:() => _on_option_selected('json') },
        'table':        { name:'Create new table', icon2:<PlusIcon className={iconStyling} />, onClick:() => _on_option_selected('table') },
        'api':          { name:'Create new api call', icon2:<PlusIcon className={iconStyling} />, onClick:() => _on_option_selected('api') }
    };

    return (
        <Menu id={'itemCreateData'} menu={menu}>
            <div className={colStyling +'w-40'}>
                <MenuBasic entries={entries} />
            </div>
        </Menu>
    )
});

export const ItemUploadDataMenu = memo(function ItemUploadDataMenu({ menu }:{ menu:any }) {
    const itemNewDataTabMenu = useMenusStore(s => {
        const menu = s.menus.get('itemNewDataTab');
        if (!menu) return null;
        
        return menu;
    });

    const _on_upload_selected = (option:string) => {
        if (!itemNewDataTabMenu || !itemNewDataTabMenu.id) return;
        
        uploadToItem(option, itemNewDataTabMenu.id);
    };

    const entries = {
        'json':         { name:'Upload from json', icon2:<ArrowUpTrayIcon className={iconStyling} />, onClick:() => _on_upload_selected('json') },
        'csv':          { name:'Upload from csv', icon2:<ArrowUpTrayIcon className={iconStyling} />, onClick:() => _on_upload_selected('csv')  },
        'tsv':          { name:'Upload from tsv', icon2:<ArrowUpTrayIcon className={iconStyling} />, onClick:() => _on_upload_selected('tsv')  },
        'xlsx':         { name:'Upload from xlsx', icon2:<ArrowUpTrayIcon className={iconStyling} />, onClick:() => _on_upload_selected('xlsx')  },
        'txt':          { name:'Upload from txt', icon2:<ArrowUpTrayIcon className={iconStyling} />, onClick:() => _on_upload_selected('txt')  }
    };

    return (
        <Menu id={'itemUploadData'} menu={menu}>
            <div className={colStyling +'w-40'}>
                <MenuBasic entries={entries} />
            </div>
        </Menu>
    )
});