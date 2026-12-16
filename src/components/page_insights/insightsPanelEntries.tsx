import { memo, useEffect, useState } from "react";

import { getItemData } from "@/scripts/api/get";

import JsonEntries from "../style/json/jsonEntries";

// STATE
import { useItemsJsonStore } from "@/state";

const InsightsPanelEntries = memo(function InsightsPanelEntries({ _id, data }:{ 
    _id:string|null,
    data:{ name:string|null, type:string, path:string|null }|null,
}) {
    // const itemData = useItemsJsonStore(s => {
    //     if (!_id || !s.itemsJson.has(_id)) return null;

    //     const itemData = s.itemsJson.get(_id);
    //     if (!itemData) return null;

    //     return itemData;
    // });

    // to_do: replace with zustand access instead of api fetch

    const [itemData, setItemData] = useState<any|null>(null);

    useEffect(() => {
        async function get() {
            await getItemData(_id)
                .then((response:any) => {
                    setItemData(response.data.itemData);
                })
        };

        if (_id) get();
    }, [_id]);

    return (
        <div className='flex flex-col w-full min-h-full h-full'>
        { itemData && itemData.value &&
            <JsonEntries input={itemData.value}/>
        }
        </div>
    )
});

export default InsightsPanelEntries