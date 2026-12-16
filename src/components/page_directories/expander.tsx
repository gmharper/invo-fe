import { ArrowDropDown, ArrowRight } from "@mui/icons-material";

function Expander({ expanded, onExpand }:{ expanded:boolean, onExpand:VoidFunction }) {
    return (
        <div className='flex min-w-7 w-7 h-full p-1 justify-center items-center'
            onClick={(e:any) => { 
                e.stopPropagation();
                onExpand();
            }}
        >
            { expanded? <ArrowDropDown /> : <ArrowRight /> }
        </div>
    )
};

export default Expander;