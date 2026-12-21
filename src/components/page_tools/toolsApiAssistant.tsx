import { memo } from "react";

import { useLocation } from "react-router";

// COMPONENTS
import { BookmarkIcon } from "@heroicons/react/24/outline";
import { CircularProgress } from "@mui/material";
import { ArrowDropDown, Refresh } from "@mui/icons-material";
import { Tooltip } from "react-tooltip";
import { FloatingPortal } from "@floating-ui/react";

import { useMenusStore, useUIStore, useUserStore } from "@/state";
const { toggleMenu } = useMenusStore.getState();
const { setProperty } = useUserStore.getState();

const buttonStyling = 'panel2 hovered flex w-7 h-7 ring-1 rounded-sm items-center justify-center cursor-pointer';

const ToolsApiAssistant = memo(function ToolsApiAssistant() {
    const hydrated = useUserStore(s => s.hydrated);

    const location = useLocation();

    const savedUrls = useUserStore(s => s.savedUrls);
    const selected = useUIStore(s => s.pageToolsProps?.api_assistant?.selected);

    //const url = savedUrls?.get(selected);

    const url = selected? savedUrls?.get(selected) : null;

    return (
        <div className='flex flex-col w-full h-full space-y-2 p-4'>
            { /* URL */ }
            <div className='flex flex-row h-7 space-x-2'>
                <p className='text flex h-full text-sm items-center select-none'>Url path:</p>
                <input className='input flex w-80 h-full text-sm ring-1 rounded-sm px-2'
                    type={'url'}
                    placeholder={"enter a url..."}
                    value={url?.url ?? ""}
                    onChange={(e:any) => { }}
                />

                <div className={buttonStyling}
                    data-tooltip-id={'api_assistant_tooltip'} data-tooltip-content={"Bookmark url"}
                    onClick={() => {}}
                >
                    <BookmarkIcon className='icon p-1'/>
                </div>

                <div className={buttonStyling}
                    onClick={() => { }}
                    data-tooltip-id={'api_assistant_tooltip'} data-tooltip-content={"Get response from url"}
                >
                    <Refresh className='icon'/>
                </div>
            </div>

            { 
                !hydrated? <div className='flex w-full h-full items-center justify-center'><CircularProgress /></div>
                : <></>
                // : data && <JsonEntries input={data} readOnly styling={'h-200'}/> 
            }

            <FloatingPortal>
                <Tooltip id='api_assistant_tooltip' place='bottom'/>    
            </FloatingPortal>
        </div>

    )
});

export default ToolsApiAssistant;