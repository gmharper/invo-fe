import { memo } from "react";

// COMPONENTS
import { ArrowDropDown, ArrowLeft, ArrowRight } from "@mui/icons-material";
import { Bars4Icon, Squares2X2Icon, ViewfinderCircleIcon } from "@heroicons/react/24/outline";

// STATE
import { useUIStore, useMenusStore } from "@/state";
const { setProperty } = useUIStore.getState();
const { toggleMenu } = useMenusStore.getState();

const buttonStyling = 'flex h-full p-1 ring-1 items-center cursor-pointer ';
const iconStyling = 'flex w-full h-full items-center justify-center select-none';

const SchedulerOptionsBar = memo(function SchedulerOptionsBar({ today, props }:{ today:Date, props:any }) {
    const currentDate:Date = props.selectedDate;
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth();
    
    const setDate = (increment:number) => {
        if (!props) return;
        let newYear:number = currentYear;
        let newMonth:number = currentMonth;

        switch (increment) {
            case 1:
                if (currentMonth +1 > 12) {
                    newYear = newYear +1;
                    newMonth = 0;
                } else newMonth = newMonth +1;
                break;
            case -1:
                if (currentMonth -1 < 1) {
                    newYear = newYear -1;
                    newMonth = 11;
                } else newMonth = newMonth -1;
                break;
            };

        const newDate = new Date(newYear, newMonth, 1);
        const lastDay = new Date(newYear, newMonth, 0).getDate();
        let selected:Date = props.selectedDay;

        if (selected.getDate() > lastDay) selected = new Date(newYear, newMonth, lastDay)
        else selected = new Date(newYear, newMonth, selected.getDate());

        setProperty('pageSchedulerProps', { selectedDate:newDate, selectedDay:selected });
    };

    return (
        <div className='flex flex-row w-full h-7 space-x-2'>
            <div className='flex flex-row'>
                <div className={buttonStyling +'w-40 rounded-l-sm'}
                    onClick={(e:any) => { toggleMenu('months', { el:e.currentTarget }); }}
                >
                    <p className='text flex w-32 h-full text-sm px-1'>{ currentDate.toLocaleString("en-US", { month: "long", year: "numeric" }) }</p>
                    <ArrowDropDown />
                </div>

                <div className={buttonStyling +'w-8'}
                    onClick={() => { setDate(-1); }}
                >
                    <ArrowLeft />
                </div>

                <div className={buttonStyling +'w-8 rounded-r-sm '}
                    onClick={() => { setDate(1); }}
                >
                    <ArrowRight />
                </div>
            </div>

            <div className={buttonStyling +'w-7 rounded-sm'}
                onClick={() => { 
                    if (!today) return;

                    setProperty('pageSchedulerProps', { selectedDate: new Date(today.getFullYear(), today.getMonth(), 1), selectedDay: new Date(today.getFullYear(), today.getMonth(), today.getDate()) })
                }}
                data-tooltip-id={'page_scheduler_tooltip'} data-tooltip-content={"Go to current day"}
            >
                <ViewfinderCircleIcon />
            </div>

            <div className='flex-1' />

            <div className='panel2 flex flex-row'>
                <div className={buttonStyling +'w-8 rounded-l-sm ' +(props.displayType==='grid'? 'selected' : 'panel2 hovered')}
                    onClick={() => { setProperty('pageSchedulerProps', { displayType:'grid' }); }}
                >
                    <Squares2X2Icon className={iconStyling} />
                </div>

                <div className={buttonStyling +'w-8 rounded-r-sm ' +(props.displayType==='row'? 'selected' : 'panel2 hovered')}
                    onClick={() => { setProperty('pageSchedulerProps', { displayType:'row' }); }}
                >
                    <Bars4Icon className={iconStyling} />
                </div>
            </div>

        </div>
    )
});

export default SchedulerOptionsBar;