import { memo } from "react";

import { Squares2X2Icon } from "@heroicons/react/24/outline";

// STATE
// import { useMenusStore } from "@/state";

const HomeButton = memo(function HomeButton() {
    return (
        <div className='menu_button flex flex-row max-h-6 h-6 rounded-sm px-2 items-center cursor-pointer'
            onClick={(e:any) => { 
                e.stopPropagation();
            }}
        >
            <Squares2X2Icon className='flex w-4 h-4' />
            <p className='text font-bold text-xl items-center select-none'>invo</p>
        </div>
    )
});

export default HomeButton;