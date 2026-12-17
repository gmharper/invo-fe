import { memo, useEffect, useState } from "react";

import { getItems } from "../../../scripts/api/get/";

import { BrowseCard } from "@/components/page_browse";

const PageBrowseItems = memo(function PageBrowseItems() {
    const [items, setItems] = useState([]);

    //const [loading, setLoading] = useState<boolean>(false)
    //const [error, setError] = useState(null);

    // to_do: fetch each inventory individually instead of all at the same time

    async function fetchItems() {
        const itemsResponse = await getItems();

        if (!itemsResponse || !itemsResponse.data || !itemsResponse.data.items) return;

        const inv = itemsResponse.data.items;
        setItems(inv);
    };

    useEffect(() => {
        fetchItems()
    }, [])

    return (
        <div className='flex w-full h-full overflow-y-scroll justify-center items-start'>
            <div className='grid grid-cols-5 gap-3'>
            {
                [...items].map((item:any) => 
                    <BrowseCard type={"item"} id={item._id} value={item} />
                )
            }
            </div>
        </div>
    )
});

export default PageBrowseItems;