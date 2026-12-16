import { memo } from "react";

const SchedulerDayPanel = memo(function SchedulerDayPanel({ props }:{ props:any }) {
    const day:Date = props?.selectedDay;

    return (
        <div className='bar flex flex-col h-full border-l-[1px] border-zinc-700 p-4'>
            <div className='flex flex-row w-full h-6'>
                <p>{ day && day.toDateString() }</p>
            </div>
        </div>
    )
});

export default SchedulerDayPanel;