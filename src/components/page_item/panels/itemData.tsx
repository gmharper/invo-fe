import { memo, useState } from "react";

import { type ItemDataRecord } from "@/schema/item/itemSchema";

// COMPONENTS
import ItemText from "./itemText";
import ItemJson from "./itemJson";
import ItemTable from "./itemTable";
import ItemApi from "./itemApi";
import ItemTicket from "./itemTicket";

const ItemData = memo(function ItemData({ _id, data }:{ 
    _id:string,
    data:ItemDataRecord|null
}) {
    if (!data) return <></>;

    return (
        <div className='px-2'>
        {
            data &&
            ((data.type === 'text') ? <ItemText _id={_id} />
            : (data.type === 'json') ? <ItemJson _id={_id} />
            : (data.type === 'table') ? <ItemTable _id={_id} />
            : (data.type === 'api') ? <ItemApi path={data?.path} />
            // : (subData.type === 'ticket') ? <ItemTicket _id={selectedDataTab} />
            : <></>)
        }
        </div>
    )
});

export default ItemData;