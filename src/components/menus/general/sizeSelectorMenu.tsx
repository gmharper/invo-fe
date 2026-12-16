import { memo } from "react";

import { Menu } from "@/components/style";

const SizeSelectorMenu = memo(function SizeSelectorMenu({ menu }:{ menu:any }) {
    return (
        <Menu id={"sizeSelector"} menu={menu}>
            <div className='flex flex-col w-40 h-60'>

            </div>
        </Menu>
    )
});

export default SizeSelectorMenu;