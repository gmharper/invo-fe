import { AppContext } from "@/App";
import { useContext } from "react";

const StatusIndicator = function StatusIndicator() {
    const { status } = useContext(AppContext);

    return (
        <>
        { status &&
            <div className='panel2 flex flex-row max-h-7 h-7 ring-1 rounded-md p-1'>
                <p className='text flex w-full h-full text-sm select-none truncate px-2'>{ status?.msg ?? "" }</p>
            </div> 
        }
        </>
    )
};

export default StatusIndicator;