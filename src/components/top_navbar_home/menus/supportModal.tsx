import { memo } from "react";

import Menu from "@/components/style/menu/Menu";

const SupportModal = memo(function SupportModal({ menu }:{ menu:any }) {
    return (
        <Menu id={'support'} menu={menu}>
            <div className='flex flex-col w-150 h-100'>

            </div>
        </Menu>
    )
});

export default SupportModal;