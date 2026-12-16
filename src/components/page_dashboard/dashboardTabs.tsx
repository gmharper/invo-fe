import { memo, useRef, useState } from "react";

import { useUIStore, useUserStore, type Dashboard, type DashboardPanel } from "@/state";
import { PlusIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { CircularProgress } from "@mui/material";
import type { DashboardTab } from "@/schema/user/userSchema";

const { setProperty } = useUIStore.getState();
const { addDashboardTab, deleteDashboardTab, setDashboardTab } = useUserStore.getState();

const DashboardTabs = memo(function DashboardTabs({ tabs, selected }:{
    tabs:Array<DashboardTab>,
    selected:number|null
}) {
    const hydrated = useUserStore(s => s.hydrated);

    function DashboardTab({ idx, value }:{ idx:number, value:any }):React.JSX.Element {
        const [editing, setEditing] = useState<boolean>(false);
        const inputRef = useRef<HTMLElement>(null);

        const [name, setName] = useState<string>(value.name ?? idx);

        return (
            <div className={' flex flex-row w-32 h-full rounded-sm px-1 ring-1 items-center cursor-pointer ' +(selected===idx? 'selected ' : 'panel2 ')}
                onClick={() => {
                    setProperty('selectedDashboardTab', idx);
                }}
            >
                <input className={'flex w-full h-full items-center text-sm font-bold truncate ' +(selected===idx? 'black' : 'white')}
                    style={{
                        cursor: editing? 'text' : 'pointer'
                    }}
                    ref={inputRef}
                    value={name}
                    onDoubleClick={(e:any) => { 
                        e.preventDefault();
                        e.stopPropagation();
                        setEditing(true);
                        requestAnimationFrame(() => {
                            if (inputRef.current) inputRef.current?.focus();
                        })
                    }}
                    onBlur={() => { 
                        setEditing(false);
                        setDashboardTab(idx, { name });
                    }}
                    readOnly={!editing}
                    onChange={(e:any) => {
                        setName(e.target.value);
                    }}
                />

                <div className='flex w-4 h-4 items-center rounded-full hover:ring-1'
                    onClick={() => {
                        if (!tabs) return;
                        if (idx < 0 || idx > tabs.length) return;

                        deleteDashboardTab(idx);
                    }}
                >
                    <XMarkIcon className='flex w-full h-full' />
                </div>
            </div>
        )
    };

    return (
        <div className='flex flex-row w-full h-13 space-x-2 px-8 py-3 border-b-1 border-zinc-800'>
            {
                !hydrated? <div className='flex w-7 h-7 items-center justify-center'><CircularProgress /></div>
                : !tabs? <></>
                : 
                <>
                {
                    tabs.map((value:any, idx:number) => 
                        <DashboardTab idx={idx} value={value} />
                    )   
                }
                    <div className='panel2 flex w-7 h-7 items-center ring-1 rounded-md p-1 cursor-pointer'
                        onClick={() => {
                            if (!tabs) return;

                            if (tabs.length===16) return;

                            const newTab = {
                                id: `tab${tabs.length +1}`,
                                name: `Tab ${tabs.length +1}`,
                                panels: new Set()
                            };

                            addDashboardTab(tabs.length, newTab);

                            setProperty('selectedDashboardTab', tabs.length);
                        }}
                    >
                        <PlusIcon className='flex w-full h-full items-center justify-center select-none' />
                    </div>
                </>
            }
        </div>
    )
});

export default DashboardTabs;