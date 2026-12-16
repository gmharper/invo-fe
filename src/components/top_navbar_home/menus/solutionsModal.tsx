import { memo } from "react";

import Menu from "@/components/style/menu/Menu";

const SolutionsModal = memo(function SolutionsModal({ menu }:{ menu:any }) {
    return (
        <Menu id={'solutions'} menu={menu}>
            <div className='flex flex-col w-150 h-100'>

            </div>
        </Menu>
    )
});

export default SolutionsModal;