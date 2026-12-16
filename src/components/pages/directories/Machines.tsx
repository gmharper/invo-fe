import { useEffect, useState } from "react";

// COMPONENTS
import { containerStyling, DirectoryOptionsBar, DirectorySortBar, MachineEntry } from "@/components/page_directories";
import { CircularProgress } from "@mui/material";
import { Tooltip } from "react-tooltip";

// STATE
import { useMachinesStore, useUIStore } from "@/state";
const { setProperty } = useUIStore.getState();

function PageMachines() {
    const hydrated = useMachinesStore(s => s.hydrated);

    const machines = useMachinesStore(s => s.machines);
    const props = useUIStore(s => s.pageMachinesProps);

    const [filteredMachines, setFilteredMachines] = useState<Array<[string, any]>>([]);

    function filterAll() {
        if (!machines) return;
        const newMachines = [...machines];
        if (newMachines.length===0) return;
        if (!props) return setFilteredMachines(newMachines);

        const sort:string|undefined = props.sort
        const sort_direction:string|undefined = props.sort_direction;
        if (!sort) return setFilteredMachines(newMachines);

        if (Object.keys(newMachines[0][1]).includes(sort)) {
            newMachines.sort((a:[string, any], b:[string, any]) => {
                if (sort_direction === 'ascending') { if (a[1][sort] < b[1][sort]) return -1 };
                if (sort_direction === 'descending') { if (a[1][sort] > b[1][sort]) return -1 };

                return 0;
            });
        };

        const ids = newMachines.map(([key, machine]:[key:string, machine:any]) => {
            return key;
        });

        setFilteredMachines(newMachines);
        setProperty('pageMachinesProps', { filtered: new Set(ids) });
    };

    function setSort(selected:string) {
        if (!props || !props.hasOwnProperty('sort') || !props.hasOwnProperty('sort_direction') || !props.sort || !props.sort_direction) return;

        const sort = props.sort;
        const sortDirection = props.sort_direction;

        if (selected===sort) {
            if (sortDirection==='ascending') setProperty('pageMachinesProps', { sort_direction: 'descending' });
            if (sortDirection==='descending') setProperty('pageMachinesProps', { sort_direction: 'ascending' });
        } else {
            setProperty('pageMachinesProps', { sort:selected, sort_direction: 'descending' });
        };
    };

    useEffect(() => {
        if (hydrated) filterAll();
    }, [hydrated, props?.sort, props?.sort_direction]);

    return (
        <>
            <DirectoryOptionsBar directory={'machines'} view={props?.view ?? 'General'} length={props?.filtered?.size ?? 0} selected={props?.selected?.size ?? 0}/>

            <div className={containerStyling}>
            { !hydrated? <div className='flex w-full h-full items-center justify-center'><CircularProgress /></div>
                :
                <>
                    <div className='flex w-full h-full items-start justify-center overflow-y-scroll'>
                        <div className='grid xl:grid-cols-2 gap-4 place-items-center p-4'>
                        { 
                            !hydrated? <div className='flex w-full h-full items-center justify-center'><CircularProgress /></div> :
                            filteredMachines && [...filteredMachines].map(([key, machine]:[key:string, machine:any], idx:number) =>
                                <MachineEntry id={key} idx={idx} machine={machine} readOnly={true} />
                            )
                        }
                        </div>
                    </div>
                </>
            }
            </div>

            <Tooltip id={'page_items_tooltip'} place={'bottom'}/>
        </>
    )
};

export default PageMachines;