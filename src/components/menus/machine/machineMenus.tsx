import { memo } from "react";

import { useMenu } from "@/scripts/hooks";

// COMPONENTS
import { FloatingPortal } from "@floating-ui/react";
import MachineSelectorMenu from "./machineSelectorMenu";
import MachineOptionsMenu from "./machineOptionsMenu";

const MachineMenus = memo(function MachineMenus() {
    const machineSelectorMenu = useMenu('bottom-start', 5);
    const machineOptionsMenu = useMenu('bottom-start', 5);

    return (
        <>
            <FloatingPortal>
                <MachineSelectorMenu menu={machineSelectorMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <MachineOptionsMenu menu={machineOptionsMenu} />
            </FloatingPortal>
        </>
    )
});

export default MachineMenus;