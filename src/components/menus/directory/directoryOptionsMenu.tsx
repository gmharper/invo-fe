import { memo } from "react";

import { Menu } from "@/components/style";

// STATE
import { useMenusStore } from "@/state";

const DirectoryOptionsMenu = memo(function DirectoryOptionsMenu({ menu }:{ menu:any }) {
    const type:string|null|undefined = useMenusStore(s => {
        const menu = s.menus.get('directoryViews');

        if (!menu) return;
    
        return menu.type;
    });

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