import { memo } from "react";

import { AdjustmentsHorizontalIcon } from "@heroicons/react/24/outline";

// STATE
import { useMenusStore } from "@/state";
const { toggleMenu } = useMenusStore.getState();

import { buttonStyling } from ".";

const NavbarSettingsButton = memo(function NavbarSettingsButton() {
    return (
        <div className={buttonStyling}
            onClick={(e:any) => {
                toggleMenu('navbarSettings', { el:e.currentTarget });
            }}
            data-tooltip-id={'top_navbar_tooltip'}
            data-tooltip-content={'Configure settings'}
        >
            <AdjustmentsHorizontalIcon className='icon flex w-full h-full' />
        </div>
    )
});

export default NavbarSettingsButton;