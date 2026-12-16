import { memo } from "react";

import { StopIcon, Squares2X2Icon } from "@heroicons/react/24/outline";

import { useMenusStore, useUIStore } from "@/state";
const { setProperty } = useUIStore.getState();
const { toggleMenu } = useMenusStore.getState();

const InsightsOptionsBar = memo(function({ props }:{ props:any }) {
    return (
        <div className='flex flex-row w-full h-7 space-x-2'>
            { /* VIEW SELECTOR */ }
            <div className='panel2 flex w-16 h-full ring-1 rounded-sm overflow-hidden'>
                <div className={'flex w-8 h-full border-r-1 border-zinc-900 items-center justify-center cursor-pointer ' +(props.view===0 ? 'selected' : '')}
                    onClick={() => {
                        setProperty('pageInsightsProps', { view:0 });
                    }}
                >
                    <StopIcon className='icon w-5 h-5' />
                </div>

                <div className={'flex w-8 h-full items-center justify-center cursor-pointer ' +(props.view===1 ? 'selected' : '')}
                    onClick={() => {
                        setProperty('pageInsightsProps', { view:1 });
                    }}
                >
                    <Squares2X2Icon className='icon w-5 h-5' />
                </div>
            </div>
        </div>
    )
});

export default InsightsOptionsBar;