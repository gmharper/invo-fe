import { memo } from "react";

// STATE
import { useMachinesStore, useMenusStore, useUIStore } from "@/state";
import OpenOptionsButton from "@/components/style/openOptionsButton";
import { Group, Panel } from "react-resizable-panels";
import { FilebarAutomation } from "../../filebar/index";
const { toggleMenu } = useMenusStore.getState();
const { setMachine } = useMachinesStore.getState();

const PageAutomation = memo(function PageAutomation() {
    const props = useUIStore(s => s.pageAutomationProps);

    const machine = useMachinesStore(s => {
        if (!props || !props.selectedMachine || !s.machines.has(props.selectedMachine)) return null;

        const machine = s.machines.get(props.selectedMachine);
        if (!machine) return null;

        return machine;
    });

    return (
        <div className='relative flex w-full h-full ring-1 rounded-xl overflow-hidden mr-2'>
            <Group>
                <Panel defaultSize={'200px'} minSize={'150px'} maxSize={'400px'}>
                    <FilebarAutomation />
                </Panel>

                <Panel>
                    <div className='panel flex flex-col w-full h-full px-8 py-3 '>
                        <div className='flex flex-row w-full h-6'>
                            <input className='input flex w-64 h-full text-sm ring-1 rounded-sm px-1'
                                value={machine?.name ?? ""}
                                onChange={(e:any) => { setMachine(machine._id, { name:e.target.value }); }}
                            />

                            <div className='flex-1' />

                            <OpenOptionsButton fn={(e:any) => { toggleMenu('machineOptions', { el:e.currentTarget }); }} styling={'flex w-6 h-6 items-center justify-center'}/>
                        </div>
                    </div>
                </Panel>
            </Group>
        </div>
    )
});

export default PageAutomation;