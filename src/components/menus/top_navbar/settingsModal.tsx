import { memo } from "react";

import { Menu } from "@/components/style/";

const SettingsModal = memo(function SettingsModal({ menu }:{ menu:any }) {
    return (
        <Menu id={'navbarSettings'} menu={menu} styling={'rounded-2xl ring-2 overflow-hidden'}>
            <div className='flex flex-col w-100 h-100'>

            </div>
        </Menu>
    )
});

export default SettingsModal