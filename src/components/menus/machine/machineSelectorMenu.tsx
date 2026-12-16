import { memo } from "react";

import { Menu, MenuEntry } from "@/components/style";
import { useMachinesStore, useUIStore } from "@/state";

const { setProperty } = useUIStore.getState();

const MachineSelectorMenu = memo(function MachineSelectorMenu({ menu }:{ menu:any }) {
    const machines = useMachinesStore(s => s.machines);
    const selected = useUIStore(s => s.pageAutomationProps?.selectedMachine);

    return (
        <Menu id={'machineSelector'} menu={menu} >
            <div className='flex flex-col w-60'>
            {
                machines && [...machines].map(([id, machine]:[id:string, machine:any]) =>
                    <MenuEntry id={'machineSelector'}
                        text={machine.name} isSelected={selected===id} 
                        onClick={(_props:any) => { 
                            if (!id) return;

                            setProperty('pageAutomationProps', { selectedMachine: id }); 
                        }}
                    />
                )
            }
            </div>
        </Menu>
    )
});

export default MachineSelectorMenu;