import { memo, useEffect, useState } from "react";

import { getMachines } from "../../../scripts/api/get/";

import { BrowseCard } from "@/components/page_browse";
import { CircularProgress } from "@mui/material";

const PageBrowseMachines = memo(function PageBrowseMachines() {
    const [machines, setMachines] = useState([]);

    const [loading, _setLoading] = useState<boolean>(false)
    const [_error, _setError] = useState(null);

    // to_do: fetch each inventory individually instead of all at the same time

    async function fetchMachines() {
        const machinesResponse = await getMachines();

        if (!machinesResponse || !machinesResponse.data || !machinesResponse.data.machines) return;

        const inv = machinesResponse.data.machines;
        setMachines(inv);
    };

    useEffect(() => {
        fetchMachines()
    }, [])

    return (
        <div className='flex w-full h-full overflow-y-scroll justify-center items-start'>
            {
                loading? <div className='flex w-full h-full items-center justify-center'><CircularProgress /></div> :
                <div className='grid grid-cols-5 gap-3'>
                {
                    [...machines].map((machine:any) => 
                        <BrowseCard type={"machine"} id={machine._id} value={machine} />
                    )
                }
                </div>
            }
        </div>
    )
});

export default PageBrowseMachines;