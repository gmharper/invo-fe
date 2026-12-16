import type { Dispatch, SetStateAction } from "react";

import sort from "./sort";

// STATE
import { useUIStore } from "@/state";
const { setProperty } = useUIStore.getState();

function filterItems(
    items:Map<string, any>|Array<[string, any]>, 
    setFiltered:Dispatch<SetStateAction<Array<[string, any]>|null>>,
    props:any,
    search:string|null|undefined
) {
    if (!items || !setFiltered || !props) return;
    let newItems = [...items];

    if (search && newItems.length > 0) newItems = newItems.filter(([key, item]:[key:string, item:any]) => {
        if (!item) return false;

        const sepColon = search.split(":", 2);
        if (sepColon.length > 0 && sepColon[1]) switch(sepColon[0]) {
            default:
                if (item.hasOwnProperty(sepColon[0])) {
                    const value:any = item[sepColon[0]];
                    switch (typeof sepColon[0]) {
                        case "string":
                            return value.toLowerCase().includes(sepColon[1].toLowerCase());
                    }
                } else return false;
        };

        const sepEquals = search.split("=", 2);
        if (sepEquals.length > 0 && sepEquals[1]) switch (sepEquals[0]) {
            default:
                if (item.hasOwnProperty(sepEquals[0])) {
                    const value:any = item[sepEquals[0]];
                    switch (typeof sepEquals[0]) {
                        case "string":
                            return value.length === Number(sepEquals[1]);
                        case "number":
                            return value === Number(sepEquals[1]);
                    }
                }
        };

        const sepGt = search.split(">", 2);
        if (sepGt.length > 0 && sepGt[1]) switch (sepGt[0]) {
            default:
                if (item.hasOwnProperty(sepGt[0])) {
                    const value:any = item[sepGt[0]];
                    switch (typeof sepGt[0]) {
                        case "string":
                            return value.length > Number(sepGt[1]);
                        case "number":
                            return value > Number(sepGt[1]);
                    }
                }
        };

        const sepLt = search.split("<", 2);
        if (sepLt.length > 0 && sepLt[1]) switch (sepLt[0]) {
            default:
                if (item.hasOwnProperty(sepGt[0])) {
                    const value = item[sepGt[0]];
                    switch (typeof sepGt[0]) {
                        case "string":
                            return value.length < Number(sepGt[1]);
                        case "number":
                            return value < Number(sepGt[1]);
                    }
                }
        };

        return item.name?.toLowerCase().includes(search.toLowerCase());
    });

    if (props && props.hasOwnProperty('sort') && props.hasOwnProperty('sort_direction')) newItems = sort(newItems, props.sort, props.sort_direction);

    const ids:Array<string> = newItems.map(([key, item]:[key:string, item:any]) => {
        return key;
    });

    setFiltered(newItems);
    setProperty('pageItemsProps', { filtered:new Set(ids) });
};

export default filterItems;