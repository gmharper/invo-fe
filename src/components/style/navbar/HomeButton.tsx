import { memo, useContext } from "react";

import { useNavigate } from "react-router";

import { AppContext } from "@/App";
import { Squares2X2Icon } from "@heroicons/react/24/outline";

const NavbarHomeButton = memo(function NavbarHomeButton() {
    const { isLoggedIn } = useContext(AppContext);

    const navigate = useNavigate();

    return (
        <div className='flex flex-row h-8 rounded-full items-center justify-center cursor-pointer space-x-1'
            onClick={() => {
                if (isLoggedIn) navigate("/dashboard")
                else navigate("/");
            }}
        >
            <Squares2X2Icon className='icon flex w-5 h-5' />
            <p className='text text-xl font-bold select-none'>Invo</p>
        </div>
    )
});

export default NavbarHomeButton;