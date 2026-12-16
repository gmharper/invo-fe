import { memo, useEffect, useState } from "react";

import filterItems from "./filters/filterItems";

// COMPONENTS
import { DirectoryOptionsBar, DirectorySortBar, ItemEntry, containerStyling } from "../../page_directories";
import { CircularProgress } from "@mui/material";
import { Tooltip } from "react-tooltip";

// STATE
import { useItemsStore, useUIStore, type Entry } from "@/state";
const { setProperty } = useUIStore.getState();

const allEntries = {

};

const PageItems = memo(function PageItems() {
    const hydrated = useItemsStore(s => s.hydrated);
    const props = useUIStore(s => s.pageItemsProps);
    const search:string|null|undefined = useUIStore(s => s.pageDirectoryProps?.search);

    const [filteredItems, setFilteredItems] = useState<Array<[string, any]>|null>([]);

    const [entryWidths, setEntryWidths] = useState<Array<number>>([]);
    const [resizing, setResizing] = useState<number|null>(null);
    const [previousMouse, setPreviousMouse] = useState<number|null>(null);

    function setSort(selected:string) {
        if (!props || !props.hasOwnProperty('sort') || !props.hasOwnProperty('sort_direction') || !props.sort || !props.sort_direction) return;

        const sort = props.sort;
        const sortDirection = props.sort_direction;

        if (selected===sort) {
            if (sortDirection==='ascending') setProperty('pageItemsProps', { sort_direction: 'descending' });
            if (sortDirection==='descending') setProperty('pageItemsProps', { sort_direction: 'ascending' });
        } else {
            setProperty('pageItemsProps', { sort:selected, sort_direction: 'descending' });
        };
    };

    useEffect(() => {
        if (hydrated) { 
            const items = useItemsStore.getState().items;
            const newEntryWidths = props?.entries?.map((entry:Entry) => entry.width);
            if (newEntryWidths) setEntryWidths(newEntryWidths);

            filterItems(items, setFilteredItems, props, search) 
        };
    }, [hydrated, props?.view, props?.sort, props?.sort_direction, search]);
    
    useEffect(() => {
        const onPointerUp = () => {
            setResizing(null);
            setPreviousMouse(0);

            window.removeEventListener('pointerup', onPointerUp);
            window.removeEventListener('pointermove', onPointerMove);
        };

        const onPointerMove = (e:any) => {
            if (previousMouse===null || resizing===null || isNaN(resizing) || resizing >= entryWidths.length) return;
            
            const dx = e.clientX -previousMouse;

            const newEntryWidths = [...entryWidths];
            newEntryWidths[resizing] = newEntryWidths[resizing] +dx;
            setEntryWidths(newEntryWidths);
        };

        if (resizing !== null) {
            window.addEventListener('pointerup', onPointerUp);
            window.addEventListener('pointermove', onPointerMove);
        };

        return (() => {
            window.removeEventListener('pointerup', onPointerUp);
            window.removeEventListener('pointermove', onPointerMove);
        });
    }, [resizing]);

    return (
        <>
            <DirectoryOptionsBar directory={'items'} view={props?.view ?? 'General'} length={props?.filtered?.size ?? 0} selected={props?.selected?.size ?? 0}/>
            
            <div className={containerStyling}>
            { !hydrated? <div className='flex w-full h-full items-center justify-center'><CircularProgress /></div>
                : 
                <>
                    <DirectorySortBar 
                        entries={props?.entries ?? []} 
                        entryWidths={entryWidths ?? []}
                        sort={props?.sort ?? 'name'} 
                        sortDirection={props?.sort_direction ?? 'ascending'} 
                        setSort={setSort} 
                        setResizing={setResizing}
                        setPreviousMouse={setPreviousMouse}
                    />

                    <div className='flex flex-col w-full h-full overflow-y-scroll'>
                    { 
                        !hydrated? <div className='flex w-full h-full items-center justify-center'><CircularProgress /></div> :
                        filteredItems && [...filteredItems].map(([key, item]:[key:string, item:any], idx:number) =>
                            <ItemEntry 
                                id={key} 
                                idx={idx} 
                                item={item} 
                                entries={props?.entries ?? []} 
                                entryWidths={entryWidths ?? []}
                                isSelected={(props?.selected && props?.selected.has(key)) ?? false}/>
                        )
                    }
                    </div>
                </>
            }
            </div>

            <Tooltip id={'page_items_tooltip'} place={'bottom'}/>
        </>
    )
});

export default PageItems;