import { memo } from "react";

import { months } from "@/assets/data/dates";
import { useUIStore } from "@/state";
const { setProperty } = useUIStore.getState();

const FilebarScheduler = memo(function FilebarScheduler({}:{}) {
    const selectedDate = useUIStore(s => s.pageSchedulerProps?.selectedDate);

    const year = selectedDate?.getFullYear();
    const month = selectedDate?.getMonth();

    return (
        <div className='bar flex flex-col h-full p-1 space-y-1 border-r-1 border-zinc-900'>
        {
            Object.entries(months).map(([_key, value]:[key:string, value:any], idx:number) => {
                return (
                    <div className={'flex flex-row w-full max-h-6 h-6 rounded-sm hovered cursor-pointer ' +(idx===month && 'selected')}
                        onClick={() => { 
                            const newDate = new Date(year ?? 2026, idx, 1);

                            setProperty('pageSchedulerProps', { selectedDate: newDate }); 
                        }}
                    >
                        <p className='flex w-full h-full items-center text-sm truncate select-none px-1'>{ value.name }</p>
                    </div>
                )
            })
        }
        </div>
    )
});

export default FilebarScheduler;