import { memo } from "react";

import { Menu, MenuEntry } from "@/components/style";

import { progressTypes } from "@/types/progressTypes";

const ProgressesMenu = memo(function ProgressesMenu({ menu }:{ menu:any }) {
    return (
        <Menu id={'progresses'} menu={menu}>
            <div className='flex flex-col w-40'>
            {
                progressTypes.map((progress:any) =>
                    <MenuEntry id={'progresses'} text={progress.name ?? ""} />
                )
            }
            </div>
        </Menu>
    )
});

export default ProgressesMenu;