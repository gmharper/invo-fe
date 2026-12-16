import { useInventoriesStore } from "@/state";

function getInventorySize(id:string):Array<number>|null {
    const slots:Array<any>|null|undefined = useInventoriesStore(s => {
        if (!id || !s.inventories.has(id)) return null;

        const inventory = s.inventories.get(id);
        if (!inventory) return null;

        return inventory.slots
    });

    if (!slots) return null;

    let filledSlots:number = 0;

    slots.forEach((slot:any) => {
        if (slot.hasOwnProperty('item') && slot.item) filledSlots = filledSlots +1;
    });

    return [filledSlots, slots.length];
};

export default getInventorySize;