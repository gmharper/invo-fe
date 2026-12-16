import { memo } from "react";

import { Menu, MenuEntry } from "@/components/style";

import { months } from "@/assets/data/dates";

const MonthSelectorMenu = memo(function MonthsSelectorMenu({ menu }:{ menu:any }) {
    return (
        <Menu id={'months'} menu={menu}>
            <div className='flex flex-col w-40'>
            {
                months.map((month:any) =>
                    <MenuEntry 
                        id={null}
                        text={month.name} 
                    />
                )
            }
            </div>
        </Menu>
    )
});

export default MonthSelectorMenu;