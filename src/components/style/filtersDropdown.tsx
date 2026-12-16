import { ArrowDropDown } from "@mui/icons-material";
import { memo } from "react";

const FiltersDropdown = memo(function FiltersDropdown({ fn=()=>{} }:{ fn?:(e:any) => void }) {
    return (
        <div className='menu_button panel2 flex flex-row w-32 h-full rounded-md ring-1 items-center px-2 cursor-pointer'
            onClick={(e:any) => fn(e)}
        >
            <p className='text flex w-full h-full text-sm items-center truncate select-none'>Filters</p>
            <ArrowDropDown />
        </div>
    )
});

export default FiltersDropdown;