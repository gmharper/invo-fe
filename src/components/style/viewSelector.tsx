import { EyeIcon } from "@heroicons/react/24/outline";
import { ArrowDropDown } from "@mui/icons-material";
import { memo } from "react";

const ViewSelector = memo(function ViewSelector({ text='', fn=()=>{} }:{ text?:string, fn?:(e:any) => void}) {
    return (
        <div className='menu_button flex flex-row w-40 h-full ring-1 rounded-md px-2 cursor-pointer'
            onClick={(e:any) => {
                fn(e);
            }}
        >
            <EyeIcon className='flex h-full items-center' />

            <p className='text flex text-sm w-full h-full px-2 items-center '>{ text }</p>

            <div className='flex-1' />

            <ArrowDropDown />
        </div>
    )
});

export default ViewSelector;