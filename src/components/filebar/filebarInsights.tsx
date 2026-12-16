import { memo, useEffect } from "react";

// COMPONENTS
import { FilebarSearch, FilebarSortBar, FilebarEntry, sortAndFilter } from "./index";
import { CircularProgress } from "@mui/material";

// STATE
import { ArrowDropDown, ArrowRight } from "@mui/icons-material";
import { useUIStore, useMenusStore, useInsightsStore } from "@/state";

const { setProperty } = useUIStore.getState();
const { toggleMenu } = useMenusStore.getState();
const { setInsight } = useInsightsStore.getState();

const parentEntryStyling = 'panel2 hovered flex flex-row w-full max-h-5 h-5 ring-1 rounded-sm items-center cursor-pointer px-2';
const pStyling = 'text flex w-full h-full items-center text-xs truncate select-none';

const displayTypeLookup:Record<string, string> = {
    'all':              'All',
    'byType':           'By type',
    'byPriority':       'By Priority',
    'byInventory':      'By inventory',
    'byAuthor':         'By author'
};

const FilebarInsights = memo(function FilebarInsights({}:{}) {
    const hydrated = useInsightsStore(s => s.hydrated);
    const props = useUIStore(s => s.filebarPanel?.insightsProps);

    const insights = useInsightsStore(s => s.insights);

    const selected = useUIStore(s => s.pageInsightsProps?.selectedInsight);
    const sort = props?.sort ?? null
    const direction = props?.sort_direction ?? "ascending";
    const search = props?.search ?? null;
    const displayType = props?.displayType ?? "all";

    const filtered = sortAndFilter(insights, sort, direction, search);

    useEffect(() => {
        if (hydrated) {

        };
    }, [hydrated, search, sort, direction]);

    return (
        <div className='bar flex w-full h-full border-r-1 border-zinc-900'>
        {
            !hydrated? <div className='w-full h-32 items-center justify-center'><CircularProgress /></div>
            :
            <div className='flex flex-col w-full h-full'>
                <FilebarSearch 
                    placeholder={"Search insights..."}
                    value={search}
                    onChange={(value) => {
                        const newProps = { ...props, search:value };
                        setProperty('filebarPanel', { insightsProps:newProps });
                    }}
                />

                <div className='divider flex w-full h-[1px]' />

                <div className='flex flex-col w-full h-full overflow-y-scroll p-1'>
                {
                    [...filtered].map(([key, insight]:[key:string, insight:any]) => {
                        return <FilebarEntry
                            id={key}
                            name={insight.name}
                            isSelected={selected===key}
                            onSelect={(id) => { 
                                if (typeof(id)==='number') return;
                                setProperty('pageInsightsProps', { selectedInsight:id });
                            }}
                            onNameChange={(id, value) => { if (id) setInsight(id, { name:value }) }}
                            onRightClick={(e, id) => { 
                                toggleMenu('itemOptions', { el:e.currentTarget, props:{ id } }) 
                            }}
                        />
                    })
                }
                </div>
            </div>
        }
        </div>
    )
});

export default FilebarInsights;