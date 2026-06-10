import { memo } from "react";

import { Z } from "@/tools";

import { MiniInventory } from '../../misc/'

const InventoryPopover = memo(function InventoryPopover({ menu }:{
    menu:any
}):React.JSX.Element {
    return (
        <div className='absolute bg-blue-500 w-64 h-64'
            style={{
                visibility: 'hidden',
                zIndex: Z['menus'],
                ...menu.floatingStyles
            }}
            {...menu.getFloatingProps()}
            ref={menu.refs.setFloating}
        >
        </div>
    )
});

export default InventoryPopover