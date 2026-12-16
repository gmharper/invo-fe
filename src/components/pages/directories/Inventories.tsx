import { memo, useEffect, useState } from "react";

import filterInventories from "./filters/filterInventories";

// COMPONENTS
import { DirectoryOptionsBar, DirectorySortBar, InventoryEntry, containerStyling } from "../../page_directories";

// STATE
import { useInventoriesStore, useUIStore, type Entry } from "@/state";
import { CircularProgress } from "@mui/material";
const { setProperty } = useUIStore.getState();

const allEntries = {
    'type':         { id:'type', name:'Type' },
    'name':         { id:'name', name:'Name' },
    'size':         { id:'size', name:'Size'},
    'permissions':  { id:'permissions', name:'Permissions' },
    'tags':         { id:'tags', name:'Tags' },
    'author':       { id:'author', name:'Author' },
    'created_at':   { id:'created_at', name:'Creation date' },
    'options':      { id:'options', name:'Options' }
};

const PageInventories = memo(function PageInventories() {
    const hydrated:boolean = useInventoriesStore(s => s.hydrated);

    const inventories:Map<string, any> = useInventoriesStore(s => s.inventories);
    const props = useUIStore(s => s.pageInventoriesProps);
    const search = useUIStore(s => s.pageDirectoryProps?.search);

    const [filteredInventories, setFilteredInventories] = useState<Array<[string, any]>|null>([...inventories]);
    
    const [entryWidths, setEntryWidths] = useState<Array<number>>([]);
    const [resizing, setResizing] = useState<number|null>(null);
    const [previousMouse, setPreviousMouse] = useState<number|null>(null);

    function setSort(selected:string) {
        if (!props || !props.hasOwnProperty('sort') || !props.hasOwnProperty('sort_direction') || !props.sort || !props.sort_direction) return;

        const sort = props.sort;
        const sortDirection = props.sort_direction;

        if (selected===sort) {
            if (sortDirection==='ascending') setProperty('pageInventoriesProps', { sort_direction: 'descending' });
            if (sortDirection==='descending') setProperty('pageInventoriesProps', { sort_direction: 'ascending' });
        } else {
            setProperty('pageInventoriesProps', { sort:selected, sort_direction: 'descending' });
        };
    };

    useEffect(() => {
        if (hydrated) { 
            const newEntryWidths = props?.entries?.map((entry:Entry) => entry.width);
            if (newEntryWidths) setEntryWidths(newEntryWidths);

            filterInventories(inventories, setFilteredInventories, props, search);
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
            <DirectoryOptionsBar directory={'inventories'} view={props?.view} length={props?.filtered?.size ?? 0} selected={props?.selected?.size ?? 0} />

            <div className={containerStyling}>
            { !hydrated? <div className='flex w-full items-center justify-center'><CircularProgress /></div>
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

                    <div className={'flex flex-col w-full overflow-y-scroll'}>
                    { 
                        filteredInventories && [...filteredInventories].map(([key, inventory]:[key:string, inventory:any], idx:number) =>
                            <InventoryEntry 
                                id={key} 
                                idx={idx} 
                                inventory={inventory} 
                                entries={props?.entries ?? []}
                                entryWidths={entryWidths ?? []}
                                isSelected={(props?.selected && props?.selected?.has(key)) ?? false}/>
                        )
                    }
                    </div>
                </>
            }
            </div>
        </>
    )
});

export default PageInventories;