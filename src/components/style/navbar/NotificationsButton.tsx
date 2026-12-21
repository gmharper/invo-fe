import { memo } from "react";

import { BellIcon } from "@heroicons/react/24/outline";

import { useMenusStore } from "@/state";
const { toggleMenu } = useMenusStore.getState();

import { buttonStyling } from ".";

const NavbarNotificationsButton = memo(function NavbarNotificationsButton() {
    return (
        <div className={buttonStyling}
            onClick={(e:any) => {
                toggleMenu('notifications', { open:true, el:e.currentTarget });
            }}
        >
            <BellIcon className='text icon flex h-full w-full' />
        </div>
    )
});

export default NavbarNotificationsButton;