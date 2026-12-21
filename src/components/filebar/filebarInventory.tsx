import { memo } from "react";

// COMPONENTS
import { FilebarSearch, FilebarSortBar, FilebarEntry, sortAndFilter } from "./index";
import { CircularProgress } from "@mui/material";

// STATE
import { useInventoriesStore, useUIStore, useMenusStore, type StoredInventory } from "@/state";
const { setProperty } = useUIStore.getState();
const { getSizeSnapshot, setInventory } = useInventoriesStore.getState();
const { toggleMenu } = useMenusStore.getState();

const FilebarInventory = memo(function FilebarInventory({}:{}) {
    const hydrated:boolean = useInventoriesStore(s => s.hydrated);
    const props = useUIStore(s => s.filebarPanel?.inventoryProps);

    const inventories:Map<string, StoredInventory>|undefined = useInventoriesStore(s => s.inventories);
    console.log(inventories)
    
    const selected = useUIStore(s => s.pageInventoryProps?.selectedInventory);
    const sort:string|null|undefined = props?.sort ?? "name";
    const direction:string|null|undefined = props?.sort_direction ?? "ascending";
    const search:string|null|undefined = props?.search ?? null;
    
    const filtered = sortAndFilter(inventories, sort, direction, search);

    const selectInventory = (id:string, inventory:StoredInventory) => {
        setProperty('pageInventoryProps', { selectedInventory:id });
        const openFiles = useUIStore.getState().openFiles;

        if (!id || !openFiles) return;
        if (openFiles.has(id)) return;

        const newOpenFiles = new Map(openFiles);
        newOpenFiles.set(id, { id, type:"inventory", name:inventory.name ?? "", pinned:false });
        setProperty('openFiles', newOpenFiles);
    };

    return (
        <div className='bar flex w-full h-full border-r-1 border-zinc-900'>
        {
            !hydrated? <div className='flex w-full h-full items-center justify-center'><CircularProgress /></div>
            :
            <div className='flex flex-col w-full h-full'>
                <FilebarSearch 
                    placeholder={"Search inventories..."}
                    value={search}
                    onChange={(value) => {
                        const newProps = { ...props, search:value };
                        setProperty('filebarPanel', { inventoryProps:newProps });
                    }}
                />

                <FilebarSortBar 
                    sort={sort}
                    direction={direction}
                    props={props}
                    onSort={(props) => { setProperty('filebarPanel', { inventoryProps:props }); }}
                />

                <div className='divider flex w-full h-[1px]'/>

                <div className='flex flex-col w-full h-full overflow-y-scroll px-2 py-1'>
                {
                    [...filtered].map(([inventoryId, inventory]:[_id:string, inventory:any]) => {
                        const size = getSizeSnapshot(inventoryId);
                        
                        return <FilebarEntry 
                            id={inventoryId}
                            name={inventory.name}
                            hint={size? `${size[0]} / ${size[1]}` : "0 / 0"}
                            isSelected={selected===inventoryId}
                            onSelect={(id) => { 
                                if (typeof(id)==='number') return;
                                selectInventory(id, inventory);
                            }}
                            onHover={(id) => {
                                const holdingSlot = useUIStore.getState().holdingSlot;
                                if (holdingSlot) selectInventory(id, inventory)
                            }}
                            onNameChange={(_id, value) => { setInventory(inventoryId, { name:value }); }}
                            onRightClick={(e, _id) => { toggleMenu('inventoryOptions', { el:e.currentTarget, props:{ id:inventoryId } }) }}
                        />
                    })
                }    
                </div>
            </div>
        }
        </div>
    )
});

export default FilebarInventory;