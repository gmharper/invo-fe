import { memo, useEffect, useState } from "react";

import { getWorkflows } from "../../../scripts/api/get/";

import { BrowseCard } from "@/components/page_browse";

const PageBrowseWorkflows = memo(function PageBrowseWorkflows() {
    const [workflows, setWorkflows] = useState([]);

    //const [loading, setLoading] = useState<boolean>(false)
    //const [error, setError] = useState(null);

    // to_do: fetch each inventory individually instead of all at the same time

    async function fetchWorkflows() {
        const workflowsResponse = await getWorkflows();

        if (!workflowsResponse || !workflowsResponse.data || !workflowsResponse.data.workflows) return;

        const inv = workflowsResponse.data.workflows;
        setWorkflows(inv);
    };

    useEffect(() => {
        fetchWorkflows();
    }, []);

    return (
        <div className='flex w-full h-full overflow-y-scroll justify-center items-start'>
            <div className='grid grid-cols-5 gap-3'>
            {
                [...workflows].map((workflow:any) => 
                    <BrowseCard type={"workflow"} id={workflow._id} value={workflow} />
                )
            }
            </div>
        </div>
    )
});

export default PageBrowseWorkflows;