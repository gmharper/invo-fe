import { memo, useContext } from "react";

import { AppContext } from "@/App";

import { FilebarInsights } from "../filebar/index";
import { InsightsOptionsBar, InsightsPanel } from "./";
import { Group, Panel } from "react-resizable-panels";
import { PlusIcon } from "@heroicons/react/24/outline";

// STATE
import { useInsightsStore, useUIStore, type StoredInsight } from "@/state";
import { generateId } from "@/schema/generateId";
const { setProperty } = useUIStore.getState();
const { createEmptyInsight } = useInsightsStore.getState();

const PageInsightsMain = memo(function() {
    const { loggedInUsername } = useContext(AppContext);

    const selected:string|null|undefined = useUIStore(s => s.pageInsightsProps?.selectedInsight);

    const insight:StoredInsight|null = useInsightsStore(s => {
        if (!selected || !s.insights.has(selected)) return null;

        const insight = s.insights.get(selected);
        if (!insight) return null

        return insight;
    });

    const props = useUIStore(s => s.pageInsightsProps);
    const view:number = props?.view ?? 0;

    return (
        <div className='relative flex w-full h-full ring-1 rounded-sm overflow-hidden mr-2'>
            <Group>
                <Panel defaultSize={'10%'} minSize={'10%'}>
                    <FilebarInsights />
                </Panel>

            {
                selected ?
                <Panel>
                    <div className='panel flex flex-col w-full h-210 p-2 space-y-2'>
                        <InsightsOptionsBar props={props} />

                        <div className='flex flex-row w-full h-full'>
                        {
                            (selected && insight && insight.panels) &&
                            ((view===0) ?
                            <div className='flex w-full h-full'>
                                <InsightsPanel _id={selected} idx={0} panel={insight?.panels[0] ?? null} />
                            </div>

                            : (view===1) ?
                            <div className='grid grid-cols-2 gap-3 w-full h-full'>
                                <InsightsPanel _id={selected} idx={0} panel={insight?.panels[0] ?? null} />
                                <InsightsPanel _id={selected} idx={1} panel={insight?.panels[1] ?? null} />
                                <InsightsPanel _id={selected} idx={2} panel={insight?.panels[2] ?? null} />
                                <InsightsPanel _id={selected} idx={3} panel={insight?.panels[3] ?? null} />
                            </div>
                            : <></>)
                        }
                        </div>
                    </div>
                </Panel>
                :
                <Panel>
                    <div className='flex flex-col w-full h-full space-y-4 items-center justify-center'>
                        <p className='text text-lg font-bold'>Create or select an insight to get started.</p>

                        <div className='flex flex-row w-64 h-10 ring-1 rounded-md space-x-2 items-center justify-center cursor-pointer hover:bg-zinc-900'
                            onClick={() => {
                                const newInsight = {
                                    _id: generateId(),
                                    history: generateId(),
                                    author: loggedInUsername ?? "guest"
                                };

                                createEmptyInsight({ ...newInsight })
                                setProperty('pageInsightsProps', { selectedInsight:newInsight._id });
                            }}
                        >
                            <p className='flex text-sm select-none'>Create empty insight</p>
                            <PlusIcon className='w-6 h-6' />
                        </div>
                    </div>
                </Panel>
            }

            </Group>
        </div>
    )
});

export default PageInsightsMain;