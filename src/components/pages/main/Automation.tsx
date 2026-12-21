import { memo } from "react";

// COMPONENTS
import { Group, Panel } from "react-resizable-panels";
import { Tooltip } from "react-tooltip";
import { FilebarAutomation } from "../../filebar/index";
import { PlusIcon } from "@heroicons/react/24/outline";

import { useUIStore } from "@/state";
import { CircularProgress } from "@mui/material";
const { setProperty } = useUIStore.getState();

const PageAutomation = memo(function PageAutomation() {
    const selectedMachine = useUIStore(s => s.pageAutomationProps?.selectedMachine);

    return (
        <div className={'panel2 relative flex w-full h-full ring-1 rounded-xl overflow-hidden mr-2'}
            style={{
                opacity: "100%"
            }}
        >
            <Group>
                <Panel collapsible defaultSize='250px' minSize='150px' maxSize='400px'>
                    <FilebarAutomation />
                </Panel>

            {
                selectedMachine ?
                <Panel>
                    <div className='flex w-full h-full space-y-2 items-center justify-center'>
                        <div className='flex flex-col w-90 h-40 ring-2 rounded-2xl items-center justify-center space-y-3 bg-gradient-to-br from-[#a855f7] to-[#7e22ce] shadow-[0_6px_18px_rgba(147,51,234,0.35)] '
                            style={{ "--tw-ring-color": "gray" }}
                        >
                            <p className='text-2xl font-bold'>WIP</p>
                            <p className='text-lg'>This Page is a work in progress.</p>
                            <CircularProgress />
                        </div>
                    </div>
                </Panel>
                :
                <Panel>
                    <div className='flex flex-col w-full h-full space-y-4 items-center justify-center'>
                        <p className='text text-lg font-bold'>Create or select a machine to get started.</p>

                        <div className='flex flex-row w-64 h-10 ring-1 rounded-md space-x-2 items-center justify-center cursor-pointer hover:bg-zinc-900'
                            onClick={() => {

                            }}
                        >
                            <p className='flex text-sm select-none'>Create empty Machine</p>
                            <PlusIcon className='w-6 h-6' />
                        </div>
                    </div>
                </Panel>
            }
            </Group>

            <Tooltip id='page_machine_tooltip' place='bottom' />
        </div>
    )
});

export default PageAutomation;