import getPathName from "@/scripts/utility/getPathName";
import { ArrowBack } from "@mui/icons-material";
import { memo } from "react";
import { useLocation, useNavigate } from "react-router";

const ToolsOptionsBar = memo(function ToolsOptionsBar() {
    const navigate = useNavigate();

    const destination = getPathName(useLocation());

    const lookup:Record<string, any> = {
        'api_assistant':    { name:'Api assistant' }
    };

    return (
        <div className='flex flex-row w-full h-7 space-x-2'>
            <div className='panel2 flex w-7 h-7 ring-1 rounded-md items-center justify-center cursor-pointer hovered'
                onClick={() => { navigate("/tools") }}
            >
                <ArrowBack />
            </div>

            <h2 className='flex h-full items-center select-none'>{ destination && destination[2] && lookup[destination[2]].name }</h2>
        </div>
    )
});

export default ToolsOptionsBar