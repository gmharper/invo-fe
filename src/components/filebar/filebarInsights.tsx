import { memo, useEffect } from "react";

// COMPONENTS
import { FilebarSearch, FilebarEntry, sortAndFilter } from "./index";
import { CircularProgress } from "@mui/material";

// STATE
import { useUIStore, useMenusStore, useInsightsStore } from "@/state";

const { setProperty } = useUIStore.getState();
const { toggleMenu } = useMenusStore.getState();
const { setInsight } = useInsightsStore.getState();

const FilebarInsights = memo(function FilebarInsights({}:{}) {
    const hydrated = useInsightsStore(s => s.hydrated);
    const props = useUIStore(s => s.filebarPanel?.insightsProps);

    const insights = useInsightsStore(s => s.insights);

    const selected = useUIStore(s => s.pageInsightsProps?.selectedInsight);
    const sort = props?.sort ?? null
    const direction = props?.sort_direction ?? "ascending";
    const search = props?.search ?? null;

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
                    [...filtered].map(([insightId, insight]:[key:string, insight:any]) => {
                        return <FilebarEntry
                            id={insightId}
                            name={insight.name}
                            isSelected={selected===insightId}
                            onSelect={(id) => { 
                                if (typeof(id)==='number') return;
                                setProperty('pageInsightsProps', { selectedInsight:id });
                            }}
                            onNameChange={(id, value) => { if (id) setInsight(insightId, { name:value }) }}
                            onRightClick={(e, _id) => { 
                                toggleMenu('itemOptions', { el:e.currentTarget, props:{ id:insightId } }) 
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