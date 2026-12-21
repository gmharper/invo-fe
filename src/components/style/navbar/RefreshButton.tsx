import { memo } from "react";

import { Refresh } from "@mui/icons-material";

import { resetAll } from "@/state";

const NavbarRefreshButton = memo(function NavbarRefreshButton() {
    return (
        <div className='flex w-6 h-6 bg-zinc-900 rounded-sm ring-1 ring-zinc-400 cursor-pointer items-center justify-center'
            onClick={() => {
                resetAll()
            }}
            data-tooltip-id={'top_navbar_tooltip'}
            data-tooltip-content={"Refresh stores (for debugging purposes)"}
        >
            <Refresh className='flex w-full min-h-full text-white items-center' />
        </div>

    )
});

export default NavbarRefreshButton;