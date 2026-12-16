import { memo, useEffect, useState } from "react";

import filterWorkflows from "./filters/filterWorkflows";

// COMPONENTS
import { DirectoryOptionsBar, DirectorySortBar, WorkflowEntry, containerStyling } from "../../page_directories";

// STATE
import { useUIStore, useWorkflowsStore, type Entry } from "@/state";
import { CircularProgress } from "@mui/material";
const { setProperty } = useUIStore.getState();

const allEntries = {

};

const PageWorkflows = memo(function PageWorkflows() {
    const hydrated:boolean = useWorkflowsStore(s => s.hydrated);

    const workflows = useWorkflowsStore(s => s.workflows);
    const props = useUIStore(s => s.pageWorkflowsProps);

    const search = useUIStore(s => s.pageDirectoryProps?.search);

    const [entryWidths, setEntryWidths] = useState<Array<number>>([]);
    const [resizing, setResizing] = useState<number|null>(null);
    const [previousMouse, setPreviousMouse] = useState<number|null>(null);

    const [filteredWorkflows, setFilteredWorkflows] = useState<Array<[string, any]>|null>([...workflows]);

    function setSort(selected:string) {
        if (!props || !props.hasOwnProperty('sort') || !props.hasOwnProperty('sort_direction') || !props.sort || !props.sort_direction) return;

        const sort = props.sort;
        const sortDirection = props.sort_direction;

        if (selected===sort) {
            if (sortDirection==='ascending') setProperty('pageWorkflowsProps', { sort_direction: 'descending' });
            if (sortDirection==='descending') setProperty('pageWorkflowsProps', { sort_direction: 'ascending' });
        } else {
            setProperty('pageWorkflowsProps', { sort:selected, sort_direction: 'descending' });
        };
    };

    useEffect(() => {
        if (hydrated) { 
            const newEntryWidths = props?.entries?.map((entry:Entry) => entry.width);
            if (newEntryWidths) setEntryWidths(newEntryWidths);

            filterWorkflows(workflows, setFilteredWorkflows, props, search);
        };
    }, [hydrated, props?.view, props?.sort, props?.sort_direction, search]);

    useEffect(() => {
        const onPointerUp = () => {
            setResizing(null);
            setPreviousMouse(0);

            window.removeEventListener('pointerup', onPointerUp);
            window.removeEventListener('pointermove', onPointerMove);
        };

        const onPointerMove = (e:any) => {
            if (previousMouse===null || resizing===null || isNaN(resizing) || resizing >= entryWidths.length) return;
            
            const dx = e.clientX -previousMouse;

            const newEntryWidths = [...entryWidths];
            newEntryWidths[resizing] = newEntryWidths[resizing] +dx;
            setEntryWidths(newEntryWidths);
        };

        if (resizing !== null) {
            window.addEventListener('pointerup', onPointerUp);
            window.addEventListener('pointermove', onPointerMove);
        };

        return (() => {
            window.removeEventListener('pointerup', onPointerUp);
            window.removeEventListener('pointermove', onPointerMove);
        });
    }, [resizing]);

    return (
        <>
            <DirectoryOptionsBar directory={'workflows'} view={props?.view ?? ""} length={props?.filtered?.size ?? 0} selected={props?.selected?.size ?? 0} />

            <div className={containerStyling}>
            { !hydrated? <div className='flex w-full h-full items-center justify-center'><CircularProgress /></div>
                : 
                <>
                    <DirectorySortBar 
                        entries={props?.entries ?? []} 
                        entryWidths={entryWidths ?? []}
                        sort={props?.sort ?? 'name'}
                        sortDirection={props?.sort_direction ?? 'ascending'} 
                        setSort={setSort} 
                        setResizing={setResizing}
                        setPreviousMouse={setPreviousMouse}
                    />

                    <div className={'flex flex-col w-full h-full overflow-y-scroll'}>
                    { 
                        filteredWorkflows && [...filteredWorkflows].map(([key, workflow]:[key:string, workflow:any], idx:number) =>
                            <WorkflowEntry 
                                id={key} 
                                idx={idx} 
                                workflow={workflow} 
                                entries={props?.entries ?? []} 
                                entryWidths={entryWidths ?? []}
                                isSelected={(props?.selected && props.selected.has(key)) ?? false}/>
                        )
                    }
                    </div>
                </>
            }
            </div>
        </>
    )
});

export default PageWorkflows;