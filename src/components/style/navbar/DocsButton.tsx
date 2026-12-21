import { BookOpenIcon } from "@heroicons/react/24/outline";
import { memo } from "react";
import { buttonStyling } from ".";
import { useNavigate } from "react-router";

const NavbarDocsButton = memo(function NavbarDocsButton({ type="wide" }:{ type?:string }) {
    const navigate = useNavigate();

    return (
        <div className={buttonStyling +'ring-1 rounded-full items-center px-2 space-x-2'}
            onClick={() => { navigate("/documentation") }}
        >
            <BookOpenIcon className='icon flex w-4 h-4' />
            { type==="wide" && <p className='text text-sm font-bold select-none'>Docs</p> }
        </div>
    )
});

export default NavbarDocsButton;