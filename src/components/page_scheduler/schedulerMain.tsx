import { memo, useMemo } from "react";

// COMPONENTS
import { Group, Panel, Separator } from "react-resizable-panels";
import { FilebarScheduler } from "../filebar/index";
import { SchedulerOptionsBar, SchedulerGrid, SchedulerRows, SchedulerDayPanel } from ".";
import { FloatingPortal } from "@floating-ui/react";

// STATE
import { useUIStore } from "@/state";
import { Tooltip } from "react-tooltip";

const PageSchedulerMain = memo(function PageSchedulerMain() {
    const today:Date = new Date(Date.now());

    const props = useUIStore(s => s.pageSchedulerProps);

    const currentDate:Date|undefined = props?.selectedDate;

    const { days, monthName, year } = useMemo(() => {
        if (!currentDate) return { days:[], monthName:"January", year:"2026" };

        const month = currentDate.getMonth();
        const year = currentDate.getFullYear();

        // First day of the month
        const first = new Date(year, month, 1);
        const startDay = first.getDay(); // 0–6

        // Number of days in month
        const last = new Date(year, month + 1, 0);
        const numDays = last.getDate();

        // Build calendar grid
        const days: Array<{ date: Date|null; isToday: boolean }> = [];

        // for (let i = 0; i < startDay; i++) {
        //     days.push({ date: null, isToday: false }); // empty cells
        // }

        for (let d = 1; d <= numDays; d++) {
            const date = new Date(year, month, d);
            const isToday =
                date.getDate() === today.getDate() &&
                date.getMonth() === today.getMonth() &&
                date.getFullYear() === today.getFullYear();

            days.push({ date, isToday });
        };

        return {
            days,
            monthName: first.toLocaleString("default", { month: "long" }),
            year,
        };
  }, [currentDate]);

    return (
        <div className='relative flex w-full h-full ring-1 rounded-sm overflow-hidden'>
            <Group>
                <Panel minSize={'10%'} defaultSize={'10%'}>
                    <FilebarScheduler />
                </Panel>

                <Panel minSize='1100px' defaultSize='1100px'>
                    <div className='panel flex flex-col w-full h-full px-8 py-3 space-y-2'>
                        <SchedulerOptionsBar today={today} props={props} />

                        <div className='flex p-2'>
                        {
                            props?.displayType==='grid'? <SchedulerGrid today={today} days={days} props={props} />
                            : props?.displayType==='row'? <SchedulerRows today={today} days={days} props={props} />
                            : <></>
                        }
                        </div>
                    </div>
                </Panel>

                <Separator />

                <Panel collapsible minSize='300px' maxSize='35%'>
                    <SchedulerDayPanel props={props} />
                </Panel>
            </Group>
            
            <FloatingPortal>
                <Tooltip id={'page_scheduler_tooltip'} place='bottom' />
            </FloatingPortal>
        </div>
    )
});

export default PageSchedulerMain;