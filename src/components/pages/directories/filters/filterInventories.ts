import type { Dispatch, SetStateAction } from "react";

import sort from "./sort";

// STATE
import { useUIStore } from "@/state";
const { setProperty } = useUIStore.getState();

function filterInventories(
    inventories:Map<string, any>|Array<[string, any]>, 
    setFiltered:Dispatch<SetStateAction<Array<[string, any]>|null>>,
    props:any,
    search:string|null|undefined
) {
    if (!inventories || !setFiltered) return;
    let newInventories:Array<[string, any]> = [...inventories];

    if (search && newInventories.length > 0) newInventories = newInventories.filter(([key, inventory]:[key:string, inventory:any]) => {
        if (!inventory) return false;

        const sepColon = search.split(":", 2);
        if (sepColon.length > 0 && sepColon[1]) switch(sepColon[0]) {
            default:
                if (inventory.hasOwnProperty(sepColon[0])) {
                    const value:any = inventory[sepColon[0]];
                    switch (typeof sepColon[0]) {
                        case "string":
                            return value.toLowerCase().includes(sepColon[1].toLowerCase());
                    }
                } else return false;
        };

        const sepEquals = search.split("=", 2);
        if (sepEquals.length > 0 && sepEquals[1]) switch (sepEquals[0]) {
            case "size":
                if (inventory.size === undefined || isNaN(inventory.size[1])) return false;
                return inventory.size[1] = Number(sepEquals[1]);
            case "filled":
                if (inventory.size === undefined || isNaN(inventory.size[0])) return false;
                return inventory.size[0] = Number(sepEquals[1]);
            default:
                if (inventory.hasOwnProperty(sepEquals[0])) {
                    const value:any = inventory[sepEquals[0]];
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
            case "size":
                if (inventory.size === undefined || isNaN(inventory.size[1])) return false;
                return inventory.size[1] > Number(sepGt[1]);
            case "filled":
                if (inventory.size === undefined || isNaN(inventory.size[0])) return false;
                return inventory.size[0] > Number(sepGt[1]);
            default:
                if (inventory.hasOwnProperty(sepGt[0])) {
                    const value:any = inventory[sepGt[0]];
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
            case "size":
                if (inventory.size === undefined || isNaN(inventory.size[1])) return false;
                return inventory.size[1] < Number(sepGt[1]);
            case "filled":
                if (inventory.size === undefined || isNaN(inventory.size[0])) return false;
                return inventory.size[0] < Number(sepGt[1]);
            default:
                if (inventory.hasOwnProperty(sepGt[0])) {
                    const value = inventory[sepGt[0]];
                    switch (typeof sepGt[0]) {
                        case "string":
                            return value.length < Number(sepGt[1]);
                        case "number":
                            return value < Number(sepGt[1]);
                    }
                }
        };

        return inventory.name?.toLowerCase().includes(search.toLowerCase());
    });

    if (props && props.hasOwnProperty('sort') && props.hasOwnProperty('sort_direction')) newInventories = sort(newInventories, props.sort, props.sort_direction);

    const ids:Array<string> = newInventories.map(([key, inventory]:[key:string, inventory:any]) => {
        return key;
    });

    setFiltered(newInventories);
    setProperty('pageInventoriesProps', { filtered:new Set(ids) });
};

export default filterInventories;