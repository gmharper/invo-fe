import { Z } from "@/tools";
import { Bars3Icon } from "@heroicons/react/24/outline";
import { memo } from "react";

const OpenOptionsButton = memo(function OpenOptionsButtons({ styling='w-8 h-8', fn=()=>{} }:{ styling?:string, fn?:(e:any) => void }) {
    return (
        <div className={'menu_button panel2 flex p-1 rounded-md ring-1 items-center justify-center cursor-pointer hovered ' +styling}
            onClick={(e:any) => { 
                e.stopPropagation();
                fn(e);
            }}
            style={{ zIndex:Z['menu_buttons'] }}
        >
            <Bars3Icon className='icon flex w-full h-full select-none'/>
        </div>
    )
});

export default OpenOptionsButton;