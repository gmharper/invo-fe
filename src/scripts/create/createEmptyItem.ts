import { generateId } from "@/schema/generateId";

import { useInventoriesStore, useItemsStore } from "@/state";
const { addItem } = useItemsStore.getState();
const { setSlot } = useInventoriesStore.getState();

export default function createEmptyItem(inventoryId?:string|null|undefined, slotIdx?:number|null|undefined, author?:string|null|undefined) {
    const _id:string = generateId();
    
    const newItem = {
        _id,
        name: "New item",
        author: author ?? "",
        createdAt: new Date(),
        updatedAt: new Date()
    };
    
    addItem(_id, newItem);
    if (inventoryId && slotIdx!==null && slotIdx!==undefined) setSlot(inventoryId, slotIdx, { item:_id });
};      
                