import { memo } from "react";

import { Menu, MenuEntry } from "@/components/style";
import { useMenusStore } from "@/state";

const types = {
    'all':          'All',
    'byType':       'By type',
    'byInventory':  'By inventory',
    'byAuthor':     'By author',
    'byPriority':   'By priority',
    'byProgress':   'By progress'
};

const ItemByTypeMenu = memo(function ItemByTypeMenu({ menu }:{ menu:any }) {
    const itemByTypeMenu = useMenusStore(s => s.menus.get('itemByType'));

    return (
        <Menu id={'itemByType'} menu={menu}>
            <div className='flex flex-col w-32'>
            {
                Object.entries(types).map(([key, value]:[key:string, value:string]) =>
                    <MenuEntry 
                        text={value}
                        props={{ id:key }}
                        onClick={itemByTypeMenu && itemByTypeMenu.onClick}
                    />
                )
            }
            </div>
        </Menu>
    )
});

export default ItemByTypeMenu;