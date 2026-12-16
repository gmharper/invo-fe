import { memo } from "react";

import { Menu, MenuBasic } from "@/components/style";

import { useUIStore, useMenusStore } from "@/state";
const { setProperty } = useUIStore.getState();

const OpenInventoryMenu = memo(function OpenInventoryMenu({ menu }:{ menu:any }) {
    const openInventoryMenu = useMenusStore(s => s.menus.get('openInventory'));
    
    if (!openInventoryMenu || !openInventoryMenu.props) return <></>;

    const props = openInventoryMenu.props;

    const entries = {
        'close':        { name:'Close', 
            onClick:(props:any) => {

            } 
        },
        'close_others': { name:'Close others', 
            onClick:(props:any) => {} 
        },
        'close_to_right':   { name:'Close to the right', 
            onClick:(props:any) => {} 
        },
        'close_all':    { name:'Close all',
            onClick:(props:any) => {}
        },

        'div1':         { name:'Divider' },
        'pin':          { name:'Pin',
            onClick:(props:any) => {}
        }
    };

    return (
        <Menu id={'openInventory'} menu={menu}>
            <MenuBasic entries={entries} />
        </Menu>
    )
});