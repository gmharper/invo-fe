import { memo, useContext, useState } from "react";
import { useNavigate } from "react-router";
import { AppContext } from "@/App";

// COMPONENTS
import OpenOptionsButton from "../style/openOptionsButton";
import { StarIcon } from "@heroicons/react/24/outline";

// STATE
import { useMachinesStore } from "@/state";
const { setMachine } = useMachinesStore.getState();

const MachineEntry = memo(function MachineEntry({ id, idx, machine, readOnly=true }:{ id:string, idx:number, machine:any|null, readOnly:boolean }) {
    const { loggedInUsername } = useContext(AppContext);

    const navigate = useNavigate();

    const [expanded, setExpanded] = useState<boolean>(false);
    const onExpand = () => {
        setExpanded(!expanded);
    };
    
    return (
        <div className='flex flex-col w-130 max-w-130 min-h-64 h-64 ring-1 rounded-md space-y-2 p-2 cursor-pointer'>
            { machine && <>
                <div className='flex flex-row w-full h-7 space-x-1'
                    onClick={() => {
                        if (!machine || !machine.author) return;

                        if (machine.author === loggedInUsername) navigate(`/automation`);
                        else navigate(`/${machine.author}/${machine._id}`);
                    }}
                >
                    { /* NAME */ }
                    <input className='input flex w-1/3 h-7 text-sm ring-1 rounded-md px-2'
                        readOnly={readOnly}
                        value={machine?.name ?? ''}
                        onChange={(e:any) => {
                            if (readOnly || !machine || !machine._id) return;
                            setMachine(machine._id, { name: e.target.value });
                        }}
                    />

                    <div className='flex-1'/>
                    
                    <StarIcon className='icon flex w-6 h-6' />
                    <OpenOptionsButton styling={'w-6 h-6'} />
                </div>

                <div className='flex flex-row w-full h-full'>
                    { /* DESCRIPTION */ }
                    <textarea className='flex w-1/2 h-full text-sm ring-1 rounded-md p-2'
                        readOnly={readOnly}
                        value={machine?.description ?? ''}
                        onChange={(e:any) => {
                            if (readOnly || !machine || !machine._id) return;
                            
                            setMachine(machine._id, { description: e.target.value });
                        }}
                    />
                    <div className=''>

                    </div>
                </div>
            </>
            }
        </div>
    )
});

export default MachineEntry;