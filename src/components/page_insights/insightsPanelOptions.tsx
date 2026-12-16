import { memo } from "react";

// STATE
import { useInsightsStore, useItemsStore, useMenusStore, useUIStore, type InsightPanel } from "@/state";
const { setPanel } = useInsightsStore.getState();
const { setProperty } = useUIStore.getState();
const { toggleMenu } = useMenusStore.getState();

const InsightsPanelOptions = memo(function InsightsPanelOptions({ _id, idx, panel }:{ 
    _id:string, 
    idx:number, 
    panel:InsightPanel|null 
}) {
    const itemName:String|null|undefined = useItemsStore(s => {
        if (!panel || !panel.selectedItem) return null;
        if (!s.items.has(panel.selectedItem)) return null;

        const item = s.items.get(panel?.selectedItem);
        if (!item) return null;
        return item.name;
    });

    return (
        <div className='flex flex-row min-h-7 h-7 space-x-2'>
            <div className='panel2 w-64 h-full ring-1 rounded-sm items-center px-2 cursor-pointer'
                onClick={(e:any) => {
                    toggleMenu('itemSelector', { el:e.currentTarget, 
                        props: { selected:panel?.selectedItem },
                        onClick:(id:string) => { 
                            if (!id || !_id || idx < 0) return;
                            let insight = useInsightsStore.getState().insights.get(_id);
                            insight = structuredClone(insight);
                            if (!insight || !insight.panels || idx >= insight.panels.length) return;

                            const panel = { ...insight.panels[idx] };
                            panel.selectedItem = id

                            setPanel(_id, idx, panel); 
                        } 
                    })
                }}
            >
                <p className='flex h-full text text-sm items-center select-none'>{ itemName ?? "No item selected" }</p>
            </div>

            <div className='flex-1' />

            <div className='panel2 w-64 h-full ring-1 rounded-sm items-center px-2 cursor-pointer'
                onClick={() => {

                }}
            >
                <p className='flex h-full text text-sm items-center select-none'>Graph Type</p>
            </div>
        </div>
    )
});

export default InsightsPanelOptions;