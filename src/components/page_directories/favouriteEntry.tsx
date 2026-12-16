import { memo, useState } from "react";

// COMPONENTS
import { Expander, EntryOptions, entryStyling, pStyling, iconStyling, subEntryStyling } from ".";

// STATE
import { useMenusStore, type Entry } from "@/state";
import { useUIStore } from "@/state";
import { useNavigate } from "react-router";
const { setProperty } = useUIStore.getState();
const { openMenu } = useMenusStore.getState();

const FavouriteEntry = memo(function FavouriteEntry({ id, idx, type, entries, entryWidths, isSelected }:{ 
    id:string, 
    idx:number, 
    type:string, 
    entries:Array<Entry>,
    entryWidths:Array<number>
    isSelected:boolean
}) {
    const navigate = useNavigate();

    const [expanded, setExpanded] = useState<boolean>(false);
    const onExpand = () => {
        setExpanded(!expanded);
    };

    return (
        <div className='flex flex-col'>
            <div className={entryStyling(isSelected, idx)}
                key={'inventories_' +id}
                id={'inventories_' +id}
                onClick={() => {
                    const newSelected = useUIStore.getState().pageInventoriesProps?.selected;
                    if (!newSelected) return
                    
                    if (isSelected) {
                        if (!newSelected.has(id)) return;
                        newSelected.delete(id);
                        setProperty('pageFavouritesProps', { selected: newSelected });
                        return;
                    } else {
                        newSelected.add(id);
                        setProperty('pageFavouritesProps', { selected: newSelected });
                    };
                }}
            >
                <Expander expanded={expanded} onExpand={onExpand}/>
            {
                entries.map((entry:any, idx:number) => {
                    const width = entryWidths[idx] ?? 16;

                    switch (entry.id) {
                        case 'type':
                            return (
                                <div className={subEntryStyling}
                                    style={{ width, minWidth:width }}
                                >
                                    <p className={pStyling +'hover:underline cursor-pointer'}
                                        onClick={(e:any) => {
                                            e.stopPropagation();
                                        }}
                                    >
                                        { type }
                                    </p>
                                </div>
                            )
                        case 'name':
                            return (
                                <div className={subEntryStyling}
                                    onContextMenu={(e:any) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        switch (type) {
                                            case 'inventory':
                                                openMenu('inventoryOptions', { open:true, el:e.currentTarget, props:{ id, idx }})
                                                break;
                                            case 'item':
                                                openMenu('itemOptions', { open:true, el:e.currentTarget, props:{ id, idx} })
                                                break;
                                            case 'machine':
                                                openMenu('machineOptions', { open:true, el:e.currentTarget, props:{ id, idx } })
                                                break;
                                            case 'workflow':
                                                openMenu('workflowOptions', { open:true, el:e.currentTarget, props:{ id, idx } })
                                                break;
                                        }
                                    }}
                                >
                                    <p className={pStyling +'hover:underline cursor-pointer'}
                                        onClick={(e:any) => {
                                            e.stopPropagation();
                                            switch (type) {
                                                case 'inventory':
                                                    setProperty('pageInventoryProps', { selectedInventory:id });
                                                    navigate("/inventory");
                                                    break;
                                                case 'item':
                                                    setProperty('pageItemProps', { selectedItem:id });
                                                    navigate("/item");
                                                    break;
                                                case 'machine':
                                                    navigate("/automation")
                                                    break;
                                                case 'workflow':
                                                    navigate("/nodegraph")
                                                    break;
                                                case 'nodegroup':
                                                    break;
                                            }
                                        }}
                                    >
                                        { id }
                                    </p>
                                </div>
                            )
                        case 'author':
                        case 'options':

                    };
                    
                    return <></>;
                })
            }
            </div>
        </div>
    )
});

export default FavouriteEntry;