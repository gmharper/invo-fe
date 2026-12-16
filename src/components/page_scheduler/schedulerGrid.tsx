import { memo } from "react";

import { weekdays } from "@/assets/data/dates";

// STATE
import { useUIStore } from "@/state";
const { setProperty } = useUIStore.getState();

const entryStyling = 'hovered flex flex-col min-w-32 w-32 min-h-32 h-32 p-2 ';
const pStyling = 'flex h-full text-sm truncate select-none '

const SchedulerGrid = memo(function SchedulerGrid({ today, days, props }:{ today:Date, days:Array<any>, props:any }) {
    const isToday = (date:Date):boolean =>{
        return (
            date.getFullYear() === today.getFullYear() &&
            date.getMonth() === today.getMonth() &&
            date.getDate() === today.getDate()
        );
    };

    const isSelected = (day:Date):boolean => {
        if (!day || !props || !props.selectedDay) return false;

        if (props.selectedDay.getTime()===day.getTime()) return true;
        return false;
    };

    const year:number = props.selectedDate.getFullYear();
    const month:number = props.selectedDate.getMonth();

    const BlankDayEntry = ({ name, weekday }:{ name:string, weekday:number }) => {
        return (
            <div className={'flex flex-col min-w-32 w-32 min-h-32 h-32 rounded-sm p-2'} >
                <div className='flex flex-row w-full h-6'>
                    <p className={pStyling +'gray'}>{ name }</p>
                    <div className='flex-1' />
                    <p className={pStyling +'gray'}>{ weekday }</p>
                </div>
            </div>
        )
    };

    const DayEntry = ({ day, idx }:{ day:any, idx:number }) => {
        return (
            <div className={entryStyling +(isToday(day.date)? isSelected(day.date)? 'selected selected_outline ring-2 ' : 'selected ' : +isSelected(day.date)? 'selected_outline ring-2 ' : 'panel2 ring-1 ')}
                onClick={() => { setProperty('pageSchedulerProps', { selectedDay:day.date }); }}
            >
                <div className='flex flex-row w-full h-6'>
                    <p className='text flex w-full h-full text-sm'>{ day.date.toLocaleString("en-US", { weekday: "long" }) }</p>
                    <div className='flex-1' />
                    <p className='text flex h-full text-sm'>{ idx +1 }</p>
                </div>
            </div>
        )
    };

    return (
        <div className='flex w-full h-full items-start justify-center'>
            <div className='grid grid-cols-7 gap-3'>
            {
                days.map((day:any, idx:number) => {
                    if (!day || !day.hasOwnProperty('date') || !day.date) return <></>;

                    const weekday = day.date.getDay();

                    return (
                        <>
                        {
                            idx===0 && Array.from({ length:weekday===0? 6 : weekday -1 }).map((value:any, idx:number) => {
                                const previousMonth = new Date(year, month, 0);
                                const previousDay = previousMonth.getDay() -(weekday -1) +idx +1;
                                const previousWeekday = previousMonth.getDate() -(weekday -1) +idx +1;

                                const day = new Date(year, month, previousDay);

                                return <BlankDayEntry name={weekdays[idx].name} weekday={previousWeekday} />;
                            })
                        }
                            <DayEntry day={day} idx={idx}/>
                        {
                            (idx===days.length-1) && (weekday!==0) && Array.from({ length:7-weekday }).map((value:any, idx:number) => {
                                return <BlankDayEntry name={weekdays[weekday +idx].name} weekday={idx +1}/>;
                            })
                        }
                        </>
                    )
                })
            }
            </div>
        </div>
    )
});

export default SchedulerGrid;