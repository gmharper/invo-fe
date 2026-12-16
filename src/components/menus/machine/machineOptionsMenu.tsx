import { memo } from "react";

import { Menu, MenuBasic } from "@/components/style";
import { PlusIcon, XMarkIcon } from "@heroicons/react/24/outline";

const iconStyling = 'icon flex max-w-4 w-4 h-full text-xs items-center justify-center select-none'

const MachineOptionsMenu = memo(function MachineOptionsMenu({ menu }:{ menu:any }) {
    const entries = {
        'add_machine':      { id:'add_machine', name:'Add machine', icon:<PlusIcon className={iconStyling} /> },

        'div1':             { name:'Divider'},
        'delete_machine':   { id:'delete_machine', name:'Delete machine', icon:<XMarkIcon className={iconStyling} /> }
    };

    return (
        <Menu id={'machineOptions'} menu={menu} >
            <MenuBasic entries={entries} />
        </Menu>
    )
});

export default MachineOptionsMenu;