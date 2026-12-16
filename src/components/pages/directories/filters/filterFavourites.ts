import type { Dispatch, SetStateAction } from "react";

import sort from "./sort";

// STATE
import { useUserStore, useUIStore } from "@/state";
const { setProperty } = useUIStore.getState();

function filterFavourites(setFiltered:Dispatch<SetStateAction<Array<[string, string]>>>, props:any, search:string|null|undefined) {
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

    let filteredFavourites = search ? Object.entries(newFavourites).filter(([key, type]:[key:string, type:string]) => {
        return key.toLowerCase().includes(search?.toLowerCase());
    }) : Object.entries(newFavourites);

    if (props && props.hasOwnProperty('sort') && props.hasOwnProperty('sort_direction')) filteredFavourites = sort(filteredFavourites, props.sort, props.sort_direction);

    const ids:Array<string> = filteredFavourites.map(([key, favourite]:[key:string, favourite:any]) => {
        return key;
    });
    
    setFiltered(filteredFavourites);
    setProperty('pageFavouritesProps', { filtered: new Set(ids)});
};

export default filterFavourites;