import { useContext, useEffect, useState } from "react";

import { getInventories } from "@/scripts/api/get/getInventory";

// COMPONENTS
import PageInventoryMain from "@/components/page_inventory/inventoryMain";
import { populateIndexedDBStore } from "@/db/indexedDB";
import { checkPreloaded } from "@/state/hydrate/preload";
import { AppContext } from "@/App";

function PageInventory() {
    const { preloaded } = useContext(AppContext);

    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState(null);

    async function hydrateInventories() {
        const response = await getInventories({ author:"6a74b5b1d050cf3eab0ff713" }, setError, setLoading);
    
        if (!response || !response.data || !response.data.inventories) return;

        const inventories = response.data.inventories;

        populateIndexedDBStore("inventories", inventories);

        localStorage.setItem("preloadedInventories", "true");
    };

    // useEffect(() => {
    //     if (preloaded) (async () => { await hydrateInventories() })();
    // }, [preloaded]);

    return (
        <PageInventoryMain />
    )
};

export default PageInventory;