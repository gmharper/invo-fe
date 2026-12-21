// IMPORTS
import { memo, useEffect, useState } from "react"
import { useNavigate } from "react-router";

// COMPONENTS
import { GridSlot, RowSlot, EntrySlot } from '.';

// STATE
import { useInventoriesStore, useItemsStore, useMenusStore, useUIStore } from "@/state";
import getVirtualElement from "@/scripts/utility/getVirtualElement";
const { setProperty } = useUIStore.getState();
const { toggleMenu } = useMenusStore.getState();
const { setSlot } = useInventoriesStore.getState();


const Slot = memo(function Slot({ 
    inventoryId, idx, displayType, 
}:{
    inventoryId:string|null, 
    idx:number, 
    displayType:string,
}):React.JSX.Element {
    const navigate = useNavigate();

    const hydrated:boolean = useItemsStore(s => s.hydrated);

    const slot = useInventoriesStore(s => {
        if (!inventoryId || !s.inventories.has(inventoryId)) return null;
        if (idx < 0) return null;

        const slot = s.inventories?.get(inventoryId)?.slots[idx];
        return slot;
    });

    const item:any|null|undefined = useItemsStore(s => { 
        if (!slot || !slot.item || !s.items.has(slot.item)) return null;

        const Item = s.items.get(slot.item);
        if (!Item) return null;

        return Item;
    });
    
    const isSelected:boolean = useUIStore(s => (s.pageInventoryProps?.selectedSlot===idx));

    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<any|null>(null);

    //const [imageLoading, setImageLoading] = useState<boolean>(false);
    //const [imageError, setImageError] = useState<any|null>(null);

    let ghostTimer:any|null = null;

    const startHolding = (e:any) => {
        if (!inventoryId || idx===null || idx===undefined || !slot || !slot.item) return;
        setProperty('holdingSlotTimer', true);
        
        ghostTimer = setTimeout(() => {
            const timer = useUIStore.getState().holdingSlotTimer;
            if (timer) setProperty('holdingSlot', { _id:inventoryId, idx, item:slot.item, pos:{ x:e.clientX, y:e.clientY} });
        }, 300);
    };

    const stopHolding = () => {
        clearTimeout(ghostTimer);
        ghostTimer = null;
        setProperty('holdingSlotTimer', false);

        const holdingSlot = useUIStore.getState().holdingSlot;
        if (holdingSlot && inventoryId && idx!==null && idx !==undefined) {
            if (holdingSlot && holdingSlot.hasOwnProperty("_id") && holdingSlot.hasOwnProperty("idx") && holdingSlot.hasOwnProperty("item") 
                && holdingSlot._id && holdingSlot.item
            ) {
                if (slot && slot.item) setSlot(holdingSlot._id, holdingSlot.idx, { item:slot.item });   // swap slots
                else setSlot(holdingSlot._id, holdingSlot.idx, { item:null });   // remove item from previous slot

                setSlot(inventoryId, idx, { item:holdingSlot.item });       // add item to new slot
                setProperty('pageInventoryProps', { 'selectedSlot':idx });
                if (slot && slot.item) setProperty('pageItemProps', { selected:slot.item });
            };
        };

        setProperty('holdingSlot', null);
    };

    useEffect(() => {
        if (!hydrated) { 
            setLoading(true);
            setError(null);
        } else {
            setLoading(false);

            if (!item) setError({});
            else setError(null);
        };
    }, [hydrated, item]);

    return (
        <div className={'flex rounded-sm place-items-center cursor-pointer select-none '
                +(isSelected? 'ring-4 selected_outline shadow-[0_6px_18px_rgba(79,70,229,0.35)] ' : 'ring-1 hover:ring-2 hover:ring-fuchsia-500 ')
            }
            style={{
                backgroundColor: hydrated? (item?.color ?? "var(--panel2)") : "var(--panel2)"
            }}
            key={inventoryId + '_' +idx}
            draggable={false}
            onDragOver={(e:any) => { e.preventDefault() }}
            onDragStart={(e:any) => { e.preventDefault() }}
            onContextMenu={(e:any) => {
                e.preventDefault();
                e.stopPropagation();

                if (!inventoryId) return;
                const mouse = getVirtualElement(e.clientX, e.clientY);

                setProperty('pageInventoryProps', { 'selectedSlot':idx });
                toggleMenu('slotOptions', { el:mouse, props:{ id:inventoryId, idx:idx } });
            }}
            onClick={() => { 

            }}
            onDoubleClick={(e:any) => {
                e.preventDefault();
                if (slot && slot.item) setProperty('pageItemProps', { selected:slot.item });
                navigate("/item")
            }}
            onPointerDown={(e:any) => { 
                e.preventDefault()
                e.stopPropagation()
                setProperty('pageInventoryProps', { selectedSlot:idx });
                if (slot && slot.item) setProperty('pageItemProps', { selectedItem:slot.item });

                startHolding(e);
            }}
            onPointerUp={(e:any) => { 
                stopHolding();
                e.preventDefault()
                e.stopPropagation()
            }}
        >
        {
            displayType==='grid'?
            <GridSlot 
                inventoryId={inventoryId ?? ""} 
                itemId={slot?.item}
                idx={idx} 
                item={item}
                loading={loading}
                error={error}
            />
            : displayType==='row'?
            <RowSlot 
                inventoryId={inventoryId ?? ''} 
                itemId={slot?.item}
                idx={idx} 
                item={item}
                loading={loading}
                error={error}
            />
            : displayType==='entry'?
            <EntrySlot
                inventoryId={inventoryId ?? ''} 
                itemId={slot?.item}
                idx={idx} 
                item={item}
                loading={loading}
                error={error}
            />
            : <></>
        }
        </div>
    )
});

export default Slot;