import { memo, useEffect, useState } from "react";

// SCRIPTS
import { getInventories } from "../../../scripts/api/get/";

// COMPONENTS
import { BrowseCard, BrowseOptionsBar } from "@/components/page_browse";

const PageBrowseInventories = memo(function PageBrowseInventories() {
    const [inventories, setInventories] = useState([]);

    const [loading, setLoading] = useState<boolean>(false)
    const [error, setError] = useState(null);

    // to_do: fetch each inventory individually instead of all at the same time

    async function fetchInventories() {
        const inventoriesResponse = await getInventories();

        if (!inventoriesResponse || !inventoriesResponse.data || !inventoriesResponse.data.inventories) return;

        const inv = inventoriesResponse.data.inventories;
        setInventories(inv);
    };

    useEffect(() => {
        fetchInventories();
    }, [])

    return (
        <div className='flex w-full h-full overflow-y-scroll justify-center items-start'>
            <div className='grid grid-cols-5 gap-3'>
            {
                [...inventories].map((inventory:any) => 
                    <BrowseCard type={"inventory"} id={inventory._id} value={inventory} />
                )
            }
            </div>
        </div>
    )
});

export default PageBrowseInventories;