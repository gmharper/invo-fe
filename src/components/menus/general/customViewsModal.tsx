import { memo } from "react";

import { Menu } from "@/components/style";

const CustomViewsModal = memo(function CustomViewsModal({ menu }:{ menu:any }) {
    return (
        <Menu id={'customViews'} menu={menu}>
            <div className='flex flex-col w-200 h-100'>

            </div>
        </Menu>
    )
});

export default CustomViewsModal;