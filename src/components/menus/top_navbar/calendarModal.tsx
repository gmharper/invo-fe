import { memo } from "react";

import { Menu } from "@/components/style";

// STATE
import { useMenusStore } from "@/state";
const { closeAll } = useMenusStore.getState();

const CalendarModal = memo(function CalendarModal({ menu }:{ menu:any }) {
    return (
        <Menu id={'calendar'} menu={menu} hoverable={true}>
            <div className='flex flex-col w-80 h-80'
                onPointerLeave={() => { closeAll() }}
            >

            </div>
        </Menu>
    )
});

export default CalendarModal;