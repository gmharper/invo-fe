import { memo } from "react";

// COMPONENTS
import { FilebarSearch, FilebarEntry, sortAndFilter } from "./index";
import { CircularProgress } from "@mui/material";

// STATE
import { useMachinesStore, useMenusStore, useUIStore } from "@/state";
const { setProperty } = useUIStore.getState();
const { setMachine } = useMachinesStore.getState();
const { toggleMenu } = useMenusStore.getState();

const FilebarAutomation = memo(function FilebarAutomation({}:{}) {
    const hydrated = useMachinesStore(s => s.hydrated);
    const props = useUIStore(s => s.filebarPanel?.automationProps)

    const machines = useMachinesStore(s => s.machines);
    
    const selected = useUIStore(s => s.pageAutomationProps?.selectedMachine);
    const search:string|null|undefined = props?.search ?? null;
    const sort:string|null|undefined = props?.sort ?? null;
    const direction:string|null|undefined = props?.sort ?? null;
    
    const filtered = sortAndFilter(machines, sort, direction, search);

    return (
        <div className='bar relative flex w-full h-full border-r-1 border-zinc-900'>
        {
            !hydrated? <div className='flex w-full h-full items-center justify-center'><CircularProgress /></div>
            : 
            <div className='flex flex-col w-full h-full'>
                <div className='flex w-full p-1'>
                    <FilebarSearch 
                        placeholder={"Search machines..."} 
                        value={search} 
                        onChange={(value) => { 
                            const newProps = { ...props, search:value };
                            setProperty('filebarPanel', { automationProps:newProps });
                        }}
                    />
                </div>

                <div className='divider flex w-full h-[1px]'/>

                <div className='flex flex-col w-full overflow-y-scroll p-1'>
                {
                    [...filtered].map(([machineId, machine]:[id:string, machine:any]) => {
                        return <FilebarEntry 
                            id={machineId} 
                            name={machine.name} 
                            isSelected={selected===machineId} 
                            onSelect={(id) => { setProperty('pageAutomationProps', { selectedMachine:id }); }}
                            onNameChange={(_id, value) => { setMachine(machineId, { name:value }); }}
                            onRightClick={(e, _id) => {
                                toggleMenu('machineOptions', { el:e.currentTarget, props:{ id:machineId } })
                            }}
                        />
                    })
                }
                </div>
            </div>
        }
        </div>
    )
});

export default FilebarAutomation;