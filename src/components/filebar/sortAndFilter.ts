import type { Dispatch, SetStateAction } from "react";

export default function sortAndFilter(
    entries:Array<[string, any]>|Map<string, any>, 
    sort:string|null|undefined, 
    direction:string|null|undefined, 
    search:string|null|undefined,
    setFiltered?:Dispatch<SetStateAction<Map<string, any>>>
) {
    let newItems = [...entries];

    if (sort) newItems.sort((a:any, b:any) => {
        if (!a[1].hasOwnProperty(sort)) return 0;

        const A = (typeof a[1][sort]==="string") ? a[1][sort].toLowerCase() : a[1][sort];
        const B = (typeof b[1][sort]==="string") ? b[1][sort].toLowerCase() : b[1][sort];

        if (A < B) return direction === "ascending" ? -1 : 1;
        if (A > B) return direction === "ascending" ? 1 : -1;

        return 0;
    })

    if (search) newItems = newItems.filter(([_key, value]) => {
        if (!search) return true;
        if (!value || !value.name) return false;

        return value?.name.toLowerCase().includes(search.toLowerCase());
    });

    if (setFiltered) setFiltered(new Map(newItems));
    return new Map(newItems);
};