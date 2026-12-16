import { memo, useEffect, useState } from "react";

import BrowseCard from "./browseCard";
import { useUIStore, useUsersStore, useInventoriesStore, useItemsStore, useWorkflowsStore } from "@/state";
import { capitalize } from "@mui/material";
import { ArrowLeft, ArrowRight } from "@mui/icons-material";

const { setProperty } = useUIStore.getState();

const { getFilteredUsers } = useUsersStore.getState();
const { getFilteredInventories } = useInventoriesStore.getState();
const { getFilteredItems } = useItemsStore.getState();
const { getFilteredWorkflows } = useWorkflowsStore.getState();

const BrowsePanel = memo(function BrowsePanel() {
    const searchInput:string|null|undefined = useUIStore(s => s.searchProps.input);
    const props = useUIStore(s => s.pageBrowseProps);

    // USING LOCAL DATA AS A TEMPORARY OPTION FOR TESTING PURPOSES, WILL HAVE TO FETCH DATE FROM API AT A LATER DATE
    const [filteredItems, setFilteredItems] = useState<Array<[key:string, value:any]>>([]);
    const [maxPage, setMaxPage] = useState<number>(1);

    const page = props.page ?? 1;

    function filterAll() {
        let itemsToSort:Array<any> = [];

        if (!searchInput) {
            setFilteredItems([]);
            return;
        };

        if (!props || !props.type) {
            setFilteredItems([]);
            return;
        };

        switch (props.type) {
            case 'users':
                const filteredUsers = getFilteredUsers(searchInput);
                itemsToSort = filteredUsers;
                break;
            case 'inventories':
                const filteredInventories = getFilteredInventories(searchInput);
                itemsToSort = filteredInventories
                break;
            case 'items':
                const filteredItems = getFilteredItems(searchInput);
                itemsToSort = filteredItems;
                break;
            case 'workflows':
                const filteredWorkflows = getFilteredWorkflows(searchInput);
                itemsToSort = filteredWorkflows;
                break;
            case 'nodegroups':
                break;
        };

        setFilteredItems(itemsToSort);
        setMaxPage(Math.ceil(itemsToSort.length / 20));
    };

    function setPage(increment:number) {
        const page:number|undefined = props.page;
        if (page===undefined) return;

        if (increment === -1) {
            if (page===1) return;

            setProperty('pageBrowseProps', { page: page -1});
            return;
        }
        else if (increment === 1) {
            if (page===maxPage) return;

            setProperty('pageBrowseProps', { page: page +1});
            return;
        };
    };

    useEffect(() => {
        filterAll();
    }, [searchInput, props]);

    return (
        <div className='flex flex-col w-full h-full items-center'>
            <div className='flex w-full justify-center pb-8 overflow-y-scroll'>
                <div className={'flex grid auto-cols-max grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 auto-rows-max min-h-200 max-h-200 gap-4 place-items-center p-2 '}>
                {
                    filteredItems.slice((page-1)*20, 20).map(([key, value]) => 
                        <BrowseCard type={props?.type ?? 'inventories'} id={key} value={value} />
                    )
                }
                </div>
            </div>

            { /* PAGE SELECTOR */ }
            <div className='flex flex-row w-full h-7 items-center justify-center'>
                <div className='panel2 flex w-8 h-full rounded-l-md ring-1 items-center justify-center cursor-pointer'
                    onClick={() => {
                        setPage(-1);
                    }}
                >
                    <ArrowLeft className='flex w-full h-full select-none' />
                </div>

                <p className='text flex w-10 h-full items-center justify-center'>{ page }</p>

                <div className='panel2 flex w-8 h-full rounded-r-md ring-1 items-center justify-center cursor-pointer'
                    onClick={() => {
                        setPage(1);
                    }}
                >
                    <ArrowRight className='flex w-full h-full select-none' />
                </div>
            </div>
        </div>
    )
});

export default BrowsePanel;