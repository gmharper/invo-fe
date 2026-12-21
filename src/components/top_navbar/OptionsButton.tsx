import { memo, useContext } from "react";

// STATE
import { useMenusStore, useUserStore } from "@/state";
const { toggleMenu } = useMenusStore.getState();

// COMPONENTS
import { navbarButton } from ".";
import { UserCircleIcon } from "@heroicons/react/24/outline";

import { AppContext } from "@/App";

const OptionsButton = memo(function OptionsButton() {
    const { isLoggedIn } = useContext(AppContext);

    const hydrated = useUserStore(s => s.hydrated);
    const username:string|undefined = useUserStore(s => s.username);
    const user = useUserStore.getState();

    return (
        <div className='panel2 menu_button flex flex-row h-7 rounded-md ring-1 items-center px-2 cursor-pointer'
            onClick={(e:any) => {
                toggleMenu('options', { el:e.currentTarget });
            }}
            onDoubleClick={(e:any) => { e.preventDefault(); }}
            onContextMenu={(e:any) => { e.preventDefault(); }}
        >
            <div className={navbarButton}>
                <UserCircleIcon className='icon flex w-full h-full' />
            </div>

            <p className='select-none'>{ isLoggedIn ? username ?? "" : "guest" }</p>
        </div>
    )
});

export default OptionsButton;