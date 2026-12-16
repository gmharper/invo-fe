import { memo, useState } from "react";
import { useNavigate } from "react-router";

// COMPONENTS
import { Expander, EntryOptions, entryStyling, pStyling, iconStyling, subEntryStyling } from ".";
import { EllipsisHorizontalIcon, StarIcon, TrashIcon } from "@heroicons/react/24/outline";
import { StarIcon as StarIconSolid } from "@heroicons/react/24/solid";

import { itemTypes, getIconComponent } from "@/types/itemTypes";

// STATE
import { useMenusStore, useUIStore, useUserStore, useItemsStore, type Entry } from "@/state";
const { openMenu, closeMenu, toggleMenu } = useMenusStore.getState();
const { setProperty } = useUIStore.getState();
const { setFavourites } = useUserStore.getState();
const { setItem } = useItemsStore.getState();

const ItemEntry = memo(function ({ id, idx, item, entries, entryWidths, isSelected }:{ 
    id:string, 
    idx:number, 
    item:any, 
    entries:Array<Entry>,
    entryWidths:Array<number>,
    isSelected:boolean
}) {
    const navigate = useNavigate();

    const isFavourited:boolean|undefined = useUserStore(s => {
        if (!s.favourites || !s.favourites.items) return false;

        return s.favourites.items.includes(id);
    });

    const [expanded, setExpanded] = useState<boolean>(false);
    const onExpand = () => {
        setExpanded(!expanded);
    };

    const defaultWidths = {

    };

    return (
        <div className={entryStyling(isSelected, idx)}
            key={'items_' +id}
            onClick={() => {
                const newSelected = useUIStore.getState().pageItemsProps?.selected;
                if (!newSelected) return
                
                if (isSelected) {
                    if (!newSelected.has(id)) return;
                    newSelected.delete(id);
                    setProperty('pageItemsProps', { selected: newSelected });
                    return;
                } else {
                    newSelected.add(id);
                    setProperty('pageItemsProps', { selected: newSelected });
                };
            }}
        >
            <Expander expanded={expanded} onExpand={onExpand}/>
        {
            entries.map((entry:Entry, idx:number) => {
                const width = entryWidths[idx] ?? 16;

                switch (entry.id) {
                    case 'type':
                        return (
                            <div className={subEntryStyling +'items-center justify-center'}
                                style={{ width, minWidth:width }}
                                data-tooltip-id={'directories_tooltip'} data-tooltip-content={item?.type}
                            >
                                { getIconComponent(item.type, iconStyling) }
                            </div>
                        )
                    case 'name':
                        return (
                            <div className={subEntryStyling}
                                style={{ width:'100%', minWidth:width }}
                                onContextMenu={(e:any) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    openMenu('itemOptions', { open:true, el:e.currentTarget, props:{ id, idx } });
                                }}
                            >
                                <p className={pStyling +'hover:underline cursor-pointer'}
                                    onClick={(e:any) => {
                                        e.stopPropagation();
                                        setProperty('pageItemProps', { selectedItem:id });
                                        navigate(`/item`);
                                    }}
                                >
                                    { item.name }
                                </p>
                            </div>
                        )
                    case 'color':
                        return (
                            <div className={subEntryStyling +'menu_button justify-center'}
                                style={{ width, minWidth:width }}
                                onClick={(e:any) => {
                                    e.stopPropagation();
                                    toggleMenu('colorPicker', { el:e.currentTarget, props:{ id, color:item?.color ?? "transparent" }, 
                                        onClick:(props:any) => { setItem(props.id, { color:props.color.hex }); } 
                                    });
                                }}
                            >
                                <div className='panel2 flex w-3 h-3 ring-1 rounded-full'
                                    style={{
                                        backgroundColor:item.color ?? "transparent",
                                    }}
                                />
                            </div>
                        )
                    case 'description':
                        return (
                            <div className={subEntryStyling}
                                style={{ width, minWidth:width }}
                            >
                                <p className={pStyling}>
                                    { item.description }
                                </p>
                            </div>
                        )
                    case 'progress':
                        return (
                            <div className={subEntryStyling +'justify-center '}
                                style={{ width, minWidth:width }}
                                onClick={(e:any) => { 
                                    e.stopPropagation(); 
                                    
                                }}
                            >
                                <div className={'flex w-3 h-3 ring-1 rounded-full ' +(
                                    (item.progress === 1)? 'bg-yellow-400'
                                    : (item.progress === 2)? 'bg-green-400'
                                    : 'panel2')} 
                                    data-tooltip-id={'page_items_tooltip'} data-tooltip-content={item.progress===0? 'Uncompleted' : item.progress===1? 'In progress' : item.progress===2? 'Completed' : ''}
                                />
                            </div>
                        )
                    case 'favourited':
                        return (
                            <div className={subEntryStyling +'justify-center'}
                                style={{ width, minWidth:width }}
                                onClick={(e:any) => {
                                    e.stopPropagation();
                                    setFavourites('items', id);
                                }}
                            >
                            {
                                isFavourited? <StarIconSolid className={iconStyling} />
                                : <StarIcon className={iconStyling} />
                            }
                            </div>
                        )
                    case 'author':
                        return (
                            <div className={subEntryStyling}
                                style={{ width, minWidth:width }}
                            >
                                <p className={pStyling +'hover:underline cursor-pointer '}
                                    onClick={() => {
                                        navigate(`/${item.author}/items`)
                                    }}
                                >
                                    { item.author }
                                </p>
                            </div>
                        )
                    case 'created_at':
                        return <p className={'text flex h-full text-xs px-1 items-center '} style={{ width, minWidth:width }}>{ item.created_at }</p>
                    case 'options':
                        return <EntryOptions width={width} 
                            onOpenMenu={(e:any) => { openMenu('itemOptions', { open:true, el:e.currentTarget, props:{ id:item._id }})}}
                        />
                }
            })
        }
        </div>
    )
});

export default ItemEntry;