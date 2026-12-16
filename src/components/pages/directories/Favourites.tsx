import { memo, useEffect, useState } from "react";

import filterFavourites from "./filters/filterFavourites";

// COMPONENTS
import { DirectoryOptionsBar, DirectorySortBar, FavouriteEntry, containerStyling } from "../../page_directories";

// STATE
import { useUIStore, useUserStore, type Entry } from "@/state";
import { CircularProgress } from "@mui/material";
const { setProperty } = useUIStore.getState();

const PageFavourites = memo(function PageFavourites() {
    const hydrated:boolean = useUserStore(s => s.hydrated);

    const props = useUIStore(s => s.pageFavouritesProps);
    const search = useUIStore(s => s.pageDirectoryProps.search);

    const [entryWidths, setEntryWidths] = useState<Array<number>>([]);
    const [resizing, setResizing] = useState<number|null>(null);
    const [previousMouse, setPreviousMouse] = useState<number|null>(null);

    const [filteredFavourites, setFilteredFavourites] = useState<Array<[key:string, type:string]>>([])

    function getFavourites() {
        const userFavourites = useUserStore.getState().favourites;
        if (!userFavourites) return;

        const newFavourites:Record<string,string> = {};
        Object.entries(userFavourites).map(([key, value]:[key:string, value:Set<string>|undefined]) => {
            if (!value) return;
            if (!props.directories?.has(key)) return;

            switch (key) {
                case 'inventories':
                    [...value].forEach((key:string) => newFavourites[key] = 'inventory');
                    break;
                case 'items':
                    [...value].forEach((key:string) => newFavourites[key] = 'item');
                    break;
                case 'machines':
                    [...value].forEach((key:string) => newFavourites[key] = 'machine');
                    break;
                case 'workflows':
                    [...value].forEach((key:string) => newFavourites[key] = 'workflow');
                    break;
                case 'nodegroups':
                    [...value].forEach((key:string) => newFavourites[key] = 'nodegroup');
                    break;
            }
        });

        setFilteredFavourites(Object.entries(newFavourites));
    };

    function setSort(selected:string) {
        if (!props || !props.hasOwnProperty('sort') || !props.hasOwnProperty('sort_direction') || !props.sort || !props.sort_direction) return;

        const sort = props.sort;
        const sortDirection = props.sort_direction;

        if (selected===sort) {
            if (sortDirection==='ascending') setProperty('pageFavouritesProps', { sort_direction: 'descending' });
            if (sortDirection==='descending') setProperty('pageFavouritesProps', { sort_direction: 'ascending' });
        } else {
            setProperty('pageFavouritesProps', { sort:selected, sort_direction: 'descending' });
        };
    };

    useEffect(() => {
        if (hydrated) {
            filterFavourites(setFilteredFavourites, props, search);

            const newEntryWidths = props.entries?.map((entry:Entry) => entry.width);
            if (newEntryWidths) setEntryWidths(newEntryWidths);
        };
    }, [hydrated, search]);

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
            <DirectoryOptionsBar directory={'favourites'} view={props.view ?? 'General'} length={props.filtered?.size ?? 0} selected={props.selected?.size ?? 0} />

            <div className={containerStyling}>
            { !hydrated? <div className='flex w-full h-full items-center justify-center'><CircularProgress /></div>
                :
                <>
                    <DirectorySortBar 
                        entries={props.entries ?? []} 
                        entryWidths={entryWidths ?? []}
                        sort={props.sort ?? 'name'} 
                        sortDirection={props.sort_direction ?? 'ascending'} 
                        setSort={setSort} 
                        setResizing={setResizing}
                        setPreviousMouse={setPreviousMouse}
                    />

                    <div className={'flex flex-col w-full h-full overflow-y-scroll'}>
                    { 
                        filteredFavourites && [...filteredFavourites].map(([key, type]:[key:string, type:string], idx:number) =>
                            <FavouriteEntry 
                                id={key} 
                                idx={idx} 
                                type={type}
                                entries={props.entries ?? []} 
                                entryWidths={entryWidths ?? []}
                                isSelected={(props.selected && props.selected?.has(key)) ?? false}/>
                        )
                    }
                    </div>
                </>
            }
            </div>
        </>  
    )
});

export default PageFavourites;