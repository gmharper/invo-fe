import { memo } from "react";

import { useNavigate } from "react-router";

// COMPONENTS
import { navbarButton, navbarStyling } from ".";
import { CalendarDaysIcon } from "@heroicons/react/24/outline";

// STATE
import { useMenusStore, useUIStore } from "@/state";
const { openMenu, closeMenu } = useMenusStore.getState();
const { setProperty } = useUIStore.getState();

const CalendarButton = memo(function CalendarButton() {
    const navigate = useNavigate();

    return (
        <div className={navbarButton}
            onPointerEnter={(e:any) => {
                openMenu('calendar', { open:true, el:e.currentTarget });
            }}
            onPointerLeave={() => {
                closeMenu('calendar');
            }}
            onClick={() => {
                const today = new Date(Date.now());

                setProperty('pageSchedulerProps', { 
                    displayType:'grid', 
                    selectedDate: new Date(today.getFullYear(), today.getMonth(), 1),
                    selectedDay: new Date(today.getFullYear(), today.getMonth(), today.getDate())
                });
                navigate("/scheduler");
            }}
        >
            <CalendarDaysIcon className='icon' />
        </div>
    )
});

export default CalendarButton