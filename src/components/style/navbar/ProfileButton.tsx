import { memo, useContext } from "react";

import { AppContext } from "@/App";

import { UserIcon } from "@heroicons/react/24/outline";

import { useMenusStore, useUserStore } from "@/state";
const { toggleMenu } = useMenusStore.getState();

import { buttonStyling } from ".";

const NavbarProfileButton = memo(function NavbarProfileButton({ type }:{ type:string }) {
    const { isLoggedIn } = useContext(AppContext);

    const username = useUserStore(s => s.username);

    return (
        <div className={buttonStyling +'flex-row w-32 ring-1 items-center space-x-1 px-2'}
            onClick={(e:any) => {
                if (type==="home") toggleMenu('signIn', { el:e.currentTarget });
                else toggleMenu('options', { el:e.currentTarget });
            }}
        >
            <div className='w-5 h-5'>
                <UserIcon className='icon flex w-full h-full' />
            </div>

            
            <p className='flex w-full text text-sm select-none text-right justify-center truncate'>{ isLoggedIn ? username ?? "" : "guest" }</p>
        </div>
    )
});

export default NavbarProfileButton;