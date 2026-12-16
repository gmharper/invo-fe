import { memo } from "react";

import { Menu } from "@/components/style";

// STATE
import { useMenusStore } from "@/state";
import { PlusIcon } from "@heroicons/react/24/outline";

const iconStyling = 'icon flex max-w-4 w-4 max-h-4 h-4 select-none';

const DirectoryOptionsMenu = memo(function DirectoryOptionsMenu({ menu }:{ menu:any }) {
    const type:string|null|undefined = useMenusStore(s => {
        const menu = s.menus.get('directoryViews');

        if (!menu) return;
    
        return menu.type;
    });

    const inventoriesEntries = {
        'create_empty':         { id:'create_empty', name: 'Create empty inventory', icon:<PlusIcon className={iconStyling} /> },
        'create_inventory':     { id:'create_inventory', name: 'Create new inventory', icon:<PlusIcon className={iconStyling} /> }
    };

    return (
        <Menu id={'directoryOptions'} menu={menu}>
            <div className='flex flex-col w-60 h-80'>
            {
                type==='inventories'? <></>
                : type==='items'? <></>
                : type==='machines'? <></>
                : type==='workflows'? <></>
                : type==='nodegroups'? <></>
                : <></>
            }
            </div>
        </Menu>
    )
});

export default DirectoryOptionsMenu;