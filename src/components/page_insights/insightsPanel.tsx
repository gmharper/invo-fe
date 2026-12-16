import { memo } from "react";

// COMPONENTS
import InsightsPanelOptions from "./insightsPanelOptions";
import InsightsPanelEntries from "./insightsPanelEntries";

import { useMenusStore, useUIStore, useItemsStore, type InsightPanel } from "@/state";

const InsightsPanel = memo(function InsightsPanel({ _id, idx, panel }:{ _id:string, idx:number, panel:InsightPanel|null }) {
    const itemData = useItemsStore(s => {
        if (!panel || !panel.selectedItem) return null;
        if (!s.items.has(panel.selectedItem)) return null;
        
        const item = s.items.get(panel?.selectedItem);
        if (!item || !item.data || !(typeof(item.data)==='object')) return null;

        return item.data;
    });
    
    if (!panel) return <></>;

    return (
        <div className='panel flex flex-col w-full h-full rounded-md space-y-2'>
            <InsightsPanelOptions _id={_id} idx={idx} panel={panel} />

            <div className='flex flex-row w-100 min-h-full h-full'>
                {
                    itemData && [...itemData][0] && (
                        ([...itemData][0][1].type==='json') &&
                        <InsightsPanelEntries _id={itemData ? [...itemData][0][0] : null} data={itemData ? [...itemData][0][1] : null} />
                    )
                }
            </div>
        </div>
    )
});

export default InsightsPanel;