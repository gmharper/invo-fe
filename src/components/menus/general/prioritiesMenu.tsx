import { memo } from "react";

// COMPONENTS
import { Menu, MenuEntry } from "@/components/style";

import { priorityTypes } from "@/types/priorityTypes";

const PrioritiesMenu = memo(function PrioritiesMenu({ menu }:{ menu:any }) {
    return (
        <Menu id={'priorities'} menu={menu}>
            <div className='flex flex-col w-40'>
            {
                priorityTypes.map((priority:any) => 
                    <MenuEntry id={'priorities'}
                        icon={<div style={{
                            backgroundColor: priority.color ?? "transparent"
                        }}/>} 
                        text={priority.name ?? ""} 
                    />
                )
            }
            </div>
        </Menu>
    )
});

export default PrioritiesMenu;