import { memo } from "react";

// SCRIPTS
import { useLocation } from "react-router";
import getPathName from "@/scripts/utility/getPathName";

// COMPONENTS
import {
    PageBrowseUsers,
    PageBrowseCollections,
    PageBrowseInventories,
    PageBrowseItems,
    PageBrowseMachines,
    PageBrowseWorkflows
} from "../browse";
import { BrowseOptionsBar, PageBrowseMain } from "@/components/page_browse";
import { ArrowLeft, ArrowRight } from "@mui/icons-material";

// STATE
import { useUIStore } from "@/state";
const { setProperty } = useUIStore.getState();

const PageBrowse = memo(function PageBrowse({ directory }:{ directory:string }) {
    const location = useLocation();
    const destination = getPathName(location);

    const props = useUIStore(s => s.pageBrowseProps);

    const setPage = (increment:number) => {
        const page = props?.page;
        if (page === null || page === undefined) return;

        switch (increment) {
            case -1:
                if (page === 0) return
                else setProperty("pageBrowseProps", { page: page -1 })
            case 1:
                setProperty("pageBrowseProps", { page: page +1 })
        };
    };

    return (
        <div className='relative flex flex-col w-full max-h-full space-y-2 px-4 py-2'>
            <BrowseOptionsBar />

            <div className='flex w-full h-180 max-h-180'>
            {
                props?.type==='users'? <PageBrowseUsers />
                : props?.type==='collections'? <PageBrowseCollections />
                : props?.type==='inventories'? <PageBrowseInventories />
                : props?.type==='items'? <PageBrowseItems />
                : props?.type==='machines'? <PageBrowseMachines />
                : props?.type==='workflows'? <PageBrowseWorkflows />
                : <></>
            }
            </div>

            <div className='relative flex flex-row w-full h-6 items-center justify-center space-x-2'>
                {/* Previous Page */}
                <div className='flex w-32 h-full ring-1 rounded-md items-center justify-center cursor-pointer'
                    onClick={() => { setPage(-1) }}
                >
                    <ArrowLeft className='icon select-none' />
                </div>

                {/* Next Page */}
                <div className='flex w-32 h-full ring-1 rounded-md items-center justify-center cursor-pointer'
                    onClick={() => { setPage(1) }}
                >
                    <ArrowRight className='icon select-none' />
                </div>
            </div>
        </div>
    )
});

export default PageBrowse;