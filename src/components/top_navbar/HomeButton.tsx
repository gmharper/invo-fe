import { ArrowDropDown } from "@mui/icons-material";
import { memo } from "react";

// STATE
import { useMenusStore } from "@/state";
const { toggleMenu } = useMenusStore.getState();

const HomeButton = memo(function HomeButton() {
    return (
        <div className='menu_button flex max-h-6 h-6 rounded-sm px-2 items-center cursor-pointer'
            onClick={(e:any) => { 
                e.stopPropagation();
            }}
        >
            <p className='text font-bold text-xl items-center select-none'>invo</p>
        </div>
    )
});

export default HomeButton;