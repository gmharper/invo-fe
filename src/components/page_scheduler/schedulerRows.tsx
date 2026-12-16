import { memo } from "react";

// STATE
import { useUIStore } from "@/state";
const { setProperty } = useUIStore.getState();

const SchedulerRows = memo(function SchedulerRows({ today, days, props }:{ today:Date, days:Array<any>, props:any }) {
    const isSelected = ((day:Date):boolean => {
        if (!day || !props || !props.selectedDay) return false;

        if (props.selectedDay.getTime()===day.getTime()) return true;
        return false;
    });

    const RowEntry = ({ day, idx }:{ day:any, idx:number }) => {
        return (
            <div className={'flex flex-row w-full h-7 px-2 ' +(isSelected(day.date)? 'selected' : (idx%2===0? 'list1 ' : 'list2 '))}
                onClick={() => {
                    if (!day || !day.date) return;

                    setProperty('pageSchedulerProps', { selectedDay:day.date });
                }}
            >
                <p className='text flex w-full h-full text-xs items-center truncate select-none'>{ day && day.date && day.date.toDateString() }</p>
            </div>
        )
    };

    return (
        <div className='flex w-full max-h-200 h-200 ring-1 rounded-md overflow-hidden'>
            <div className='flex flex-col w-full h-full overflow-y-scroll'>
            {
                days.map((day:any, idx:number) => {
                    return <RowEntry day={day} idx={idx} />
                })
            }
            </div>
        </div>
    )
});

export default SchedulerRows;