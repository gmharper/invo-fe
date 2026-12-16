import { memo } from "react";

// COMPONENTS
import { Tooltip } from "react-tooltip";
import { MinusIcon, PlusIcon } from "@heroicons/react/24/outline";

// STATE
import { useInventoriesStore } from "@/state";
const { setInventory } = useInventoriesStore.getState();

const ColumnsSelector = memo(function ColumnsSelector({ inventoryId }:{ inventoryId:string|null }) {
    const columns:number|null = useInventoriesStore(s => { 
        if (!inventoryId || !s.inventories.has(inventoryId)) return null;

        const columns = s.inventories.get(inventoryId)?.columns;
        if (columns===undefined || columns===null) return null;

        return columns;
    });

    function incrementColumns(increment:number) {
        if (columns===null) return;

        if (columns < 3) return setInventory(inventoryId, { columns:3 });
        if (columns > 16) return setInventory(inventoryId, { columns:16 });

        switch (increment) {
            case 1:
                if ((columns)===16) return;
                setInventory(inventoryId, { columns: columns +1 });
                break;
            case -1:
                if ((columns)===3) return;
                setInventory(inventoryId, { columns: columns -1 });
                break;
        };
    };

    return (
        <div className='flex flex-row h-full items-center'>
            { /* DECREASE */ }
            <div className='panel2 flex w-8 h-full rounded-l-md ring-1 p-1 cursor-pointer hovered'
                onClick={() => {
                    incrementColumns(-1);
                }}
                onDoubleClick={(e) => e.preventDefault()}
                data-tooltip-id={'columns_selector_tooltip'} data-tooltip-content={'Decrease columns'}
            >
                <MinusIcon className='icon flex w-full h-full items-center' />
            </div>

            { /* INCREASE */ }
            <div className='panel2 flex w-8 h-full rounded-r-md ring-1 p-1 cursor-pointer hovered'
                onClick={() => {
                    incrementColumns(1);
                }}
                onDoubleClick={(e) => e.preventDefault()}
                data-tooltip-id={'columns_selector_tooltip'} data-tooltip-content={'Increase columns'}
            >
                <PlusIcon className='icon flex w-full h-full items-center' />
            </div>

            <Tooltip id={'columns_selector_tooltip'} place={'bottom'}/>
        </div>
    )
});

export default ColumnsSelector;